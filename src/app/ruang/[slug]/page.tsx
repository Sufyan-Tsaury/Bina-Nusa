'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2,
  MapPin,
  Sparkles,
  MousePointerClick,
  X,
  Copy,
  Check,
  Move,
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
  widthPercent?: number;
}

interface RoomStageTransform {
  x: number; // pergeseran horizontal (%)
  y: number; // pergeseran vertikal (%)
  scale: number; // skala ruangan (misal: 1.2)
}

interface RoomLayoutConfig {
  stage: RoomStageTransform;
  spots: HotspotPosition[];
}

const ROOM_CONFIGS: Record<Exclude<RoomSlug, 'literasi-nusantara'>, RoomLayoutConfig> = {
  teknologi: {
      
    stage: { x: -1.7, y: 10.9, scale: 1.42 },
    spots: [
      {
        id: 'monitor-python',
        top: '38.1%',
        left: '35.2%',
        label: 'Coding',
        imageSrc: '/images/ruang/teknologi/monitor.webp',
        widthPercent: 11.2,
      },
      {
        id: 'printer-3d',
        top: '30.1%',
        left: '49.5%',
        label: 'AI & 3D',
        imageSrc: '/images/ruang/teknologi/printer-3d.webp',
        widthPercent: 8.2,
      },
    ],
  },
  
  sains: {
    stage: { x: 0, y: 0, scale: 1.15 },
    spots: [
      { id: 'mikroskop-sel', top: '47%', left: '41%', label: 'Mikroskop Biologi Sel', widthPercent: 10 },
      { id: 'papan-atom', top: '34%', left: '68%', label: 'Papan Struktur Atom', widthPercent: 12 },
    ],
  },
  'literasi-digital': {
    stage: { x: 0, y: 0, scale: 1.15 },
    spots: [
      { id: 'laptop-phishing', top: '51%', left: '44%', label: 'Laptop Deteksi Phishing', widthPercent: 11 },
      { id: 'tablet-hoaks', top: '49%', left: '54%', label: 'Tablet Cek Fakta & Hoaks', widthPercent: 9 },
    ],
  },
  matematika: {
    stage: { x: 0, y: 0, scale: 1.15 },
    spots: [
      { id: 'papan-tulis-grafik', top: '40%', left: '70%', label: 'Papan Fungsi & Geometri', widthPercent: 13 },
      { id: 'rak-bangun-ruang', top: '47%', left: '21%', label: 'Rak Model Bangun Ruang', widthPercent: 11 },
    ],
  },
};

function RoomCanvasContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const isEditMode = searchParams?.get('edit') === '1';

  const room = LEARNING_ROOMS.find((r) => r.slug === slug);

  const [progress, setProgress] = useState<BinaNusaProgress | null>(null);
  const [activeComponentId, setActiveComponentId] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<NusantaraRegionItem | null>(null);
  const [regionQuizChoice, setRegionQuizChoice] = useState<number | null>(null);

  // State khusus Mode Editor (?edit=1)
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const [editStage, setEditStage] = useState<RoomStageTransform>({ x: 0, y: 0, scale: 1.2 });
  const [editableSpots, setEditableSpots] = useState<HotspotPosition[]>([]);
  const [selectedTarget, setSelectedTarget] = useState<string>('__stage__');
  const [draggingTarget, setDraggingTarget] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const sync = () => setProgress(getProgress());
    sync();
    window.addEventListener('bina-nusa-storage', sync);
    return () => window.removeEventListener('bina-nusa-storage', sync);
  }, []);

  useEffect(() => {
    if (room && room.slug !== 'literasi-nusantara') {
      const cfg = ROOM_CONFIGS[room.slug];
      setEditStage({ ...cfg.stage });
      setEditableSpots(cfg.spots.map((item) => ({ ...item })));
      setSelectedTarget('__stage__');
    }
  }, [room]);

  // Geser presisi memakai tombol panah keyboard (baik Ruangan maupun Komponen)
  useEffect(() => {
    if (!isEditMode || !selectedTarget) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const step = e.shiftKey ? 1 : 0.2;
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault();

      if (selectedTarget === '__stage__') {
        setEditStage((prev) => {
          let { x, y } = prev;
          if (e.key === 'ArrowUp') y -= step;
          if (e.key === 'ArrowDown') y += step;
          if (e.key === 'ArrowLeft') x -= step;
          if (e.key === 'ArrowRight') x += step;
          return {
            ...prev,
            x: Number(x.toFixed(1)),
            y: Number(y.toFixed(1)),
          };
        });
        return;
      }

      setEditableSpots((prev) =>
        prev.map((item) => {
          if (item.id !== selectedTarget) return item;
          let topNum = parseFloat(item.top);
          let leftNum = parseFloat(item.left);
          if (e.key === 'ArrowUp') topNum -= step;
          if (e.key === 'ArrowDown') topNum += step;
          if (e.key === 'ArrowLeft') leftNum -= step;
          if (e.key === 'ArrowRight') leftNum += step;
          return {
            ...item,
            top: `${Math.max(0, Math.min(100, Number(topNum.toFixed(1))))}%`,
            left: `${Math.max(0, Math.min(100, Number(leftNum.toFixed(1))))}%`,
          };
        })
      );
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isEditMode, selectedTarget]);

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

  const activeStage =
    room.slug !== 'literasi-nusantara'
      ? isEditMode
        ? editStage
        : ROOM_CONFIGS[room.slug].stage
      : { x: 0, y: 0, scale: 1.15 };

  const currentSpots =
    room.slug !== 'literasi-nusantara'
      ? isEditMode
        ? editableSpots
        : ROOM_CONFIGS[room.slug].spots
      : [];

  const hasCustomObjects = currentSpots.some((spot) => Boolean(spot.imageSrc));

  const handleCompleteActivity = (activityId: string) => {
    const updated = completeRoomActivity(room.slug, activityId, 30);
    setProgress(updated);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isEditMode || !draggingTarget) return;

    if (draggingTarget === '__stage__' && dragStartRef.current) {
      const dxPercent = ((e.clientX - dragStartRef.current.clientX) / window.innerWidth) * 100;
      const dyPercent = ((e.clientY - dragStartRef.current.clientY) / window.innerHeight) * 100;
      setEditStage((prev) => ({
        ...prev,
        x: Number((dragStartRef.current!.origX + dxPercent).toFixed(1)),
        y: Number((dragStartRef.current!.origY + dyPercent).toFixed(1)),
      }));
      return;
    }

    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const rawLeft = ((e.clientX - rect.left) / rect.width) * 100;
    const rawTop = ((e.clientY - rect.top) / rect.height) * 100;

    const clampedLeft = Math.max(0, Math.min(100, Number(rawLeft.toFixed(1))));
    const clampedTop = Math.max(0, Math.min(100, Number(rawTop.toFixed(1))));

    setEditableSpots((prev) =>
      prev.map((item) =>
        item.id === draggingTarget
          ? { ...item, top: `${clampedTop}%`, left: `${clampedLeft}%` }
          : item
      )
    );
  };

  const selectedSpotObj =
    selectedTarget !== '__stage__'
      ? editableSpots.find((s) => s.id === selectedTarget) || null
      : null;

  const generatedSnippet =
    room.slug !== 'literasi-nusantara'
      ? `  '${room.slug}': {\n    stage: { x: ${editStage.x}, y: ${editStage.y}, scale: ${editStage.scale} },\n    spots: [\n${editableSpots
          .map(
            (s) =>
              `      {\n        id: '${s.id}',\n        top: '${s.top}',\n        left: '${s.left}',\n        label: '${s.label}',${
                s.imageSrc ? `\n        imageSrc: '${s.imageSrc}',` : ''
              }\n        widthPercent: ${s.widthPercent ?? 12},\n      },`
          )
          .join('\n')}\n    ],\n  },`
      : '';

  const handleCopySnippet = () => {
    navigator.clipboard.writeText(generatedSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerUp={() => {
        setDraggingTarget(null);
        dragStartRef.current = null;
      }}
      className="min-h-dvh w-full bg-white flex items-center justify-center overflow-hidden"
    >
      {/* Panel Kontrol Melayang Khusus saat URL memakai ?edit=1 */}
      {isEditMode && room.slug !== 'literasi-nusantara' && (
        <div className="fixed top-3 left-3 z-50 w-76 sm:w-84 rounded-2xl bg-[#081236] text-white p-4 shadow-2xl border border-[#223C94] space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-amber-300 flex items-center gap-1.5">
              <Move className="w-3.5 h-3.5" />
              <span>Editor Ruangan & Objek</span>
            </span>
            <Link
              href={`/ruang/${room.slug}`}
              className="text-[11px] text-sky-300 hover:underline font-semibold"
            >
              Selesai
            </Link>
          </div>

          <p className="text-[11px] text-slate-300 leading-relaxed">
            Pilih item di bawah lalu geser langsung di layar atau pakai tombol panah keyboard.
          </p>

          {/* Pilih Target yang Akan Diatur: Ruangan atau Komponen */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedTarget('__stage__')}
              className={`py-1.5 px-2.5 rounded-lg font-bold text-[11px] border transition-colors ${
                selectedTarget === '__stage__'
                  ? 'bg-amber-500 border-amber-200 text-[#081236]'
                  : 'bg-[#11225E] border-[#223C94] text-slate-200'
              }`}
            >
              Ruangan 3D
            </button>
            {editableSpots.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedTarget(spot.id)}
                className={`py-1.5 px-2.5 rounded-lg font-bold text-[11px] border transition-colors ${
                  selectedTarget === spot.id
                    ? 'bg-[#1554B8] border-sky-300 text-white'
                    : 'bg-[#11225E] border-[#223C94] text-slate-200'
                }`}
              >
                {spot.label}
              </button>
            ))}
          </div>

          {/* Kontrol Ukuran & Posisi Ruangan 3D */}
          {selectedTarget === '__stage__' && (
            <div className="space-y-2 pt-1 border-t border-[#162766]">
              <div className="flex justify-between text-[11px] text-amber-200 font-semibold">
                <span>Skala Ruangan: {editStage.scale.toFixed(2)}x</span>
                <span>
                  X: {editStage.x}%, Y: {editStage.y}%
                </span>
              </div>
              <input
                type="range"
                min={0.6}
                max={2.2}
                step={0.02}
                value={editStage.scale}
                onChange={(e) =>
                  setEditStage((prev) => ({ ...prev, scale: Number(e.target.value) }))
                }
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          )}

          {/* Kontrol Ukuran & Posisi Komponen */}
          {selectedSpotObj && (
            <div className="space-y-2 pt-1 border-t border-[#162766]">
              <div className="flex justify-between text-[11px] text-sky-200 font-semibold">
                <span>Lebar Objek: {selectedSpotObj.widthPercent ?? 12}%</span>
                <span>
                  {selectedSpotObj.top}, {selectedSpotObj.left}
                </span>
              </div>
              <input
                type="range"
                min={4}
                max={28}
                step={0.2}
                value={selectedSpotObj.widthPercent ?? 12}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setEditableSpots((prev) =>
                    prev.map((item) =>
                      item.id === selectedSpotObj.id ? { ...item, widthPercent: val } : item
                    )
                  );
                }}
                className="w-full accent-[#1DB954] cursor-pointer"
              />
            </div>
          )}

          <div className="space-y-1.5 pt-1 border-t border-[#162766]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-emerald-300">
                Kode ROOM_CONFIGS:
              </span>
              <button
                type="button"
                onClick={handleCopySnippet}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1DB954] hover:bg-[#189e47] text-white font-bold text-[11px]"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Tersalin!' : 'Salin Kode'}</span>
              </button>
            </div>
            <pre className="p-2 rounded-lg bg-[#050C24] text-[10px] text-sky-200 overflow-x-auto max-h-36 leading-tight">
              {generatedSnippet}
            </pre>
          </div>
        </div>
      )}

      {/* Kanvas Ruangan 3D Layar Penuh Putih Bersih */}
      <main className="relative w-full h-dvh flex items-center justify-center bg-white select-none overflow-hidden">
        <div
          ref={stageRef}
          onPointerDown={(e) => {
            if (isEditMode && selectedTarget === '__stage__') {
              e.preventDefault();
              setDraggingTarget('__stage__');
              dragStartRef.current = {
                clientX: e.clientX,
                clientY: e.clientY,
                origX: editStage.x,
                origY: editStage.y,
              };
            }
          }}
          style={{
            transform: `translate(${activeStage.x}%, ${activeStage.y}%) scale(${activeStage.scale})`,
          }}
          className={`relative w-full max-w-6xl aspect-square max-h-dvh flex items-center justify-center ${
            isEditMode && selectedTarget === '__stage__'
              ? 'cursor-grab active:cursor-grabbing ring-2 ring-dashed ring-amber-400/70'
              : ''
          }`}
        >
          <img
            src={room.roomBgSrc}
            alt={room.title}
            draggable={false}
            className={`w-full h-full object-contain transition-all duration-300 ${
              hasCustomObjects ? 'brightness-[0.76] contrast-[1.06]' : ''
            }`}
          />

          {/* Objek Interaktif Langsung di Atas Meja Ruangan */}
          {room.slug !== 'literasi-nusantara' &&
            currentSpots.map((spot) => {
              const isDone = completedIds.includes(spot.id);
              const isSelectedForEdit = isEditMode && selectedTarget === spot.id;

              if (spot.imageSrc) {
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onPointerDown={(e) => {
                      if (isEditMode) {
                        e.stopPropagation();
                        e.preventDefault();
                        setSelectedTarget(spot.id);
                        setDraggingTarget(spot.id);
                      }
                    }}
                    onClick={() => {
                      if (!isEditMode) setActiveComponentId(spot.id);
                    }}
                    style={{
                      top: spot.top,
                      left: spot.left,
                      width: `${spot.widthPercent ?? 12}%`,
                    }}
                    title={spot.label}
                    aria-label={spot.label}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 z-10 focus:outline-none transition-transform duration-200 ${
                      isEditMode
                        ? `cursor-grab active:cursor-grabbing ${
                            isSelectedForEdit ? 'ring-2 ring-amber-400 rounded-lg' : ''
                          }`
                        : 'cursor-pointer hover:scale-110 active:scale-95'
                    }`}
                  >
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
                      draggable={false}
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
                  onPointerDown={(e) => {
                    if (isEditMode) {
                      e.stopPropagation();
                      e.preventDefault();
                      setSelectedTarget(spot.id);
                      setDraggingTarget(spot.id);
                    }
                  }}
                  onClick={() => {
                    if (!isEditMode) setActiveComponentId(spot.id);
                  }}
                  style={{ top: spot.top, left: spot.left }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center focus:outline-none ${
                    isEditMode ? 'cursor-grab active:cursor-grabbing' : ''
                  }`}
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

export default function FullScreenInteractiveRoomPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh w-full bg-white" />}>
      <RoomCanvasContent />
    </Suspense>
  );
}