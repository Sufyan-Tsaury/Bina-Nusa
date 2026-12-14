'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Search,
  Microscope,
  Zap,
  Volume2,
  VolumeX,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { SAINS_MATERI_LIST, SainsTrack } from '@/data/sainsMateriData';
import MentorAudioPlayer from '@/components/MentorAudioPlayer';
import {
  playSfx,
  isSoundMuted,
  toggleSoundMuted,
  SOUND_EVENT_NAME,
} from '@/lib/soundEngine';
import { completeRoomActivity, getProgress } from '@/lib/storage';

export default function BukuMateriSainsPage() {
  const [activeTrack, setActiveTrack] = useState<SainsTrack>('biologi');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(SAINS_MATERI_LIST[0].id);
  const [muted, setMuted] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    setMuted(isSoundMuted());
    const progress = getProgress();
    setCompletedIds(progress.completedActivities['sains'] ?? []);

    const syncSound = () => setMuted(isSoundMuted());
    window.addEventListener(SOUND_EVENT_NAME, syncSound);
    return () => window.removeEventListener(SOUND_EVENT_NAME, syncSound);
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
  };

  const handleMarkDone = () => {
    const updated = completeRoomActivity('sains', activeChapter.id, 30);
    setCompletedIds(updated.completedActivities['sains'] ?? []);
    playSfx('success');
  };

  const isChapterDone = completedIds.includes(activeChapter.id);

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Pemutar Narasi Audio Bab Aktif */}
      <MentorAudioPlayer audioSrc={`/audio/materi/${activeChapter.id}.mp3`} />

      {/* Header Atas */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white border-b border-[#162766] px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link
          href="/ruang/sains"
          onClick={() => playSfx('click')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-200 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ruang Sains</span>
        </Link>

        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#1DB954]" />
          <h1 className="text-sm sm:text-base font-extrabold tracking-tight">
            Buku Materi Sains
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMuted(toggleSoundMuted())}
            aria-label={muted ? 'Nyalakan Efek Suara' : 'Matikan Efek Suara'}
            className="w-9 h-9 rounded-lg bg-[#1D63ED] hover:bg-[#1752C7] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {muted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          <Link
            href="/ruang/sains"
            onClick={() => playSfx('click')}
            className="h-9 px-3.5 rounded-lg bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Lab Sains</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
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
          <aside className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 space-y-3 lg:sticky lg:top-21">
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
          <article className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-6 sm:p-8 space-y-6">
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
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={activeIndex <= 0}
                onClick={() => {
                  if (activeIndex > 0) {
                    handleSelectChapter(filteredChapters[activeIndex - 1].id);
                  }
                }}
                className="h-10 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-extrabold text-slate-700 disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Bab Sebelumnya</span>
              </button>

              <button
                type="button"
                onClick={handleMarkDone}
                className={`h-10 px-4 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  isChapterDone
                    ? 'bg-emerald-100 text-emerald-900'
                    : 'bg-[#1DB954] hover:bg-[#189e47] text-white shadow-xs'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {isChapterDone ? 'Sudah Dipelajari' : 'Tandai Selesai (+30 XP)'}
                </span>
              </button>

              <button
                type="button"
                disabled={
                  activeIndex === -1 || activeIndex >= filteredChapters.length - 1
                }
                onClick={() => {
                  if (activeIndex < filteredChapters.length - 1) {
                    handleSelectChapter(filteredChapters[activeIndex + 1].id);
                  }
                }}
                className="h-10 px-4 rounded-xl bg-[#081236] hover:bg-[#11225E] text-xs font-extrabold text-white disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Bab Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}