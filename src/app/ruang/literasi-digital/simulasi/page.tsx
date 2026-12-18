'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Search,
  MailWarning,
  Lock,
  MessageSquareWarning,
  Copyright,
  Smartphone,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Clock,
  Share2,
  EyeOff,
  Sparkles,
  Award,
  Link2,
  Calendar,
  PenLine,
  MessageCircle,
  Mail,
  Lightbulb,
  Monitor,
} from 'lucide-react';
import { completeRoomActivity } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

type MissionId =
  | 'hoaks'
  | 'phishing'
  | 'privasi'
  | 'jejak'
  | 'hak-cipta'
  | 'izin-app';

const MISSIONS: { id: MissionId; label: string; short: string; icon: React.ReactNode }[] = [
  { id: 'hoaks', label: '1. Detektif Hoaks', short: 'Hoaks', icon: <Search className="w-3.5 h-3.5" /> },
  { id: 'phishing', label: '2. Radar Phishing', short: 'Phishing', icon: <MailWarning className="w-3.5 h-3.5" /> },
  { id: 'privasi', label: '3. Benteng Privasi', short: 'Privasi', icon: <Lock className="w-3.5 h-3.5" /> },
  { id: 'jejak', label: '4. Jejak Digital', short: 'Netiket', icon: <MessageSquareWarning className="w-3.5 h-3.5" /> },
  { id: 'hak-cipta', label: '5. Hak Cipta', short: 'Lisensi', icon: <Copyright className="w-3.5 h-3.5" /> },
  { id: 'izin-app', label: '6. Izin Aplikasi', short: 'Izin App', icon: <Smartphone className="w-3.5 h-3.5" /> },
];

/* =========================================================
   DATA MISI 1: DETEKTIF HOAKS (7 Kasus)
========================================================= */
interface HoaxCase {
  id: string;
  sender: string;
  groupName: string;
  time: string;
  headline: string;
  body: string;
  domain: string;
  dateTag: string;
  authorTag: string;
  isHoax: boolean;
  suspiciousTarget: 'domain' | 'dateTag' | 'authorTag';
  clueHint: string;
  explanation: string;
}

const HOAX_CASES: HoaxCase[] = [
  {
    id: 'h1',
    sender: 'Om Budi',
    groupName: 'Keluarga Besar Nusantara',
    time: '08:14',
    headline: 'BAGI-BAGI KUOTA 50GB GRATIS UNTUK PELAJAR & MAHASISWA!!',
    body: 'Buruan klik sebelum kuota habis malam ini! Cukup isi data diri dan nomor WA aktif di tautan resmi di bawah ini:',
    domain: 'http://bantuan-kuota-gratis2026.blogspot.xyz/klaim',
    dateTag: 'Dipublikasikan: 17 Des 2026',
    authorTag: 'Penulis: Tidak disebutkan',
    isHoax: true,
    suspiciousTarget: 'domain',
    clueHint: 'Klik elemen yang paling mencurigakan pada pesan di atas (cek alamat situs/domainnya)!',
    explanation:
      'Program resmi pemerintah atau operator tidak pernah memakai domain gratisan (.blogspot.xyz). Ini jebakan pencurian data pribadi.',
  },
  {
    id: 'h2',
    sender: 'Tante Sari',
    groupName: 'Keluarga Besar Nusantara',
    time: '09:02',
    headline: 'BREAKING: Jembatan Utama Jalur Pantura Ambruk Pagi Ini!',
    body: 'Hati-hati yang mau lewat jalur utara hari ini, jalanan lumpuh total. Tolong sebarkan ke semua grup!',
    domain: 'https://kabar-cepat-viral.com/pantura',
    dateTag: 'Tanggal Foto Asli: 12 Januari 2019',
    authorTag: 'Redaksi Lapangan',
    isHoax: true,
    suspiciousTarget: 'dateTag',
    clueHint: 'Periksa metadata/tanggal artikel atau foto yang terlampir!',
    explanation:
      'Hoaks daur ulang! Foto dan artikel tersebut berasal dari kejadian tahun 2019 yang disebarkan ulang seolah-olah terjadi hari ini.',
  },
  {
    id: 'h3',
    sender: 'Pak RT',
    groupName: 'Info Warga RW 04',
    time: '10:30',
    headline: 'Jadwal Pemeliharaan Jaringan Listrik Wilayah Kecamatan',
    body: 'Pemberitahuan resmi pemeliharaan gardu distribusi pada Minggu pukul 09.00–12.00 WIB. Cek jadwal lengkap di portal resmi:',
    domain: 'https://portal.pln.co.id/info-pemeliharaan',
    dateTag: 'Dipublikasikan: 17 Des 2026',
    authorTag: 'Humas Distribusi Resmi',
    isHoax: false,
    suspiciousTarget: 'domain',
    clueHint: 'Periksa keaslian domain (.co.id) dan kelengkapan informasi pengirim.',
    explanation:
      'Informasi ini valid! Domain menggunakan situs resmi terverifikasi (.co.id), tanggal relevan, dan sumbernya jelas.',
  },
  {
    id: 'h4',
    sender: 'Bunda Rina',
    groupName: 'Wali Murid Kelas 9',
    time: '12:45',
    headline: 'REBUSAN DAUN X SEMBUHKAN SEMUA PENYAKIT DALAM 24 JAM!',
    body: 'Dokter mana pun tidak mau membocorkan rahasia ini! Sebarkan ke 10 grup agar semua keluarga sehat tanpa obat rumah sakit.',
    domain: 'https://infosehat-ajaib.info/rebusan-daun',
    dateTag: 'Dipublikasikan: 18 Des 2026',
    authorTag: 'Penulis: "Admin Anonim" (tanpa riset medis)',
    isHoax: true,
    suspiciousTarget: 'authorTag',
    clueHint: 'Cek kredibilitas penulis atau sumber medis yang tercantum!',
    explanation:
      'Klaim kesehatan tanpa dasar ilmiah dan penulis anonim sangat berbahaya. Selalu rujuk ke dokter atau situs resmi Kementerian Kesehatan.',
  },
  {
    id: 'h5',
    sender: 'Dimas',
    groupName: 'Komunitas Pelajar',
    time: '14:10',
    headline: 'SELURUH SEKOLAH DILIBURKAN 2 MINGGU MULAI BESOK KARENA GEMPA!',
    body: 'Surat edaran sudah keluar, langsung cek daftar sekolahnya lewat link di bawah ini ya guys!',
    domain: 'http://info-libur-sekolah-resmi.tk/daftar',
    dateTag: 'Dipublikasikan: 18 Des 2026',
    authorTag: 'Anonim',
    isHoax: true,
    suspiciousTarget: 'domain',
    clueHint: 'Periksa domain tautan pengumuman pemerintah!',
    explanation:
      'Pengumuman resmi dinas pendidikan selalu memakai domain pemerintah (.go.id), bukan domain gratisan seperti .tk.',
  },
  {
    id: 'h6',
    sender: 'Admin Sekolah',
    groupName: 'Pengumuman Siswa',
    time: '15:00',
    headline: 'Peringatan Dini Cuaca Ekstrem & Hujan Lebat Wilayah Jawa Barat',
    body: 'Harap berhati-hati saat pulang sekolah sore ini. Informasi prakiraan cuaca resmi dapat dipantau langsung di:',
    domain: 'https://www.bmkg.go.id/cuaca/prakiraan-cuaca',
    dateTag: 'Dipublikasikan: 18 Des 2026',
    authorTag: 'BMKG Pusat',
    isHoax: false,
    suspiciousTarget: 'domain',
    clueHint: 'Periksa keaslian domain resmi pemerintah (.go.id).',
    explanation:
      'Valid! Informasi cuaca bersumber dari lembaga resmi BMKG dengan domain .go.id yang aman dan terverifikasi.',
  },
  {
    id: 'h7',
    sender: 'Ibu Yanti',
    groupName: 'Grup Arisan RT',
    time: '18:22',
    headline: 'WASPADA! VIDEO PENCULIKAN ANAK DI DEPAN PASAR BARU BARUSAN!',
    body: 'Tadi sore kejadiannya, tolong jaga anak-anak jangan keluar rumah dulu. Viralkan biar cepat ketangkap!',
    domain: 'https://berita-heboh-malam.xyz/penculikan',
    dateTag: 'Video Asli Diunggah: 04 Mei 2021 (di luar negeri)',
    authorTag: 'Sumber: Grup Tetangga',
    isHoax: true,
    suspiciousTarget: 'dateTag',
    clueHint: 'Cek asal dan tanggal asli video yang beredar!',
    explanation:
      'Hoaks daur ulang yang memicu kepanikan warga. Video lama dari luar negeri sering diberi narasi palsu agar terlihat baru terjadi di sekitar kita.',
  },
];

