'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';
import { LITERASI_DIGITAL_MATERI } from '@/data/literasiDigitalMateriData';
import MentorAudioPlayer from '@/components/MentorAudioPlayer';
import { completeRoomActivity, getProgress } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

export default function LiterasiDigitalMateriPage() {
  const [activeId, setActiveId] = useState<string>(LITERASI_DIGITAL_MATERI[0].id);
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

  const activeIndex = LITERASI_DIGITAL_MATERI.findIndex((c) => c.id === activeId);
  const activeChapter =
    activeIndex >= 0
      ? LITERASI_DIGITAL_MATERI[activeIndex]
      : LITERASI_DIGITAL_MATERI[0];
  const isDone = completedIds.includes(activeChapter.id);
  const doneCount = LITERASI_DIGITAL_MATERI.filter((c) =>
    completedIds.includes(c.id)
  ).length;
  const correctQuizCount = activeChapter.quizzes.filter(
    (q, idx) => selectedOptions[idx] === q.correctIndex
  ).length;

  const handleMarkComplete = (silent = false) => {
    if (!silent) playSfx('success');
    const updated = completeRoomActivity(
      'literasi-digital',
      activeChapter.id,
      activeChapter.xpReward
    );
    setCompletedIds(updated.completedActivities['literasi-digital'] || []);
  };

  const handleSelectOption = (qIdx: number, optIdx: number) => {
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

  const handleChangeChapter = (id: string) => {
    if (id === activeChapter.id) return;
    playSfx('pageFlip');
    setActiveId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh bg-[#EEF3F9] text-slate-900">
      <MentorAudioPlayer audioSrc={`/audio/materi/${activeChapter.id}.mp3`} />

      <header className="sticky top-0 z-30 bg-[#081236] text-white border-b border-[#162766] shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/ruang/literasi-digital"
              replace
              onClick={() => playSfx('click')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali</span>
            </Link>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                <span>
                  Pustaka Literasi Digital ({doneCount}/{LITERASI_DIGITAL_MATERI.length} Bab)
                </span>
              </p>
              <h1 className="text-sm sm:text-base font-extrabold truncate">
                Buku Materi Ruang Literasi Digital
              </h1>
            </div>
          </div>
          <SoundToggleButton />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {LITERASI_DIGITAL_MATERI.map((chap) => {
            const active = chap.id === activeChapter.id;
            const chapDone = completedIds.includes(chap.id);
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => handleChangeChapter(chap.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#081236] border-[#081236] text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-[#1554B8]'
                }`}
              >
                {chapDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1DB954] shrink-0" />
                ) : (
                  <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-700 text-[10px] flex items-center justify-center shrink-0">
                    {chap.number}
                  </span>
                )}
                <span>Bab {chap.number}</span>
              </button>
            );
          })}
        </div>

        <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-slate-500">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900 font-bold">
                Bab {activeChapter.number}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {activeChapter.readMinutes} menit baca
              </span>
              <span className="font-bold text-emerald-700">
                +{activeChapter.xpReward} XP
              </span>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                Seri Literasi Digital
              </span>
            </div>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-black text-[#0B1741] tracking-tight">
              {activeChapter.title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {activeChapter.subtitle}
            </p>
          </div>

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
                  <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-4 sm:p-5 space-y-3">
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
                            (_, itemIdx) => checkedItems[`${activeChapter.id}-${itemIdx}`]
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

          <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B1741]">
                <HelpCircle className="w-4 h-4 text-[#1DB954]" />
                <span>Evaluasi Pemahaman Bab {activeChapter.number}</span>
              </div>
              <span className="text-xs font-extrabold text-emerald-700">
                {correctQuizCount}/{activeChapter.quizzes.length} benar (+{activeChapter.xpReward} XP)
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

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={activeIndex <= 0}
                onClick={() => {
                  if (activeIndex > 0) {
                    handleChangeChapter(LITERASI_DIGITAL_MATERI[activeIndex - 1].id);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                onClick={() => handleMarkComplete(false)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  isDone
                    ? 'bg-emerald-100 text-emerald-900'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-[#1DB954]" />
                <span>{isDone ? 'Bab Selesai Dibaca' : 'Tandai Sudah Dibaca'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={activeChapter.labRoute}
                onClick={() => handleMarkComplete(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold shadow-sm transition-colors"
              >
                <span>{activeChapter.labLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                disabled={
                  activeIndex === -1 ||
                  activeIndex >= LITERASI_DIGITAL_MATERI.length - 1
                }
                onClick={() => {
                  if (activeIndex < LITERASI_DIGITAL_MATERI.length - 1) {
                    handleChangeChapter(LITERASI_DIGITAL_MATERI[activeIndex + 1].id);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#081236] hover:bg-[#11225E] text-white text-xs font-bold disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}