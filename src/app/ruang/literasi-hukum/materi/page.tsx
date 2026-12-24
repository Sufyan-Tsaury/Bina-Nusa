'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Search,
  Gavel,
  Scale,
  Landmark,
  Lightbulb,
  ChevronLeft,
  ChevronRight,
  PlayCircle,
  X,
} from 'lucide-react';
import {
  HUKUM_MATERI_LIST,
  HUKUM_TRACK_META,
  HukumTrack,
  HukumVideoMeta,
  getHukumChapterVideo,
} from '@/data/literasiHukumMateriData';
import MentorAudioPlayer from '@/components/MentorAudioPlayer';
import SoundToggleButton from '@/components/SoundToggleButton';
import { playSfx } from '@/lib/soundEngine';

const HIERARCHY_LEVELS = [
  {
    level: 1,
    title: 'UUD Negara Republik Indonesia Tahun 1945',
    maker: 'Hukum Dasar Tertinggi (MPR)',
    widthClass: 'w-[58%] sm:w-[46%]',
    colorClass: 'bg-[#081236] text-white border-[#162766]',
  },
  {
    level: 2,
    title: 'Ketetapan MPR (TAP MPR)',
    maker: 'Majelis Permusyawaratan Rakyat',
    widthClass: 'w-[65%] sm:w-[55%]',
    colorClass: 'bg-[#11225E] text-white border-[#223C94]',
  },
  {
    level: 3,
    title: 'Undang-Undang (UU) / Perppu',
    maker: 'DPR & Presiden (diuji MK)',
    widthClass: 'w-[72%] sm:w-[64%]',
    colorClass: 'bg-[#1554B8] text-white border-sky-400/40',
  },
  {
    level: 4,
    title: 'Peraturan Pemerintah (PP)',
    maker: 'Presiden (pelaksana UU)',
    widthClass: 'w-[79%] sm:w-[73%]',
    colorClass: 'bg-sky-600 text-white border-sky-400/40',
  },
  {
    level: 5,
    title: 'Peraturan Presiden (Perpres)',
    maker: 'Presiden',
    widthClass: 'w-[86%] sm:w-[82%]',
    colorClass: 'bg-teal-600 text-white border-teal-400/40',
  },
  {
    level: 6,
    title: 'Peraturan Daerah Provinsi (Perda Provinsi)',
    maker: 'DPRD Provinsi & Gubernur',
    widthClass: 'w-[93%] sm:w-[91%]',
    colorClass: 'bg-emerald-600 text-white border-emerald-400/40',
  },
  {
    level: 7,
    title: 'Peraturan Daerah Kabupaten / Kota (Perda Kab/Kota)',
    maker: 'DPRD Kab/Kota & Bupati/Wali Kota',
    widthClass: 'w-full',
    colorClass: 'bg-amber-500 text-[#081236] border-amber-300',
  },
];