/* =========================================================
   DATA MISI 2: RADAR PHISHING (7 Pesan)
========================================================= */
interface PhishingItem {
  id: string;
  channel: 'WA' | 'EMAIL';
  senderName: string;
  senderAddress: string;
  subject: string;
  message: string;
  ctaLabel: string;
  hoverUrl: string;
  isScam: boolean;
  redFlags: string[];
  explanation: string;
}

const PHISHING_ITEMS: PhishingItem[] = [
  {
    id: 'p1',
    channel: 'WA',
    senderName: 'Kurir Ekspres (Tidak Dikenal)',
    senderAddress: '+62 812-9900-XXXX',
    subject: 'Paket Anda Tertahan di Gudang!',
    message:
      'Halo kak, paket atas nama Anda gagal dikirim karena alamat kurang jelas. Segera cek resi & foto paket dengan mengunduh lampiran berikut dalam 1 jam sebelum dikembalikan!',
    ctaLabel: 'Lihat_Foto_Paket.apk (1.8 MB)',
    hoverUrl: 'file://storage/emulated/0/Download/Lihat_Foto_Paket.apk',
    isScam: true,
    redFlags: ['File berekstensi .apk (bukan gambar/web resmi)', 'Mendesak korban bertindak terburu-buru (urgency 1 jam)'],
    explanation:
      'Jangan pernah menginstal file .apk dari chat! File .apk berbahaya dapat mencuri SMS OTP m-banking dan mengambil alih akun Anda.',
  },
  {
    id: 'p2',
    channel: 'EMAIL',
    senderName: 'Tim Keamanan Bank Nasional',
    senderAddress: 'admin-security@banknasional-gmai1.com',
    subject: '[PENTING] Akun Anda Akan Diblokir Permanen Hari Ini!',
    message:
      'Terdeteksi login mencurigakan. Klik tombol verifikasi sekarang untuk memasukkan PIN dan kode OTP agar saldo Anda tidak dibekukan.',
    ctaLabel: 'Verifikasi Akun Sekarang',
    hoverUrl: 'http://verifikasi-bank-aman.xyz/login-pin',
    isScam: true,
    redFlags: ['Alamat email palsu (gmai1.com pakai angka 1)', 'URL tujuan memakai domain .xyz', 'Meminta PIN dan kode OTP'],
    explanation:
      'Pihak bank resmi tidak pernah meminta PIN/OTP lewat tautan email, dan alamat pengirim menggunakan typo (gmai1.com).',
  },
  {
    id: 'p3',
    channel: 'EMAIL',
    senderName: 'Perpustakaan Digital Kampus',
    senderAddress: 'noreply@perpus.kampus.ac.id',
    subject: 'Konfirmasi Peminjaman Buku Digital Berhasil',
    message:
      'Peminjaman e-book "Etika & Keamanan Siber" telah aktif selama 7 hari. Anda dapat membacanya langsung melalui dasbor akun Anda.',
    ctaLabel: 'Buka Dasbor Perpustakaan',
    hoverUrl: 'https://perpus.kampus.ac.id/koleksi-saya',
    isScam: false,
    redFlags: [],
    explanation:
      'Aman! Domain pengirim dan URL tujuan konsisten menggunakan domain akademik resmi (.ac.id) dengan HTTPS serta tidak meminta data rahasia.',
  },
  {
    id: 'p4',
    channel: 'WA',
    senderName: 'Nomor Tidak Dikenal',
    senderAddress: '+62 857-4411-XXXX',
    subject: 'Undangan Pernikahan Digital',
    message:
      'Assalamualaikum, kami mengundang kehadiran Bapak/Ibu di acara pernikahan kami. Silakan buka undangan lengkapnya di file terlampir ya.',
    ctaLabel: 'Surat_Undangan_Resmi.apk (2.4 MB)',
    hoverUrl: 'file://storage/emulated/0/Download/Surat_Undangan_Resmi.apk',
    isScam: true,
    redFlags: ['Undangan pernikahan asli berupa link web atau PDF/gambar, bukan file .apk', 'Pengirim tidak dikenal'],
    explanation:
      'Modus penipuan sangat populer di Indonesia! File .apk ini berisi malware pencuri OTP yang bisa menguras rekening.',
  },
  {
    id: 'p5',
    channel: 'EMAIL',
    senderName: 'Pusat Bantuan Instagram',
    senderAddress: 'support@ig-copyright-verify.net',
    subject: 'Peringatan Hak Cipta: Akun Akan Dihapus dalam 24 Jam!',
    message:
      'Salah satu unggahan Anda dilaporkan melanggar hak cipta. Ajukan banding segera dengan login menggunakan kata sandi akun Anda di tautan berikut.',
    ctaLabel: 'Ajukan Banding Sekarang',
    hoverUrl: 'http://ig-help-appeal-center.top/login',
    isScam: true,
    redFlags: ['Bukan domain resmi instagram.com', 'Mengancam penghapusan akun dalam 24 jam', 'Meminta login di situs luar'],
    explanation:
      'Email resmi Instagram selalu berasal dari domain @mail.instagram.com atau @instagram.com. Jangan pernah login dari tautan situs luar (.top).',
  },
  {
    id: 'p6',
    channel: 'WA',
    senderName: 'Admin Dompet Digital',
    senderAddress: '+62 821-7788-XXXX',
    subject: 'Selamat! Anda Memenangkan Cashback Rp1.500.000',
    message:
      'Saldo hadiah sudah masuk status tertunda. Kirimkan 6 digit kode OTP yang baru masuk ke SMS Anda agar hadiah langsung cair ke akun!',
    ctaLabel: 'Klaim Cashback Sekarang',
    hoverUrl: 'http://klaim-saldo-hadiah.site/otp',
    isScam: true,
    redFlags: ['Meminta 6 digit kode OTP', 'Domain mencurigakan (.site)', 'Iming-iming hadiah uang tunai mendadak'],
    explanation:
      'Kode OTP bersifat sangat rahasia. Siapa pun yang meminta OTP dengan alasan hadiah atau pembatalan transaksi adalah penipu.',
  },
  {
    id: 'p7',
    channel: 'EMAIL',
    senderName: 'Akademik Sekolah',
    senderAddress: 'info@sman1nusantara.sch.id',
    subject: 'Pengingat Jadwal Ujian Akhir Semester Genap',
    message:
      'Berikut kami informasikan jadwal resmi Ujian Akhir Semester yang dapat diakses langsung melalui portal akademik siswa tanpa perlu memasukkan OTP.',
    ctaLabel: 'Lihat Jadwal Ujian',
    hoverUrl: 'https://portal.sman1nusantara.sch.id/jadwal-uas',
    isScam: false,
    redFlags: [],
    explanation:
      'Aman! Menggunakan domain resmi sekolah (.sch.id) dengan HTTPS dan tidak meminta kata sandi maupun kode rahasia.',
  },
];

