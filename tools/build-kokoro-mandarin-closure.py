#!/usr/bin/env python3
"""Build a deterministic, offline Misaki v1 Mandarin source bundle.

The inputs must already exist locally. This script never downloads artifacts.
It verifies their immutable byte/hash pins before extracting a narrow allowlist.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import stat
import tarfile
import tempfile
import zipfile


ROOTS = {
    "misaki": ("misaki/__init__.py", "misaki/zh.py", "misaki/transcription.py", "misaki/token.py"),
    "jieba": ("jieba/",),
    "pypinyin": ("pypinyin/",),
    "cn2an": ("cn2an/",),
    "proces": ("proces/",),
    "ordered-set": ("ordered_set/",),
    "addict": ("addict/",),
}
REQUIRED_FILES = {
    "misaki": ROOTS["misaki"],
    "jieba": ("jieba/__init__.py", "jieba/dict.txt"),
    "pypinyin": ("pypinyin/__init__.py",),
    "cn2an": ("cn2an/__init__.py",),
    "proces": ("proces/__init__.py",),
    "ordered-set": ("ordered_set/__init__.py",),
    "addict": ("addict/__init__.py",),
}
FIXED_ZIP_TIME = (1980, 1, 1, 0, 0, 0)


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def safe_name(raw: str) -> str:
    name = raw.replace("\\", "/")
    path = PurePosixPath(name)
    if path.is_absolute() or not name or any(part in ("", ".", "..") for part in path.parts):
        raise ValueError(f"unsafe archive path: {raw!r}")
    return str(path)


def is_license(rel: str) -> bool:
    lower = rel.lower()
    basename = lower.rsplit("/", 1)[-1]
    return ".dist-info/licenses/" in lower or basename.startswith(("license", "copying", "notice", "mit-license"))


def wanted(package: str, rel: str) -> bool:
    roots = ROOTS[package]
    package_file = any(rel == root or (root.endswith("/") and rel.startswith(root)) for root in roots)
    if package == "misaki" and rel.startswith("misaki/"):
        package_file = rel in roots or rel == "misaki/data/zh_words.txt"
    return package_file or is_license(rel)


def archive_entries(artifact: Path):
    if zipfile.is_zipfile(artifact):
        with zipfile.ZipFile(artifact) as archive:
            for info in archive.infolist():
                name = safe_name(info.filename.rstrip("/")) if info.filename.rstrip("/") else ""
                mode = (info.external_attr >> 16) & 0xFFFF
                if stat.S_ISLNK(mode):
                    raise ValueError(f"symlink in archive: {info.filename}")
                if info.is_dir() or not name:
                    continue
                yield name, archive.read(info), False
        return
    if tarfile.is_tarfile(artifact):
        with tarfile.open(artifact, "r:*") as archive:
            for member in archive.getmembers():
                name = safe_name(member.name.rstrip("/")) if member.name.rstrip("/") else ""
                if member.issym() or member.islnk() or member.isdev() or member.isfifo():
                    raise ValueError(f"link or special file in archive: {member.name}")
                if not member.isfile() or not name:
                    continue
                stream = archive.extractfile(member)
                if stream is None:
                    raise ValueError(f"cannot read archive member: {member.name}")
                yield name, stream.read(), True
        return
    raise ValueError(f"unsupported archive format: {artifact.name}")


def package_name(entry: dict) -> str:
    return entry["name"].lower().replace("_", "-")


def verify_artifact(artifact: Path, expected: dict) -> dict:
    blob = artifact.read_bytes()
    actual_hash = sha256(blob)
    if len(blob) != expected["bytes"] or actual_hash != expected["sha256"]:
        raise ValueError(f"pin mismatch for {artifact.name}: bytes={len(blob)} sha256={actual_hash}")
    return {"file": artifact.name, "bytes": len(blob), "sha256": actual_hash}


def selected_members(package: str, artifact: Path, files: dict[str, bytes], licenses_only: bool = False) -> set[str]:
    selected_paths = set()
    for archive_name, content, strip_distribution_root in archive_entries(artifact):
        parts = PurePosixPath(archive_name).parts
        if strip_distribution_root:
            if len(parts) < 2:
                continue
            relative = "/".join(parts[1:])
        else:
            relative = archive_name
        if not wanted(package, relative):
            continue
        is_notice = is_license(relative)
        if licenses_only and not is_notice:
            continue
        if is_notice:
            relative = f"licenses/{package}/{relative.rsplit('/', 1)[-1]}"
        if relative in files and files[relative] != content:
            raise ValueError(f"conflicting package file: {relative}")
        files[relative] = content
        selected_paths.add(relative)
    return selected_paths


def collect(closure: dict, artifacts_dir: Path) -> tuple[dict[str, bytes], list[dict]]:
    files: dict[str, bytes] = {}
    artifact_evidence = []
    for package in closure["pythonDependencies"]:
        name = package_name(package)
        if name not in ROOTS:
            raise ValueError(f"no explicit import allowlist for {package['name']}")
        artifact = artifacts_dir / package["artifact"]
        artifact_evidence.append({
            "name": package["name"], "version": package["version"],
            **verify_artifact(artifact, package),
        })
        selected_paths = selected_members(name, artifact, files)
        missing = sorted(set(REQUIRED_FILES[name]) - selected_paths)
        if missing:
            raise ValueError(f"required runtime files missing from {artifact.name}: {missing}")
        if package.get("licenseSource"):
            notice = package["licenseSource"]
            notice_path = artifacts_dir / notice["artifact"]
            artifact_evidence.append({
                "name": package["name"], "version": package["version"], "role": notice["role"],
                **verify_artifact(notice_path, notice),
            })
            if notice.get("format") == "text":
                text = notice_path.read_bytes()
                if not text.decode("utf-8").strip():
                    raise ValueError(f"empty license text: {notice_path.name}")
                files[f"licenses/{name}/LICENSE.txt"] = text
            elif not selected_members(name, notice_path, files, licenses_only=True):
                raise ValueError(f"pinned notice source {notice_path.name} contains no license file")
        if not any(path.startswith(f"licenses/{name}/") for path in files):
            raise ValueError(f"no retained license notice found for package {package['name']}")
    return files, artifact_evidence


def make_zip(files: dict[str, bytes]) -> bytes:
    import io

    out = io.BytesIO()
    # Stored entries avoid zlib-version differences and make output bytes stable
    # across Python builds with the same pinned input bytes.
    with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_STORED) as archive:
        for name in sorted(files):
            info = zipfile.ZipInfo(name, FIXED_ZIP_TIME)
            info.compress_type = zipfile.ZIP_STORED
            info.create_system = 3
            info.external_attr = (stat.S_IFREG | 0o644) << 16
            info.flag_bits = 0
            archive.writestr(info, files[name], compress_type=zipfile.ZIP_STORED)
    return out.getvalue()


def atomic_write(path: Path, data: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, temp_name = tempfile.mkstemp(prefix=f".{path.name}.", dir=path.parent)
    try:
        with os.fdopen(fd, "wb") as stream:
            stream.write(data)
            stream.flush()
            os.fsync(stream.fileno())
        os.replace(temp_name, path)
    finally:
        if os.path.exists(temp_name):
            os.unlink(temp_name)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--closure", type=Path, default=Path(__file__).parents[1] / "web/kokoro/mandarin-v1-closure.json")
    parser.add_argument("--artifacts", required=True, type=Path, help="local directory of already downloaded pinned archives")
    parser.add_argument("--out", required=True, type=Path, help="bundle ZIP output path")
    parser.add_argument("--manifest", required=True, type=Path, help="file inventory and bundle digest output path")
    args = parser.parse_args()
    closure = json.loads(args.closure.read_text(encoding="utf-8"))
    files, artifacts = collect(closure, args.artifacts)
    bundle = make_zip(files)
    inventory = [{"path": name, "bytes": len(data), "sha256": sha256(data)} for name, data in sorted(files.items())]
    manifest = {
        "schemaVersion": 1,
        "status": "built-from-verified-local-inputs; not-browser-qualified",
        "frontend": "Misaki 0.9.4 ZHG2P(version=None), Kokoro v1.0 legacy route",
        "sourceClosurePath": args.closure.name,
        "sourceClosureSha256": sha256(args.closure.read_bytes()),
        "inputs": artifacts,
        "files": inventory,
        "bundle": {"path": args.out.name, "bytes": len(bundle), "sha256": sha256(bundle)},
    }
    atomic_write(args.out, bundle)
    atomic_write(args.manifest, (json.dumps(manifest, ensure_ascii=False, indent=2) + "\n").encode())
    print(json.dumps(manifest["bundle"], sort_keys=True))


if __name__ == "__main__":
    main()
