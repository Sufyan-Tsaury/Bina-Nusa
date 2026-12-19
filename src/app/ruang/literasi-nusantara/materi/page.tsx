'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Clock,
  Compass,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Search,
} from 'lucide-react';
import { LITERASI_NUSANTARA_MATERI } from '@/data/literasiNusantaraMateriData';
import MentorAudioPlayer from '@/components/MentorAudioPlayer';
import { completeRoomActivity, getProgress } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

export default function LiterasiNusantaraMateriPage() {
  const router = useRouter();
  const articleRef = useRef<HTMLElement | null>(null);

  const [activeId, setActiveId] = useState<string>(LITERASI_NUSANTARA_MATERI[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [openCardIdx, setOpenCardIdx] = useState<number | null>(0);
  const [selectedTermIdx, setSelectedTermIdx] = useState<number | null>(0);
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

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LITERASI_NUSANTARA_MATERI;
    return LITERASI_NUSANTARA_MATERI.filter(
      (chap) =>
        chap.title.toLowerCase().includes(q) ||
        chap.subtitle.toLowerCase().includes(q) ||
        chap.theme.toLowerCase().includes(q) ||
        `bab ${chap.number}`.includes(q) ||
        chap.sections.some(
          (sec) =>
            sec.heading.toLowerCase().includes(q) ||
            sec.paragraphs.some((p) => p.toLowerCase().includes(q))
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

  const activeChapterId = activeChapter?.id ?? '';

  useEffect(() => {
    setOpenCardIdx(0);
    setSelectedTermIdx(0);
    setShowReflection(false);
  }, [activeChapterId]);

  const activeIndex = activeChapter
    ? filteredChapters.findIndex((c) => c.id === activeChapter.id)
    : -1;
  const prevChapter = activeIndex > 0 ? filteredChapters[activeIndex - 1] : null;
  const nextChapter =
    activeIndex >= 0 && activeIndex < filteredChapters.length - 1
      ? filteredChapters[activeIndex + 1]
      : null;

  const isDone = activeChapter ? completedIds.includes(activeChapter.id) : false;
  const doneCount = LITERASI_NUSANTARA_MATERI.filter((c) =>
    completedIds.includes(c.id)
  ).length;

  const correctQuizCount = activeChapter
    ? activeChapter.quizzes.filter(
        (q, idx) => quizAnswers[`${activeChapter.id}-${idx}`] === q.correctIndex
      ).length
    : 0;

  const allQuizzesAnswered = activeChapter
    ? activeChapter.quizzes.every(
        (_, idx) => quizAnswers[`${activeChapter.id}-${idx}`] !== undefined
      )
    : false;

  const hasChapterAnswers = activeChapter
    ? activeChapter.quizzes.some(
        (_, idx) => quizAnswers[`${activeChapter.id}-${idx}`] !== undefined
      )
    : false;

  const scrollToArticle = () => {
    requestAnimationFrame(() => {
      articleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleMarkComplete = (silent = false) => {
    if (!activeChapter) return;
    if (!silent) playSfx('success');
    const updated = completeRoomActivity('literasi-nusantara', activeChapter.id);
    setCompletedIds(updated.completedActivities['literasi-nusantara'] || []);
  };

  const handleAnswerQuiz = (quizIdx: number, optionIdx: number) => {
    if (!activeChapter) return;
    const key = `${activeChapter.id}-${quizIdx}`;
    const nextAnswers = { ...quizAnswers, [key]: optionIdx };
    setQuizAnswers(nextAnswers);

    const quiz = activeChapter.quizzes[quizIdx];
    if (optionIdx === quiz.correctIndex) {
      const allCorrect = activeChapter.quizzes.every(
        (item, idx) => nextAnswers[`${activeChapter.id}-${idx}`] === item.correctIndex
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

  const handleResetChapterQuiz = () => {
    if (!activeChapter) return;
    playSfx('click');
    setQuizAnswers((prev) => {
      const next = { ...prev };
      activeChapter.quizzes.forEach((_, idx) => {
        delete next[`${activeChapter.id}-${idx}`];
      });
      return next;
    });
  };

  const handleSelectChapter = (id: string) => {
    playSfx('tab');
    setActiveId(id);
    scrollToArticle();
  };

  const activeTerm =
    selectedTermIdx !== null && activeChapter
      ? activeChapter.glossary[selectedTermIdx] ?? null
      : null;

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Header Atas */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between border-b border-[#162766] shrink-0">
        <button
          type="button"
          onClick={() => {
            playSfx('click');
            router.replace('/ruang/literasi-nusantara');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Ruang Literasi Nusantara</span>
          <span className="sm:hidden">Kembali</span>
        </button>

        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold tracking-tight">
          <BookOpen className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Buku Materi Literasi Nusantara</span>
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
            <span className="hidden sm:inline">Ekspedisi</span>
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
              <span>Seri Literasi Nusantara ({LITERASI_NUSANTARA_MATERI.length} Bab)</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#1DB954]" />
              <span>
                Progres: {doneCount}/{LITERASI_NUSANTARA_MATERI.length} Bab Selesai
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
                placeholder="Cari topik literasi nusantara..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-[#1554B8]"
              />
            </div>

            <div className="max-h-[420px] lg:max-h-[620px] overflow-y-auto space-y-1 pr-0.5">
              {filteredChapters.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500">
                  Topik tidak ditemukan. Coba kata kunci lain.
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
                Pilih bab materi di samping untuk mulai membaca.
              </p>
            ) : (
              <>
                <div className="border-b border-slate-200 pb-4">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900">
                      Modul Literasi Nusantara • Bab{' '}
                      {String(activeChapter.number).padStart(2, '0')}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 normal-case">
                      {activeChapter.theme}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 inline-flex items-center gap-1 normal-case">
                      <Clock className="w-3 h-3" />
                      {activeChapter.readMinutes} menit baca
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

                {/* Pemutar Audio Penjelasan Mentor (tanpa kotak teks) */}
                <MentorAudioPlayer
                  key={activeChapter.id}
                  audioSrc={`/audio/materi/${activeChapter.id}.mp3`}
                  label={`Audio Mentor • Bab ${String(activeChapter.number).padStart(2, '0')}`}
                />

                {/* Isi Bagian Materi */}
                <div className="space-y-7">
                  {activeChapter.sections.map((sec, idx) => (
                    <section key={idx} className="space-y-4">
                      <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1741]">
                        {sec.heading}
                      </h2>

                      {sec.paragraphs.map((p, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-sm sm:text-[15px] text-slate-700 leading-7"
                        >
                          {p}
                        </p>
                      ))}

                      {sec.callout && (
                        <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 sm:p-5 space-y-2.5">
                          <p className="text-xs sm:text-sm font-extrabold text-sky-950 uppercase tracking-wide">
                            {sec.callout.title}
                          </p>
                          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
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

                {/* Kartu Eksplorasi */}
                <section className="space-y-3 pt-1">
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
                            aria-expanded={opened}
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
                              <p className="font-semibold text-[#0B1741]">
                                {card.summary}
                              </p>
                              <p>{card.detail}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Glosarium Ringkas */}
                <section className="space-y-3 pt-1">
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
                              ? 'bg-[#081236] border-[#081236] text-white'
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
                      <span className="font-extrabold text-[#0B1741]">
                        {activeTerm.term}:{' '}
                      </span>
                      {activeTerm.definition}
                    </div>
                  )}
                </section>

                {/* Evaluasi Pemahaman */}
                <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-5 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B1741]">
                      <HelpCircle className="w-4 h-4 text-[#1DB954]" />
                      <span>Evaluasi Pemahaman Bab {activeChapter.number}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-extrabold text-emerald-700">
                        {correctQuizCount}/{activeChapter.quizzes.length} benar
                      </span>
                      {hasChapterAnswers && (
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

                  <div className="space-y-5">
                    {activeChapter.quizzes.map((quiz, qIdx) => {
                      const key = `${activeChapter.id}-${qIdx}`;
                      const chosenIdx = quizAnswers[key];
                      const hasAnswered = chosenIdx !== undefined;
                      return (
                        <div
                          key={key}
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
                                  onClick={() => handleAnswerQuiz(qIdx, optIdx)}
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

                  {allQuizzesAnswered &&
                    correctQuizCount === activeChapter.quizzes.length && (
                      <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-900 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0" />
                        <span>
                          Semua soal bab ini terjawab benar dan progres bacaan sudah tersimpan.
                        </span>
                      </div>
                    )}
                </div>

                {/* Refleksi Singkat */}
                <section className="rounded-xl bg-amber-50 border border-amber-200 p-4 sm:p-5">
                  <button
                    type="button"
                    aria-expanded={showReflection}
                    onClick={() => {
                      playSfx('click');
                      setShowReflection((prev) => !prev);
                    }}
                    className="w-full flex items-center justify-between gap-2 text-left cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-amber-950 uppercase tracking-wide">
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
                        {isDone ? 'Bab Selesai Dibaca' : 'Tandai Sudah Dibaca'}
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