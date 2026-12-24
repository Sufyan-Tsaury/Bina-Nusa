'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, Compass, Sparkles } from 'lucide-react';
import { EXPEDITION_REGIONS, getRegionBySlug } from '@/data/ekspedisiNusantaraData';
import { completeRoomActivity } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';
import SumatraGames from '@/components/ekspedisi/SumatraGames';
import JawaGames from '@/components/ekspedisi/JawaGames';
import KalimantanGames from '@/components/ekspedisi/KalimantanGames';
import SulawesiGames from '@/components/ekspedisi/SulawesiGames';
import BaliNusraGames from '@/components/ekspedisi/BaliNusraGames';
import MalukuPapuaGames from '@/components/ekspedisi/MalukuPapuaGames';

export default function WilayahEkspedisiPage() {
  const params = useParams();
  const slugParam = typeof params?.wilayah === 'string' ? params.wilayah : '';
  const region = getRegionBySlug(slugParam);

  if (!region) {
    return (
      <div className="min-h-dvh bg-[#F4F7FC] flex flex-col items-center justify-center p-6 text-center space-y-3">
        <p className="text-lg font-extrabold text-[#0B1741]">Wilayah ekspedisi tidak ditemukan</p>
        <Link
          href="/ruang/literasi-nusantara/ekspedisi"
          className="px-4 py-2 rounded-xl bg-[#081236] text-white text-xs font-extrabold"
        >
          Kembali ke Peta Indonesia
        </Link>
      </div>
    );
  }

  const handleActivitySuccess = () => {
    completeRoomActivity('literasi-nusantara', region.slug);
  };

  const nextRegion =
    EXPEDITION_REGIONS.find((r) => r.order === region.order + 1) ?? null;

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col overflow-x-hidden">
      {/* Header Solid Konsisten Bina Nusa (Tanpa Badge Stempel/Ceklis) */}
      <header className="sticky top-0 z-30 w-full bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between gap-2 border-b border-[#162766] shrink-0">
        <Link
          href="/ruang/literasi-nusantara/ekspedisi"
          onClick={() => playSfx('click')}
          aria-label="Kembali ke Peta Indonesia"
          title="Kembali ke Peta Indonesia"
          className="w-9 h-9 rounded-lg bg-red-600 hover:bg-red-700 text-white inline-flex items-center justify-center transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>

        <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight min-w-0 flex-1">
          <Compass className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">
            Wilayah {region.order}: {region.shortName}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <SoundToggleButton />
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-3 sm:p-5 space-y-4">
        {/* Banner Identitas Wilayah */}
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
              <Sparkles className="w-3 h-3" />
              <span>{region.focusBadge} • 3 Simulasi Interaktif</span>
            </span>
            <h1 className="text-lg sm:text-xl font-extrabold text-[#0B1741]">{region.name}</h1>
            <p className="text-xs text-slate-600 leading-relaxed flex items-start gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#1554B8] shrink-0 mt-0.5" />
              <span>{region.researchNote}</span>
            </p>
          </div>
          <img
            src={region.imageSrc}
            alt={region.shortName}
            className="w-20 h-20 rounded-xl object-contain bg-[#EBF3FF] p-2 border border-sky-200 shrink-0 self-start sm:self-center"
          />
        </section>

        {/* 3 Simulasi Interaktif Khusus Wilayah */}
        {region.slug === 'sumatra' && <SumatraGames onAnySuccess={handleActivitySuccess} />}
        {region.slug === 'jawa-madura' && <JawaGames onAnySuccess={handleActivitySuccess} />}
        {region.slug === 'kalimantan' && <KalimantanGames onAnySuccess={handleActivitySuccess} />}
        {region.slug === 'sulawesi' && <SulawesiGames onAnySuccess={handleActivitySuccess} />}
        {region.slug === 'bali-nusa-tenggara' && (
          <BaliNusraGames onAnySuccess={handleActivitySuccess} />
        )}
        {region.slug === 'maluku-papua' && <MalukuPapuaGames onAnySuccess={handleActivitySuccess} />}

        {/* Footer Navigasi */}
        <div
          className={`grid gap-2.5 pt-1 ${
            nextRegion ? 'grid-cols-2' : 'grid-cols-1'
          }`}
        >
          <Link
            href="/ruang/literasi-nusantara/ekspedisi"
            onClick={() => playSfx('click')}
            className="px-3 sm:px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-extrabold text-[#0B1741] inline-flex items-center justify-center gap-1.5 text-center whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Kembali ke Peta</span>
          </Link>

          {nextRegion && (
            <Link
              href={`/ruang/literasi-nusantara/ekspedisi/${nextRegion.slug}`}
              onClick={() => playSfx('enterRoom')}
              className="px-3 sm:px-4 py-2.5 rounded-xl bg-[#081236] hover:bg-[#1554B8] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 text-center whitespace-nowrap"
            >
              <span>Wilayah Berikutnya</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
