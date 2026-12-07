// Single-thread browser transport for the pinned RL10x m22 C++ release.
#include <algorithm>
#include <cmath>
#include <functional>
#include <memory>
#include <stdexcept>
#include <string>
#include <vector>
#include <emscripten/emscripten.h>

#include "espeak.h"
#include "m22_frontend.h"
#include "tts.h"

std::vector<std::string> Espeak::raw(const std::string&, const std::string&) {
    throw std::runtime_error("The benchmark profile supports the native Hindi frontend only");
}

namespace {
std::unique_ptr<TtsModel> model;
std::unique_ptr<M22Frontend> frontend;
std::vector<float> pcm;
std::string error;
int voice;
int style;

std::vector<float> speak(const std::string& text, bool audit) {
    std::vector<float> result;
    int utterances = 0;
    const int limit = model->max_tokens() - 12;
    std::function<void(const std::string&)> read = [&](const std::string& piece) {
        const auto phones = frontend->phonemize(piece, "hi");
        if (!phones.unknown.empty())
            throw std::runtime_error("Unknown m22 phoneme: " + phones.unknown.front());
        if (int(phones.ids.size()) <= limit) {
            if (audit) {
                ++utterances;
                return;
            }
            try {
                TtsOptions options;
                options.voice = voice;
                options.style = style;
                options.langs = phones.langs.data();
                options.seed = utterances;
                const auto wave = model->synthesize(phones.ids, phones.stress, options);
                if (wave.empty()) throw std::runtime_error("Tiny Voca Indic returned no audio");
                result.insert(result.end(), wave.begin(), wave.end());
                ++utterances;
                return;
            } catch (const UtteranceTooLong&) {
                // The release retries with shorter text when predicted frames exceed the limit.
            }
        }
        const auto parts = m22_shorter(piece);
        if (parts.empty()) throw std::runtime_error("An utterance exceeds the token or frame limit");
        for (const auto& part : parts) read(part);
    };
    for (const auto& sentence : m22_sentences(m22_finished(text))) read(sentence);
    if (!utterances) throw std::runtime_error("Nothing to pronounce");
    if (audit) return {};
    float peak = 0;
    for (float sample : result) {
        if (!std::isfinite(sample)) throw std::runtime_error("Nonfinite Tiny Voca Indic audio");
        peak = std::max(peak, std::fabs(sample));
    }
    if (peak > 0.99f) for (float& sample : result) sample *= 0.99f / peak;
    return result;
}
}

extern "C" {
EMSCRIPTEN_KEEPALIVE int indic_load(const char* path) {
    try {
        auto candidate = TtsModel::load(path, 1);
        if (!candidate->multilingual() || !candidate->quantized() ||
            candidate->meta_string("frontend") != "m22" ||
            candidate->meta_string("frontend_fingerprint") != M22Frontend::fingerprint())
            throw std::runtime_error("Expected the released Q8 multilingual m22 checkpoint");
        const auto& voices = candidate->voices();
        const auto& styles = candidate->styles();
        const auto v = std::find(voices.begin(), voices.end(), "hi_f");
        const auto s = std::find(styles.begin(), styles.end(), "neutral");
        if (v == voices.end() || s == styles.end()) throw std::runtime_error("Missing Hindi neutral voice");
        voice = v - voices.begin();
        style = s - styles.begin();
        frontend = std::make_unique<M22Frontend>(nullptr, candidate->symbols(), candidate->languages());
        model = std::move(candidate);
        return model->sample_rate();
    } catch (const std::exception& failure) {
        error = failure.what();
        return 0;
    }
}

EMSCRIPTEN_KEEPALIVE int indic_run(const char* text, int audit) {
    try {
        if (!model) throw std::runtime_error("Tiny Voca Indic model is not loaded");
        pcm = speak(text, audit != 0);
        return audit ? 1 : pcm.size();
    } catch (const std::exception& failure) {
        pcm.clear();
        error = failure.what();
        return 0;
    }
}

EMSCRIPTEN_KEEPALIVE const float* indic_pcm() { return pcm.data(); }
EMSCRIPTEN_KEEPALIVE const char* indic_error() { return error.c_str(); }
}
