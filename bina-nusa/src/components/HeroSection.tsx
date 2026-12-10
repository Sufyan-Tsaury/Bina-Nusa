'use client';

import React from 'react';
import { Search, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onSearchSubmit: () => void;
}

export default function HeroSection({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
}: HeroSectionProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#071135] via-[#0E266B] to-[#1A4B9C] text-white">
      <div
        className="absolute inset-x-0 bottom-12 h-44 pointer-events-none opacity-25"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 220"
          className="w-full h-full object-cover"
          preserveAspectRatio="none"
        >
          <path
            fill="#60A5FA"
            d="M0,220 L0,140 L90,140 L90,100 L150,100 L150,150 L240,150 L240,85 L310,85 L310,130 L410,130 L410,110 L470,70 L530,110 L530,145 L640,145 L640,65 L720,40 L800,65 L800,145 L920,145 L920,95 L1010,95 L1010,135 L1120,135 L1120,75 L1210,75 L1210,125 L1330,125 L1330,95 L1440,95 L1440,220 Z"
          />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-20 sm:pb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 text-left">
            <h1 className="font-black text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-white drop-shadow-[0_0_24px_rgba(147,197,253,0.45)]">
              BINA
              <br />
              NUSA
            </h1>

            <p className="mt-4 text-lg sm:text-2xl font-bold text-white tracking-tight">
              Belajar interaktif Nusantara
            </p>

            <p className="mt-2.5 text-xs sm:text-sm text-sky-100/85 max-w-md leading-relaxed">
              Dari dasar AI hingga literasi digital, pelajari keterampilan masa depan lewat simulasi nyata dan tantangan seru dari Sabang sampai Merauke.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-6 flex items-center bg-white rounded-full p-1.5 max-w-md shadow-[0_10px_30px_rgba(6,15,48,0.35)]"
            >
              <div className="pl-3.5 pr-2 text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari kursus: AI, python, coding, desain..."
                className="flex-1 bg-transparent text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none py-1.5"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold transition-colors shrink-0"
              >
                Cari
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-square flex items-center justify-center">
              <div className="absolute inset-6 rounded-full bg-sky-400/20 blur-2xl" />
              <div className="relative z-10 w-full rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-5 shadow-2xl">
                <div className="flex items-center justify-between pb-3 border-b border-white/15">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-200 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                    Simulasi Interaktif
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                    Gratis 100%
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="p-3 rounded-2xl bg-[#071135]/70 border border-white/10">
                    <p className="text-[11px] text-sky-200 font-semibold">Modul Populer Minggu Ini</p>
                    <p className="text-sm font-bold text-white mt-0.5">Dasar AI & Literasi Digital</p>
                    <div className="mt-2.5 w-full h-2 rounded-full bg-white/15 overflow-hidden">
                      <div className="w-3/4 h-full rounded-full bg-gradient-to-r from-[#1DB954] to-sky-400" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-left">
                    <div className="p-3 rounded-2xl bg-white/10 border border-white/10">
                      <p className="text-lg font-extrabold text-emerald-300">+25 XP</p>
                      <p className="text-[10px] text-sky-100/80">Per pelajaran selesai</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/10 border border-white/10">
                      <p className="text-lg font-extrabold text-amber-300">Sertifikat</p>
                      <p className="text-[10px] text-sky-100/80">Otomatis siap unduh</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative h-10 sm:h-14 w-full overflow-hidden">
        <svg
          viewBox="0 0 1440 80"
          className="w-full h-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="#1DB954"
            d="M0,45 Q360,0 720,38 T1440,30 L1440,80 L0,80 Z"
          />
        </svg>
      </div>

      <div className="bg-white text-slate-900 border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0B1741]">120+</p>
              <p className="text-[11px] font-medium text-slate-500 mt-1">Pelajaran interaktif</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0B1741]">48rb</p>
              <p className="text-[11px] font-medium text-slate-500 mt-1">Pelajar aktif</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0B1741]">34</p>
              <p className="text-[11px] font-medium text-slate-500 mt-1">Provinsi terjangkau</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0B1741]">4,8/5</p>
              <p className="text-[11px] font-medium text-slate-500 mt-1">Rating pembelajar</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