/* =========================================================
   DATA MISI 4: JEJAK DIGITAL & ETIKA KOMENTAR (3 Skenario)
========================================================= */
interface NetiquetteOption {
  id: string;
  label: string;
  commentPreview: string;
  reputationDelta: number;
  hrdFuture: string;
  isGood: boolean;
  feedback: string;
}

interface NetiquetteScenario {
  id: string;
  title: string;
  postAuthor: string;
  postContent: string;
  triggerComment: string;
  options: NetiquetteOption[];
}

const NETIQUETTE_SCENARIOS: NetiquetteScenario[] = [
  {
    id: 'ns1',
    title: 'Perundungan di Kolom Komentar',
    postAuthor: 'Postingan Teman Kelas',
    postContent: '“Hari ini pertama kali coba presentasi bahasa Inggris tapi masih terbata-bata...”',
    triggerComment: 'Komentar Netizen: “Halah segitu aja bangga, malu-maluin!”',
    options: [
      {
        id: 'n1',
        label: 'Ikut Menghujat',
        commentPreview: '"Wkwk dasar norak, pantesan nggak punya teman. Mending hapus akun aja!"',
        reputationDelta: -35,
        hrdFuture:
          '3 Tahun Kemudian (Seleksi Beasiswa/Kerja): Tim rekrutmen menemukan jejak komentar perundungan ini saat background check. Kandidat dinyatakan TIDAK LOLOS nilai integritas.',
        isGood: false,
        feedback: 'Komentar kasar meninggalkan jejak digital permanen yang merusak reputasi profesional Anda.',
      },
      {
        id: 'n2',
        label: 'Membela dengan Kata Kasar',
        commentPreview: '"Yang nge-bully otaknya di dengkul ya? Dasar sampah medsos!"',
        reputationDelta: -15,
        hrdFuture:
          '3 Tahun Kemudian (Seleksi Beasiswa/Kerja): HRD mencatat komunikasi emosional dan kata-kata kasar di ruang publik sebagai risiko budaya kerja tim.',
        isGood: false,
        feedback: 'Niat membela itu baik, tetapi membalas dengan makian justru memperpanjang konflik dan tetap buruk di jejak digital.',
      },
      {
        id: 'n3',
        label: 'Dukung Korban & Laporkan Akun',
        commentPreview: '"Tetap semangat ya, jangan dengarkan komentar negatif. Aku bantu report komentar yang melanggar aturan."',
        reputationDelta: 25,
        hrdFuture:
          '3 Tahun Kemudian (Seleksi Beasiswa/Kerja): Rekam jejak digital menunjukkan empati, kedewasaan emosi, dan etika komunikasi publik yang sangat baik.',
        isGood: true,
        feedback: 'Tepat! Memberi dukungan positif kepada korban dan memakai fitur Report adalah langkah netiket yang bijak.',
      },
    ],
  },
  {
    id: 'ns2',
    title: 'Konflik & Salah Paham di Grup Kelas',
    postAuthor: 'Grup Diskusi Tugas',
    postContent: '“Kelompok 3 belum mengirim slide presentasi padahal sudah H-1!”',
    triggerComment: 'Anggota lain mulai menyalahkan satu orang secara terbuka di grup.',
    options: [
      {
        id: 'n2a',
        label: 'Menyindir & Sebar Screenshot ke Medsos',
        commentPreview: '"Haha teman sekelompokku beban banget guys, cek nih screenshot chatnya."',
        reputationDelta: -30,
        hrdFuture:
          'Saat Magang/Kerja: Perusahaan menilai kebiasaan membocorkan konflik internal ke media sosial sebagai pelanggaran etika profesional.',
        isGood: false,
        feedback: 'Menyebarkan masalah internal ke ruang publik (doxing/shaming) merugikan semua pihak dan mencoreng nama baik sendiri.',
      },
      {
        id: 'n2b',
        label: 'Ajak Koordinasi Secara Tenang & Solutif',
        commentPreview: '"Yuk kita bagi sisa slide sekarang biar cepat selesai. Kalau ada kendala teknis, kabari di sini ya."',
        reputationDelta: 25,
        hrdFuture:
          'Saat Magang/Kerja: Rekam jejak kolaborasi menunjukkan jiwa kepemimpinan yang tenang dan berorientasi pada solusi.',
        isGood: true,
        feedback: 'Sangat baik! Menyelesaikan masalah dengan komunikasi konstruktif mencerminkan kedewasaan digital.',
      },
      {
        id: 'n2c',
        label: 'Ikut Memperkeruh Suasana',
        commentPreview: '"Emang biasanya begitu sih dia, percuma ditungguin."',
        reputationDelta: -15,
        hrdFuture:
          'Saat Magang/Kerja: Menunjukkan kurangnya empati dan kecenderungan menggosip dalam kerja tim.',
        isGood: false,
        feedback: 'Komentar bernada menjatuhkan tidak menyelesaikan tugas dan merusak keharmonisan grup.',
      },
    ],
  },
  {
    id: 'ns3',
    title: 'Menanggapi Karya Kreatif Orang Lain',
    postAuthor: 'Unggahan Ilustrasi Teman',
    postContent: '“Nyoba bikin desain poster pertama pakai aplikasi gratisan, masih belajar...”',
    triggerComment: 'Netizen lain menertawakan pilihan warna dan font.',
    options: [
      {
        id: 'n3a',
        label: 'Beri Kritik Membangun & Apresiasi',
        commentPreview: '"Keren sudah berani mulai! Mungkin teks judulnya bisa sedikit ditebalkan biar makin terbaca jelas."',
        reputationDelta: 25,
        hrdFuture:
          'Rekam jejak digital Anda menampilkan karakter suportif dan mampu memberi masukan objektif dengan bahasa santun.',
        isGood: true,
        feedback: 'Tepat! Kritik yang membangun membantu kreator berkembang tanpa merendahkan usahanya.',
      },
      {
        id: 'n3b',
        label: 'Komentar Merendahkan',
        commentPreview: '"Jelek banget, warna nabrak gitu mending nggak usah dipost."',
        reputationDelta: -25,
        hrdFuture:
          'Tim seleksi menilai komentar ini sebagai sikap kurang menghargai karya orang lain di ruang publik.',
        isGood: false,
        feedback: 'Hindari merendahkan karya pemula. Jika ingin memberi masukan, sampaikan secara sopan dan spesifik.',
      },
      {
        id: 'n3c',
        label: 'Membandingkan Secara Kasar',
        commentPreview: '"Jauh banget sama desain aku yang kemarin, belajar lagi sana."',
        reputationDelta: -15,
        hrdFuture:
          'Terkesan arogan dan sulit diajak berkolaborasi secara sehat.',
        isGood: false,
        feedback: 'Membandingkan diri untuk menjatuhkan orang lain bukanlah etika berinternet yang baik.',
      },
    ],
  },
];

