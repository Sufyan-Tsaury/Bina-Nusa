'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { COURSES_DATA, CourseCategory } from '@/data/coursesData';
import { getProgress, BinaNusaProgress } from '@/lib/storage';

interface CoursePathsSectionProps {
  searchQuery: string;
}

const FILTER_TABS: ('Semua' | CourseCategory)[] = [
  'Semua',
  'Teknologi',
  'Literasi Digital',
  'Kreatif',
];

export default function CoursePathsSection({ searchQuery }: CoursePathsSectionProps) {
  const [selectedTab, setSelectedTab] = useState<'Semua' | CourseCategory>('Semua');
  const [progress, setProgress] = useState<BinaNusaProgress | null>(null);

  useEffect(() => {
    const sync = () => setProgress(getProgress());
    sync();
    window.addEventListener('bina-nusa-storage', sync);
    return () => window.removeEventListener('bina-nusa-storage', sync);
  }, []);

  const filteredCourses = COURSES_DATA.filter((course) => {
    const matchCategory = selectedTab === 'Semua' || course.category === selectedTab;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      course.title.toLowerCase().includes(q) ||
      course.category.toLowerCase().includes(q) ||
      course.description.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  return (
    <section id="jalur-belajar" className="py-14 sm:py-20 bg-[#EEF3F9]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1741] tracking-tight">
            Pilih jalur belajarmu
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
            Semua kursus bisa diakses gratis dan tanpa akun. Progres belajarmu otomatis tersimpan di perangkat ini.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((tab) => {
            const isActive = selectedTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedTab(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#1554B8] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#1554B8] hover:text-[#1554B8]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {filteredCourses.length === 0 ? (
          <div className="mt-8 bg-white rounded-2xl p-8 text-center border border-slate-200/80">
            <p className="text-sm font-bold text-[#0B1741]">Kursus tidak ditemukan</p>
            <p className="text-xs text-slate-500 mt-1">
              Coba kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
            </p>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredCourses.map((course) => {
              const completedList = progress?.completedLessons[course.slug] || [];
              const completedCount = Math.min(completedList.length, course.totalLessons);
              const pct = Math.round((completedCount / course.totalLessons) * 100);
              const isCompleted = pct >= 100;
              const isStarted = completedCount > 0 && !isCompleted;

              const ctaText = isCompleted
                ? 'Ulangi'
                : isStarted
                ? 'Lanjutkan'
                : 'Mulai belajar';

              return (
                <div
                  key={course.slug}
                  className="bg-white rounded-2xl overflow-hidden shadow-[0_6px_20px_rgba(11,23,65,0.06)] border border-slate-200/70 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
                >
                  <div>
                    <div className={`h-24 bg-gradient-to-br ${course.bannerGradient} relative overflow-hidden`}>
                      <div
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            'radial-gradient(circle at 85% 25%, rgba(255,255,255,0.8), transparent 50%)',
                        }}
                      />
                    </div>

                    <div className="p-4">
                      <span
                        className={`block text-[10px] font-extrabold uppercase tracking-[0.08em] ${course.categoryColor}`}
                      >
                        {course.category}
                      </span>

                      <h3 className="mt-1 font-bold text-sm text-[#0B1741] leading-snug min-h-[40px]">
                        {course.title}
                      </h3>

                      <p className="mt-1.5 text-[11px] text-slate-400">
                        {course.totalLessons} pelajaran • {course.duration}
                      </p>

                      <div className="mt-3">
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isCompleted ? 'bg-[#1DB954]' : 'bg-[#1554B8]'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <p className="mt-1.5 text-[10px] font-semibold text-slate-400">
                          {isCompleted
                            ? 'Selesai ✓'
                            : isStarted
                            ? `${pct}% selesai`
                            : 'Belum dimulai'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 pb-4">
                    <Link
                      href={`/modul/${course.slug}`}
                      className={`block w-full py-2 rounded-full text-center text-xs font-bold text-white transition-colors ${
                        isCompleted || course.buttonVariant === 'green'
                          ? 'bg-[#1DB954] hover:bg-[#189e47]'
                          : 'bg-[#1554B8] hover:bg-[#104294]'
                      }`}
                    >
                      {ctaText}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
