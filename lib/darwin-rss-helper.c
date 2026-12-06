#define _DARWIN_C_SOURCE 1
#include <errno.h>
#include <inttypes.h>
#include <limits.h>
#include <fcntl.h>
#include <poll.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/proc_info.h>
#include <sys/sysctl.h>
#include <time.h>
#include <unistd.h>
#include <libproc.h>

#define MAX_ROOTS 32
#define MAX_TREE_PIDS 2048
#define MAX_CHILD_PIDS 2048
#define MAX_ARG_BYTES (1024 * 1024)
#define MAX_PROFILE_BYTES 4096
#define SAMPLE_PERIOD_NS 500000000LL
#define PROTOCOL_LINE_MAX 128

typedef struct {
  pid_t pid;
  uint64_t start_sec;
  uint64_t start_usec;
} root_identity;

typedef struct {
  pid_t pid;
  pid_t ppid;
  uid_t uid;
  uint64_t start_sec;
  uint64_t start_usec;
  uint64_t rss_bytes;
} process_row;

typedef struct {
  pid_t pid;
  pid_t expected_parent;
} work_item;

static root_identity roots[MAX_ROOTS];
static size_t root_count;
static const char *profile_path;
static uid_t owner_uid;
static size_t control_used;
static char saved_control[PROTOCOL_LINE_MAX];

static int64_t monotonic_ns(void) {
  struct timespec ts;
  if (clock_gettime(CLOCK_MONOTONIC, &ts) != 0) return -1;
  return (int64_t)ts.tv_sec * 1000000000LL + ts.tv_nsec;
}

static int64_t utc_epoch_ms(void) {
  struct timespec ts;
  if (clock_gettime(CLOCK_REALTIME, &ts) != 0) return -1;
  return (int64_t)ts.tv_sec * 1000LL + ts.tv_nsec / 1000000LL;
}

static int get_task_all(pid_t pid, struct proc_taskallinfo *info) {
  memset(info, 0, sizeof(*info));
  return proc_pidinfo(pid, PROC_PIDTASKALLINFO, 0, info, (int)sizeof(*info)) == (int)sizeof(*info) ? 0 : -1;
}

static int args_match_profile(pid_t pid) {
  int argmax = 0;
  size_t argmax_size = sizeof(argmax);
  if (sysctlbyname("kern.argmax", &argmax, &argmax_size, NULL, 0) != 0 || argmax <= 0 || argmax > MAX_ARG_BYTES) return 0;
  char *buffer = malloc((size_t)argmax);
  if (!buffer) return 0;
  int mib[3] = { CTL_KERN, KERN_PROCARGS2, pid };
  size_t used = (size_t)argmax;
  if (sysctl(mib, 3, buffer, &used, NULL, 0) != 0 || used < sizeof(int)) { free(buffer); return 0; }
  int argc = 0;
  memcpy(&argc, buffer, sizeof(argc));
  if (argc < 1 || argc > 65536) { free(buffer); return 0; }
  char *cursor = buffer + sizeof(int), *end = buffer + used;
  while (cursor < end && *cursor != '\0') cursor++;
  if (cursor == end) { free(buffer); return 0; }
  cursor++;
  while (cursor < end && *cursor == '\0') cursor++;
  size_t needle_size = strlen(profile_path) + sizeof("--user-data-dir=");
  char *needle = malloc(needle_size);
  if (!needle) { free(buffer); return 0; }
  snprintf(needle, needle_size, "--user-data-dir=%s", profile_path);
  int matched = 0;
  for (int i = 0; i < argc && cursor < end; i++) {
    char *arg = cursor;
    while (cursor < end && *cursor != '\0') cursor++;
    if (cursor == end) break;
    if (strstr(arg, needle) != NULL) matched = 1;
    cursor++;
  }
  free(needle);
  free(buffer);
  return matched;
}

static int process_info(pid_t pid, process_row *row) {
  struct proc_taskallinfo info;
  if (get_task_all(pid, &info) != 0) return -1;
  if (info.pbsd.pbi_pid != (uint32_t)pid || info.pbsd.pbi_uid != owner_uid) return -1;
  row->pid = pid;
  row->ppid = (pid_t)info.pbsd.pbi_ppid;
  row->uid = info.pbsd.pbi_uid;
  row->start_sec = info.pbsd.pbi_start_tvsec;
  row->start_usec = info.pbsd.pbi_start_tvusec;
  // Match ps -o rss, which truncates each process to integer KiB before summation.
  row->rss_bytes = (info.ptinfo.pti_resident_size / 1024ULL) * 1024ULL;
  return 0;
}

