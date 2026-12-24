# Bina Nusa

**Platform Edukasi Visual Interaktif & Literasi Kebangsaan untuk Pelajar Indonesia**

Bina Nusa adalah aplikasi web edukasi interaktif yang dirancang untuk membantu pelajar Indonesia memahami **Teknologi, Sains, Literasi Digital, Matematika, Literasi Nusantara, dan Literasi Hukum** melalui pendekatan ruang belajar visual 3D/2D, simulator praktik langsung di peramban, narasi audio mentor otomatis, serta **14 video pembelajaran Motion 3D & Motion 2D**.

Proyek ini dikembangkan untuk **IT Competition 2026 — Cabang Web Development** (HIMATIF, Politeknik Negeri Indramayu) dengan tema *"Empowering Innovation Through Technology"* dan subtema **Pendidikan dan Literasi**.

---

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Enam Ruang Belajar & Simulator](#enam-ruang-belajar--simulator)
- [Koleksi 14 Video Motion Pembelajaran](#koleksi-14-video-motion-pembelajaran)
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

- **Enam Ruang Belajar Visual Interaktif**: Setiap ruang menyajikan tampilan ruangan penuh layar dengan objek-objek klik interaktif menuju simulator praktik dan buku materi, lengkap dengan audio sambutan saat memasuki ruangan.
- **14 Video Motion 3D & 2D Pop-Up Layar Penuh**: Seluruh buku materi dilengkapi kartu pemicu video pembelajaran vertikal (9:16) berwatermark transparan Bina Nusa dengan narasi suara Indonesia dan subtitle karaoke. Klik **Tonton Video** membuka pemutar pop-up layar penuh (penuh di ponsel, besar terpusat di desktop) dan otomatis menjeda audio mentor (`bina-nusa-video-play`) agar suara tidak saling bertabrakan.
- **Narasi Audio Terintegrasi (`MentorAudioPlayer`)**: Setiap bab materi memiliki narasi suara otomatis (`id-ID-GadisNeural` melalui `edge-tts`) yang sinkron dengan tombol kendali suara global (`SoundToggleButton`).
- **Simulator Praktik Nyata di Peramban**: Pengguna tidak sekadar membaca teks, melainkan mempraktikkan langsung pengkodean web, jaringan TKJ, rangkaian listrik, mikroskop sel, simulasi sidang pengadilan, keamanan siber, geometri arsitektur, aljabar, hingga ekspedisi peta Indonesia berbasis OpenStreetMap.
- **Tata Letak Baca Konsisten & Responsif**: Seluruh buku materi menggunakan tata letak dua kolom dengan pencarian topik, navigasi daftar bab, diagram visual, kuis evaluasi, dan optimasi antarmuka desktop maupun seluler berpalet warna khas Bina Nusa (`#081236`, `#1D63ED`, `#1DB954`, `#F4F7FC`).
- **Penyimpanan Lokal Tanpa Login Ribet**: Identitas belajar dan progres aktivitas tersimpan aman di sisi klien (`localStorage`).

---

## Enam Ruang Belajar & Simulator

| Ruang Belajar | Rute | Buku Materi & Simulator Interaktif |
| --- | --- | --- |
| **Teknologi** | `/ruang/teknologi` | **Buku Materi** (HTML5, CSS3, JavaScript masing-masing 17 bab + Modul TKJ) + **2 Video Motion 2D**.<br/>**Simulator:** Monitor Coding Web interaktif (`/coding`) & Lab Jaringan TKJ (`/tkj`: Topologi, Crimping UTP T568B, Router MikroTik, Subnetting). |
| **Sains** | `/ruang/sains` | **Buku Materi** (Biologi Sel & Mikroskop + Listrik & Energi) + **2 Video Motion 2D**.<br/>**Simulator:** Lab Mikroskop 40x–400x (`/mikroskop`: Bakteri Prokariotik, Sel Tumbuhan Elodea, Sel Hewan Epitel, Protista Paramecium) & Lab Listrik (`/listrik`: Seri–Paralel, Hukum Ohm, Konduktor–Isolator, Energi Terbarukan). |
| **Literasi Digital** | `/ruang/literasi-digital` | **Buku Materi** (6 bab: 4 Pilar, Phishing & Akun, Anti-Hoaks SIFT, Jejak Digital & Netiket, Hak Cipta & TASL, Izin Aplikasi) + **2 Video Motion 2D**.<br/>**Simulator:** 6 Misi Interaktif (`/simulasi`: Detektif Hoaks, Radar Phishing, Benteng Sandi & Privasi, Jejak Digital, Cek Hak Cipta, Izin Aplikasi). |
| **Matematika** | `/ruang/matematika` | **Buku Materi** (Modul Aljabar 8 bab & Modul Geometri 8 bab + latihan evaluasi) + **2 Video Motion 2D**.<br/>**Simulator:** Arsitek & Geometri (Trapesium, Pythagoras, Tangki Balok), Labirin Aljabar (Brankas Persamaan & Timbangan PLSV), dan **Mode Ujian** (`/simulasi`). |
| **Literasi Nusantara** | `/ruang/literasi-nusantara` | **Buku Materi** (6 bab wilayah budaya: Sumatra, Jawa–Madura, Kalimantan, Sulawesi, Bali–Nusra, Maluku–Papua) + **2 Video Motion 2D**.<br/>**Simulator:** Peta Interaktif **OpenStreetMap / Carto** (`/ekspedisi`) dengan 6 halaman wilayah (`/ekspedisi/[wilayah]`) berisi beragam misi budaya lokal. |
| **Literasi Hukum** | `/ruang/literasi-hukum` | **Buku Materi** (KUHP Pidana, KUHPerdata, Trias Politica & Piramida Hierarki Peraturan, serta Tata Cara Persidangan lengkap dengan bagan visual) + **4 Video Motion 3D**.<br/>**Simulator:** Sidang Kasus KUHP (`/kuhp`), Sidang Kasus KUHPerdata (`/kuhper`), dan Simulasi Tata Cara Persidangan 3 Peran—Hakim, Jaksa, Terdakwa dengan ketukan palu interaktif (`/persidangan`). |

---

## Koleksi 14 Video Motion Pembelajaran

Seluruh file video sudah dikompresi khusus web (`720×1280`, 24 fps, H.264/AAC `+faststart`) di dalam `public/videos/`:

| Ruang Belajar | Gaya | Daftar Video |
| --- | --- | --- |
| **Literasi Hukum** | Motion 3D | `hukum/kuhp.mp4`, `hukum/kuhper.mp4`, `hukum/trias-hierarki.mp4`, `hukum/tata-cara-persidangan.mp4` |
| **Teknologi** | Motion 2D | `teknologi/web-dev.mp4`, `teknologi/tkj.mp4` |
| **Sains** | Motion 2D | `sains/listrik.mp4`, `sains/mikroskop.mp4` |
| **Matematika** | Motion 2D | `matematika/aljabar.mp4`, `matematika/geometri.mp4` |
| **Literasi Digital** | Motion 2D | `literasi-digital/keamanan.mp4`, `literasi-digital/etika.mp4` |
| **Literasi Nusantara** | Motion 2D | `literasi-nusantara/barat.mp4`, `literasi-nusantara/timur.mp4` |

---

## Teknologi yang Digunakan

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Library UI**: React 19 & TypeScript 5.7
- **Styling**: Tailwind CSS 4 (`@tailwindcss/postcss`)
- **Peta Interaktif**: [Leaflet](https://leafletjs.com/) + ubin peta OpenStreetMap / Carto (`NusantaraOsmMap.tsx`)
- **Ikon**: [Lucide React](https://lucide.dev/)
- **Audio Narasi (TTS)**: Python + [`edge-tts`](https://github.com/rany2/edge-tts) (`id-ID-GadisNeural`)
- **Penyimpanan**: Web Storage API (`localStorage`) — tanpa basis data eksternal maupun variabel `.env` wajib.

---

## Struktur Direktori

```text
bina-nusa/
├── public/
│   ├── Infografis_3_Langkah.webp          # Infografis panduan "Cara Belajar"
│   ├── logo-bina-nusa.webp                # Logo utama Bina Nusa
│   ├── audio/
│   │   ├── materi/                        # File MP3 narasi seluruh bab materi (6 ruang)
│   │   └── welcome/                       # Audio sambutan masuk tiap ruang belajar
│   ├── images/                            # Ilustrasi ruangan penuh layar & ikon objek 3D/2D
│   └── videos/                            # 14 video pembelajaran Motion 3D & Motion 2D
│       ├── hukum/
│       ├── teknologi/
│       ├── sains/
│       ├── matematika/
│       ├── literasi-digital/
│       └── literasi-nusantara/
├── scripts/
│   ├── generate_hukum_audio.py            # Generator audio materi Literasi Hukum
│   ├── generate_math_audio.py             # Generator audio materi Matematika
│   ├── generate_nusantara_audio.py        # Generator audio materi Literasi Nusantara
│   └── generate_room_welcome.py           # Generator audio sambutan masuk ruangan
├── src/
│   ├── app/
│   │   ├── page.tsx                       # Halaman beranda
│   │   └── ruang/
│   │       ├── [slug]/page.tsx            # Tampilan ruangan visual interaktif penuh layar
│   │       ├── teknologi/                 # coding/, tkj/, materi/
│   │       ├── sains/                     # mikroskop/, listrik/, materi/
│   │       ├── literasi-digital/          # simulasi/, materi/
│   │       ├── matematika/                # simulasi/, materi/
│   │       ├── literasi-nusantara/        # ekspedisi/, ekspedisi/[wilayah]/, materi/
│   │       └── literasi-hukum/            # kuhp/, kuhper/, persidangan/, materi/
│   ├── components/
│   │   ├── CourtroomStage.tsx             # Panggung visual sidang interaktif
│   │   ├── MentorAudioPlayer.tsx          # Pemutar audio mentor otomatis & jeda saat video aktif
│   │   ├── NusantaraOsmMap.tsx            # Peta Leaflet OpenStreetMap 6 wilayah Nusantara
│   │   ├── RoomMenuGrid.tsx               # Navigasi 6 ruang belajar
│   │   └── SoundToggleButton.tsx          # Kendali suara global
│   ├── data/                              # Dataset materi & simulasi seluruh 6 ruang
│   └── lib/
│       ├── soundEngine.ts                 # Efek suara interaksi (klik, tab, ketuk palu, dll.)
│       └── storage.ts                     # Manajemen identitas & progres lokal
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Persyaratan Sistem

- **Node.js**: versi `18.18.0` atau lebih baru (direkomendasikan Node.js `20 LTS` / `22 LTS`).
- **npm**: sudah termasuk bersama instalasi Node.js.
- **Python 3.10+** *(opsional)*: hanya diperlukan jika ingin membuat ulang file audio MP3 narasi dari skrip di folder `scripts/`.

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

> **Catatan Audio Otomatis**: Beberapa peramban membatasi pemutaran audio otomatis sebelum ada interaksi pertama. Klik satu kali di halaman agar `MentorAudioPlayer` aktif. Saat tombol **Tonton Video** ditekan, narasi audio otomatis dijeda agar tidak beradu dengan suara video.

---

## Membuat Ulang Aset Audio Narasi (Opsional)

Seluruh file audio MP3 sudah tersedia di dalam `public/audio/`. Jika Anda ingin memperbarui naskah audio:

```bash
python -m pip install edge-tts
python scripts/generate_hukum_audio.py
python scripts/generate_math_audio.py
python scripts/generate_nusantara_audio.py
python scripts/generate_room_welcome.py
```

Pastikan koneksi internet aktif karena `edge-tts` memproses sintesis suara secara daring.

---

## Build Produksi

Sebelum deploy atau pengumpulan karya, pastikan pemeriksaan tipe dan build berjalan bersih:

```bash
npx tsc --noEmit
npm run build
npm run start
```

---

## Penyimpanan Data

Bina Nusa berjalan sepenuhnya di sisi klien (*client-side*) menggunakan `localStorage` tanpa memerlukan konfigurasi `.env` atau basis data eksternal:
- **Identitas Pengguna**: tersimpan pada kunci `bina_nusa_identity_v1`.
- **Progres Aktivitas**: dikelola per ruang belajar melalui helper pada `src/lib/storage.ts`.

---

## Lisensi & Orisinalitas

Karya ini disusun secara orisinal untuk keperluan **IT Competition 2026 — Cabang Web Development** (HIMATIF Politeknik Negeri Indramayu). Seluruh pustaka pihak ketiga (Next.js, React, Tailwind CSS, Leaflet, Lucide React, dan `edge-tts`) digunakan sesuai lisensi masing-masing.
