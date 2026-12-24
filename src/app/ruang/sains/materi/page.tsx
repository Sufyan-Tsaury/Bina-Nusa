'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Search,
  Microscope,
  Zap,
  Lightbulb,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  PlayCircle,
  X,
} from 'lucide-react';
import { SAINS_MATERI_LIST, SainsTrack } from '@/data/sainsMateriData';
import MentorAudioPlayer from '@/components/MentorAudioPlayer';
import SoundToggleButton from '@/components/SoundToggleButton';
import { playSfx } from '@/lib/soundEngine';
import { completeRoomActivity, getProgress } from '@/lib/storage';

interface SainsVideoMeta {
  src: string;
  title: string;
  subtitle: string;
  durationLabel: string;
}

const SAINS_VIDEOS: Record<SainsTrack, SainsVideoMeta> = {
  biologi: {
    src: '/videos/sains/mikroskop.mp4',
    title: 'Motion 2D: Dunia Mikroskop, Bakteri & 4 Spesimen Sel',
    subtitle:
      'Bedah anatomi Bakteri Prokariotik, beda sel Prokariotik vs Eukariotik, Sel Tumbuhan Elodea, Sel Hewan Epitel, & Protista Paramecium.',
    durationLabel: '01:35',
  },
  listrik: {
    src: '/videos/sains/listrik.mp4',
    title: 'Motion 2D: Rangkaian Listrik, Hukum Ohm & Energi Terbarukan',
    subtitle:
      'Visualisasi rangkaian tertutup, perbandingan Seri vs Paralel, rumus Hukum Ohm (I = V/R), Konduktor–Isolator, & Energi Hijau.',
    durationLabel: '01:25',
  },
};

