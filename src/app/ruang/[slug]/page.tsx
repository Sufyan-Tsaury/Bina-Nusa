'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2,
  MapPin,
  Sparkles,
  MousePointerClick,
  X,
} from 'lucide-react';
import {
  LEARNING_ROOMS,
  NUSANTARA_REGIONS,
  NusantaraRegionItem,
  RoomSlug,
} from '@/data/roomsData';
import {
  getProgress,
  completeRoomActivity,
  BinaNusaProgress,
} from '@/lib/storage';
import RoomSimulatorPanel from '@/components/RoomSimulatorPanel';

interface HotspotPosition {
  id: string;
  top: string;
  left: string;
  label: string;
  imageSrc?: string;
  widthPercent?: string;
}

const ROOM_HOTSPOTS: Record<Exclude<RoomSlug, 'literasi-nusantara'>, HotspotPosition[]> = {
  teknologi: [
    {
      id: 'monitor-python',
      top: '41.5%',
      left: '26.5%',
      label: 'Coding',
      imageSrc: '/images/ruang/teknologi/monitor.webp',
      widthPercent: 'w-[12.2%]',
    },
    {
      id: 'printer-3d',
      top: '39.5%',
      left: '44.5%',
      label: 'AI & 3D',
      imageSrc: '/images/ruang/teknologi/printer-3d.webp',
      widthPercent: 'w-[9.8%]',
    },
  ],
  sains: [
    { id: 'mikroskop-sel', top: '47%', left: '41%', label: 'Mikroskop Biologi Sel' },
    { id: 'papan-atom', top: '34%', left: '68%', label: 'Papan Struktur Atom' },
  ],
  'literasi-digital': [
    { id: 'laptop-phishing', top: '51%', left: '44%', label: 'Laptop Deteksi Phishing' },
    { id: 'tablet-hoaks', top: '49%', left: '54%', label: 'Tablet Cek Fakta & Hoaks' },
  ],
  matematika: [
    { id: 'papan-tulis-grafik', top: '40%', left: '70%', label: 'Papan Fungsi & Geometri' },
    { id: 'rak-bangun-ruang', top: '47%', left: '21%', label: 'Rak Model Bangun Ruang' },
  ],
};

export default function FullScreenInteractiveRoomPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';

  const room = LEARNING_ROOMS.find((r) => r.slug === slug);

  const [progress, setProgress] = useState<BinaNusaProgress | null>(null);
  const [activeComponentId, setActiveComponentId] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<NusantaraRegionItem | null>(null);
  const [regionQuizChoice, setRegionQuizChoice] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => setProgress(getProgress());
    sync();
    window.addEventListener('bina-nusa-storage', sync);
    return () => window.removeEventListener('bina-nusa-storage', sync);
  }, []);

  if (!room) {
    return (
      <div className="min-h-dvh bg-white flex flex-col items-center justify-center p-4 text-center text-[#0B1741]">
        <p className="text-lg font-extrabold">Ruang belajar tidak ditemukan</p>
        <Link
          href="/"
          className="mt-4 px-5 py-2.5 rounded-full bg-[#1DB954] text-white text-xs font-bold"
        >
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  const completedIds = progress?.completedActivities[room.slug] || [];
  const activeComponent =
    room.components.find((c) => c.id === activeComponentId) || null;

  const hasCustomObjects =
    room.slug !== 'literasi-nusantara' &&
    ROOM_HOTSPOTS[room.slug].some((spot) => Boolean(spot.imageSrc));

  const handleCompleteActivity = (activityId: string) => {
    const updated = completeRoomActivity(room.slug, activityId, 30);
    setProgress(updated);
  };

  return (
    <div className="min-h-dvh w-full bg-white flex items-center justify-center overflow-hidden">
      {/* Kanvas Ruangan 3D Layar Penuh Putih Bersih */}
      <main className="relative w-full h-dvh flex items-center justify-center bg-white select-none overflow-hidden">
        <div className="relative w-full max-w-6xl aspect-square max-h-dvh flex items-center justify-center scale-[1.16] sm:scale-[1.24] transition-transform duration-300">
          <img
            src={room.roomBgSrc}
            alt={room.title}
            className={`w-full h-full object-contain transition-all duration-300 ${
              hasCustomObjects ? 'brightness-[0.76] contrast-[1.06]' : ''
            }`}
          />

          {/* Objek Interaktif Langsung di Atas Meja Ruangan */}
          {room.slug !== 'literasi-nusantara' &&
            ROOM_HOTSPOTS[room.slug].map((spot) => {
              const isDone = completedIds.includes(spot.id);

              if (spot.imageSrc) {
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveComponentId(spot.id)}
                    style={{ top: spot.top, left: spot.left }}
                    title={spot.label}
                    aria-label={spot.label}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 z-10 ${
                      spot.widthPercent || 'w-[14%]'
                    } cursor-pointer focus:outline-none transition-all duration-300 hover:scale-110 active:scale-95`}
                  >
                    {/* Pendar cahaya lembut agar objek terlihat jelas bisa diklik */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-1 rounded-full blur-md transition-opacity duration-300 ${
                        isDone
                          ? 'bg-emerald-400/55 opacity-80 group-hover:opacity-100'
                          : 'bg-sky-400/60 opacity-75 group-hover:opacity-100 animate-pulse'
                      }`}
                    />
                    <img
                      src={spot.imageSrc}
                      alt={spot.label}
                      className={`relative w-full h-auto object-contain transition-all duration-300 ${
                        isDone
                          ? 'brightness-110 drop-shadow-[0_0_16px_rgba(52,211,153,0.85)]'
                          : 'brightness-110 drop-shadow-[0_0_16px_rgba(56,189,248,0.85)] group-hover:brightness-125 group-hover:drop-shadow-[0_0_24px_rgba(125,211,252,1)]'
                      }`}
                    />
                  </button>
                );
              }

              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveComponentId(spot.id)}
                  style={{ top: spot.top, left: spot.left }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center focus:outline-none"
                >
                  <span className="relative flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center">
                    <span
                      className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 ${
                        isDone ? 'bg-emerald-400' : 'bg-[#1554B8]'
                      }`}
                    />
                    <span
                      className={`relative inline-flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-full border-2 border-white shadow-lg text-white transition-transform duration-200 group-hover:scale-110 ${
                        isDone ? 'bg-[#1DB954]' : 'bg-[#1554B8]'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <MousePointerClick className="w-4 h-4" />
                      )}
                    </span>
                  </span>

                  <span className="mt-1 px-2.5 py-1 rounded-full bg-[#081236]/90 text-white text-[10px] sm:text-[11px] font-bold whitespace-nowrap shadow-md border border-white/15 group-hover:bg-[#1554B8] transition-colors">
                    {spot.label}
                  </span>
                </button>
              );
            })}

          {/* Hotspot 6 Gugus Kepulauan (Khusus Literasi Nusantara) */}
          {room.slug === 'literasi-nusantara' &&
            [
              { id: 'sumatra', top: '53%', left: '27%', label: 'Sumatra' },
              { id: 'jawa-madura', top: '58%', left: '43%', label: 'Jawa & Madura' },
              { id: 'kalimantan', top: '48%', left: '43%', label: 'Kalimantan' },
              { id: 'sulawesi', top: '49%', left: '53%', label: 'Sulawesi' },
              { id: 'bali-nusa-tenggara', top: '57%', left: '56%', label: 'Bali & Nusra' },
              { id: 'maluku-papua', top: '49%', left: '70%', label: 'Maluku & Papua' },
            ].map((spot) => {
              const isDone = completedIds.includes(spot.id);
              const regObj = NUSANTARA_REGIONS.find((r) => r.id === spot.id);
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => {
                    if (regObj) {
                      setSelectedRegion(regObj);
                      setRegionQuizChoice(null);
                    }
                  }}
                  style={{ top: spot.top, left: spot.left }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center focus:outline-none"
                >
                  <span className="relative flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center">
                    <span
                      className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-65 ${
                        isDone ? 'bg-emerald-400' : 'bg-amber-400'
                      }`}
                    />
                    <span
                      className={`relative inline-flex items-center justify-center h-6 w-6 sm:h-7 sm:w-7 rounded-full border-2 border-white shadow-md text-white transition-transform group-hover:scale-110 ${
                        isDone ? 'bg-[#1DB954]' : 'bg-[#C2410C]'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                    </span>
                  </span>
                  <span className="mt-0.5 px-2 py-0.5 rounded-full bg-[#081236]/90 text-white text-[9px] sm:text-[10px] font-bold whitespace-nowrap shadow">
                    {spot.label}
                  </span>
                </button>
              );
            })}
        </div>
      </main>

      {/* Modal Simulator Komponen Saat Gambar Komputer / Printer Diklik */}
      {activeComponent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#071135]/75 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-3xl my-auto">
            <button
              type="button"
              onClick={() => setActiveComponentId(null)}
              aria-label="Tutup Simulasi"
              className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-[#081236] hover:bg-rose-600 text-white border border-white/20 flex items-center justify-center shadow-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <RoomSimulatorPanel
              component={activeComponent}
              isCompleted={completedIds.includes(activeComponent.id)}
              onComplete={() => handleCompleteActivity(activeComponent.id)}
            />
          </div>
        </div>
      )}

      {/* Modal Wawasan Gugus Kepulauan Nusantara */}
      {selectedRegion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#071135]/75 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-2xl space-y-4 my-auto">
            <button
              type="button"
              onClick={() => setSelectedRegion(null)}
              aria-label="Tutup Wilayah"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-slate-100">
              <img
                src={selectedRegion.imageSrc}
                alt={selectedRegion.name}
                className="w-24 h-24 object-contain shrink-0"
              />
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#C2410C]">
                  {selectedRegion.provinces}
                </span>
                <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-[#0B1741]">
                  {selectedRegion.name}
                </h2>
                <p className="text-xs font-semibold text-slate-600 mt-0.5">
                  {selectedRegion.heritageTitle}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-100">
                <p className="font-extrabold text-orange-900">Kearifan Lokal & Sejarah</p>
                <p className="mt-1 text-slate-700 leading-relaxed">
                  {selectedRegion.localWisdom}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100">
                <p className="font-extrabold text-[#0B1741]">Aksara & Ragam Bahasa</p>
                <p className="mt-1 text-slate-700 leading-relaxed">
                  {selectedRegion.scriptOrLanguage}
                </p>
              </div>
            </div>

            <div className="pt-1">
              <p className="text-xs font-extrabold text-[#0B1741] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Tantangan Wilayah (+30 XP): {selectedRegion.quizQuestion}</span>
              </p>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedRegion.quizOptions.map((opt, idx) => {
                  const answered = regionQuizChoice !== null;
                  let style = 'border-slate-200 hover:border-[#C2410C] text-slate-700';
                  if (answered) {
                    if (idx === selectedRegion.correctIndex) {
                      style = 'border-[#1DB954] bg-emerald-50 text-emerald-900 font-bold';
                    } else if (idx === regionQuizChoice) {
                      style = 'border-rose-400 bg-rose-50 text-rose-900';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setRegionQuizChoice(idx);
                        if (idx === selectedRegion.correctIndex) {
                          handleCompleteActivity(selectedRegion.id);
                        }
                      }}
                      className={`p-3 rounded-xl border text-left text-xs transition-all ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {regionQuizChoice !== null && (
                <p className="mt-3 p-3 rounded-xl bg-slate-100 text-xs text-slate-700">
                  {selectedRegion.explanation}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}