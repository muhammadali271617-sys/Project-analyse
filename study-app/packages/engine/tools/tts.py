"""Renders Audio Academy scripts to MP3 with free Microsoft Edge neural voices (edge-tts) and ffmpeg.

Usage: python tts.py <scripts dir> <out dir> <lang ru|en> [skip-file]
Writes <tid>-<lang>-learn.mp3, -revise.mp3, -test.mp3 and <tid>.<lang>.dur.json (durations in seconds).
Russian lessons: English terms (IAS 16, accruals, SOFP…) are voiced by a native English voice, the rest by the
Russian voice, so terms are pronounced the way the exam says them. English lessons use the English voice only.
Voices can be changed with RU_VOICE / EN_VOICE. Topics listed in skip-file (already published) are skipped.
After each topic $UPLOAD_CMD (if set) runs with {tid} and {lang} filled in. The free service limits request
rates, so clips are spaced out and repeated phrases are cached; if a topic fails, the run stops politely and
the next run continues. Mono 48 kbps keeps a 4-minute lesson around 1.4 MB.
"""
import asyncio, hashlib, json, os, re, subprocess, sys, tempfile
from pathlib import Path

import edge_tts

RU_VOICE = os.environ.get("RU_VOICE", "ru-RU-SvetlanaNeural")
EN_VOICE = os.environ.get("EN_VOICE", "en-GB-SoniaNeural")
tmp = Path(tempfile.mkdtemp())

# A run of Latin words, possibly with numbers between them: "IAS 16", "Statement of financial position", "IFRS 15".
# Short standard numbers stay with the term (IAS 16); amounts like 500,000 are read by the lesson's main voice.
LATIN = re.compile(r"[A-Za-z][A-Za-z0-9&'’/\-]*(?:\s+(?:[A-Za-z][A-Za-z0-9&'’/\-]*|\d{1,3}\b(?![,.]\d)))*")


def segments(text: str, lang: str):
    """[(voice, text)] — Russian text split so that English runs go to the English voice."""
    if lang != "ru":
        return [(EN_VOICE, text)]
    out, pos = [], 0
    for m in LATIN.finditer(text):
        if m.start() > pos:
            out.append((RU_VOICE, text[pos:m.start()]))
        out.append((EN_VOICE, m.group(0)))
        pos = m.end()
    if pos < len(text):
        out.append((RU_VOICE, text[pos:]))
    # Drop pieces with nothing to say; glue punctuation-only Russian bits to the previous piece.
    merged = []
    for v, t in out:
        if not re.search(r"[A-Za-zА-Яа-яЁё0-9]", t):
            if merged and t.strip():
                merged[-1] = (merged[-1][0], merged[-1][1] + t.strip())  # keep the pause the punctuation gives
            continue
        if merged and merged[-1][0] == v:
            merged[-1] = (v, merged[-1][1] + " " + t)
        else:
            merged.append((v, t.strip()))
    return merged


def silence(sec: float) -> Path:
    p = tmp / f"sil{sec}.mp3"
    if not p.exists():
        subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", str(sec), "-q:a", "9", str(p)], check=True)
    return p


async def tts(text: str, voice: str) -> Path:
    p = tmp / (hashlib.sha1(f"{voice}|{text}".encode()).hexdigest() + ".mp3")
    if p.exists():  # repeated terms are rendered once
        return p
    for attempt in range(8):  # the service throttles bursts; wait it out instead of stopping
        try:
            await asyncio.sleep(2.5)  # stay well under the service's request rate
            await edge_tts.Communicate(text, voice, rate="-5%").save(str(p))
            return p
        except Exception as e:
            wait = min(15 * 2 ** attempt, 600)
            print(f"retry in {wait}s: {type(e).__name__}", flush=True)
            await asyncio.sleep(wait)
    raise RuntimeError(f"TTS failed: {text[:40]}")


async def clip(text: str, lang: str) -> list:
    return [await tts(t, v) for v, t in segments(text, lang)]


def join(parts: list, dest: Path) -> float:
    lst = tmp / "list.txt"
    lst.write_text("".join(f"file '{p}'\n" for p in parts))
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-ac", "1", "-ar", "24000", "-b:a", "48k", str(dest)], check=True)
    dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(dest)], capture_output=True, text=True).stdout
    return round(float(dur or 0))


async def topic(s, lang: str, out: Path) -> dict:
    tid = s["tid"]
    entry = {}
    for mode in ("learn", "revise"):
        parts = []
        for text in s[mode]:
            parts += await clip(text, lang) + [silence(0.8)]
        entry[mode] = join(parts, out / f"{tid}-{lang}-{mode}.mp3")
    parts = await clip(s["test_intro"], lang) + [silence(1)]
    for qa in s["test"]:
        parts += await clip(qa["q"], lang) + [silence(7)] + await clip(qa["a"], lang) + [silence(1.5)]
    entry["test"] = join(parts, out / f"{tid}-{lang}-test.mp3")
    return entry


async def main():
    src, out, lang = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3]
    skip = set(Path(sys.argv[4]).read_text().split()) if len(sys.argv) > 4 else set()
    out.mkdir(parents=True, exist_ok=True)
    todo = [json.loads(f.read_text()) for f in sorted(src.glob("*.json"))]
    todo = [s for s in todo if f"{s['tid']}.{lang}" not in skip]
    # SHARD="i/n": this job voices every n-th remaining topic, so n jobs work side by side.
    i, n = map(int, os.environ.get("SHARD", "0/1").split("/"))
    for s in todo[i::n]:
        tid = s["tid"]
        try:
            entry = await topic(s, lang, out)
        except Exception as e:
            print(f"stopping at {tid}: {e}; the next run continues from here", flush=True)
            return
        (out / f"{tid}.{lang}.dur.json").write_text(json.dumps({tid: entry}))
        print(tid, lang, entry, flush=True)
        if os.environ.get("UPLOAD_CMD"):
            subprocess.run(os.environ["UPLOAD_CMD"].replace("{tid}", tid).replace("{lang}", lang), shell=True, check=True)


if __name__ == "__main__":
    asyncio.run(main())
