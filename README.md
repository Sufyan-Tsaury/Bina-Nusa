# Bina Nusa

**Platform Edukasi Visual Interaktif & Literasi Kebangsaan untuk Pelajar SMP–SMA**

Bina Nusa adalah aplikasi web edukasi yang dirancang untuk membantu pelajar Indonesia memahami konsep teknologi, sains, literasi digital, matematika, serta literasi Nusantara melalui pengalaman visual interaktif yang terstruktur dan mudah dipahami.

Proyek ini dikembangkan untuk mengikuti **IT Competition 2026 - Cabang Web Development** (HIMATIF, Politeknik Negeri Indramayu) dengan tema *"Empowering Innovation Through Technology"* dan subtema **Pendidikan dan Literasi**.

---

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Lima Ruang Belajar](#lima-ruang-belajar)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Struktur Direktori](#struktur-direktori)
- [Persyaratan Sistem](#persyaratan-sistem)
- [Instalasi & Menjalankan Lokal](#instalasi--menjalankan-lokal)
- [Membuat Ulang Aset Audio Narasi (Opsional)](#membuat-ulang-aset-audio-narasi-opsional)
- [Build Produksi](#build-produksi)
- [Penyimpanan Data](#penyimpanan-data)
- [Lisensi & Orisinalitas](#lisensi--orisinalitas)

---

## Fitur Utama

- **Fokus Identitas & Bebas Gamifikasi Berlebihan**: Dirancang tanpa sistem XP, lencana, streak, atau sertifikat agar pelajar dapat berfokus pada pemahaman materi dan refleksi belajar. Progres dicatat secara objektif per bab dan aktivitas.
- **Narasi Audio Terintegrasi (`MentorAudioPlayer`)**: Setiap bab materi didukung pemutaran narasi suara berbahasa Indonesia otomatis (`id-ID-GadisNeural` melalui `edge-tts`) yang sinkron dengan tombol kendali suara global (`SoundToggleButton`).
- **Tata Letak Baca Dua Kolom yang Konsisten**: Modul pembelajaran dilengkapi pencarian topik, navigasi daftar bab bernomor, kartu eksplorasi, glosarium ringkas, evaluasi pemahaman pilihan ganda, serta refleksi singkat.
- **Formulir Identitas Lokal**: Pengguna dapat mengisi dan memperbarui identitas belajar langsung dari peramban (tersimpan di `localStorage` dengan kunci `bina_nusa_identity_v1`).
- **Infografis Panduan Visual**: Bagian *Cara Belajar* di halaman beranda menampilkan infografis statis 3 langkah (`Infografis_3_Langkah.webp`) yang responsif dan ringan.
- **Desain Responsif**: Antarmuka dioptimalkan untuk layar desktop maupun perangkat seluler dengan palet warna utama biru tua (`#0B1741` / `#081236`) dan hijau (`#1DB954`).

---

## Lima Ruang Belajar

| Ruang Belajar | Rute | Deskripsi Singkat |
| --- | --- | --- |
| **Teknologi** | `/ruang/teknologi` | Materi HTML, CSS, JavaScript, serta dasar jaringan/TKJ dengan lab interaktif dan audio narasi. |
| **Sains** | `/ruang/sains` | Konsep Biologi dan Listrik dasar lengkap dengan simulasi visual dan audio materi. |
| **Literasi Digital** | `/ruang/literasi-digital` | 6 bab mencakup empat pilar literasi digital, keamanan akun, verifikasi informasi, etika daring, hak cipta, dan privasi perangkat. |
| **Matematika** | `/ruang/matematika` | Modul Aljabar dan Geometri (masing-masing 8 bab) dengan penjelasan audio terstruktur. |
| **Literasi Nusantara** | `/ruang/literasi-nusantara` | 8 bab interaktif (`nus-01` s.d. `nus-08`) meliputi Geografi & Jalur Rempah, Bahasa & Aksara Daerah, Kearifan Lokal, Seni & Kuliner, Kerajaan Hindu-Buddha, Kesultanan Maritim, Pergerakan Nasional & Sumpah Pemuda, serta Bhinneka Tunggal Ika. |

---

## Teknologi yang Digunakan

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Bahasa**: TypeScript & React
- **Styling**: Tailwind CSS
- **Ikon**: [Lucide React](https://lucide.dev/)
- **Audio Narasi (TTS)**: Python + [`edge-tts`](https://github.com/rany2/edge-tts) (`id-ID-GadisNeural`, `rate="-4%"`)
- **Penyimpanan**: Web Storage API (`localStorage`) — tidak memerlukan basis data eksternal untuk menjalankan aplikasi.

---

## Struktur Direktori

```text
bina-nusa/
├── public/
│   ├── Infografis_3_Langkah.webp      # Infografis bagian "Cara Belajar" di beranda
│   ├── logo-bina-nusa.webp            # Logo utama aplikasi
│   └── audio/
│       └── materi/                    # File MP3 narasi (css, html, js, dig, tkj, sains, matematika, nus-01..nus-08)
├── scripts/
│   ├── generate_math_audio.py         # Skrip generator audio modul Matematika
│   └── generate_nusantara_audio.py    # Skrip generator audio 8 bab Literasi Nusantara
├── src/
│   ├── app/
│   │   ├── page.tsx                   # Halaman beranda
│   │   └── ruang/
│   │       ├── literasi-digital/
│   │       ├── literasi-nusantara/
│   │       │   ├── ekspedisi/
│   │       │   └── materi/page.tsx    # Halaman 8 bab interaktif Literasi Nusantara
│   │       ├── matematika/
│   │       ├── sains/
│   │       └── teknologi/
│   ├── components/
│   │   ├── BookReaderDrawer.tsx
│   │   ├── HowItWorksSection.tsx      # Menampilkan Infografis_3_Langkah.webp
│   │   ├── MentorAudioPlayer.tsx      # Pemutar audio otomatis sinkron mute state
│   │   └── SoundToggleButton.tsx      # Tombol kendali suara global
│   ├── data/
│   │   ├── literasiDigitalMateriData.ts
│   │   └── literasiNusantaraMateriData.ts
│   └── lib/
│       ├── soundEngine.ts
│       └── storage.ts                 # Manajemen progres & identitas lokal
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Persyaratan Sistem

- **Node.js**: versi `18.18.0` atau lebih baru (direkomendasikan Node.js `20 LTS` / `22 LTS`).
- **npm**: sudah termasuk bersama instalasi Node.js.
- **Python 3.10+** *(opsional)*: hanya diperlukan jika Anda ingin membuat ulang file audio MP3 dari naskah.

---

## Instalasi & Menjalankan Lokal

1. **Clone repositori**
   ```bash
   git clone <URL_REPOSITORI_GITHUB_ANDA>
   cd bina-nusa
   ```

2. **Pasang dependensi**
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan**
   ```bash
   npm run dev
   ```

4. **Buka di peramban**
   Akses `http://localhost:3000`.

> **Catatan Audio Otomatis**: Beberapa peramban memblokir pemutaran audio otomatis sebelum ada interaksi pengguna pertama. Cukup klik satu kali di area halaman agar `MentorAudioPlayer` aktif.

---

## Membuat Ulang Aset Audio Narasi (Opsional)

Seluruh file audio MP3 sudah tersedia di dalam `public/audio/materi/`. Jika Anda ingin memperbarui naskah atau membuat ulang audio **Literasi Nusantara** (`nus-01.mp3` s.d. `nus-08.mp3`):

```bash
python -m pip install edge-tts
python scripts/generate_nusantara_audio.py
```

Pastikan koneksi internet aktif karena `edge-tts` memproses sintesis suara secara daring.

---

## Build Produksi

Sebelum melakukan deploy atau pengumpulan karya, pastikan tidak ada kesalahan tipe maupun build:

```bash
npx tsc --noEmit
npm run build
npm run start
```

---

## Penyimpanan Data

Bina Nusa berjalan sepenuhnya di sisi klien (*client-side*) menggunakan `localStorage` tanpa memerlukan konfigurasi `.env` atau basis data eksternal:
- **Identitas Pengguna**: disimpan pada kunci `bina_nusa_identity_v1`.
- **Progres Aktivitas**: disimpan per ruang belajar melalui helper pada `src/lib/storage.ts`.

---

## Lisensi & Orisinalitas

Karya ini disusun secara orisinal untuk keperluan **IT Competition 2026 - Cabang Web Development**. Seluruh library pihak ketiga (Next.js, React, Tailwind CSS, Lucide React, dan `edge-tts`) digunakan sesuai dengan lisensi masing-masing.