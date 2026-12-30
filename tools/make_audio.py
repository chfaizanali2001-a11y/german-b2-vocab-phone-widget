"""Makes audio/<word>.mp3 for each word in widget.js: the word with its article, a pause, then the sentence.

    pip install 'sherpa-onnx<2' lameenc numpy   (2.x has no German phonemizer built in)
    # unpack vits-piper-de_DE-thorsten-medium.tar.bz2 from the "tts-models" release of github.com/k2-fsa/sherpa-onnx
    python tools/make_audio.py <the unpacked folder> [only these words]
"""
import pathlib
import re
import sys

import lameenc
import numpy as np
import sherpa_onnx

ROOT = pathlib.Path(__file__).resolve().parent.parent
UMLAUTS = str.maketrans({"ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss"})


def words():
    text = (ROOT / "widget.js").read_text(encoding="utf-8")
    return re.findall(r'\["(\w+)", "([^"]+)", "[^"]+", "([^"]+)", "[^"]+", "[^"]+"\]', text)


def slug(word):  # the same as audioUrl in widget.js
    return word.lower().translate(UMLAUTS)


def main(model, only=()):
    model = pathlib.Path(model)
    vits = sherpa_onnx.OfflineTtsVitsModelConfig(
        model=str(next(model.glob("*.onnx"))), tokens=str(model / "tokens.txt"), data_dir=str(model / "espeak-ng-data"))
    tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=vits, num_threads=2)))

    def speak(text, speed):
        sound = tts.generate(text, sid=0, speed=speed)
        samples = np.array(sound.samples, dtype=np.float32)
        return samples * (0.85 / max(np.abs(samples).max(), 1e-6)), sound.sample_rate

    out = ROOT / "audio"
    out.mkdir(exist_ok=True)
    for kind, word, sentence in words():
        if only and word not in only:
            continue
        said = f"{kind} {word}." if kind in ("der", "die", "das") else f"{word}."
        first, rate = speak(said, 0.85)
        second, _ = speak(sentence, 0.9)
        gap = lambda s: np.zeros(int(rate * s), dtype=np.float32)
        pcm = (np.concatenate([gap(0.25), first, gap(0.6), second, gap(0.3)]) * 32767).astype(np.int16)
        encoder = lameenc.Encoder()
        encoder.set_bit_rate(64)
        encoder.set_in_sample_rate(rate)
        encoder.set_channels(1)
        encoder.set_quality(2)
        (out / f"{slug(word)}.mp3").write_bytes(bytes(encoder.encode(pcm.tobytes()) + encoder.flush()))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2:])
