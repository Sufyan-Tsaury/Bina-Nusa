'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  Clock,
  HelpCircle,
  Lightbulb,
  Search,
} from 'lucide-react';
import { LITERASI_DIGITAL_MATERI } from '@/data/literasiDigitalMateriData';
import MentorAudioPlayer from '@/components/MentorAudioPlayer';
import { completeRoomActivity, getProgress } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

export default function LiterasiDigitalMateriPage() {
  const router = useRouter();
  const articleRef = useRef<HTMLElement | null>(null);

  const [activeId, setActiveId] = useState<string>(LITERASI_DIGITAL_MATERI[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const sync = () => {
      const progress = getProgress();
      setCompletedIds(progress.completedActivities['literasi-digital'] || []);
    };
    sync();
    window.addEventListener('bina-nusa-storage', sync);
    return () => window.removeEventListener('bina-nusa-storage', sync);
  }, []);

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

  const isDone = activeChapter ? completedIds.includes(activeChapter.id) : false;
  const doneCount = LITERASI_DIGITAL_MATERI.filter((c) =>
    completedIds.includes(c.id)
  ).length;
  const correctQuizCount = activeChapter
    ? activeChapter.quizzes.filter((q, idx) => selectedOptions[idx] === q.correctIndex)
        .length
    : 0;

  const scrollToArticle = () => {
    requestAnimationFrame(() => {
      articleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleMarkComplete = (silent = false) => {
    if (!activeChapter) return;
    if (!silent) playSfx('success');
    const updated = completeRoomActivity(
      'literasi-digital',
      activeChapter.id,
      activeChapter.xpReward
    );
    setCompletedIds(updated.completedActivities['literasi-digital'] || []);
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
      if (allCorrect) {
        handleMarkComplete(false);
      } else {
        playSfx('click');
      }
    } else {
      playSfx('error');
    }
  };

  const handleToggleChecklist = (key: string) => {
    playSfx('click');
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectChapter = (id: string) => {
    playSfx('tab');
    setActiveId(id);
    scrollToArticle();
  };

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Header Atas */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between border-b border-[#162766] shrink-0">
        <button
          type="button"
          onClick={() => {
            playSfx('click');
            router.replace('/ruang/literasi-digital');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Ruang Literasi Digital</span>
          <span className="sm:hidden">Kembali</span>
        </button>

        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold tracking-tight">
          <BookOpen className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Buku Materi Literasi Digital</span>
        </div>

        <div className="flex items-center gap-2">
          <SoundToggleButton />
          <button
            type="button"
            onClick={() => {
              if (!activeChapter) return;
              handleMarkComplete(true);
              playSfx('enterRoom');
              router.push(activeChapter.labRoute);
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1DB954] hover:bg-[#189e47] text-white text-[11px] font-extrabold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="hidden sm:inline">Lab Digital</span>
            <span className="sm:hidden">Lab</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto p-3 sm:p-5 space-y-4">
        {/* Bar Modul & Progres */}
        <section className="rounded-2xl bg-white border border-slate-200 p-3.5 sm:p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 w-fit">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold bg-[#081236] text-white shadow-xs">
              <BookOpen className="w-4 h-4 text-[#1DB954]" />
              <span>Seri Literasi Digital ({LITERASI_DIGITAL_MATERI.length} Bab)</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#1DB954]" />
              <span>
                Progres: {doneCount}/{LITERASI_DIGITAL_MATERI.length} Bab Selesai
              </span>
            </span>
          </div>
        </section>

        {/* Tata Letak Dua Kolom */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Daftar Bab di Kiri */}
          <aside className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-3.5 shadow-2xs space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari topik literasi digital..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-[#1554B8]"
              />
            </div>

            <div className="max-h-[420px] lg:max-h-[620px] overflow-y-auto space-y-1 pr-0.5">
              {filteredChapters.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500">
                  Topik nggak ketemu. Coba kata kunci lain.
                </p>
              ) : (
                filteredChapters.map((chap) => {
                  const isSelected = activeChapter?.id === chap.id;
                  const chapDone = completedIds.includes(chap.id);
                  const chapNumLabel = String(chap.number).padStart(2, '0');
                  return (
                    <button
                      key={chap.id}
                      type="button"
                      onClick={() => handleSelectChapter(chap.id)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-xs transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#081236] text-white font-bold shadow-2xs'
                          : 'text-slate-700 hover:bg-slate-100 font-semibold'
                      }`}
                    >
                      <span className="flex items-start gap-2.5 min-w-0">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold shrink-0 mt-0.5 ${
                            isSelected
                              ? 'bg-[#1554B8] text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {chapNumLabel}
                        </span>
                        <span className="leading-snug">{chap.title}</span>
                      </span>
                      {chapDone && (
                        <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0" />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          {/* Konten Bab Terpilih di Kanan */}
          <article
            ref={articleRef}
            className="lg:col-span-8 scroll-mt-[72px] rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 shadow-2xs space-y-5"
          >
            {!activeChapter ? (
              <p className="text-sm text-slate-500">
                Pilih bab materi di samping buat mulai membaca.
              </p>
            ) : (
              <>
                <div className="border-b border-slate-200 pb-4">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900">
                      Modul Literasi Digital • Bab{' '}
                      {String(activeChapter.number).padStart(2, '0')}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 inline-flex items-center gap-1 normal-case">
                      <Clock className="w-3 h-3" />
                      {activeChapter.readMinutes} menit baca
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 normal-case">
                      +{activeChapter.xpReward} XP
                    </span>
                    {isDone && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        Sudah Dibaca
                      </span>
                    )}
                  </div>

                  <h1 className="mt-2.5 text-xl sm:text-2xl font-black text-[#0B1741] leading-snug">
                    {activeChapter.title}
                  </h1>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {activeChapter.subtitle}
                  </p>
                </div>

                {/* Pemutar Audio Penjelasan Mentor */}
                <MentorAudioPlayer
                  key={activeChapter.id}
                  audioSrc={`/audio/materi/${activeChapter.id}.mp3`}
                  label={`Audio Mentor • Bab ${String(activeChapter.number).padStart(2, '0')}`}
                />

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
                      <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1741]">
                        {sec.heading}
                      </h2>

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
                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-left border-collapse text-xs sm:text-sm">
                            <thead>
                              <tr className="bg-[#081236] text-white">
                                {sec.table.headers.map((head) => (
                                  <th key={head} className="px-3.5 py-2.5 font-extrabold">
                                    {head}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {sec.table.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="border-t border-slate-200 even:bg-slate-50"
                                >
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-3.5 py-2.5 align-top leading-relaxed ${
                                        cIdx === 0
                                          ? 'font-extrabold text-[#0B1741]'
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
                        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 sm:p-5 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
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
                      {correctQuizCount}/{activeChapter.quizzes.length} benar (+
                      {activeChapter.xpReward} XP)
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

                {/* Aksi Bawah Bab */}
                <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {prevChapter && (
                      <button
                        type="button"
                        onClick={() => handleSelectChapter(prevChapter.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-extrabold text-slate-700 cursor-pointer transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Sebelumnya</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleMarkComplete(false)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                        isDone
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-slate-100 hover:bg-slate-200 text-[#0B1741]'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1DB954]" />
                      <span>
                        {isDone
                          ? 'Bab Selesai Dibaca'
                          : `Tandai Sudah Dibaca (+${activeChapter.xpReward} XP)`}
                      </span>
                    </button>
                  </div>

                  {nextChapter ? (
                    <button
                      type="button"
                      onClick={() => handleSelectChapter(nextChapter.id)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#114496] text-white text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      <span>Lanjut Bab Selanjutnya</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        handleMarkComplete(true);
                        playSfx('enterRoom');
                        router.push(activeChapter.labRoute);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#114496] text-white text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      <span>{activeChapter.labLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </>
            )}
          </article>
        </div>
      </main>
    </div>
  );
}