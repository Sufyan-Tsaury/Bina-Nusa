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

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 lg:pt-12 pb-28 sm:pb-32 lg:pb-40 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 text-left pt-4 sm:pt-6 lg:pt-8">
            <h1 className="font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none text-white lg:whitespace-nowrap">
              BINA NUSA
            </h1>

            <p className="mt-3.5 sm:mt-4 text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
              Belajar interaktif Nusantara
            </p>

            <p className="mt-3 text-sm sm:text-base text-sky-100/95 max-w-xl leading-relaxed">
              Masuki 5 ruang belajar visual: Teknologi, Sains, Literasi Digital, Matematika, dan Literasi Nusantara. Lengkap dengan simulasi langsung di peramban.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end lg:mt-12">
            <img
              src="/images/orang.webp"
              alt="Pelajar Eksplorasi Visual Bina Nusa"
              className="w-72 sm:w-96 lg:w-[410px] h-auto object-contain select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}