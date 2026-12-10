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
        <svg viewBox="0 0 1440 220" className="w-full h-full object-cover" preserveAspectRatio="none">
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
              Masuki 5 ruang belajar visual: Teknologi, Sains, Literasi Digital, Matematika, dan Literasi Nusantara. Lengkap dengan simulasi langsung di browser.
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
                placeholder="Cari ruang: Teknologi, Sains, Matematika..."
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
            <div className="relative w-full max-w-[360px] rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-5 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-white/15">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-200 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                  5 Ruang Visual Interaktif
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                  SMP – SMA
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {[
                  { label: 'Teknologi', src: '/images/menu/teknologi.webp' },
                  { label: 'Sains', src: '/images/menu/sains.webp' },
                  { label: 'Matematika', src: '/images/menu/matematika.webp' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-2.5 rounded-2xl bg-[#071135]/70 border border-white/10 text-center"
                  >
                    <img
                      src={item.src}
                      alt={item.label}
                      className="w-12 h-12 mx-auto object-contain"
                    />
                    <p className="mt-1.5 text-[10px] font-bold text-white">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 p-3 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-between text-xs">
                <span className="text-sky-100">Akses gratis & tanpa akun</span>
                <span className="font-extrabold text-amber-300">+30 XP / Lab</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative h-10 sm:h-14 w-full overflow-hidden">
        <svg viewBox="0 0 1440 80" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#1DB954" d="M0,45 Q360,0 720,38 T1440,30 L1440,80 L0,80 Z" />
        </svg>
      </div>

      <div className="bg-white text-slate-900 border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0B1741]">5 Ruang</p>
              <p className="text-[11px] font-medium text-slate-500 mt-1">Lab visual interaktif</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0B1741]">6 Gugus</p>
              <p className="text-[11px] font-medium text-slate-500 mt-1">Peta literasi Nusantara</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0B1741]">34</p>
              <p className="text-[11px] font-medium text-slate-500 mt-1">Provinsi tercakup</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0B1741]">100%</p>
              <p className="text-[11px] font-medium text-slate-500 mt-1">Gratis tanpa login</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
