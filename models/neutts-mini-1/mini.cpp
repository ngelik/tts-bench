#include <emscripten.h>
#include "neutts.h"

static neutts_model *model;
static neutts_voice *voice;
EM_JS(void, pcm, (const float *p, int n), {
    Module['receive'](HEAPF32.slice(p >>> 2, (p >>> 2) + n));
});

static int emit(const float *p, size_t n, void *) {
    if (n) pcm(p, n);
    return 1;
}

extern "C" {
EMSCRIPTEN_KEEPALIVE const char *init(const char *language, const char *transcript) {
    auto opts = neutts_options_default();
    opts.n_threads = 4;
    opts.data_dir = "/data";
    opts.neural_engine = NEUTTS_NEURAL_ENGINE_OFF;
    opts.telemetry = 0;
    if (neutts_model_open("/backbone.gguf", "/decoder.gguf", &opts, &model) != NEUTTS_OK)
        return neutts_last_error();
    if (!neutts_supports_language(model, language)) return "Language unavailable";
    if (neutts_voice_open(model, "/voice.mtv", transcript, language, &voice) != NEUTTS_OK)
        return neutts_last_error();
    return nullptr;
}

EMSCRIPTEN_KEEPALIVE const char *speak(const char *language, const char *text) {
    neutts_audio *audio = nullptr;
    auto status = neutts_synthesize_stream(model, voice, text, language, 42, emit, nullptr, &audio);
    if (status != NEUTTS_OK) return neutts_last_error();
    bool truncated = neutts_audio_cut_short(audio);
    neutts_audio_free(audio);
    return truncated ? "NeuTTS Mini reached the generation limit" : nullptr;
}
EMSCRIPTEN_KEEPALIVE void cleanup() {
    if (voice) neutts_voice_close(voice);
    if (model) neutts_model_close(model);
    voice = nullptr;
    model = nullptr;
}
}