/* =========================================================
   DATA MISI 5: CEK HAK CIPTA & LISENSI (6 Aset)
========================================================= */
interface CopyrightAsset {
  id: string;
  title: string;
  sourceInfo: string;
  licenseBadge: string;
  hasWatermark: boolean;
  needsCredit: boolean;
  safeToUse: boolean;
  explanation: string;
}

const COPYRIGHT_ASSETS: CopyrightAsset[] = [
  {
    id: 'c1',
    title: 'Foto Ilustrasi Anak Belajar (StockBerbayar)',
    sourceInfo: 'Diunduh lewat screenshot preview dengan logo watermark di tengah foto.',
    licenseBadge: 'All Rights Reserved (Berbayar)',
    hasWatermark: true,
    needsCredit: true,
    safeToUse: false,
    explanation: 'Melanggar hak cipta! Gambar ber-watermark tidak boleh dipakai tanpa membeli lisensi resminya.',
  },
  {
    id: 'c2',
    title: 'Musik Latar "Nusantara Lo-Fi"',
    sourceInfo: 'Lisensi Creative Commons CC-BY 4.0 (Gratis dipakai asal cantumkan nama kreator).',
    licenseBadge: 'CC-BY 4.0',
    hasWatermark: false,
    needsCredit: true,
    safeToUse: true,
    explanation: 'Boleh dipakai untuk tugas/video! Pastikan Anda mencantumkan kredit nama kreator di deskripsi atau slide akhir.',
  },
  {
    id: 'c3',
    title: 'Ikon Vektor Edukasi (OpenSource Library)',
    sourceInfo: 'Lisensi CC0 / Public Domain (Bebas pakai komersial maupun non-komersial tanpa royalti).',
    licenseBadge: 'CC0 Public Domain',
    hasWatermark: false,
    needsCredit: false,
    safeToUse: true,
    explanation: 'Aman 100%! Aset Public Domain (CC0) bebas digunakan kapan saja tanpa risiko copyright strike.',
  },
  {
    id: 'c4',
    title: 'Lagu Pop Viral Chart untuk Video YouTube',
    sourceInfo: 'Diambil utuh dari lagu rilisan label musik komersial tanpa izin resmi.',
    licenseBadge: 'Copyright Label Resmi',
    hasWatermark: false,
    needsCredit: true,
    safeToUse: false,
    explanation: 'Berisiko terkena klaim hak cipta (copyright strike/demonetisasi). Gunakan musik bebas royalti untuk proyek publik.',
  },
  {
    id: 'c5',
    title: 'Artikel Blog Orang Lain (Copy-Paste Utuh)',
    sourceInfo: 'Menyalin seluruh paragraf tanpa mengubah kalimat dan tanpa mencantumkan sumber asli.',
    licenseBadge: 'Plagiarisme / Hak Cipta',
    hasWatermark: false,
    needsCredit: true,
    safeToUse: false,
    explanation: 'Termasuk plagiarisme! Parafrase dengan bahasamu sendiri dan selalu cantumkan tautan atau nama penulis asli.',
  },
  {
    id: 'c6',
    title: 'Foto Pemandangan dari Unsplash / Pexels',
    sourceInfo: 'Situs stok foto gratis dengan izin pakai untuk tugas, poster, maupun presentasi.',
    licenseBadge: 'Free License',
    hasWatermark: false,
    needsCredit: false,
    safeToUse: true,
    explanation: 'Aman digunakan! Mencantumkan nama fotografer tetap sangat dianjurkan sebagai bentuk apresiasi.',
  },
];

/* =========================================================
   DATA MISI 6: IZIN APLIKASI (6 Permintaan)
========================================================= */
interface AppPermissionReq {
  id: string;
  permission: string;
  reasonHint: string;
  shouldAllow: boolean;
  explanation: string;
}

const FLASHLIGHT_PERMISSIONS: AppPermissionReq[] = [
  {
    id: 'perm-cam',
    permission: 'Akses Kamera / Lampu Flash',
    reasonHint: 'Diperlukan untuk menyalakan lampu LED flash di belakang HP.',
    shouldAllow: true,
    explanation: 'Wajar! Aplikasi senter memang membutuhkan kontrol hardware lampu flash pada modul kamera.',
  },
  {
    id: 'perm-contacts',
    permission: 'Akses Daftar Kontak & SMS',
    reasonHint: 'Diminta oleh aplikasi Senter Sederhana saat pertama dibuka.',
    shouldAllow: false,
    explanation: 'Berbahaya! Aplikasi senter tidak punya alasan teknis untuk membaca daftar kontak maupun SMS OTP Anda.',
  },
  {
    id: 'perm-mic',
    permission: 'Akses Mikrofon (Rekam Suara)',
    reasonHint: 'Diminta berjalan di latar belakang oleh aplikasi Senter.',
    shouldAllow: false,
    explanation: 'Tolak! Aplikasi senter tidak membutuhkan akses mikrofon untuk menyalakan lampu.',
  },
  {
    id: 'perm-location',
    permission: 'Akses Lokasi GPS Akurat',
    reasonHint: 'Diminta terus-menerus meski aplikasi tidak dipakai.',
    shouldAllow: false,
    explanation: 'Tolak! Pelacakan lokasi tidak relevan dengan fungsi senter dan berisiko kebocoran privasi.',
  },
  {
    id: 'perm-storage',
    permission: 'Akses Seluruh Galeri Foto & File Pribadi',
    reasonHint: 'Diminta agar bisa "menyimpan pengaturan warna lampu".',
    shouldAllow: false,
    explanation: 'Tolak! Pengaturan aplikasi tidak memerlukan akses ke seluruh foto dan dokumen pribadi Anda.',
  },
  {
    id: 'perm-calllog',
    permission: 'Akses Riwayat Panggilan Telepon',
    reasonHint: 'Diminta saat senter akan dimatikan.',
    shouldAllow: false,
    explanation: 'Berbahaya! Riwayat panggilan bersifat pribadi dan tidak ada hubungannya dengan fungsi lampu senter.',
  },
];

function evaluatePasswordStrength(pw: string) {
  let score = 0;
  if (pw.length >= 8) score += 25;
  if (pw.length >= 12) score += 15;
  if (/[A-Z]/.test(pw)) score += 20;
  if (/[0-9]/.test(pw)) score += 20;
  if (/[^A-Za-z0-9]/.test(pw)) score += 20;

  let crackTime = 'Kurang dari 1 detik';
  let label = 'Sangat Lemah';
  let barColor = 'bg-rose-500';

  if (pw.length === 0) {
    crackTime = '-';
    label = 'Belum diisi';
  } else if (score <= 25) {
    crackTime = '1 detik (mudah ditebak)';
    label = 'Lemah';
    barColor = 'bg-rose-500';
  } else if (score <= 60) {
    crackTime = '3 jam – 2 hari';
    label = 'Sedang';
    barColor = 'bg-amber-500';
  } else if (score < 100) {
    crackTime = '8 bulan – 5 tahun';
    label = 'Kuat';
    barColor = 'bg-sky-500';
  } else {
    crackTime = '100+ tahun (Sangat Aman)';
    label = 'Benteng Baja';
    barColor = 'bg-emerald-500';
  }

  return { score, crackTime, label, barColor };
}