function TriasPoliticaDiagram() {
  return (
    <div className="rounded-xl bg-[#081236] text-white p-4 sm:p-5 border border-[#162766] space-y-3">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">
          Bagan Trias Politica • Checks &amp; Balances
        </span>
        <span className="text-[11px] text-sky-300 font-semibold">
          Pasal 1 Ayat (3) UUD 1945: Negara Hukum
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="rounded-xl bg-[#11225E] border border-sky-400/40 p-3.5 space-y-1.5">
          <span className="inline-block text-[10px] font-black px-2 py-0.5 rounded bg-sky-500/20 text-sky-300">
            1. LEGISLATIF
          </span>
          <p className="font-extrabold text-white">Pembuat Undang-Undang</p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            <strong>Lembaga:</strong> DPR, DPD, MPR. Membentuk UU, menyusun APBN, dan mengawasi jalannya pemerintahan.
          </p>
        </div>

        <div className="rounded-xl bg-[#11225E] border border-emerald-400/40 p-3.5 space-y-1.5">
          <span className="inline-block text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
            2. EKSEKUTIF
          </span>
          <p className="font-extrabold text-white">Pelaksana Undang-Undang</p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            <strong>Lembaga:</strong> Presiden, Wakil Presiden, Menteri, &amp; Kepala Daerah. Menjalankan kebijakan &amp; layanan publik.
          </p>
        </div>

        <div className="rounded-xl bg-[#11225E] border border-amber-400/40 p-3.5 space-y-1.5">
          <span className="inline-block text-[10px] font-black px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
            3. YUDIKATIF
          </span>
          <p className="font-extrabold text-white">Penegak Hukum &amp; Keadilan</p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            <strong>Lembaga:</strong> Mahkamah Agung (MA), Mahkamah Konstitusi (MK), &amp; KY. Mengadili perkara secara independen.
          </p>
        </div>
      </div>

      <p className="text-[11px] text-center text-sky-200 bg-[#0F1E4E] py-2 px-3 rounded-lg border border-[#223C94] font-semibold">
        ↔ Ketiga cabang saling mengawasi &amp; mengimbangi (Checks and Balances) agar tidak ada kekuasaan absolut.
      </p>
    </div>
  );
}

