'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  HelpCircle,
  Lightbulb,
  Search,
  PlayCircle,
  X,
} from 'lucide-react';
import { LITERASI_DIGITAL_MATERI } from '@/data/literasiDigitalMateriData';
import MentorAudioPlayer from '@/components/MentorAudioPlayer';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

interface DigitalVideoMeta {
  src: string;
  title: string;
  subtitle: string;
  durationLabel: string;
}

const DIGITAL_VIDEOS: Record<'keamanan' | 'etika', DigitalVideoMeta> = {
  keamanan: {
    src: '/videos/literasi-digital/keamanan.mp4',
    title: 'Motion 2D: 4 Pilar, Cek Fakta SIFT, Phishing, Sandi & Izin HP',
    subtitle:
      'Ringkasan visual metode SIFT anti-hoaks, 3 tanda bahaya phishing & .apk, kata sandi kuat + 2FA, serta privasi izin aplikasi.',
    durationLabel: '01:49',
  },
  etika: {
    src: '/videos/literasi-digital/etika.mp4',
    title: 'Motion 2D: Jejak Digital, Netiket, Hak Cipta & Rumus TASL',
    subtitle:
      'Dampak jejak digital jangka panjang, 3 prinsip netiket ruang publik, lisensi Creative Commons, serta kredit atribusi TASL.',
    durationLabel: '01:32',
  },
};

function getDigitalChapterVideo(chapterNumber: number): DigitalVideoMeta {
  if (chapterNumber === 4 || chapterNumber === 5) {
    return DIGITAL_VIDEOS.etika;
  }
  return DIGITAL_VIDEOS.keamanan;
}

