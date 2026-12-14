"""Generate narration audio and word timings for each scene in script.json.

Uses edge-tts (Microsoft neural voices). Output: out/audio/<id>.mp3 and <id>.json
with [{"t": start_seconds, "d": duration_seconds, "w": word}].
"""
import asyncio
import json
import pathlib
import sys

import edge_tts

VOICE = sys.argv[1] if len(sys.argv) > 1 else "en-IN-NeerjaExpressiveNeural"
RATE = "+5%"
ROOT = pathlib.Path(__file__).parent
OUT = ROOT / "out" / "audio"
OUT.mkdir(parents=True, exist_ok=True)


async def speak(scene):
    try:
        com = edge_tts.Communicate(scene["text"], VOICE, rate=RATE, boundary="WordBoundary")
    except TypeError:  # older edge-tts emits word boundaries by default
        com = edge_tts.Communicate(scene["text"], VOICE, rate=RATE)
    words = []
    with open(OUT / f"{scene['id']}.mp3", "wb") as f:
        async for chunk in com.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                # offsets are in 100-nanosecond units
                words.append({"t": chunk["offset"] / 1e7, "d": chunk["duration"] / 1e7, "w": chunk["text"]})
    (OUT / f"{scene['id']}.json").write_text(json.dumps(words, ensure_ascii=False), encoding="utf-8")
    print(scene["id"], len(words), "words", round(words[-1]["t"] + words[-1]["d"], 2) if words else 0, "s")


async def main():
    scenes = json.loads((ROOT / "script.json").read_text(encoding="utf-8"))
    for s in scenes:
        if not (OUT / f"{s['id']}.json").exists():
            await speak(s)


asyncio.run(main())