static int find_row(process_row *rows, size_t count, pid_t pid) {
  for (size_t i = 0; i < count; i++) if (rows[i].pid == pid) return (int)i;
  return -1;
}

static int capture_snapshot(process_row *rows, size_t *row_count, uint64_t *sum_bytes) {
  work_item *pending = calloc(MAX_TREE_PIDS, sizeof(work_item));
  pid_t *children = calloc(MAX_CHILD_PIDS, sizeof(pid_t));
  if (!pending || !children) { free(pending); free(children); return -1; }
  size_t pending_count = 0, count = 0;
  for (size_t i = 0; i < root_count; i++) {
    if (pending_count >= MAX_TREE_PIDS) { free(pending); free(children); return -1; }
    pending[pending_count++] = (work_item){ .pid = roots[i].pid, .expected_parent = -1 };
  }
  while (pending_count) {
    work_item item = pending[--pending_count];
    pid_t pid = item.pid;
    int prior = find_row(rows, count, pid);
    if (prior >= 0) {
      if (item.expected_parent >= 0 && rows[prior].ppid != item.expected_parent) { free(pending); free(children); return -1; }
      continue;
    }
    if (count >= MAX_TREE_PIDS) { free(pending); free(children); return -1; }
    process_row row;
    if (process_info(pid, &row) != 0) { free(pending); free(children); return -1; }
    if (item.expected_parent >= 0 && row.ppid != item.expected_parent) { free(pending); free(children); return -1; }
    for (size_t r = 0; r < root_count; r++) if (roots[r].pid == pid &&
        (roots[r].start_sec != row.start_sec || roots[r].start_usec != row.start_usec)) {
      free(pending); free(children); return -1;
    }
    rows[count++] = row;
    errno = 0;
    int child_count = proc_listchildpids(pid, children, (int)(MAX_CHILD_PIDS * sizeof(pid_t)));
    if (child_count == 0 && errno != 0) { free(pending); free(children); return -1; }
    if (child_count < 0 || child_count >= MAX_CHILD_PIDS || pending_count + (size_t)child_count > MAX_TREE_PIDS) {
      free(pending); free(children); return -1;
    }
    for (int c = 0; c < child_count; c++) {
      if (children[c] <= 0) { free(pending); free(children); return -1; }
      int child_row = find_row(rows, count, children[c]);
      if (child_row >= 0) {
        if (rows[child_row].ppid != pid) { free(pending); free(children); return -1; }
      } else pending[pending_count++] = (work_item){ .pid = children[c], .expected_parent = pid };
    }
  }
  uint64_t total = 0;
  for (size_t i = 0; i < count; i++) {
    if (UINT64_MAX - total < rows[i].rss_bytes) { free(pending); free(children); return -1; }
    total += rows[i].rss_bytes;
  }
  free(pending); free(children);
  *row_count = count; *sum_bytes = total;
  return count ? 0 : -1;
}

static void emit_drop(const char *code) { printf("DROP\t%s\n", code); fflush(stdout); }

static int emit_snapshot(bool final, bool diagnostic) {
  process_row *rows = calloc(MAX_TREE_PIDS, sizeof(process_row));
  if (!rows) { emit_drop("allocation"); return -1; }
  size_t count = 0;
  uint64_t total = 0;
  if (capture_snapshot(rows, &count, &total) != 0) { free(rows); emit_drop("snapshot"); return -1; }
  int64_t timestamp = utc_epoch_ms();
  if (timestamp < 0) { free(rows); emit_drop("clock"); return -1; }
  if (diagnostic) {
    printf("DIAG\t%" PRId64 "\t%zu\t%" PRIu64 "\n", timestamp, count, total);
    for (size_t i = 0; i < count; i++) printf("PID\t%d\t%d\t%u\t%" PRIu64 "\t%" PRIu64 "\t%" PRIu64 "\n",
      rows[i].pid, rows[i].ppid, (unsigned)rows[i].uid, rows[i].start_sec, rows[i].start_usec, rows[i].rss_bytes);
  } else {
    printf("%s\t%" PRId64 "\t%" PRIu64 "\t%zu\n", final ? "FINAL" : "SAMPLE", timestamp, total, count);
  }
  fflush(stdout);
  free(rows);
  return 0;
}

