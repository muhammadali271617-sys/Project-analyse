"""Renders Audio Academy scripts to MP3 with free Microsoft Edge neural voices (edge-tts) and ffmpeg.

Usage: python tts.py <scripts dir> <out dir>
Writes <tid>-learn.mp3, <tid>-revise.mp3, <tid>-test.mp3 and manifest.json (durations in seconds).
Mono 48 kbps keeps a 4-minute lesson around 1.4 MB.
"""
import asyncio, json, subprocess, sys, tempfile
from pathlib import Path

import edge_tts

VOICE = "ru-RU-SvetlanaNeural"
src, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
tmp = Path(tempfile.mkdtemp())


def silence(sec: float) -> Path:
    p = tmp / f"sil{sec}.mp3"
    if not p.exists():
        subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", str(sec), "-q:a", "9", str(p)], check=True)
    return p


async def clip(text: str, name: str) -> Path:
    p = tmp / f"{name}.mp3"
    for attempt in range(4):
        try:
            await edge_tts.Communicate(text, VOICE, rate="-5%").save(str(p))
            return p
        except Exception as e:  # rate limit or network hiccup
            print(f"retry {name}: {type(e).__name__}: {e}", flush=True)
            await asyncio.sleep(3 * (attempt + 1))
    raise RuntimeError(f"TTS failed for {name}")


def join(parts: list, dest: Path) -> float:
    lst = tmp / "list.txt"
    lst.write_text("".join(f"file '{p}'\n" for p in parts))
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-ac", "1", "-ar", "24000", "-b:a", "48k", str(dest)], check=True)
    dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(dest)], capture_output=True, text=True).stdout
    return round(float(dur or 0))


async def main():
    manifest = {}
    for f in sorted(src.glob("*.json")):
        s = json.loads(f.read_text())
        tid = s["tid"]
        entry = {}
        for mode in ("learn", "revise"):
            parts = []
            for i, text in enumerate(s[mode]):
                parts += [await clip(text, f"{tid}-{mode}-{i}"), silence(0.8)]
            entry[mode] = join(parts, out / f"{tid}-{mode}.mp3")
        parts = [await clip(f"Режим проверки. Тема {s['name']}. После каждого вопроса будет пауза, чтобы вы ответили про себя.", f"{tid}-test-intro"), silence(1)]
        for i, qa in enumerate(s["test"]):
            parts += [await clip(qa["q"], f"{tid}-tq{i}"), silence(7), await clip(qa["a"], f"{tid}-ta{i}"), silence(1.5)]
        entry["test"] = join(parts, out / f"{tid}-test.mp3")
        manifest[tid] = entry
        print(tid, entry, flush=True)
    (out / "manifest.json").write_text(json.dumps({"version": 1, "voice": VOICE, "topics": manifest}))


asyncio.run(main())