function HierarkiHukumDiagram() {
  return (
    <div className="rounded-xl bg-[#081236] text-white p-4 sm:p-5 border border-[#162766] space-y-3">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">
          Piramida Hierarki Peraturan (UU No. 12 Tahun 2011)
        </span>
        <span className="text-[11px] text-sky-300 font-semibold">
          Aturan Bawah Wajib Tunduk pada Aturan Atas
        </span>
      </div>

      <div className="flex flex-col items-center gap-1.5 py-1">
        {HIERARCHY_LEVELS.map((item) => (
          <div
            key={item.level}
            className={`${item.widthClass} rounded-lg border px-3 py-2 text-center transition-transform hover:scale-[1.01] ${item.colorClass}`}
          >
            <p className="text-[11px] sm:text-xs font-extrabold leading-tight">
              {item.level}. {item.title}
            </p>
            <p className="text-[10px] opacity-85 font-medium">{item.maker}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
        <div className="p-2.5 rounded-lg bg-[#0F1E4E] border border-[#223C94] text-sky-200">
          <strong>Uji UU terhadap UUD 1945:</strong> Kewenangan Mahkamah Konstitusi (MK).
        </div>
        <div className="p-2.5 rounded-lg bg-[#0F1E4E] border border-[#223C94] text-amber-200">
          <strong>Uji PP / Perpres / Perda terhadap UU:</strong> Kewenangan Mahkamah Agung (MA).
        </div>
      </div>
    </div>
  );
}

function TataCaraSidangDiagram() {
  return (
    <div className="rounded-xl bg-[#081236] text-white p-4 sm:p-5 border border-[#162766] space-y-3">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">
          Panduan Resmi Ketukan Palu Hakim &amp; Etika Sidang
        </span>
        <span className="text-[11px] text-sky-300 font-semibold">
          Tata Tertib Persidangan
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <div className="rounded-xl bg-[#11225E] border border-sky-400/40 p-3 space-y-1">
          <span className="inline-block text-[10px] font-black px-2 py-0.5 rounded bg-sky-500/20 text-sky-300">
            1× KETUKAN
          </span>
          <p className="font-extrabold text-white">Tok!</p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Mengesahkan satu agenda sidang, menerima/menolak interupsi, atau putusan sela.
          </p>
        </div>

        <div className="rounded-xl bg-[#11225E] border border-emerald-400/40 p-3 space-y-1">
          <span className="inline-block text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
            2× KETUKAN
          </span>
          <p className="font-extrabold text-white">Tok! Tok!</p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Menskors (menunda sementara) persidangan atau mencabut skors saat dilanjutkan.
          </p>
        </div>

        <div className="rounded-xl bg-[#11225E] border border-amber-400/40 p-3 space-y-1">
          <span className="inline-block text-[10px] font-black px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
            3× KETUKAN
          </span>
          <p className="font-extrabold text-white">Tok! Tok! Tok!</p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Membuka persidangan secara resmi di awal dan menutup sidang secara resmi di akhir.
          </p>
        </div>

        <div className="rounded-xl bg-[#11225E] border border-rose-400/40 p-3 space-y-1">
          <span className="inline-block text-[10px] font-black px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
            BERUNTUN (4×+)
          </span>
          <p className="font-extrabold text-white">Tok-tok-tok!</p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Menertibkan dan menenangkan suasana ruang sidang ketika gaduh atau ricuh.
          </p>
        </div>
      </div>

      <p className="text-[11px] text-center text-sky-200 bg-[#0F1E4E] py-2 px-3 rounded-lg border border-[#223C94] font-semibold">
        Etika Interupsi: Angkat tangan → Ucapkan &ldquo;Interupsi, Yang Mulia!&rdquo; → Tunggu izin Hakim sebelum berbicara.
      </p>
    </div>
  );
}

function VideoExplainerCard({ video }: { video: HukumVideoMeta }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openVideoModal = () => {
    playSfx('click');
    window.dispatchEvent(new Event('bina-nusa-video-play'));
    setIsModalOpen(true);
  };

  const closeVideoModal = () => {
    playSfx('click');
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);

  return (
    <>
      {/* Kartu Pemicu Ringkas di Dalam Halaman Materi */}
      <button
        type="button"
        data-video-player="true"
        onClick={openVideoModal}
        className="w-full rounded-2xl bg-[#081236] hover:bg-[#0D1C52] text-white border border-[#162766] p-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 text-left transition-colors shadow-xs cursor-pointer group"
      >
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <span className="w-11 h-11 rounded-xl bg-[#1DB954] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
            <PlayCircle className="w-6 h-6" />
          </span>
          <div className="min-w-0 space-y-0.5">
            <p className="text-[10px] font-black uppercase tracking-wider text-[#4ADE80]">
              Video Motion 3D • {video.durationLabel}
            </p>
            <p className="text-sm sm:text-[15px] font-extrabold text-white leading-snug">
              {video.title}
            </p>
            <p className="text-xs text-slate-300 line-clamp-2 sm:line-clamp-1">
              {video.subtitle}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1DB954] group-hover:bg-[#18A349] text-white text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors">
          <PlayCircle className="w-4 h-4" />
          <span>Tonton Video</span>
        </span>
      </button>

      {/* Pop-Up Modal Video: Full Layar di HP, Besar di Tengah di Desktop */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          data-video-player="true"
          onClick={closeVideoModal}
          className="fixed inset-0 z-50 bg-black/90 sm:bg-black/85 sm:backdrop-blur-sm flex items-center justify-center sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-dvh sm:h-[90dvh] sm:max-h-[880px] sm:w-auto sm:aspect-[9/16] bg-[#04091D] sm:rounded-2xl overflow-hidden sm:border-2 sm:border-[#1DB954]/60 shadow-2xl flex items-center justify-center"
          >
            {/* Tombol Tutup Jelas di Kanan Atas */}
            <button
              type="button"
              onClick={closeVideoModal}
              aria-label="Tutup video"
              title="Tutup video (Esc)"
              className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-rose-600 text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <video
              key={video.src}
              src={video.src}
              controls
              autoPlay
              playsInline
              onPlay={() => window.dispatchEvent(new Event('bina-nusa-video-play'))}
              className="w-full h-full object-contain sm:object-cover bg-black"
            >
              Browser Anda tidak mendukung pemutar video HTML5.
            </video>
          </div>
        </div>
      )}
    </>
  );
}

export default function BukuMateriHukumPage() {
  const articleRef = useRef<HTMLElement | null>(null);
  const [activeTrack, setActiveTrack] = useState<HukumTrack>('kuhp');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(HUKUM_MATERI_LIST[0].id);

  const filteredChapters = useMemo(() => {
    const base = HUKUM_MATERI_LIST.filter((item) => item.track === activeTrack);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.paragraphs.some((p) => p.toLowerCase().includes(q))
    );
  }, [activeTrack, searchQuery]);

  const activeChapter = useMemo(() => {
    return (
      filteredChapters.find((item) => item.id === selectedId) ??
      filteredChapters[0] ??
      HUKUM_MATERI_LIST[0]
    );
  }, [filteredChapters, selectedId]);

  const activeIndex = filteredChapters.findIndex(
    (item) => item.id === activeChapter.id
  );
  const prevChapter = activeIndex > 0 ? filteredChapters[activeIndex - 1] : null;
  const nextChapter =
    activeIndex >= 0 && activeIndex < filteredChapters.length - 1
      ? filteredChapters[activeIndex + 1]
      : null;

  const scrollToArticle = () => {
    requestAnimationFrame(() => {
      articleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleChangeTrack = (nextTrack: HukumTrack) => {
    if (nextTrack === activeTrack) return;
    playSfx('tab');
    setActiveTrack(nextTrack);
    setSearchQuery('');
    const first = HUKUM_MATERI_LIST.find((item) => item.track === nextTrack);
    if (first) setSelectedId(first.id);
  };

  const handleSelectChapter = (chapterId: string) => {
    if (chapterId === activeChapter.id) return;
    playSfx('pageFlip');
    setSelectedId(chapterId);
    scrollToArticle();
  };

  const trackMeta = HUKUM_TRACK_META[activeChapter.track];
  const activeVideo = getHukumChapterVideo(activeChapter);

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Header Atas Seragam */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white border-b border-[#162766] px-3 sm:px-6 h-14 flex items-center justify-between gap-2 shrink-0">
        <Link
          href="/ruang/literasi-hukum"
          onClick={() => playSfx('click')}
          aria-label="Kembali ke Ruang Literasi Hukum"
          title="Kembali ke Ruang Literasi Hukum"
          className="w-9 h-9 rounded-lg bg-red-600 hover:bg-red-700 text-white inline-flex items-center justify-center transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>

        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold tracking-tight min-w-0">
          <BookOpen className="w-4 h-4 text-[#1DB954] shrink-0" />
          <h1 className="truncate">Buku Materi Literasi Hukum</h1>
        </div>

        <div className="flex items-center shrink-0">
          <SoundToggleButton />
        </div>
      </header>

      {/* Kontainer Utama */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-5 flex-1">
        {/* Bar Pilihan Modul */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-2.5 sm:px-5 sm:py-3.5">
          <div className="w-full sm:w-auto sm:inline-grid grid grid-cols-3 items-stretch p-1 rounded-xl bg-slate-100 border border-slate-200/80 gap-1">
            <button
              type="button"
              onClick={() => handleChangeTrack('kuhp')}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1.5 sm:px-4 py-2 rounded-lg text-[11px] sm:text-sm font-extrabold leading-tight text-center transition-all cursor-pointer ${
                activeTrack === 'kuhp'
                  ? 'bg-[#081236] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#081236]'
              }`}
            >
              <Gavel className="w-4 h-4 text-[#1DB954] shrink-0" />
              <span>KUHP (Pidana)</span>
            </button>

            <button
              type="button"
              onClick={() => handleChangeTrack('kuhper')}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1.5 sm:px-4 py-2 rounded-lg text-[11px] sm:text-sm font-extrabold leading-tight text-center transition-all cursor-pointer ${
                activeTrack === 'kuhper'
                  ? 'bg-[#081236] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#081236]'
              }`}
            >
              <Scale className="w-4 h-4 text-[#1D63ED] shrink-0" />
              <span>KUHPerdata</span>
            </button>

            <button
              type="button"
              onClick={() => handleChangeTrack('ketatanegaraan')}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1.5 sm:px-4 py-2 rounded-lg text-[11px] sm:text-sm font-extrabold leading-tight text-center transition-all cursor-pointer ${
                activeTrack === 'ketatanegaraan'
                  ? 'bg-[#081236] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#081236]'
              }`}
            >
              <Landmark className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Trias &amp; Hierarki</span>
            </button>
          </div>
        </div>

        {/* Grid 2 Kolom: Daftar Bab di Kiri & Bacaan di Kanan */}
        <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-5 items-start">
          {/* Sidebar Daftar Bab */}
          <aside className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 space-y-3 lg:sticky lg:top-[72px]">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari bab materi hukum..."
                className="w-full h-10 pl-9 pr-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1D63ED] focus:bg-white"
              />
            </div>

            <div className="space-y-1.5 max-h-[65vh] overflow-y-auto pr-0.5">
              {filteredChapters.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">
                  Topik tidak ditemukan. Coba kata kunci lain.
                </p>
              ) : (
                filteredChapters.map((chap) => {
                  const isActive = chap.id === activeChapter.id;
                  return (
                    <button
                      key={chap.id}
                      type="button"
                      onClick={() => handleSelectChapter(chap.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#081236] text-white shadow-xs'
                          : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-black shrink-0 ${
                          isActive
                            ? 'bg-[#1D63ED] text-white'
                            : 'bg-slate-200/80 text-slate-700'
                        }`}
                      >
                        {chap.chapterNumber}
                      </span>
                      <span className="text-xs font-bold leading-snug flex-1 line-clamp-2">
                        {chap.title}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          {/* Area Artikel Utama */}
          <article
            ref={articleRef}
            className="scroll-mt-[72px] bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-6 sm:p-8 space-y-6"
          >
            {/* Tajuk Bab */}
            <div className="space-y-2.5 border-b border-slate-200/80 pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-sky-100/80 text-[#1D63ED] text-[11px] font-black uppercase tracking-wider">
                  {trackMeta.label} • BAB {activeChapter.chapterNumber}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#081236] tracking-tight">
                {activeChapter.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeChapter.summary}
              </p>
            </div>

            {/* Pemutar Narasi Audio Bab Aktif */}
            <MentorAudioPlayer
              key={activeChapter.id}
              audioSrc={activeChapter.audioSrc}
              label={`Audio Mentor • Bab ${activeChapter.chapterNumber}`}
            />

            {/* Video Motion 3D Pendukung Bab */}
            <VideoExplainerCard video={activeVideo} />

            {/* Visual Diagram Khusus (Trias Politica, Piramida Hierarki, & Tata Cara Sidang) */}
            {activeChapter.visualDiagram === 'trias-politica' && <TriasPoliticaDiagram />}
            {activeChapter.visualDiagram === 'hierarki-hukum' && <HierarkiHukumDiagram />}
            {activeChapter.visualDiagram === 'tata-cara-sidang' && <TataCaraSidangDiagram />}

            {/* Paragraf Penjelasan */}
            <div className="space-y-4 text-sm sm:text-[15px] text-slate-700 leading-7">
              {activeChapter.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Kotak Poin Penting Materi */}
            {activeChapter.keyPoints && activeChapter.keyPoints.length > 0 && (
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-5 sm:p-6 space-y-3">
                <p className="text-xs font-black uppercase tracking-wider text-[#081236]">
                  POIN PENTING MATERI
                </p>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {activeChapter.keyPoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1D63ED] mt-2 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Contoh Nyata / Catatan */}
            <div className="rounded-2xl bg-amber-50/90 border border-amber-200 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
              <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-extrabold">{activeChapter.exampleTitle}</p>
                <p className="leading-relaxed">{activeChapter.exampleText}</p>
              </div>
            </div>

            {/* Navigasi Bawah Bab */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={!prevChapter}
                onClick={() => prevChapter && handleSelectChapter(prevChapter.id)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-extrabold text-slate-700 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                disabled={!nextChapter}
                onClick={() => nextChapter && handleSelectChapter(nextChapter.id)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-5 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#114496] text-white text-xs font-extrabold disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
              >
                <span>Selanjutnya</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