static int initialize_roots(void) {
  owner_uid = getuid();
  for (size_t i = 0; i < root_count; i++) {
    struct proc_taskallinfo info;
    if (!args_match_profile(roots[i].pid) || get_task_all(roots[i].pid, &info) != 0 ||
        info.pbsd.pbi_pid != (uint32_t)roots[i].pid || info.pbsd.pbi_uid != owner_uid || !args_match_profile(roots[i].pid)) return -1;
    roots[i].start_sec = info.pbsd.pbi_start_tvsec;
    roots[i].start_usec = info.pbsd.pbi_start_tvusec;
  }
  return 0;
}

static int read_control(char *line, size_t size) {
  while (control_used + 1 < size) {
    char ch;
    ssize_t got = read(STDIN_FILENO, &ch, 1);
    if (got == 0) return -1;
    if (got < 0) {
      if (errno == EINTR) continue;
      if (errno == EAGAIN || errno == EWOULDBLOCK) return 0;
      return -1;
    }
    saved_control[control_used++] = ch;
    if (ch == '\n') {
      saved_control[control_used] = '\0';
      memcpy(line, saved_control, control_used + 1);
      control_used = 0;
      return 1;
    }
  }
  return -2;
}

static int run_service(void) {
  int flags = fcntl(STDIN_FILENO, F_GETFL, 0);
  if (flags < 0 || fcntl(STDIN_FILENO, F_SETFL, flags | O_NONBLOCK) != 0) return 3;
  printf("READY\t1\n"); fflush(stdout);
  int64_t next = monotonic_ns();
  if (next < 0 || emit_snapshot(false, false) != 0) return 3;
  next += SAMPLE_PERIOD_NS;
  int64_t after_initial = monotonic_ns();
  if (after_initial < 0) return 3;
  while (next <= after_initial) next += SAMPLE_PERIOD_NS;
  char control[PROTOCOL_LINE_MAX];
  for (;;) {
    int64_t now = monotonic_ns();
    if (now < 0) return 3;
    int timeout = next <= now ? 0 : (int)((next - now + 999999LL) / 1000000LL);
    struct pollfd fd = { .fd = STDIN_FILENO, .events = POLLIN };
    int p = poll(&fd, 1, timeout);
    if (p < 0 && errno != EINTR) return 3;
    if (p > 0 && (fd.revents & (POLLIN | POLLHUP))) {
      int control_status = read_control(control, sizeof(control));
      if (control_status == -2) { emit_drop("protocol-line-too-long"); return 2; }
      if (control_status < 0) return 2;
      if (control_status == 0) continue;
      if (strcmp(control, "STOP\n") != 0) { emit_drop("protocol-command"); return 2; }
      if (emit_snapshot(true, false) != 0) return 3;
      printf("STOPPED\t1\n"); fflush(stdout);
      return 0;
    }
    now = monotonic_ns();
    if (now >= next) {
      emit_snapshot(false, false);
      int64_t completed = monotonic_ns();
      if (completed < 0) return 3;
      do { next += SAMPLE_PERIOD_NS; } while (next <= completed);
    }
  }
}

static int run_diagnostic(void) {
  printf("READY\t1\n"); fflush(stdout);
  if (emit_snapshot(false, true) != 0) return 3;
  printf("STOPPED\t1\n"); fflush(stdout);
  return 0;
}

int main(int argc, char **argv) {
  bool diagnostic = false;
  profile_path = NULL;
  for (int i = 1; i < argc; i++) {
    if (strcmp(argv[i], "--diagnostic") == 0) { diagnostic = true; continue; }
    if (strcmp(argv[i], "--profile") == 0 && i + 1 < argc) { profile_path = argv[++i]; continue; }
    if (strcmp(argv[i], "--root") == 0 && i + 1 < argc && root_count < MAX_ROOTS) {
      char *end = NULL; long pid = strtol(argv[++i], &end, 10);
      if (!end || *end || pid <= 0 || pid > INT_MAX) return 64;
      roots[root_count++].pid = (pid_t)pid; continue;
    }
    return 64;
  }
  if (!profile_path || !*profile_path || strlen(profile_path) > MAX_PROFILE_BYTES || root_count == 0 || root_count > MAX_ROOTS) return 64;
  if (initialize_roots() != 0) { fprintf(stderr, "root validation failed\n"); return 65; }
  return diagnostic ? run_diagnostic() : run_service();
}
