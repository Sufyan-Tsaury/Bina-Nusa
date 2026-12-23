import asyncio
import os
import re
import edge_tts

VOICE = "id-ID-GadisNeural"
RATE = "-4%"
OUTPUT_DIR = "public/audio/materi"
DATA_FILE = "src/data/literasiNusantaraMateriData.ts"


async def generate_all():
    with open(DATA_FILE, "r", encoding="utf-8") as f:
        src = f.read()

    ids = re.findall(r"id:\s*'(nus-\d+)'", src)
    scripts = re.findall(r"audioScript:\s*\n?\s*'([^']+)'", src)

    os.makedirs(OUTPUT_DIR, exist_ok=True)
    for cid, text in zip(ids, scripts):
        out_path = os.path.join(OUTPUT_DIR, f"{cid}.mp3")
        comm = edge_tts.Communicate(text, VOICE, rate=RATE)
        await comm.save(out_path)
        print("OK:", out_path)


if __name__ == "__main__":
    asyncio.run(generate_all())
