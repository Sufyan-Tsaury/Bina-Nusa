'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Sparkles,
  Award,
  HelpCircle,
  PlayCircle,
} from 'lucide-react';
import { COURSES_DATA } from '@/data/coursesData';
import {
  getProgress,
  completeLesson,
  saveProgress,
  BinaNusaProgress,
} from '@/lib/storage';
import CertificateModal from '@/components/CertificateModal';

export default function CourseModulePage() {
  const params = useParams();
  const router = useRouter();
  const slug = typeof params?.slug === 'string' ? params.slug : '';

  const course = COURSES_DATA.find((c) => c.slug === slug);

  const [progress, setProgress] = useState<BinaNusaProgress | null>(null);
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);

  useEffect(() => {
    const sync = () => setProgress(getProgress());
    sync();
    window.addEventListener('bina-nusa-storage', sync);
    return () => window.removeEventListener('bina-nusa-storage', sync);
  }, []);

  if (!course) {
    return (
      <div className="min-h-screen bg-[#EEF3F9] flex flex-col items-center justify-center p-4 text-center">
        <p className="text-lg font-extrabold text-[#081236]">Kursus tidak ditemukan</p>
        <Link
          href="/"
          className="mt-4 px-5 py-2.5 rounded-full bg-[#1554B8] text-white text-xs font-bold"
        >
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  const completedIds = progress?.completedLessons[course.slug] || [];
  const totalAvailableLessons = course.lessons.length;
  const completedCount = course.lessons.filter((l) => completedIds.includes(l.id)).length;
  const progressPct = Math.round((completedCount / totalAvailableLessons) * 100);
  const isCourseFinished = completedCount >= totalAvailableLessons;

  const activeLesson = course.lessons[activeLessonIndex] || course.lessons[0];
  const isCurrentLessonDone = completedIds.includes(activeLesson.id);

  const handleMarkLessonComplete = () => {
    const updated = completeLesson(course.slug, activeLesson.id, 25);
    setProgress(updated);

    if (activeLessonIndex < totalAvailableLessons - 1) {
      setActiveLessonIndex(activeLessonIndex + 1);
    }
  };

  const activeQuiz = course.quiz[0];
  const handleAnswerQuiz = (idx: number) => {
    setSelectedQuizOption(idx);
    if (idx === activeQuiz.correctIndex && progress) {
      const updated: BinaNusaProgress = {
        ...progress,
        xp: progress.xp + 50,
        quizScores: {
          ...progress.quizScores,
          [course.slug]: 100,
        },
      };
      saveProgress(updated);
      setProgress(updated);
    }
  };

  return (
    <div className="min-h-screen bg-[#EEF3F9] pb-16">
      <div className={`bg-gradient-to-r ${course.bannerGradient} text-white pt-8 pb-10`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-white/85 hover:text-white mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Jalur Belajar</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="px-3 py-1 rounded-full bg-white/15 text-[10px] font-extrabold uppercase tracking-widest">
                {course.category}
              </span>
              <h1 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight">
                {course.title}
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed">
                {course.description}
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 min-w-[230px] shrink-0">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Progres Belajar</span>
                <span>{progressPct}%</span>
              </div>
              <div className="mt-2 w-full h-2 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#1DB954] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-white/80">
                {completedCount} dari {totalAvailableLessons} pelajaran selesai
              </p>

              {isCourseFinished && (
                <button
                  type="button"
                  onClick={() => setShowCertificate(true)}
                  className="mt-3 w-full py-2 rounded-full bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold flex items-center justify-center space-x-1.5 shadow-md"
                >
                  <Award className="w-4 h-4" />
                  <span>Lihat Sertifikat</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200/80">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-2 mb-2.5">
                Daftar Pelajaran
              </h2>
              <div className="space-y-1.5">
                {course.lessons.map((lesson, idx) => {
                  const isDone = completedIds.includes(lesson.id);
                  const isSelected = idx === activeLessonIndex;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => setActiveLessonIndex(idx)}
                      className={`w-full text-left p-3 rounded-xl text-xs flex items-start space-x-2.5 transition-colors ${
                        isSelected
                          ? 'bg-sky-50 text-[#1554B8] font-bold border border-sky-200'
                          : 'hover:bg-slate-50 text-slate-700 font-medium'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                      )}
                      <span className="leading-snug">
                        {idx + 1}. {lesson.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-xs border border-slate-200/80">
              <div className="flex items-center justify-between text-xs text-[#1554B8] font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <PlayCircle className="w-4 h-4" />
                  Pelajaran {activeLessonIndex + 1} dari {totalAvailableLessons}
                </span>
                <span className="inline-flex items-center gap-1 text-amber-600">
                  <Sparkles className="w-3.5 h-3.5" />
                  +25 XP
                </span>
              </div>

              <h2 className="mt-2 text-xl font-extrabold text-[#081236]">
                {activeLesson.title}
              </h2>

              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {activeLesson.summary}
              </p>

              <div className="mt-5 p-4 rounded-2xl bg-[#F4F8FD] border border-sky-100">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1554B8]">
                  Tantangan Praktik Singkat
                </p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-[#081236]">
                  {activeLesson.interactivePrompt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  {isCurrentLessonDone
                    ? 'Pelajaran ini sudah ditandai selesai'
                    : 'Selesaikan pelajaran untuk membuka berikutnya'}
                </span>
                <button
                  type="button"
                  onClick={handleMarkLessonComplete}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold text-white transition-colors ${
                    isCurrentLessonDone
                      ? 'bg-[#1DB954] hover:bg-[#189e47]'
                      : 'bg-[#1554B8] hover:bg-[#104294]'
                  }`}
                >
                  {isCurrentLessonDone ? 'Lanjut Pelajaran Berikutnya' : 'Tandai Selesai (+25 XP)'}
                </button>
              </div>
            </div>

            {activeQuiz && (
              <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-xs border border-slate-200/80">
                <div className="flex items-center space-x-2 text-xs font-extrabold text-[#081236] uppercase tracking-wider">
                  <HelpCircle className="w-4 h-4 text-[#1554B8]" />
                  <span>Uji Pemahaman Modul (+50 XP)</span>
                </div>

                <h3 className="mt-3 font-bold text-sm sm:text-base text-[#081236]">
                  {activeQuiz.question}
                </h3>

                <div className="mt-4 space-y-2">
                  {activeQuiz.options.map((opt, idx) => {
                    const isAnswered = selectedQuizOption !== null;
                    let btnStyle = 'border-slate-200 text-slate-700 hover:border-[#1554B8]';
                    if (isAnswered) {
                      if (idx === activeQuiz.correctIndex) {
                        btnStyle = 'border-[#1DB954] bg-emerald-50 text-emerald-900 font-bold';
                      } else if (idx === selectedQuizOption) {
                        btnStyle = 'border-rose-400 bg-rose-50 text-rose-900 font-semibold';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleAnswerQuiz(idx)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-xs transition-all ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedQuizOption !== null && (
                  <p className="mt-3 p-3 rounded-xl bg-sky-50 text-sky-900 text-xs leading-relaxed">
                    {activeQuiz.explanation}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <CertificateModal
        open={showCertificate}
        onClose={() => setShowCertificate(false)}
        studentName={progress?.userName || 'Pelajar Nusantara'}
        courseTitle={course.title}
        category={course.category}
      />
    </div>
  );
}