function VideoExplainerCard({ video }: { video: DigitalVideoMeta }) {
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

export default function LiterasiDigitalMateriPage() {
  const articleRef = useRef<HTMLElement | null>(null);

  const [activeId, setActiveId] = useState<string>(LITERASI_DIGITAL_MATERI[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSelectedOptions({});
  }, [activeId]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LITERASI_DIGITAL_MATERI;
    return LITERASI_DIGITAL_MATERI.filter(
      (chap) =>
        chap.title.toLowerCase().includes(q) ||
        chap.subtitle.toLowerCase().includes(q) ||
        `bab ${chap.number}`.includes(q) ||
        chap.sections.some(
          (sec) =>
            sec.heading.toLowerCase().includes(q) ||
            (sec.paragraphs?.some((p) => p.toLowerCase().includes(q)) ?? false)
        )
    );
  }, [searchQuery]);

  const activeChapter = useMemo(() => {
    return (
      filteredChapters.find((c) => c.id === activeId) ??
      filteredChapters[0] ??
      null
    );
  }, [filteredChapters, activeId]);

  const activeIndex = activeChapter
    ? filteredChapters.findIndex((c) => c.id === activeChapter.id)
    : -1;
  const prevChapter = activeIndex > 0 ? filteredChapters[activeIndex - 1] : null;
  const nextChapter =
    activeIndex >= 0 && activeIndex < filteredChapters.length - 1
      ? filteredChapters[activeIndex + 1]
      : null;

  const correctQuizCount = activeChapter
    ? activeChapter.quizzes.filter((q, idx) => selectedOptions[idx] === q.correctIndex)
        .length
    : 0;

  const scrollToArticle = () => {
    requestAnimationFrame(() => {
      articleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleSelectOption = (qIdx: number, optIdx: number) => {
    if (!activeChapter) return;
    const nextAnswers = { ...selectedOptions, [qIdx]: optIdx };
    setSelectedOptions(nextAnswers);

    const quiz = activeChapter.quizzes[qIdx];
    if (optIdx === quiz.correctIndex) {
      const allCorrect = activeChapter.quizzes.every(
        (item, idx) => nextAnswers[idx] === item.correctIndex
      );
      playSfx(allCorrect ? 'success' : 'click');
    } else {
      playSfx('error');
    }
  };

  const handleToggleChecklist = (key: string) => {
    playSfx('click');
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectChapter = (id: string) => {
    if (id === activeChapter?.id) return;
    playSfx('pageFlip');
    setActiveId(id);
    scrollToArticle();
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Header Atas Seragam */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white border-b border-[#162766] px-3 sm:px-6 h-14 flex items-center justify-between gap-2 shrink-0">
        <Link
          href="/ruang/literasi-digital"
          replace
          onClick={() => playSfx('click')}
          aria-label="Kembali ke Ruang Literasi Digital"
          title="Kembali ke Ruang Literasi Digital"
          className="w-9 h-9 rounded-lg bg-red-600 hover:bg-red-700 text-white inline-flex items-center justify-center transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>

        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold tracking-tight min-w-0">
          <BookOpen className="w-4 h-4 text-[#1DB954] shrink-0" />
          <h1 className="truncate">Buku Materi Literasi Digital</h1>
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
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold bg-[#081236] text-white shadow-xs">
              <BookOpen className="w-4 h-4 text-[#1DB954]" />
              <span>Seri Literasi Digital ({LITERASI_DIGITAL_MATERI.length} Bab)</span>
            </span>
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
                placeholder="Cari topik literasi digital..."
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
                  const isActive = activeChapter?.id === chap.id;
                  const chapNumLabel = String(chap.number).padStart(2, '0');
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
                        {chapNumLabel}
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
            {!activeChapter ? (
              <p className="text-sm text-slate-500">
                Pilih bab materi di samping untuk mulai membaca.
              </p>
            ) : (
              <>
                {/* Tajuk Bab */}
                <div className="space-y-2.5 border-b border-slate-200/80 pb-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-sky-100/80 text-[#1D63ED] text-[11px] font-black uppercase tracking-wider">
                      MODUL LITERASI DIGITAL • BAB{' '}
                      {String(activeChapter.number).padStart(2, '0')}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {activeChapter.readMinutes} menit baca
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-[#081236] tracking-tight">
                    {activeChapter.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeChapter.subtitle}
                  </p>
                </div>

                {/* Pemutar Audio Penjelasan Mentor */}
                <MentorAudioPlayer
                  key={activeChapter.id}
                  audioSrc={`/audio/materi/${activeChapter.id}.mp3`}
                  label={`Audio Mentor • Bab ${String(activeChapter.number).padStart(2, '0')}`}
                />

                {/* Video Motion 2D Pendukung Materi */}
                <VideoExplainerCard video={getDigitalChapterVideo(activeChapter.number)} />

                {/* Tujuan Pembelajaran */}
                <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-4 sm:p-5 space-y-2.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                    Tujuan Pembelajaran
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-emerald-950 leading-relaxed">
                    {activeChapter.learningObjectives.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Isi Bagian Materi */}
                <div className="space-y-7">
                  {activeChapter.sections.map((sec, idx) => (
                    <section key={idx} className="space-y-4">
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1741]">
                        {sec.heading}
                      </h3>

                      {sec.paragraphs?.map((p, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-sm sm:text-[15px] text-slate-700 leading-7"
                        >
                          {p}
                        </p>
                      ))}

                      {sec.bullets && sec.bullets.length > 0 && (
                        <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed pl-1">
                          {sec.bullets.map((item, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#1554B8] mt-2 shrink-0" />
                              <span>
                                {item.label && (
                                  <strong className="text-[#0B1741]">{item.label}: </strong>
                                )}
                                {item.text}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {sec.callout && (
                        <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 sm:p-5 space-y-2.5">
                          <p className="text-xs sm:text-sm font-extrabold text-sky-950 uppercase tracking-wide">
                            {sec.callout.title}
                          </p>
                          {sec.callout.intro && (
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                              {sec.callout.intro}
                            </p>
                          )}
                          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {sec.callout.points.map((pt, ptIdx) => (
                              <li key={ptIdx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#1554B8] mt-2 shrink-0" />
                                <span>
                                  {pt.label && (
                                    <strong className="text-sky-950">{pt.label}: </strong>
                                  )}
                                  {pt.text}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {sec.table && (
                        <div className="overflow-x-auto rounded-2xl border border-slate-200">
                          <table className="w-full text-left border-collapse text-xs sm:text-sm">
                            <thead>
                              <tr className="bg-[#081236] text-white">
                                {sec.table.headers.map((head) => (
                                  <th key={head} className="px-4 py-3 font-extrabold">
                                    {head}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {sec.table.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className={rIdx % 2 === 1 ? 'bg-slate-50/80' : 'bg-white'}
                                >
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-4 py-3 align-top leading-relaxed ${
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

                      {sec.stepsIntro && (
                        <p className="text-sm text-slate-700 font-medium">
                          {sec.stepsIntro}
                        </p>
                      )}

                      {sec.numberedSteps && sec.numberedSteps.length > 0 && (
                        <ol className="space-y-3">
                          {sec.numberedSteps.map((step, sIdx) => (
                            <li
                              key={sIdx}
                              className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4 flex items-start gap-3"
                            >
                              <span className="w-6 h-6 rounded-full bg-[#081236] text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                                {sIdx + 1}
                              </span>
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                <strong className="text-[#0B1741]">{step.title}: </strong>
                                {step.description}
                              </p>
                            </li>
                          ))}
                        </ol>
                      )}

                      {sec.stepGroups && sec.stepGroups.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {sec.stepGroups.map((group, gIdx) => (
                            <div
                              key={gIdx}
                              className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4 sm:p-5 space-y-3"
                            >
                              <p className="text-sm font-extrabold text-[#0B1741]">
                                {group.title}
                              </p>
                              <ol className="space-y-2.5">
                                {group.steps.map((step, stIdx) => (
                                  <li key={stIdx} className="flex items-start gap-2.5">
                                    <span className="w-5 h-5 rounded-full bg-[#1554B8] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                      {stIdx + 1}
                                    </span>
                                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                      <strong className="text-[#0B1741]">{step.title}: </strong>
                                      {step.description}
                                    </p>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          ))}
                        </div>
                      )}

                      {sec.secondaryCallout && (
                        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2.5">
                          <p className="text-xs sm:text-sm font-extrabold text-[#0B1741] uppercase tracking-wide">
                            {sec.secondaryCallout.title}
                          </p>
                          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {sec.secondaryCallout.points.map((pt, ptIdx) => (
                              <li key={ptIdx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#1DB954] mt-2 shrink-0" />
                                <span>
                                  {pt.label && (
                                    <strong className="text-[#0B1741]">{pt.label}: </strong>
                                  )}
                                  {pt.text}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {sec.caseStudy && (
                        <div className="rounded-2xl bg-amber-50/90 border border-amber-200 p-4 sm:p-5 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                            <p className="text-xs sm:text-sm font-extrabold text-amber-950 uppercase tracking-wide">
                              {sec.caseStudy.title}
                            </p>
                          </div>
                          <p className="text-xs sm:text-sm text-amber-950/90 leading-relaxed">
                            <strong>Situasi: </strong>
                            {sec.caseStudy.situation}
                          </p>
                          <div className="space-y-2 pt-1">
                            <p className="text-xs font-extrabold text-amber-900">
                              {sec.caseStudy.analysisLabel}
                            </p>
                            <ul className="space-y-2 text-xs sm:text-sm text-amber-950/90 leading-relaxed">
                              {sec.caseStudy.points.map((pt, ptIdx) => (
                                <li key={ptIdx} className="flex items-start gap-2">
                                  <span className="text-amber-700 font-bold shrink-0">▸</span>
                                  <span>
                                    <strong>{pt.label}: </strong>
                                    {pt.text}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}

                      {sec.checklist && (
                        <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 sm:p-5 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-xs sm:text-sm text-slate-600">
                              {sec.checklist.intro}
                            </p>
                            <span className="text-xs font-extrabold text-[#1554B8]">
                              {
                                sec.checklist.items.filter(
                                  (_, itemIdx) =>
                                    checkedItems[`${activeChapter.id}-${itemIdx}`]
                                ).length
                              }
                              /{sec.checklist.items.length} tercentang
                            </span>
                          </div>
                          <div className="space-y-2">
                            {sec.checklist.items.map((item, itemIdx) => {
                              const key = `${activeChapter.id}-${itemIdx}`;
                              const isChecked = Boolean(checkedItems[key]);
                              return (
                                <button
                                  key={key}
                                  type="button"
                                  onClick={() => handleToggleChecklist(key)}
                                  className={`w-full text-left p-3 rounded-xl border flex items-start gap-3 transition-all cursor-pointer ${
                                    isChecked
                                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#1554B8]'
                                  }`}
                                >
                                  <span
                                    className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                      isChecked
                                        ? 'bg-[#1DB954] border-[#1DB954] text-white'
                                        : 'bg-white border-slate-300'
                                    }`}
                                  >
                                    {isChecked && (
                                      <svg
                                        viewBox="0 0 12 12"
                                        className="w-3 h-3"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      >
                                        <path d="M2.5 6.2 5 8.7 9.5 3.5" />
                                      </svg>
                                    )}
                                  </span>
                                  <span className="text-xs sm:text-sm leading-relaxed">
                                    {item}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </section>
                  ))}
                </div>

                {/* Evaluasi Pemahaman */}
                <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-5 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B1741]">
                      <HelpCircle className="w-4 h-4 text-[#1DB954]" />
                      <span>Evaluasi Pemahaman Bab {activeChapter.number}</span>
                    </div>
                    <span className="text-xs font-extrabold text-emerald-700">
                      {correctQuizCount}/{activeChapter.quizzes.length} benar
                    </span>
                  </div>

                  <div className="space-y-5">
                    {activeChapter.quizzes.map((quiz, qIdx) => {
                      const chosenIdx = selectedOptions[qIdx];
                      const hasAnswered = chosenIdx !== undefined;
                      return (
                        <div
                          key={qIdx}
                          className="space-y-3 pt-4 first:pt-0 border-t first:border-t-0 border-slate-200"
                        >
                          <p className="text-sm font-bold text-slate-900">
                            {qIdx + 1}. {quiz.question}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {quiz.options.map((opt, optIdx) => {
                              const isCorrect = optIdx === quiz.correctIndex;
                              const chosen = chosenIdx === optIdx;
                              let style =
                                'bg-white border-slate-200 text-slate-800 hover:border-[#0B1741]';
                              if (hasAnswered) {
                                if (isCorrect) {
                                  style =
                                    'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                                } else if (chosen) {
                                  style = 'bg-rose-50 border-rose-400 text-rose-900';
                                }
                              }
                              const label = String.fromCharCode(65 + optIdx);
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  onClick={() => handleSelectOption(qIdx, optIdx)}
                                  className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer flex items-start gap-2 ${style}`}
                                >
                                  <span className="font-black shrink-0">{label}.</span>
                                  <span>{opt}</span>
                                </button>
                              );
                            })}
                          </div>
                          {hasAnswered && (
                            <p className="p-3 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                              {quiz.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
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
              </>
            )}
          </article>
        </div>
      </main>
    </div>
  );
}