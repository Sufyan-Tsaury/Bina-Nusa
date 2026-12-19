'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { LITERASI_NUSANTARA_MATERI } from '@/data/literasiNusantaraMateriData';
import { completeRoomActivity, getProgress } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';
import MentorAudioPlayer from '@/components/MentorAudioPlayer';

export default function LiterasiNusantaraMateriPage() {
  const [activeId, setActiveId] = useState<string>(LITERASI_NUSANTARA_MATERI[0].id);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [openCardIdx, setOpenCardIdx] = useState<number | null>(0);
  const [selectedTermIdx, setSelectedTermIdx] = useState<number | null>(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showReflection, setShowReflection] = useState(false);

  useEffect(() => {
    const sync = () => {
      const progress = getProgress();
      setCompletedIds(progress.completedActivities['literasi-nusantara'] || []);
    };
    sync();
    window.addEventListener('bina-nusa-storage', sync);
    return () => window.removeEventListener('bina-nusa-storage', sync);
  }, []);

  useEffect(() => {
    setOpenCardIdx(0);
    setSelectedTermIdx(0);
    setShowTranscript(false);
    setShowReflection(false);
  }, [activeId]);

  const activeIndex = Math.max(
    0,
    LITERASI_NUSANTARA_MATERI.findIndex((c) => c.id === activeId)
  );
  const activeChapter = LITERASI_NUSANTARA_MATERI[activeIndex];
  const prevChapter = activeIndex > 0 ? LITERASI_NUSANTARA_MATERI[activeIndex - 1] : null;
  const nextChapter =
    activeIndex < LITERASI_NUSANTARA_MATERI.length - 1
      ? LITERASI_NUSANTARA_MATERI[activeIndex + 1]
      : null;

  const isDone = completedIds.includes(activeChapter.id);
  const doneCount = LITERASI_NUSANTARA_MATERI.filter((c) =>
    completedIds.includes(c.id)
  ).length;
  const progressPercent = Math.round(
    (doneCount / LITERASI_NUSANTARA_MATERI.length) * 100
  );

  const chapterCorrectCount = activeChapter.quizzes.reduce((total, quiz, idx) => {
    const key = `${activeChapter.id}-${idx}`;
    return total + (quizAnswers[key] === quiz.correctIndex ? 1 : 0);
  }, 0);

  const allQuizzesAnswered = activeChapter.quizzes.every(
    (_, idx) => quizAnswers[`${activeChapter.id}-${idx}`] !== undefined
  );

  const handleMarkComplete = (silent = false) => {
    if (!silent) playSfx('success');
    const updated = completeRoomActivity('literasi-nusantara', activeChapter.id);
    setCompletedIds(updated.completedActivities['literasi-nusantara'] || []);
  };

  const handleSelectChapter = (chapterId: string) => {
    playSfx('pageFlip');
    setActiveId(chapterId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswerQuiz = (quizIdx: number, optionIdx: number) => {
    const key = `${activeChapter.id}-${quizIdx}`;
    setQuizAnswers((prev) => {
      const next = { ...prev, [key]: optionIdx };
      const allCorrect = activeChapter.quizzes.every(
        (q, i) => next[`${activeChapter.id}-${i}`] === q.correctIndex
      );
      if (optionIdx === activeChapter.quizzes[quizIdx].correctIndex) {
        if (allCorrect) {
          handleMarkComplete(false);
        } else {
          playSfx('success');
        }
      } else {
        playSfx('error');
      }
      return next;
    });
  };

  const handleResetChapterQuiz = () => {
    playSfx('click');
    setQuizAnswers((prev) => {
      const next = { ...prev };
      activeChapter.quizzes.forEach((_, idx) => {
        delete next[`${activeChapter.id}-${idx}`];
      });
      return next;
    });
  };

  const activeTerm =
    selectedTermIdx !== null ? activeChapter.glossary[selectedTermIdx] : null;

  return (
    <div className="min-h-dvh bg-[#EEF3F9] text-slate-900">
      <MentorAudioPlayer audioSrc={`/audio/materi/${activeChapter.id}.mp3`} />

      <header className="sticky top-0 z-30 bg-[#081236] text-white border-b border-[#162766] shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/ruang/literasi-nusantara"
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
                  Pustaka Nusantara ({doneCount}/{LITERASI_NUSANTARA_MATERI.length} Bab)
                </span>
              </p>
              <h1 className="text-sm sm:text-base font-extrabold truncate">
                Buku Materi Ruang Literasi Nusantara
              </h1>
            </div>
          </div>
          <SoundToggleButton />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
        <section className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600">
            <span>Progres Bacaan Literasi Nusantara</span>
            <span className="text-[#0B1741]">
              {doneCount} dari {LITERASI_NUSANTARA_MATERI.length} bab selesai ({progressPercent}%)
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-[#1DB954] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1">
            {LITERASI_NUSANTARA_MATERI.map((chap) => {
              const active = chap.id === activeChapter.id;
              const chapDone = completedIds.includes(chap.id);
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => handleSelectChapter(chap.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#081236] border-[#081236] text-white shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#1554B8]'
                  }`}
                >
                  {chapDone ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1DB954] shrink-0" />
                  ) : (
                    <span
                      className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {chap.number}
                    </span>
                  )}
                  <span>Bab {chap.number}</span>
                </button>
              );
            })}
          </div>
        </section>

        <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900">
                Bab {activeChapter.number}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                {activeChapter.theme}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {activeChapter.readMinutes} menit baca
              </span>
              {isDone && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  Sudah Dibaca
                </span>
              )}
            </div>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-black text-[#0B1741] tracking-tight">
              {activeChapter.title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {activeChapter.subtitle}
            </p>

            <div className="mt-4 rounded-2xl bg-[#F2F7FF] border border-[#D8E6FF] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0B1741]">
                  <Volume2 className="w-4 h-4 text-[#1554B8] shrink-0" />
                  <span>Narasi suara otomatis aktif. Gunakan tombol suara di kanan atas untuk membisukan.</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setShowTranscript((prev) => !prev);
                  }}
                  className="text-xs font-bold text-[#1554B8] hover:underline cursor-pointer"
                >
                  {showTranscript ? 'Sembunyikan Teks Narasi' : 'Baca Teks Narasi'}
                </button>
              </div>
              {showTranscript && (
                <p className="mt-3 pt-3 border-t border-[#D8E6FF] text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {activeChapter.audioScript}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-5">
            {activeChapter.sections.map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h3 className="text-lg font-extrabold text-[#0B1741]">
                  {sec.heading}
                </h3>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-sm sm:text-[15px] text-slate-700 leading-7">
                    {p}
                  </p>
                ))}
                {sec.callout && (
                  <div className="mt-3 rounded-2xl bg-sky-50 border border-sky-200 p-4 sm:p-5">
                    <p className="text-xs sm:text-sm font-extrabold text-sky-950 uppercase tracking-wide">
                      {sec.callout.title}
                    </p>
                    <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {sec.callout.points.map((pt, ptIdx) => (
                        <li key={ptIdx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1554B8] mt-2 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            ))}
          </div>

          <section className="space-y-3 pt-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B1741]">
              <Compass className="w-4 h-4 text-[#1554B8]" />
              <span>Kartu Eksplorasi Bab {activeChapter.number}</span>
            </div>
            <div className="space-y-2.5">
              {activeChapter.exploreCards.map((card, idx) => {
                const opened = openCardIdx === idx;
                return (
                  <div
                    key={card.title}
                    className={`rounded-2xl border transition-colors ${
                      opened
                        ? 'border-[#1554B8] bg-[#F6F9FF]'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        setOpenCardIdx(opened ? null : idx);
                      }}
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-[#0B1741]">
                          {card.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {card.region} · {card.period}
                        </p>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                          opened ? 'rotate-180 text-[#1554B8]' : ''
                        }`}
                      />
                    </button>
                    {opened && (
                      <div className="px-4 pb-4 space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-[#D8E6FF] pt-3">
                        <p className="font-semibold text-[#0B1741]">{card.summary}</p>
                        <p>{card.detail}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-3 pt-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B1741]">
              Glosarium Ringkas
            </p>
            <div className="flex flex-wrap gap-2">
              {activeChapter.glossary.map((item, idx) => {
                const selected = selectedTermIdx === idx;
                return (
                  <button
                    key={item.term}
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setSelectedTermIdx(idx);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#0B1741] border-[#0B1741] text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#1554B8]'
                    }`}
                  >
                    {item.term}
                  </button>
                );
              })}
            </div>
            {activeTerm && (
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <span className="font-extrabold text-[#0B1741]">{activeTerm.term}: </span>
                {activeTerm.definition}
              </div>
            )}
          </section>

          <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B1741]">
                <HelpCircle className="w-4 h-4 text-[#1DB954]" />
                <span>Cek Pemahaman Bab {activeChapter.number}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold text-emerald-700">
                  {chapterCorrectCount}/{activeChapter.quizzes.length} benar
                </span>
                {Object.keys(quizAnswers).some((k) =>
                  k.startsWith(`${activeChapter.id}-`)
                ) && (
                  <button
                    type="button"
                    onClick={handleResetChapterQuiz}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-[#0B1741] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Ulangi</span>
                  </button>
                )}
              </div>
            </div>

            {activeChapter.quizzes.map((quiz, qIdx) => {
              const key = `${activeChapter.id}-${qIdx}`;
              const chosen = quizAnswers[key];
              const answered = chosen !== undefined;
              return (
                <div key={key} className="space-y-2.5 pt-2 border-t border-slate-200 first:border-t-0 first:pt-0">
                  <p className="text-sm font-bold text-slate-900">
                    {qIdx + 1}. {quiz.question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {quiz.options.map((opt, optIdx) => {
                      const isCorrect = optIdx === quiz.correctIndex;
                      const isChosen = chosen === optIdx;
                      let style =
                        'bg-white border-slate-200 text-slate-800 hover:border-[#0B1741]';
                      if (answered) {
                        if (isCorrect) {
                          style =
                            'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                        } else if (isChosen) {
                          style = 'bg-rose-50 border-rose-400 text-rose-900';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleAnswerQuiz(qIdx, optIdx)}
                          className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className="p-3 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {quiz.explanation}
                    </p>
                  )}
                </div>
              );
            })}

            {allQuizzesAnswered && chapterCorrectCount === activeChapter.quizzes.length && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0" />
                <span>Semua soal bab ini terjawab benar dan progres bacaan sudah tersimpan.</span>
              </div>
            )}
          </div>

          <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setShowReflection((prev) => !prev);
              }}
              className="w-full flex items-center justify-between gap-2 text-left cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-amber-950">
                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Refleksi Singkat</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-amber-700 transition-transform ${
                  showReflection ? 'rotate-180' : ''
                }`}
              />
            </button>
            {showReflection && (
              <p className="mt-2.5 text-xs sm:text-sm text-amber-950/90 leading-relaxed">
                {activeChapter.reflectionPrompt}
              </p>
            )}
          </section>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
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

            <div className="flex flex-wrap items-center gap-2">
              {prevChapter && (
                <button
                  type="button"
                  onClick={() => handleSelectChapter(prevChapter.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Bab {prevChapter.number}</span>
                </button>
              )}

              {nextChapter ? (
                <button
                  type="button"
                  onClick={() => handleSelectChapter(nextChapter.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1741] hover:bg-[#15286B] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>Bab {nextChapter.number}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <Link
                  href={activeChapter.labRoute}
                  onClick={() => handleMarkComplete(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold shadow-sm transition-colors"
                >
                  <span>{activeChapter.labLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}