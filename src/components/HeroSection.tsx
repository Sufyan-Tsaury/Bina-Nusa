'use client';

import React from 'react';

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#0B1741] text-white"
    >
      {/* Latar Belakang Kustom (Siap menggunakan /images/hero-bg.webp jika sudah tersedia) */}
      <div
        className="absolute inset-0 pointer-events-none bg-cover bg-bottom bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-bg.webp')" }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-16 sm:pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 text-left">
            <h1 className="font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none text-white lg:whitespace-nowrap">
              BINA NUSA
            </h1>

            <p className="mt-4 text-lg sm:text-2xl font-bold text-white tracking-tight">
              Belajar interaktif Nusantara
            </p>

            <p className="mt-3 text-xs sm:text-sm text-sky-100/90 max-w-lg leading-relaxed">
              Masuki 5 ruang belajar visual: Teknologi, Sains, Literasi Digital, Matematika, dan Literasi Nusantara. Lengkap dengan simulasi langsung di browser.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img
              src="/images/orang.webp"
              alt="Pelajar Eksplorasi Visual Bina Nusa"
              className="w-64 sm:w-80 lg:w-[360px] h-auto object-contain select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}