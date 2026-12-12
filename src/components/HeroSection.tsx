'use client';

import React from 'react';

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#0B1741] text-white"
    >
      {/* Latar Belakang Kustom */}
      <div
        className="absolute inset-0 pointer-events-none bg-cover bg-bottom bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-bg.webp')" }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-24 lg:pb-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 text-left">
            <h1 className="font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none text-white lg:whitespace-nowrap">
              BINA NUSA
            </h1>

            <p className="mt-4 sm:mt-5 text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
              Belajar interaktif Nusantara
            </p>

            <p className="mt-3.5 text-sm sm:text-base text-sky-100/95 max-w-xl leading-relaxed">
              Masuki 5 ruang belajar visual: Teknologi, Sains, Literasi Digital, Matematika, dan Literasi Nusantara. Lengkap dengan simulasi langsung di browser.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img
              src="/images/orang.webp"
              alt="Pelajar Eksplorasi Visual Bina Nusa"
              className="w-72 sm:w-96 lg:w-[430px] h-auto object-contain select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}