function LiterasiDigitalSimContent() {
  const searchParams = useSearchParams();
  const initialTabParam = searchParams?.get('tab');

  const [activeMission, setActiveMission] = useState<MissionId>(() => {
    if (initialTabParam === 'hoaks') return 'hoaks';
    if (initialTabParam === 'phishing') return 'phishing';
    return 'hoaks';
  });

  // Sistem Nyawa Keamanan (3 Perisai) & Skor Global
  const [shields, setShields] = useState<number>(3);
  const [score, setScore] = useState<number>(0);
  const [completedMissions, setCompletedMissions] = useState<MissionId[]>([]);

  // Misi 1: Hoaks state
  const [hoaxIdx, setHoaxIdx] = useState(0);
  const [hoaxCheckingMode, setHoaxCheckingMode] = useState(false);
  const [hoaxTimer, setHoaxTimer] = useState(20);
  const [hoaxFeedback, setHoaxFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  // Misi 2: Phishing state
  const [phishingIdx, setPhishingIdx] = useState(0);
  const [hoveringUrl, setHoveringUrl] = useState(false);
  const [phishingFeedback, setPhishingFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  // Misi 3: Privasi (Password + Sensor KTP)
  const [privasiSub, setPrivasiSub] = useState<'password' | 'sensor'>('password');
  const [passwordInput, setPasswordInput] = useState('');
  const [censoredFields, setCensoredFields] = useState<string[]>([]);
  const [sensorFeedback, setSensorFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  // Misi 4: Jejak Digital
  const [netiquetteIdx, setNetiquetteIdx] = useState(0);
  const [reputation, setReputation] = useState(65);
  const [selectedNetiquette, setSelectedNetiquette] = useState<NetiquetteOption | null>(null);

  // Misi 5: Hak Cipta
  const [copyrightAnswers, setCopyrightAnswers] = useState<Record<string, boolean>>({});
  const [copyrightFeedback, setCopyrightFeedback] = useState<{ id: string; ok: boolean; text: string } | null>(null);

  // Misi 6: Izin Aplikasi
  const [permDecisions, setPermDecisions] = useState<Record<string, boolean>>({});
  const [permFeedback, setPermFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const markMissionDone = (missionId: MissionId) => {
    setCompletedMissions((prev) => {
      if (prev.includes(missionId)) return prev;
      const next = [...prev, missionId];
      if (next.length >= 2) {
        completeRoomActivity('literasi-digital', 'laptop-phishing');
        completeRoomActivity('literasi-digital', 'tablet-hoaks');
      }
      return next;
    });
  };

  const handleCorrect = (points: number, missionId: MissionId) => {
    playSfx('success');
    setScore((s) => s + points);
    markMissionDone(missionId);
  };

  const handleMistake = () => {
    playSfx('error');
    setShields((prev) => Math.max(0, prev - 1));
  };

  const resetShields = () => {
    playSfx('click');
    setShields(3);
  };

  // Timer untuk Misi 1 saat mode Cek Fakta aktif
  useEffect(() => {
    if (activeMission !== 'hoaks' || !hoaxCheckingMode || hoaxFeedback) return;
    if (hoaxTimer <= 0) {
      setHoaxFeedback({
        ok: false,
        text: 'Waktu habis! Biasakan mengecek domain dan tanggal sumber sebelum pesan keburu viral.',
      });
      handleMistake();
      return;
    }
    const t = setTimeout(() => setHoaxTimer((prev) => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [activeMission, hoaxCheckingMode, hoaxTimer, hoaxFeedback]);

  const currentHoax = HOAX_CASES[hoaxIdx];
  const currentPhish = PHISHING_ITEMS[phishingIdx];
  const currentNetiquette = NETIQUETTE_SCENARIOS[netiquetteIdx];
  const pwStats = evaluatePasswordStrength(passwordInput);

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col overflow-x-hidden">
      {/* Header Solid Konsisten Sains & Teknologi */}
      <header className="sticky top-0 z-30 w-full bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between gap-2 border-b border-[#162766] shrink-0">
        <Link
          href="/ruang/literasi-digital"
          onClick={() => playSfx('click')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-extrabold text-white transition-colors shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ruang Literasi Digital</span>
        </Link>

        <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight min-w-0 flex-1">
          <ShieldCheck className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Lab Simulasi Literasi Digital</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-md bg-[#11225E] border border-[#223C94]">
            {[1, 2, 3].map((idx) => (
              <Shield
                key={idx}
                className={`w-3.5 h-3.5 ${
                  idx <= shields ? 'text-[#1DB954] fill-[#1DB954]/25' : 'text-slate-500'
                }`}
              />
            ))}
            {shields === 0 && (
              <button
                type="button"
                onClick={resetShields}
                className="ml-1 text-[10px] font-bold text-amber-300 hover:underline inline-flex items-center gap-0.5"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>

          <SoundToggleButton />

          <span className="px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-extrabold whitespace-nowrap bg-[#11225E] text-amber-300 border border-[#223C94] inline-flex items-center gap-1">
            <Award className="w-3.5 h-3.5" />
            <span>{score}</span>
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-3 sm:p-5 flex flex-col gap-3.5">
        {/* Bar Navigasi 6 Misi */}
        <div className="rounded-xl bg-white border border-slate-300 p-1.5 shadow-2xs grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
          {MISSIONS.map((m) => {
            const isActive = activeMission === m.id;
            const isDone = completedMissions.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  playSfx('click');
                  setActiveMission(m.id);
                }}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#081236] text-white shadow-xs'
                    : isDone
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/80 hover:text-[#0B1741]'
                }`}
              >
                {m.icon}
                <span className="truncate">{m.short}</span>
                {isDone && <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* =====================================================
            MISI 1: DETEKTIF HOAKS
        ===================================================== */}
        {activeMission === 'hoaks' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white p-4 rounded-xl border border-slate-300 shadow-2xs">
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-[#0B1741]">
                  Misi 1: Detektif Hoaks (Fact-Checking Challenge)
                </h2>
                <p className="text-xs text-slate-600">
                  Pilih &ldquo;Cek Fakta&rdquo; untuk mencari bukti kejanggalan, atau putuskan apakah pesan grup ini layak dibagikan.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-[#0B1741] border border-slate-200">
                  Kasus {hoaxIdx + 1} / {HOAX_CASES.length}
                </span>
                {hoaxCheckingMode && !hoaxFeedback && (
                  <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 border border-amber-300 inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {hoaxTimer}d
                  </span>
                )}
              </div>
            </div>

            {/* UI Tiruan WhatsApp */}
            <div className="bg-[#0F172A] rounded-2xl border border-slate-700 overflow-hidden shadow-xl max-w-2xl mx-auto">
              <div className="bg-[#075E54] px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-extrabold text-white">{currentHoax.groupName}</p>
                  <p className="text-[11px] text-emerald-100">Grup Keluarga • Aktif</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-black/25 text-white">
                  Diteruskan berkali-kali
                </span>
              </div>

              <div className="p-4 sm:p-5 bg-[#0B141A] space-y-3">
                <div className="bg-[#202C33] rounded-xl p-4 space-y-2.5 border border-slate-700/70">
                  <p className="text-xs font-extrabold text-emerald-400">~ {currentHoax.sender}</p>
                  <p className="text-sm font-extrabold text-white leading-snug">{currentHoax.headline}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{currentHoax.body}</p>

                  <div className="space-y-1.5 pt-2 border-t border-slate-700/80 text-xs">
                    <button
                      type="button"
                      disabled={!hoaxCheckingMode || Boolean(hoaxFeedback)}
                      onClick={() => {
                        if (currentHoax.suspiciousTarget === 'domain') {
                          handleCorrect(25, 'hoaks');
                          setHoaxFeedback({ ok: true, text: `Tepat! ${currentHoax.explanation}` });
                        } else {
                          handleMistake();
                          setHoaxFeedback({
                            ok: false,
                            text: `Bukan bagian ini. ${currentHoax.explanation}`,
                          });
                        }
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg font-mono break-all transition-all inline-flex items-center gap-2 ${
                        hoaxCheckingMode
                          ? 'bg-sky-950/60 border border-sky-400/50 text-sky-300 hover:bg-sky-900/80 cursor-pointer'
                          : 'bg-slate-800/70 text-sky-400'
                      }`}
                    >
                      <Link2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{currentHoax.domain}</span>
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        disabled={!hoaxCheckingMode || Boolean(hoaxFeedback)}
                        onClick={() => {
                          if (currentHoax.suspiciousTarget === 'dateTag') {
                            handleCorrect(25, 'hoaks');
                            setHoaxFeedback({ ok: true, text: `Tepat! ${currentHoax.explanation}` });
                          } else {
                            handleMistake();
                            setHoaxFeedback({
                              ok: false,
                              text: `Tanggal ini bukan kejanggalan utama. ${currentHoax.explanation}`,
                            });
                          }
                        }}
                        className={`text-left px-3 py-1.5 rounded-lg text-[11px] transition-all inline-flex items-center gap-1.5 ${
                          hoaxCheckingMode
                            ? 'bg-slate-800 border border-amber-400/40 text-amber-200 hover:bg-slate-700 cursor-pointer'
                            : 'bg-slate-800/60 text-slate-400'
                        }`}
                      >
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>{currentHoax.dateTag}</span>
                      </button>

                      <button
                        type="button"
                        disabled={!hoaxCheckingMode || Boolean(hoaxFeedback)}
                        onClick={() => {
                          if (currentHoax.suspiciousTarget === 'authorTag') {
                            handleCorrect(25, 'hoaks');
                            setHoaxFeedback({ ok: true, text: `Tepat! ${currentHoax.explanation}` });
                          } else {
                            handleMistake();
                            setHoaxFeedback({
                              ok: false,
                              text: `Cek bagian lain yang lebih krusial! ${currentHoax.explanation}`,
                            });
                          }
                        }}
                        className={`text-left px-3 py-1.5 rounded-lg text-[11px] transition-all inline-flex items-center gap-1.5 ${
                          hoaxCheckingMode
                            ? 'bg-slate-800 border border-amber-400/40 text-amber-200 hover:bg-slate-700 cursor-pointer'
                            : 'bg-slate-800/60 text-slate-400'
                        }`}
                      >
                        <PenLine className="w-3.5 h-3.5 shrink-0" />
                        <span>{currentHoax.authorTag}</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 text-right">{currentHoax.time}</p>
                </div>

                {hoaxCheckingMode && !hoaxFeedback && (
                  <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs font-semibold flex items-center gap-2">
                    <Search className="w-4 h-4 shrink-0" />
                    <span>{currentHoax.clueHint}</span>
                  </div>
                )}

                {hoaxFeedback && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs font-semibold space-y-2 ${
                      hoaxFeedback.ok
                        ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                        : 'bg-rose-950/70 border-rose-500/50 text-rose-200'
                    }`}
                  >
                    <p>{hoaxFeedback.text}</p>
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        setHoaxFeedback(null);
                        setHoaxCheckingMode(false);
                        setHoaxTimer(20);
                        setHoaxIdx((i) => (i + 1) % HOAX_CASES.length);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white text-slate-900 font-extrabold text-[11px]"
                    >
                      Kasus Berikutnya →
                    </button>
                  </div>
                )}

                {!hoaxFeedback && !hoaxCheckingMode && (
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (!currentHoax.isHoax) {
                          handleCorrect(20, 'hoaks');
                          setHoaxFeedback({ ok: true, text: `Benar! ${currentHoax.explanation}` });
                        } else {
                          handleMistake();
                          setHoaxFeedback({
                            ok: false,
                            text: `Bahaya! Kamu baru saja menyebarkan hoaks. ${currentHoax.explanation}`,
                          });
                        }
                      }}
                      className="py-2.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Bagikan</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (currentHoax.isHoax) {
                          handleCorrect(15, 'hoaks');
                          setHoaxFeedback({
                            ok: true,
                            text: `Bagus, tidak ikut menyebarkan! ${currentHoax.explanation}`,
                          });
                        } else {
                          setHoaxFeedback({
                            ok: true,
                            text: `Aman, tapi informasi ini sebenarnya resmi. ${currentHoax.explanation}`,
                          });
                        }
                      }}
                      className="py-2.5 px-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold"
                    >
                      Abaikan
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        setHoaxCheckingMode(true);
                        setHoaxTimer(20);
                      }}
                      className="py-2.5 px-2 rounded-xl bg-[#1554B8] hover:bg-blue-600 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>Cek Fakta</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            MISI 2: RADAR PHISHING
        ===================================================== */}
        {activeMission === 'phishing' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-[#0B1741]">
                  Misi 2: Radar Phishing (Spot the Scam)
                </h2>
                <p className="text-xs text-slate-600">
                  Arahkan kursor / tahan tombol tautan untuk mengintip URL asli, lalu tentukan pesan ini Aman atau Penipuan.
                </p>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-[#0B1741] border border-slate-200 self-start">
                Pesan {phishingIdx + 1} / {PHISHING_ITEMS.length}
              </span>
            </div>

            <div className="bg-white text-slate-900 rounded-2xl border border-slate-200 overflow-hidden shadow-xl max-w-2xl mx-auto">
              <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center justify-between text-xs">
                <span className="font-extrabold text-[#0B1741] inline-flex items-center gap-1.5">
                  {currentPhish.channel === 'WA' ? (
                    <>
                      <MessageCircle className="w-4 h-4 text-emerald-600" />
                      <span>Kotak Masuk Chat</span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 text-[#1554B8]" />
                      <span>Kotak Masuk Email</span>
                    </>
                  )}
                </span>
                <span className="font-mono text-slate-500">{currentPhish.senderAddress}</span>
              </div>

              <div className="p-5 space-y-4">
                <div>
                  <p className="text-xs font-bold text-slate-500">Dari: {currentPhish.senderName}</p>
                  <h3 className="text-base font-extrabold text-[#0B1741] mt-1">{currentPhish.subject}</h3>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                  {currentPhish.message}
                </p>

                <div className="space-y-1.5">
                  <button
                    type="button"
                    onMouseEnter={() => setHoveringUrl(true)}
                    onMouseLeave={() => setHoveringUrl(false)}
                    onClick={() => setHoveringUrl((v) => !v)}
                    className="px-4 py-2.5 rounded-xl bg-[#1554B8] text-white text-xs font-bold shadow-sm hover:bg-blue-700 transition-colors"
                  >
                    {currentPhish.ctaLabel}
                  </button>
                  <p className="text-[11px] font-mono px-2.5 py-1.5 rounded-lg bg-slate-900 text-amber-300 flex items-center gap-1.5">
                    {hoveringUrl ? (
                      <>
                        <Search className="w-3.5 h-3.5 shrink-0" />
                        <span className="break-all">Pratinjau URL Asli: {currentPhish.hoverUrl}</span>
                      </>
                    ) : (
                      <>
                        <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                        <span>Arahkan kursor atau klik tombol di atas untuk mengintip URL asli</span>
                      </>
                    )}
                  </p>
                </div>

                {phishingFeedback ? (
                  <div
                    className={`p-4 rounded-xl border text-xs space-y-2 ${
                      phishingFeedback.ok
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                    }`}
                  >
                    <p className="font-bold">{phishingFeedback.text}</p>
                    {currentPhish.redFlags.length > 0 && (
                      <ul className="list-disc pl-4 space-y-0.5 font-medium">
                        {currentPhish.redFlags.map((rf) => (
                          <li key={rf}>{rf}</li>
                        ))}
                      </ul>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        setPhishingFeedback(null);
                        setHoveringUrl(false);
                        setPhishingIdx((i) => (i + 1) % PHISHING_ITEMS.length);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-[#0B1741] text-white font-bold text-[11px]"
                    >
                      Pesan Berikutnya →
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (!currentPhish.isScam) {
                          handleCorrect(20, 'phishing');
                          setPhishingFeedback({ ok: true, text: `Benar! ${currentPhish.explanation}` });
                        } else {
                          handleMistake();
                          setPhishingFeedback({
                            ok: false,
                            text: `Hati-hati! Kamu terjebak phishing. ${currentPhish.explanation}`,
                          });
                        }
                      }}
                      className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Pesan Aman</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (currentPhish.isScam) {
                          handleCorrect(20, 'phishing');
                          setPhishingFeedback({ ok: true, text: `Tepat! ${currentPhish.explanation}` });
                        } else {
                          handleMistake();
                          setPhishingFeedback({
                            ok: false,
                            text: `Kurang tepat, pesan ini sebenarnya aman. ${currentPhish.explanation}`,
                          });
                        }
                      }}
                      className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
                    >
                      <ShieldAlert className="w-4 h-4" />
                      <span>Penipuan / Phishing</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            MISI 3: BENTENG DATA & PRIVASI
        ===================================================== */}
        {activeMission === 'privasi' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-[#0B1741]">
                  Misi 3: Benteng Data &amp; Privasi
                </h2>
                <p className="text-xs text-slate-600">
                  Uji ketahanan kata sandi secara langsung dan latih kepekaan menyensor data sensitif sebelum posting.
                </p>
              </div>
              <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setPrivasiSub('password')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    privasiSub === 'password' ? 'bg-[#081236] text-white' : 'text-slate-600'
                  }`}
                >
                  A. Uji Password
                </button>
                <button
                  type="button"
                  onClick={() => setPrivasiSub('sensor')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    privasiSub === 'sensor' ? 'bg-[#081236] text-white' : 'text-slate-600'
                  }`}
                >
                  B. Sensor Privasi Story
                </button>
              </div>
            </div>

            {privasiSub === 'password' ? (
              <div className="bg-white rounded-xl border border-slate-300 shadow-xs p-5 max-w-2xl mx-auto space-y-4">
                <label className="block text-xs font-bold text-[#0B1741]">
                  Coba rangkai kata sandi yang mampu bertahan 100+ tahun dari peretas:
                </label>
                <input
                  type="text"
                  value={passwordInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPasswordInput(val);
                    if (evaluatePasswordStrength(val).score === 100) {
                      handleCorrect(20, 'privasi');
                    }
                  }}
                  placeholder="Contoh kombinasi: B!naNusa#2026"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-[#0B1741] font-mono text-sm focus:outline-none focus:border-[#1554B8]"
                />

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-[#0B1741]">
                    <span>Kekuatan: {pwStats.label}</span>
                    <span className="text-[#1554B8]">Estimasi Bobol: {pwStats.crackTime}</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${pwStats.barColor}`}
                      style={{ width: `${pwStats.score}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-2">
                  {[
                    { ok: passwordInput.length >= 12, text: 'Minimal 12 karakter' },
                    { ok: /[A-Z]/.test(passwordInput), text: 'Huruf Kapital (A-Z)' },
                    { ok: /[0-9]/.test(passwordInput), text: 'Angka (0-9)' },
                    { ok: /[^A-Za-z0-9]/.test(passwordInput), text: 'Simbol (!@#$%)' },
                  ].map((rule) => (
                    <div
                      key={rule.text}
                      className={`px-3 py-2 rounded-lg border flex items-center gap-2 font-semibold ${
                        rule.ok
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-slate-50 border-slate-200 text-slate-500'
                      }`}
                    >
                      {rule.ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      <span>{rule.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-slate-300 shadow-xs p-5 max-w-2xl mx-auto space-y-4">
                <p className="text-xs text-slate-600">
                  Kamu mau pamer kartu identitas/tiket perjalanan ke Story Medsos.{' '}
                  <strong className="text-[#0B1741]">Klik 3 data sensitif</strong> di bawah untuk menyensornya sebelum menekan Post!
                </p>

                <div className="bg-gradient-to-br from-sky-100 to-blue-50 text-slate-900 rounded-2xl p-5 border-2 border-sky-300 space-y-3 shadow-inner">
                  <div className="flex justify-between items-center border-b border-sky-200 pb-2">
                    <span className="font-extrabold text-xs uppercase tracking-wider text-sky-900">
                      Kartu Identitas &amp; Boarding Pass
                    </span>
                    <span className="text-[11px] font-bold text-sky-700">NUSANTARA AIR</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-2.5 rounded-lg bg-white/80">
                      <span className="text-[10px] text-slate-500 block">Nama Pemilik (Aman)</span>
                      <span className="font-extrabold">Rizky Pratama</span>
                    </div>

                    {[
                      { id: 'nik', label: 'NIK / Nomor KTP', val: '3212081708040002' },
                      { id: 'alamat', label: 'Alamat Rumah Lengkap', val: 'Jl. Merdeka No. 45 RT 02/04' },
                      { id: 'barcode', label: 'Kode Booking & Barcode', val: 'BOOK-9948-XZ [||||| ||||]' },
                    ].map((field) => {
                      const isCensored = censoredFields.includes(field.id);
                      return (
                        <button
                          key={field.id}
                          type="button"
                          onClick={() => {
                            playSfx('click');
                            setCensoredFields((prev) =>
                              prev.includes(field.id) ? prev.filter((x) => x !== field.id) : [...prev, field.id]
                            );
                          }}
                          className={`p-2.5 rounded-lg text-left border transition-all cursor-pointer ${
                            isCensored
                              ? 'bg-slate-900 text-emerald-300 border-slate-700'
                              : 'bg-white border-rose-300 hover:bg-rose-50'
                          }`}
                        >
                          <span className="text-[10px] opacity-75 flex items-center justify-between">
                            <span>{field.label}</span>
                            <EyeOff className="w-3 h-3" />
                          </span>
                          <span className="font-mono font-bold block mt-0.5">
                            {isCensored ? '████████████████ (TERSENSOR)' : field.val}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {sensorFeedback && (
                  <div
                    className={`p-3 rounded-xl text-xs font-bold border ${
                      sensorFeedback.ok
                        ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                        : 'bg-rose-950/70 border-rose-500/50 text-rose-200'
                    }`}
                  >
                    {sensorFeedback.text}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (censoredFields.length === 3) {
                      handleCorrect(25, 'privasi');
                      setSensorFeedback({
                        ok: true,
                        text: 'Aman! Semua data sensitif (NIK, Alamat, dan Barcode) sudah disensor sebelum diunggah.',
                      });
                    } else {
                      handleMistake();
                      setSensorFeedback({
                        ok: false,
                        text: `Bahaya! Masih ada ${3 - censoredFields.length} data sensitif yang terlihat publik dan bisa disalahgunakan untuk pinjol/penipuan.`,
                      });
                    }
                  }}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold"
                >
                  Post ke Story Medsos
                </button>
              </div>
            )}
          </div>
        )}

        {/* =====================================================
            MISI 4: JEJAK DIGITAL & ETIKA KOMENTAR
        ===================================================== */}
        {activeMission === 'jejak' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-[#0B1741]">
                  Misi 4: Jejak Digital &amp; Etika Komentar (Netiquette)
                </h2>
                <p className="text-xs text-slate-600">
                  Skenario {netiquetteIdx + 1} / {NETIQUETTE_SCENARIOS.length}: {currentNetiquette.title}
                </p>
              </div>
              <div className="w-full sm:w-48 space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-[#0B1741]">
                  <span>Reputasi Digital</span>
                  <span className="text-[#1554B8]">{reputation}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      reputation >= 70 ? 'bg-emerald-500' : reputation >= 40 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${reputation}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white text-slate-900 rounded-2xl p-5 max-w-2xl mx-auto space-y-4 shadow-xl">
              <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200 space-y-1.5">
                <p className="text-xs font-extrabold text-[#0B1741]">{currentNetiquette.postAuthor}</p>
                <p className="text-xs text-slate-700">{currentNetiquette.postContent}</p>
                <p className="text-[11px] text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded">
                  {currentNetiquette.triggerComment}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-extrabold text-[#0B1741]">Pilih Komentar Anda:</p>
                {currentNetiquette.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSelectedNetiquette(opt);
                      setReputation((r) => Math.max(0, Math.min(100, r + opt.reputationDelta)));
                      if (opt.isGood) {
                        handleCorrect(25, 'jejak');
                      } else {
                        handleMistake();
                      }
                    }}
                    className="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-[#1554B8] hover:bg-sky-50/50 transition-all space-y-1 cursor-pointer"
                  >
                    <p className="text-xs font-extrabold text-[#1554B8]">{opt.label}</p>
                    <p className="text-xs text-slate-600 italic">{opt.commentPreview}</p>
                  </button>
                ))}
              </div>

              {selectedNetiquette && (
                <div
                  className={`p-4 rounded-xl border text-xs space-y-2 ${
                    selectedNetiquette.isGood
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-rose-50 border-rose-200 text-rose-900'
                  }`}
                >
                  <p className="font-bold">{selectedNetiquette.feedback}</p>
                  <div className="p-3 rounded-lg bg-slate-900 text-slate-100 font-mono text-[11px] flex items-start gap-2">
                    <Monitor className="w-4 h-4 shrink-0 mt-0.5 text-sky-400" />
                    <span>{selectedNetiquette.hrdFuture}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setSelectedNetiquette(null);
                      setNetiquetteIdx((i) => (i + 1) % NETIQUETTE_SCENARIOS.length);
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-[#0B1741] text-white font-bold text-[11px]"
                  >
                    Skenario Berikutnya →
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =====================================================
            MISI 5: CEK HAK CIPTA & LISENSI
        ===================================================== */}
        {activeMission === 'hak-cipta' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs">
              <h2 className="text-sm sm:text-base font-extrabold text-[#0B1741]">
                Misi 5: Cek Hak Cipta &amp; Lisensi (Creator&apos;s Dilemma)
              </h2>
              <p className="text-xs text-slate-600">
                Tentukan dari {COPYRIGHT_ASSETS.length} aset di bawah mana yang aman digunakan dan mana yang melanggar hak cipta.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {COPYRIGHT_ASSETS.map((asset) => {
                const answered = copyrightAnswers[asset.id];
                return (
                  <div
                    key={asset.id}
                    className="bg-white rounded-xl border border-slate-300 shadow-xs p-4 flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2">
                      <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-sky-50 text-[#1554B8] border border-sky-200">
                        {asset.licenseBadge}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0B1741]">{asset.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{asset.sourceInfo}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          const ok = asset.safeToUse;
                          setCopyrightAnswers((p) => ({ ...p, [asset.id]: true }));
                          setCopyrightFeedback({ id: asset.id, ok, text: asset.explanation });
                          if (ok) handleCorrect(15, 'hak-cipta');
                          else handleMistake();
                        }}
                        className={`py-2 rounded-lg text-xs font-bold border ${
                          answered === true
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-700 border-slate-200'
                        }`}
                      >
                        Pakai Aset
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const ok = !asset.safeToUse;
                          setCopyrightAnswers((p) => ({ ...p, [asset.id]: false }));
                          setCopyrightFeedback({ id: asset.id, ok, text: asset.explanation });
                          if (ok) handleCorrect(15, 'hak-cipta');
                          else handleMistake();
                        }}
                        className={`py-2 rounded-lg text-xs font-bold border ${
                          answered === false
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-slate-100 hover:bg-rose-600 hover:text-white text-slate-700 border-slate-200'
                        }`}
                      >
                        Hindari
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {copyrightFeedback && (
              <div
                className={`p-4 rounded-xl border text-xs font-bold ${
                  copyrightFeedback.ok
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                {copyrightFeedback.text}
              </div>
            )}
          </div>
        )}

        {/* =====================================================
            MISI 6: IZIN APLIKASI
        ===================================================== */}
        {activeMission === 'izin-app' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs">
              <h2 className="text-sm sm:text-base font-extrabold text-[#0B1741]">
                Misi 6: Mini-Game Izin Aplikasi (App Permissions Check)
              </h2>
              <p className="text-xs text-slate-600">
                Kamu baru memasang aplikasi <strong>&ldquo;Senter Terang Pro&rdquo;</strong>. Tentukan izin mana yang masuk akal untuk diizinkan atau ditolak.
              </p>
            </div>

            <div className="bg-white text-slate-900 rounded-2xl p-5 max-w-xl mx-auto space-y-3 shadow-xl">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#0B1741]">Senter Terang Pro</h3>
                  <p className="text-[11px] text-slate-500">Permintaan Izin Perangkat (Android/iOS)</p>
                </div>
              </div>

              <div className="space-y-2.5">
                {FLASHLIGHT_PERMISSIONS.map((req) => {
                  const chosen = permDecisions[req.id];
                  return (
                    <div
                      key={req.id}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-xs font-extrabold text-[#0B1741]">{req.permission}</p>
                        <p className="text-[11px] text-slate-500">{req.reasonHint}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            const ok = req.shouldAllow;
                            setPermDecisions((p) => ({ ...p, [req.id]: true }));
                            setPermFeedback({ ok, text: req.explanation });
                            if (ok) handleCorrect(15, 'izin-app');
                            else handleMistake();
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                            chosen === true
                              ? 'bg-[#1554B8] text-white border-[#1554B8]'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          Izinkan
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const ok = !req.shouldAllow;
                            setPermDecisions((p) => ({ ...p, [req.id]: false }));
                            setPermFeedback({ ok, text: req.explanation });
                            if (ok) handleCorrect(15, 'izin-app');
                            else handleMistake();
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                            chosen === false
                              ? 'bg-rose-600 text-white border-rose-600'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          Tolak
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {permFeedback && (
                <div
                  className={`p-3.5 rounded-xl border text-xs font-bold ${
                    permFeedback.ok
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-rose-50 border-rose-200 text-rose-900'
                  }`}
                >
                  {permFeedback.text}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function LiterasiDigitalSimulPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh bg-[#081236] flex items-center justify-center text-white text-xs font-bold">
          Memuat Simulator Literasi Digital...
        </div>
      }
    >
      <LiterasiDigitalSimContent />
    </Suspense>
  );
}