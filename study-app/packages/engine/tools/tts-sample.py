"""Voice samples for choosing the Audio Academy voices: python tts-sample.py <ru scripts> <en scripts> <out dir> <tid>"""
import asyncio, os, sys
from pathlib import Path
import json

sys.path.insert(0, os.path.dirname(__file__))
import tts  # noqa: E402

VARIANTS = [
    ("1-ru-svetlana-sonia", "ru", "ru-RU-SvetlanaNeural", "en-GB-SoniaNeural"),
    ("2-ru-dmitry-ryan", "ru", "ru-RU-DmitryNeural", "en-GB-RyanNeural"),
    ("3-ru-svetlana-only-old", "ru-old", "ru-RU-SvetlanaNeural", "ru-RU-SvetlanaNeural"),
    ("4-en-sonia", "en", None, "en-GB-SoniaNeural"),
    ("5-en-ryan", "en", None, "en-GB-RyanNeural"),
]


async def main():
    ru, en, out, tid = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3]), sys.argv[4]
    out.mkdir(parents=True, exist_ok=True)
    texts = {"ru": json.loads((ru / f"{tid}.json").read_text()), "en": json.loads((en / f"{tid}.json").read_text())}
    for name, lang, rv, ev in VARIANTS:
        tts.RU_VOICE, tts.EN_VOICE = rv or tts.RU_VOICE, ev
        src = texts["en" if lang == "en" else "ru"]
        parts = []
        for text in src["learn"][:2]:
            if lang == "ru-old":
                parts += [await tts.tts(text, rv)]
            else:
                parts += await tts.clip(text, lang)
            parts.append(tts.silence(0.8))
        print(name, tts.join(parts, out / f"sample-{name}.mp3"), flush=True)


asyncio.run(main())