function VideoExplainerCard({ video }: { video: SainsVideoMeta }) {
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
              Video Motion 2D • {video.durationLabel}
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

export default function BukuMateriSainsPage() {
  const articleRef = useRef<HTMLElement | null>(null);
  const [activeTrack, setActiveTrack] = useState<SainsTrack>('biologi');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(SAINS_MATERI_LIST[0].id);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    const syncProgress = () => {
      const progress = getProgress();
      setCompletedIds(progress.completedActivities['sains'] ?? []);
    };
    syncProgress();
    window.addEventListener('bina-nusa-storage', syncProgress);
    return () => window.removeEventListener('bina-nusa-storage', syncProgress);
  }, []);

  const biologiList = useMemo(
    () => SAINS_MATERI_LIST.filter((item) => item.track === 'biologi'),
    []
  );
  const listrikList = useMemo(
    () => SAINS_MATERI_LIST.filter((item) => item.track === 'listrik'),
    []
  );

  const filteredChapters = useMemo(() => {
    const base = activeTrack === 'biologi' ? biologiList : listrikList;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.paragraphs.some((p) => p.toLowerCase().includes(q))
    );
  }, [activeTrack, searchQuery, biologiList, listrikList]);

  const activeChapter = useMemo(() => {
    return (
      filteredChapters.find((item) => item.id === selectedId) ??
      filteredChapters[0] ??
      SAINS_MATERI_LIST[0]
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
  const hasSearch = Boolean(searchQuery.trim());

  useEffect(() => {
    if (hasSearch || filteredChapters.length === 0 || nextChapter) return;
    const current = getProgress().completedActivities['sains'] ?? [];
    if (!current.includes(activeChapter.id)) {
      const updated = completeRoomActivity('sains', activeChapter.id);
      setCompletedIds(updated.completedActivities['sains'] ?? []);
    }
  }, [activeChapter.id, hasSearch, filteredChapters.length, nextChapter]);

  const scrollToArticle = () => {
    requestAnimationFrame(() => {
      articleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleChangeTrack = (nextTrack: SainsTrack) => {
    if (nextTrack === activeTrack) return;
    playSfx('tab');
    setActiveTrack(nextTrack);
    setSearchQuery('');
    const firstItem = SAINS_MATERI_LIST.find((item) => item.track === nextTrack);
    if (firstItem) setSelectedId(firstItem.id);
  };

  const handleSelectChapter = (id: string) => {
    if (id === activeChapter.id) return;
    playSfx('pageFlip');
    setSelectedId(id);
    scrollToArticle();
  };

  const markChapterDone = (id: string) => {
    const current = getProgress().completedActivities['sains'] ?? [];
    if (current.includes(id)) return;
    const updated = completeRoomActivity('sains', id);
    setCompletedIds(updated.completedActivities['sains'] ?? []);
  };

  const handleNext = () => {
    if (!nextChapter) return;
    markChapterDone(activeChapter.id);
    handleSelectChapter(nextChapter.id);
  };

  const isChapterDone = completedIds.includes(activeChapter.id);

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Header Atas */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white border-b border-[#162766] px-3 sm:px-6 h-14 flex items-center justify-between gap-2 shrink-0">
        <Link
          href="/ruang/sains"
          onClick={() => playSfx('click')}
          aria-label="Kembali ke Ruang Sains"
          title="Kembali ke Ruang Sains"
          className="w-9 h-9 rounded-lg bg-red-600 hover:bg-red-700 text-white inline-flex items-center justify-center transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>

        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold tracking-tight min-w-0">
          <BookOpen className="w-4 h-4 text-[#1DB954] shrink-0" />
          <h1 className="truncate">Buku Materi Sains</h1>
        </div>

        <div className="flex items-center shrink-0">
          <SoundToggleButton />
        </div>
      </header>

      {/* Kontainer Utama */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-5 flex-1">
        {/* Bar Pilihan Modul */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-3 sm:px-5 sm:py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200/80">
            <button
              type="button"
              onClick={() => handleChangeTrack('biologi')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                activeTrack === 'biologi'
                  ? 'bg-[#081236] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#081236]'
              }`}
            >
              <Microscope className="w-4 h-4 text-[#1DB954]" />
              <span>Biologi Sel &amp; Mikroskop</span>
            </button>

            <button
              type="button"
              onClick={() => handleChangeTrack('listrik')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                activeTrack === 'listrik'
                  ? 'bg-[#081236] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#081236]'
              }`}
            >
              <Zap className="w-4 h-4 text-[#1D63ED]" />
              <span>Listrik &amp; Energi</span>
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
                placeholder="Cari topik sel, mikroskop, atau listrik..."
                className="w-full h-10 pl-9 pr-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1D63ED] focus:bg-white"
              />
            </div>

            <div className="space-y-1.5 max-h-[65vh] overflow-y-auto pr-0.5">
              {filteredChapters.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">
                  Topik tidak ditemukan. Coba kata kunci lain.
                </p>
              ) : (
                filteredChapters.map((item) => {
                  const isActive = item.id === activeChapter.id;
                  const isDone = completedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectChapter(item.id)}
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
                        {item.number}
                      </span>
                      <span className="text-xs font-bold leading-snug flex-1 line-clamp-2">
                        {item.title}
                      </span>
                      {isDone && (
                        <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0" />
                      )}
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
                  MODUL {activeChapter.track === 'biologi' ? 'BIOLOGI' : 'LISTRIK'} • BAB{' '}
                  {activeChapter.number}
                </span>

                {isChapterDone && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#16A34A]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Bab Selesai Dibaca</span>
                  </span>
                )}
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
              audioSrc={`/audio/materi/${activeChapter.id}.mp3`}
              label={`Audio Mentor • Bab ${activeChapter.number}`}
            />

            {/* Video Motion 2D Pendukung Materi */}
            <VideoExplainerCard video={SAINS_VIDEOS[activeChapter.track]} />

            {/* Paragraf Penjelasan */}
            <div className="space-y-4 text-sm sm:text-[15px] text-slate-700 leading-7">
              {activeChapter.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Kotak Poin Penting Materi */}
            {activeChapter.bullets && activeChapter.bullets.length > 0 && (
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-5 sm:p-6 space-y-3">
                <p className="text-xs font-black uppercase tracking-wider text-[#081236]">
                  POIN PENTING MATERI
                </p>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {activeChapter.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1D63ED] mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tabel Perbandingan */}
            {activeChapter.tableHeaders && activeChapter.tableRows && (
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#081236] text-white">
                      {activeChapter.tableHeaders.map((head) => (
                        <th key={head} className="px-4 py-3 font-extrabold">
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activeChapter.tableRows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={rIdx % 2 === 1 ? 'bg-slate-50/80' : 'bg-white'}
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 align-top ${
                              cIdx === 0
                                ? 'font-extrabold text-[#081236]'
                                : 'text-slate-700'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Catatan / Tips Lab */}
            {activeChapter.tip && (
              <div className="rounded-2xl bg-amber-50/90 border border-amber-200 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
                <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed">{activeChapter.tip}</p>
              </div>
            )}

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
                onClick={handleNext}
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