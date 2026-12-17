'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { LITERASI_NUSANTARA_MATERI } from '@/data/literasiNusantaraMateriData';
import {
  completeRoomActivity,
  getProgress,
} from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

export default function LiterasiNusantaraMateriPage() {
  const [activeId, setActiveId] = useState<string>(LITERASI_NUSANTARA_MATERI[0].id);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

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
    setSelectedOption(null);
  }, [activeId]);

  const activeChapter =
    LITERASI_NUSANTARA_MATERI.find((c) => c.id === activeId) ||
    LITERASI_NUSANTARA_MATERI[0];
  const isDone = completedIds.includes(activeChapter.id);
  const doneCount = LITERASI_NUSANTARA_MATERI.filter((c) =>
    completedIds.includes(c.id)
  ).length;

  const handleMarkComplete = (silent = false) => {
    if (!silent) playSfx('success');
    const updated = completeRoomActivity(
      'literasi-nusantara',
      activeChapter.id,
      activeChapter.xpReward
    );
    setCompletedIds(updated.completedActivities['literasi-nusantara'] || []);
  };

  return (
    <div className="min-h-dvh bg-[#EEF3F9] text-slate-900">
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
                <span>Pustaka Nusantara ({doneCount}/{LITERASI_NUSANTARA_MATERI.length} Bab)</span>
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
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {LITERASI_NUSANTARA_MATERI.map((chap) => {
            const active = chap.id === activeChapter.id;
            const chapDone = completedIds.includes(chap.id);
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => {
                  playSfx('pageFlip');
                  setActiveId(chap.id);
                }}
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
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900">
                Bab {activeChapter.number}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {activeChapter.readMinutes} menit baca
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <Sparkles className="w-3.5 h-3.5" />+{activeChapter.xpReward} XP
              </span>
            </div>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-black text-[#0B1741] tracking-tight">
              {activeChapter.title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {activeChapter.subtitle}
            </p>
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

          <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B1741]">
              <HelpCircle className="w-4 h-4 text-[#1DB954]" />
              <span>Cek Pemahaman Bab {activeChapter.number}</span>
            </div>
            <p className="mt-2 text-sm font-bold text-slate-900">
              {activeChapter.quiz.question}
            </p>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeChapter.quiz.options.map((opt, idx) => {
                const isCorrect = idx === activeChapter.quiz.correctIndex;
                const chosen = selectedOption === idx;
                let style = 'bg-white border-slate-200 text-slate-800 hover:border-[#0B1741]';
                if (selectedOption !== null) {
                  if (isCorrect) {
                    style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                  } else if (chosen) {
                    style = 'bg-rose-50 border-rose-400 text-rose-900';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedOption(idx);
                      if (idx === activeChapter.quiz.correctIndex) {
                        handleMarkComplete(false);
                      } else {
                        playSfx('error');
                      }
                    }}
                    className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {selectedOption !== null && (
              <p className="mt-3 p-3 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {activeChapter.quiz.explanation}
              </p>
            )}
          </div>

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

            <Link
              href={activeChapter.labRoute}
              onClick={() => handleMarkComplete(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold shadow-sm transition-colors"
            >
              <span>{activeChapter.labLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}