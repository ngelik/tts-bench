"""Browser NumPy audio path based on the Apache-2.0 luxtts-onnx reference."""

import wave

import numpy as np


def resample(signal, length):
    """Band-limited FFT interpolation at the requested sample count."""
    source_length = len(signal)
    if source_length == length:
        return signal
    size = min(source_length, length)
    spectrum = np.fft.rfft(signal)[:size // 2 + 1]
    if size % 2 == 0:
        spectrum[-1] *= 0.5 if source_length < length else 2
    return np.fft.irfft(spectrum, n=length) * (length / source_length)


def prompt_features(path):
    with wave.open(path, 'rb') as wav:
        if wav.getnchannels() != 1 or wav.getsampwidth() != 2:
            raise ValueError('Expected a mono, signed PCM16 reference')
        source_rate = wav.getframerate()
        source = np.frombuffer(wav.readframes(15 * source_rate), dtype='<i2')
    signal = resample(source.astype(np.float32) / 32768, round(len(source) * 24000 / source_rate))
    rms = float(np.sqrt(np.mean(signal ** 2)))
    if rms <= 0:
        raise ValueError('The reference prompt is silent')
    signal *= max(1, 0.01 / rms)

    nfft = 1024
    window = np.hanning(nfft + 1)[:-1]
    padded = np.pad(signal, nfft // 2)
    frames = np.lib.stride_tricks.sliding_window_view(padded, nfft)[::256]
    magnitude = np.abs(np.fft.rfft(frames * window, axis=-1))

    mel_max = 2595 * np.log10(1 + 12000 / 700)
    breaks = 700 * (10 ** (np.linspace(0, mel_max, 102) / 2595) - 1)
    freqs = np.fft.rfftfreq(nfft, d=1 / 24000)
    left = (freqs[:, None] - breaks[:-2]) / np.diff(breaks)[:-1]
    right = (breaks[2:] - freqs[:, None]) / np.diff(breaks)[1:]
    filters = np.maximum(0, np.minimum(left, right))
    return np.ascontiguousarray(0.1 * np.log(np.maximum(1e-7, magnitude @ filters)), dtype=np.float32), rms


def merge(audio_48k_bytes, audio_24k_bytes, prompt_rms):
    audio_48k = np.frombuffer(audio_48k_bytes, dtype=np.float32)
    audio_24k = np.frombuffer(audio_24k_bytes, dtype=np.float32)
    length = min(len(audio_48k), 2 * len(audio_24k))
    if not length:
        raise ValueError('Missing Vocos audio')
    upsampled = resample(audio_24k, 2 * len(audio_24k))
    freqs = np.fft.rfftfreq(length, d=1 / 48000)
    low_gain_sq = 1 / (1 + (freqs / 12000) ** 8)
    merged = np.fft.irfft(
        np.fft.rfft(upsampled[:length]) * np.sqrt(low_gain_sq)
        + np.fft.rfft(audio_48k[:length]) * np.sqrt(1 - low_gain_sq), n=length,
    )
    return (np.clip(merged, -1, 1) * min(1, prompt_rms / 0.01)).astype(np.float32)
