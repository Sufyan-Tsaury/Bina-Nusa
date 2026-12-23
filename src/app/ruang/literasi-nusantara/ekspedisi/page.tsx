'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  MapPin,
  RotateCcw,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { EXPEDITION_REGIONS, RegionSlug } from '@/data/ekspedisiNusantaraData';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

const NusantaraOsmMap = dynamic(() => import('@/components/NusantaraOsmMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[380px] sm:h-[460px] rounded-xl border border-slate-300 bg-[#E6F1FA] flex items-center justify-center text-xs font-extrabold text-[#0B1741]">
      Memuat Peta Interaktif OpenStreetMap Indonesia...
    </div>
  ),
});

export default function EkspedisiNusantaraMapPage() {
  const [selectedSlug, setSelectedSlug] = useState<RegionSlug | null>(null);

  const selectedRegion = EXPEDITION_REGIONS.find((r) => r.slug === selectedSlug) ?? null;

  const handleSelectRegion = (slug: RegionSlug) => {
    playSfx('click');
    setSelectedSlug(slug);
  };

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col overflow-x-hidden">
      {/* Header Solid Konsisten Bina Nusa */}
      <header className="sticky top-0 z-30 w-full bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between gap-2 border-b border-[#162766] shrink-0">
        <Link
          href="/ruang/literasi-nusantara"
          onClick={() => playSfx('click')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-extrabold text-white transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ruang Nusantara</span>
        </Link>

        <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight min-w-0 flex-1">
          <Compass className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Ekspedisi Nusantara (Peta Interaktif)</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <SoundToggleButton />
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto p-3 sm:p-5 space-y-4">
        {/* Intro Bar + Reset Peta */}
        <div className="rounded-xl bg-white border border-slate-300 p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-base sm:text-lg font-extrabold text-[#0B1741]">
              Pilih Wilayah Ekspedisi di Peta Indonesia
            </h1>
            <p className="text-xs text-slate-600">
              Klik salah satu dari <strong>6 wilayah</strong> pada peta OpenStreetMap untuk mendekat ke pulau tersebut, lalu masuk ke <strong>3 simulasi interaktif</strong> khas daerahnya.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {selectedSlug && (
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  setSelectedSlug(null);
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-extrabold text-[#0B1741] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Lihat Seluruh Indonesia</span>
              </button>
            )}
          </div>
        </div>

        {/* Peta OpenStreetMap + Panel Pratinjau Wilayah (Opsi A) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-8 rounded-xl bg-white border border-slate-300 shadow-xs p-3 space-y-2.5">
            <NusantaraOsmMap
              regions={EXPEDITION_REGIONS}
              selectedSlug={selectedSlug}
              onSelectRegion={handleSelectRegion}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] font-semibold text-slate-500">
              <span>Tips: Gunakan scroll mouse atau tombol +/- untuk zoom peta OpenStreetMap.</span>
              <span>6 Wilayah • 18 Simulasi Budaya &amp; Literasi</span>
            </div>
          </div>

          {/* Kartu Pratinjau Wilayah */}
          <aside className="lg:col-span-4 rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-5 space-y-4">
            {selectedRegion ? (
              <>
                <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
                  <div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                      <Sparkles className="w-3 h-3" />
                      <span>Wilayah {selectedRegion.order} • 3 Simulasi</span>
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold text-[#0B1741] mt-1.5">
                      {selectedRegion.name}
                    </h2>
                  </div>
                  <img
                    src={selectedRegion.imageSrc}
                    alt={selectedRegion.shortName}
                    className="w-14 h-14 rounded-xl object-contain bg-[#EBF3FF] p-1 border border-sky-200 shrink-0"
                  />
                </div>

                <div className="space-y-2 text-xs">
                  <p className="text-[11px] font-semibold text-slate-500">
                    <strong>Cakupan Provinsi:</strong> {selectedRegion.provinces}
                  </p>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 leading-relaxed flex items-start gap-2">
                    <BookOpen className="w-4 h-4 text-[#1554B8] shrink-0 mt-0.5" />
                    <p>{selectedRegion.researchNote}</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#081236] text-white space-y-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                    Fokus Literasi: {selectedRegion.focusBadge}
                  </p>
                  <p className="text-sm font-extrabold">3 Permainan Interaktif Tersedia</p>
                  <p className="text-xs text-sky-200 leading-relaxed">
                    {selectedRegion.missionTagline}
                  </p>
                </div>

                <Link
                  href={`/ruang/literasi-nusantara/ekspedisi/${selectedRegion.slug}`}
                  onClick={() => playSfx('enterRoom')}
                  className="w-full py-3 px-4 rounded-xl bg-[#1554B8] hover:bg-blue-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <span>Masuk ke Wilayah {selectedRegion.shortName}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            ) : (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#EBF3FF] text-[#1554B8] flex items-center justify-center mx-auto">
                  <MapPin className="w-6 h-6" />
                </div>
                <h2 className="text-sm font-extrabold text-[#0B1741]">
                  Pilih Wilayah di Peta
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Klik salah satu pin bernomor <strong>1 sampai 6</strong> di peta OpenStreetMap sebelah kiri (atau pilih di daftar wilayah di bawah) untuk melihat pratinjau dan masuk ke 3 simulasi interaktifnya.
                </p>
              </div>
            )}
          </aside>
        </div>

        {/* Navigasi Cepat 6 Wilayah Nusantara (Tanpa Ceklis & Tanpa Stempel) */}
        <section className="rounded-xl bg-white border border-slate-300 shadow-2xs p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#0B1741]">
            <span>PILIH CEPAT 6 WILAYAH NUSANTARA</span>
            <span className="text-slate-500">Klik untuk fokus di peta</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {EXPEDITION_REGIONS.map((region) => {
              const isSelected = region.slug === selectedSlug;
              return (
                <button
                  key={region.slug}
                  type="button"
                  onClick={() => handleSelectRegion(region.slug)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                    isSelected
                      ? 'bg-[#081236] text-white border-[#081236] shadow-xs'
                      : 'bg-slate-50 text-[#0B1741] border-slate-200 hover:border-[#1554B8] hover:bg-white'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center ${
                      isSelected
                        ? 'bg-amber-400 text-[#081236]'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {region.order}
                  </span>
                  <div>
                    <p className="text-xs font-extrabold truncate">{region.shortName}</p>
                    <p
                      className={`text-[10px] truncate ${
                        isSelected ? 'text-sky-300' : 'text-slate-500'
                      }`}
                    >
                      {region.focusBadge}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
