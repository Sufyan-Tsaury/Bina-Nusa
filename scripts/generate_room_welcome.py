import asyncio
import os
import edge_tts

OUTPUT_DIR = "public/audio/ruang"
VOICE = "id-ID-GadisNeural"

ROOMS = {
    "teknologi": "Selamat datang di Ruang Teknologi. Mari berkarya dengan coding dan jaringan komputer.",
    "sains": "Selamat datang di Ruang Sains. Siap bereksperimen dan menemukan hal baru hari ini?",
    "matematika": "Selamat datang di Ruang Matematika. Mari pecahkan tantangan angka dan logika dengan seru.",
    "literasi-digital": "Selamat datang di Ruang Literasi Digital. Jadilah pengguna internet yang cerdas, aman, dan beretika.",
    "literasi-nusantara": "Selamat datang di Ruang Literasi Nusantara. Mari jelajahi kekayaan budaya, bahasa, dan sejarah Indonesia.",
}

async def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    for slug, text in ROOMS.items():
        output_path = os.path.join(OUTPUT_DIR, f"welcome-{slug}.mp3")
        print(f"Generating {output_path}...")
        communicate = edge_tts.Communicate(text, VOICE, rate="+0%", pitch="+0Hz")
        await communicate.save(output_path)
    print("Selesai! Semua audio sapaan ruangan sudah dibuat.")

if __name__ == "__main__":
    asyncio.run(main())
