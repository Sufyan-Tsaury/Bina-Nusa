'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpenCheck } from 'lucide-react';

export default function CtaBannerSection() {
  return (
    <section className="bg-gradient-to-b from-[#0A64C4] to-[#117BE0] text-white pt-14 sm:pt-16 pb-10 text-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Mulai belajar hari ini
        </h2>
        <p className="text-xs sm:text-sm text-sky-100 mt-1.5">
          Pilih ruang praktikum visual dan pelajari materi secara interaktif langsung di perangkatmu.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/ruang/teknologi"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1DB954] hover:bg-[#189e47] text-white text-xs sm:text-sm font-bold shadow-lg transition-colors"
          >
            <span>Masuk Ruang Belajar</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/#jalur-belajar"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs sm:text-sm font-bold transition-colors"
          >
            <span>Lihat Semua Ruang</span>
          </Link>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center space-x-3 px-5 py-3 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-xs">
            <BookOpenCheck className="w-6 h-6 text-amber-300" />
            <div className="text-left">
              <p className="text-xs font-bold text-white">5 Ruang Praktikum Visual</p>
              <p className="text-[11px] text-sky-100/85">
                Teknologi • Sains • Literasi Digital • Matematika • Literasi Nusantara
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}