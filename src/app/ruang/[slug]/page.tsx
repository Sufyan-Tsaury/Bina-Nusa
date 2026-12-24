'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2,
  MapPin,
  MousePointerClick,
  X,
  Copy,
  Check,
  Move,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Smartphone,
  Monitor,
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
import FloatingBookButton from '@/components/FloatingBookButton';
import BookReaderDrawer from '@/components/BookReaderDrawer';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

interface HotspotPosition {
  id: string;
  top: string;
  left: string;
  label: string;
  imageSrc?: string;
  widthPercent?: number;
}

interface RoomStageTransform {
  x: number;
  y: number;
  scale: number;
}

interface ViewportLayout {
  stage: RoomStageTransform;
  spots: HotspotPosition[];
}

interface ResponsiveRoomConfig {
  desktop: ViewportLayout;
  mobile: ViewportLayout;
}

const ROOM_CONFIGS: Record<RoomSlug, ResponsiveRoomConfig> = {
  teknologi: {
    desktop: {
      stage: { x: 0, y: 0, scale: 1 },
      spots: [
        {
          id: 'monitor-python',
          top: '44%',
          left: '18%',
          label: 'Coding',
          imageSrc: '/images/ruang/teknologi/monitor.webp',
          widthPercent: 12,
        },
        {
          id: 'printer-3d',
          top: '29.2%',
          left: '38.8%',
          label: 'TKJ',
          imageSrc: '/images/ruang/teknologi/printer-3d.webp',
          widthPercent: 12,
        },
        {
          id: 'buku-materi',
          top: '23.4%',
          left: '54.6%',
          label: 'Buku Materi',
          imageSrc: '/images/ruang/teknologi/buku.webp',
          widthPercent: 9,
        },
      ],
    },
    mobile: {
      stage: { x: 0, y: 0, scale: 1 },
      spots: [
        {
          id: 'monitor-python',
          top: '46.8%',
          left: '17.7%',
          label: 'Coding',
          imageSrc: '/images/ruang/teknologi/monitor.webp',
          widthPercent: 27,
        },
        {
          id: 'printer-3d',
          top: '42.2%',
          left: '47.2%',
          label: 'TKJ',
          imageSrc: '/images/ruang/teknologi/printer-3d.webp',
          widthPercent: 21.2,
        },
        {
          id: 'buku-materi',
          top: '40.4%',
          left: '67%',
          label: 'Buku Materi',
          imageSrc: '/images/ruang/teknologi/buku.webp',
          widthPercent: 15.2,
        },
      ],
    },
  },
  sains: {
    desktop: {
      stage: { x: 0, y: 0, scale: 1 },
      spots: [
        {
          id: 'mikroskop-sel',
          top: '48.2%',
          left: '38.5%',
          label: 'Mikroskop Biologi Sel',
          imageSrc: '/images/ruang/sains/mikroskop.webp',
          widthPercent: 14.6,
        },
        {
          id: 'buku-materi',
          top: '45.9%',
          left: '53%',
          label: 'Buku Materi Sains',
          imageSrc: '/images/ruang/teknologi/buku.webp',
          widthPercent: 9,
        },
        {
          id: 'papan-atom',
          top: '29.1%',
          left: '81.7%',
          label: 'Lab Listrik Hukum Ohm',
          imageSrc: '/images/ruang/sains/listrik.webp',
          widthPercent: 24.8,
        },
      ],
    },
    mobile: {
      stage: { x: 0, y: 0, scale: 1 },
      spots: [
        {
          id: 'mikroskop-sel',
          top: '48.4%',
          left: '35.8%',
          label: 'Mikroskop Biologi Sel',
          imageSrc: '/images/ruang/sains/mikroskop.webp',
          widthPercent: 27.8,
        },
        {
          id: 'buku-materi',
          top: '47.7%',
          left: '62.6%',
          label: 'Buku Materi Sains',
          imageSrc: '/images/ruang/teknologi/buku.webp',
          widthPercent: 18,
        },
        {
          id: 'papan-atom',
          top: '24.5%',
          left: '89.7%',
          label: 'Lab Listrik Hukum Ohm',
          imageSrc: '/images/ruang/sains/listrik.webp',
          widthPercent: 30,
        },
      ],
    },
  },
  'literasi-digital': {
    desktop: {
      stage: { x: 0, y: 0, scale: 1 },
      spots: [
        {
          id: 'laptop-phishing',
          top: '55.3%',
          left: '42.2%',
          label: 'Laptop Deteksi Phishing',
          imageSrc: '/images/ruang/literasi_digital/laptop.webp',
          widthPercent: 27.2,
        },
        {
          id: 'buku-materi',
          top: '48.2%',
          left: '55%',
          label: 'Buku Materi Literasi Digital',
          imageSrc: '/images/ruang/teknologi/buku.webp',
          widthPercent: 10,
        },
      ],
    },
    mobile: {
      stage: { x: 0, y: 0, scale: 1 },
      spots: [
        {
          id: 'laptop-phishing',
          top: '51%',
          left: '37.6%',
          label: 'Laptop Deteksi Phishing',
          imageSrc: '/images/ruang/literasi_digital/laptop.webp',
          widthPercent: 48,
        },
        {
          id: 'buku-materi',
          top: '46%',
          left: '57.9%',
          label: 'Buku Materi Literasi Digital',
          imageSrc: '/images/ruang/teknologi/buku.webp',
          widthPercent: 18,
        },
      ],
    },
  },
  matematika: {
    desktop: {
      stage: { x: 0, y: 0, scale: 1 },
      spots: [
        {
          id: 'board-matematika',
          top: '12.9%',
          left: '63.2%',
          label: 'Papan Simulator Matematika',
          imageSrc: '/images/ruang/matematika/board.webp',
          widthPercent: 31.6,
        },
        {
          id: 'buku-materi',
          top: '58%',
          left: '32%',
          label: 'Buku Materi Matematika',
          imageSrc: '/images/ruang/teknologi/buku.webp',
          widthPercent: 10,
        },
      ],
    },
    mobile: {
      stage: { x: 0, y: 0, scale: 1 },
      spots: [
        {
          id: 'board-matematika',
          top: '22.7%',
          left: '73.2%',
          label: 'Papan Simulator Matematika',
          imageSrc: '/images/ruang/matematika/board.webp',
          widthPercent: 70,
        },
        {
          id: 'buku-materi',
          top: '56.8%',
          left: '30.9%',
          label: 'Buku Materi Matematika',
          imageSrc: '/images/ruang/teknologi/buku.webp',
          widthPercent: 18,
        },
      ],
    },
  },
  'literasi-nusantara': {
    desktop: {
      stage: { x: 0, y: 0, scale: 1 },
      spots: [
        {
          id: 'ekspedisi-globe',
          top: '44.3%',
          left: '47.6%',
          label: 'Ekspedisi Nusantara',
          imageSrc: '/images/ruang/literasi_nusantara/Ikon Globe Nusantara.webp',
          widthPercent: 25.2,
        },
        {
          id: 'buku-materi',
          top: '42.6%',
          left: '62.3%',
          label: 'Buku Materi Nusantara',
          imageSrc: '/images/ruang/teknologi/buku.webp',
          widthPercent: 10,
        },
      ],
    },
    mobile: {
      stage: { x: 0, y: 0, scale: 1 },
      spots: [
        {
          id: 'ekspedisi-globe',
          top: '45.5%',
          left: '48.3%',
          label: 'Ekspedisi Nusantara',
          imageSrc: '/images/ruang/literasi_nusantara/Ikon Globe Nusantara.webp',
          widthPercent: 43.4,
        },
        {
          id: 'buku-materi',
          top: '43.1%',
          left: '70%',
          label: 'Buku Materi Nusantara',
          imageSrc: '/images/ruang/teknologi/buku.webp',
          widthPercent: 18,
        },
      ],
    },
  },
  'literasi-hukum': {
    desktop: {
      stage: { x: 0, y: 0, scale: 1 },
      spots: [
        {
          id: 'kuhp',
          top: '20%',
          left: '28%',
          label: 'Studi Kasus KUHP (Pidana)',
          imageSrc: '/images/ruang/literasi_hukum/icon-palu.png',
          widthPercent: 6.5,
        },
        {
          id: 'persidangan',
          top: '19.5%',
          left: '36.5%',
          label: 'Tata Cara Persidangan',
          imageSrc: '/images/ruang/literasi_hukum/icon-berkas.png',
          widthPercent: 6.5,
        },
        {
          id: 'kuhper',
          top: '14%',
          left: '46%',
          label: 'Studi Kasus KUHPerdata',
          imageSrc: '/images/ruang/literasi_hukum/icon-timbangan.png',
          widthPercent: 6,
        },
        {
          id: 'buku-materi',
          top: '42%',
          left: '52%',
          label: 'Buku Materi Hukum',
          imageSrc: '/images/ruang/teknologi/buku.webp',
          widthPercent: 8.5,
        },
      ],
    },
    mobile: {
      stage: { x: 0, y: 0, scale: 1 },
      spots: [
        {
          id: 'kuhp',
          top: '21.5%',
          left: '25.5%',
          label: 'Studi Kasus KUHP (Pidana)',
          imageSrc: '/images/ruang/literasi_hukum/icon-palu.png',
          widthPercent: 12,
        },
        {
          id: 'persidangan',
          top: '21%',
          left: '35.5%',
          label: 'Tata Cara Persidangan',
          imageSrc: '/images/ruang/literasi_hukum/icon-berkas.png',
          widthPercent: 12,
        },
        {
          id: 'kuhper',
          top: '18%',
          left: '46%',
          label: 'Studi Kasus KUHPerdata',
          imageSrc: '/images/ruang/literasi_hukum/icon-timbangan.png',
          widthPercent: 11,
        },
        {
          id: 'buku-materi',
          top: '41%',
          left: '68%',
          label: 'Buku Materi Hukum',
          imageSrc: '/images/ruang/teknologi/buku.webp',
          widthPercent: 15,
        },
      ],
    },
  },
};

const WELCOME_AUDIO_SLUGS = new Set([
  'teknologi',
  'sains',
  'matematika',
  'literasi-digital',
  'literasi-nusantara',
  'literasi-hukum',
]);

function RoomCanvasContent() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const isEditMode = searchParams?.get('edit') === '1';

  const room = LEARNING_ROOMS.find((r) => r.slug === slug);

  const [isMobileView, setIsMobileView] = useState(false);
  const [progress, setProgress] = useState<BinaNusaProgress | null>(null);
  const [activeComponentId, setActiveComponentId] = useState<string | null>(null);
  const [isBookDrawerOpen, setIsBookDrawerOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<NusantaraRegionItem | null>(null);
  const [regionQuizChoice, setRegionQuizChoice] = useState<number | null>(null);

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
    const checkViewport = () => setIsMobileView(window.innerWidth < 768);
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    const sync = () => setProgress(getProgress());
    sync();
    window.addEventListener('bina-nusa-storage', sync);
    return () => window.removeEventListener('bina-nusa-storage', sync);
  }, []);

  useEffect(() => {
    if (room) {
      const modeKey = isMobileView ? 'mobile' : 'desktop';
      const cfg = ROOM_CONFIGS[room.slug][modeKey];
      setEditStage({ ...cfg.stage });
      setEditableSpots(cfg.spots.map((item) => ({ ...item })));
      setSelectedTarget('__stage__');
    }
  }, [room, isMobileView]);

  useEffect(() => {
    if (!room || isEditMode || !WELCOME_AUDIO_SLUGS.has(room.slug)) return;

    const audio = new Audio(`/audio/ruang/welcome-${room.slug}.mp3`);
    audio.volume = 0.85;

    audio.play().catch(() => {
      // Mencegah error di console jika autoplay diblokir browser
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [room, isEditMode]);

  const nudgeTarget = (dx: number, dy: number) => {
    if (selectedTarget === '__stage__') {
      setEditStage((prev) => ({
        ...prev,
        x: Number((prev.x + dx).toFixed(1)),
        y: Number((prev.y + dy).toFixed(1)),
      }));
      return;
    }

    setEditableSpots((prev) =>
      prev.map((item) => {
        if (item.id !== selectedTarget) return item;
        const topNum = parseFloat(item.top) + dy;
        const leftNum = parseFloat(item.left) + dx;
        return {
          ...item,
          top: `${Math.max(0, Math.min(100, Number(topNum.toFixed(1))))}%`,
          left: `${Math.max(0, Math.min(100, Number(leftNum.toFixed(1))))}%`,
        };
      })
    );
  };

  useEffect(() => {
    if (!isEditMode || !selectedTarget) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const step = e.shiftKey ? 1 : 0.2;
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      if (e.key === 'ArrowUp') nudgeTarget(0, -step);
      if (e.key === 'ArrowDown') nudgeTarget(0, step);
      if (e.key === 'ArrowLeft') nudgeTarget(-step, 0);
      if (e.key === 'ArrowRight') nudgeTarget(step, 0);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  if (!room) {
    return (
      <div className="min-h-dvh bg-[#081236] flex flex-col items-center justify-center p-4 text-center text-white">
        <p className="text-lg font-extrabold">Ruang belajar tidak ditemukan</p>
        <Link
          href="/#jalur-belajar"
          replace
          onClick={() => playSfx('click')}
          className="mt-4 px-5 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors"
        >
          Kembali ke Pilihan Ruang
        </Link>
      </div>
    );
  }

  const completedIds = progress?.completedActivities[room.slug] || [];
  const activeComponent =
    room.components.find((c) => c.id === activeComponentId) || null;

  const modeKey = isMobileView ? 'mobile' : 'desktop';

  const activeStage = isEditMode ? editStage : ROOM_CONFIGS[room.slug][modeKey].stage;

  const currentSpots = isEditMode ? editableSpots : ROOM_CONFIGS[room.slug][modeKey].spots;

  const handleCompleteActivity = (activityId: string) => {
    playSfx('success');
    const updated = completeRoomActivity(room.slug, activityId);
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

  const generatedSnippet = `    ${modeKey}: {\n      stage: { x: ${editStage.x}, y: ${editStage.y}, scale: ${editStage.scale} },\n      spots: [\n${editableSpots
    .map(
      (s) =>
        `        {\n          id: '${s.id}',\n          top: '${s.top}',\n          left: '${s.left}',\n          label: '${s.label}',${
          s.imageSrc ? `\n          imageSrc: '${s.imageSrc}',` : ''
        }\n          widthPercent: ${s.widthPercent ?? 12},\n        },`
    )
    .join('\n')}\n      ],\n    },`;

  const handleCopySnippet = () => {
    playSfx('click');
    navigator.clipboard.writeText(generatedSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpotClick = (spotId: string) => {
    if (isEditMode) return;
    playSfx('enterRoom');
    if (room.slug === 'teknologi' && spotId === 'monitor-python') {
      router.replace('/ruang/teknologi/coding');
      return;
    }
    if (room.slug === 'teknologi' && spotId === 'printer-3d') {
      router.replace('/ruang/teknologi/tkj');
      return;
    }
    if (room.slug === 'teknologi' && spotId === 'buku-materi') {
      router.replace('/ruang/teknologi/materi');
      return;
    }
    if (room.slug === 'sains' && spotId === 'mikroskop-sel') {
      router.replace('/ruang/sains/mikroskop');
      return;
    }
    if (room.slug === 'sains' && spotId === 'buku-materi') {
      router.replace('/ruang/sains/materi');
      return;
    }
    if (room.slug === 'sains' && spotId === 'papan-atom') {
      router.replace('/ruang/sains/listrik');
      return;
    }
    if (room.slug === 'literasi-digital' && spotId === 'laptop-phishing') {
      router.replace('/ruang/literasi-digital/simulasi?tab=phishing');
      return;
    }
    if (room.slug === 'literasi-digital' && spotId === 'tablet-hoaks') {
      router.replace('/ruang/literasi-digital/simulasi?tab=hoaks');
      return;
    }
    if (room.slug === 'literasi-nusantara' && spotId === 'ekspedisi-globe') {
      router.replace('/ruang/literasi-nusantara/ekspedisi');
      return;
    }
    if (
      room.slug === 'matematika' &&
      (spotId === 'board-matematika' ||
        spotId === 'papan-tulis-grafik' ||
        spotId === 'rak-bangun-ruang')
    ) {
      router.replace('/ruang/matematika/simulasi');
      return;
    }
    if (room.slug === 'literasi-digital' && spotId === 'buku-materi') {
      router.replace('/ruang/literasi-digital/materi');
      return;
    }
    if (room.slug === 'matematika' && spotId === 'buku-materi') {
      router.replace('/ruang/matematika/materi');
      return;
    }
    if (room.slug === 'literasi-nusantara' && spotId === 'buku-materi') {
      router.replace('/ruang/literasi-nusantara/materi');
      return;
    }
    if (room.slug === 'literasi-hukum' && spotId === 'kuhp') {
      router.replace('/ruang/literasi-hukum/kuhp');
      return;
    }
    if (room.slug === 'literasi-hukum' && spotId === 'persidangan') {
      router.replace('/ruang/literasi-hukum/persidangan');
      return;
    }
    if (room.slug === 'literasi-hukum' && spotId === 'kuhper') {
      router.replace('/ruang/literasi-hukum/kuhper');
      return;
    }
    if (room.slug === 'literasi-hukum' && spotId === 'buku-materi') {
      router.replace('/ruang/literasi-hukum/materi');
      return;
    }
    setActiveComponentId(spotId);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerUp={() => {
        setDraggingTarget(null);
        dragStartRef.current = null;
      }}
      className="min-h-dvh w-full bg-[#081236] flex items-center justify-center overflow-hidden touch-none"
    >
      {/* Tombol Kembali Bingkai Home di Kiri Atas dengan cahaya merah di pinggirnya */}
      {!isEditMode && (
        <Link
          href="/#jalur-belajar"
          replace
          onClick={() => playSfx('click')}
          title="Kembali ke Ruang Belajar"
          aria-label="Kembali ke Ruang Belajar"
          className="group fixed top-3 left-3 z-40 block w-32 sm:w-40 hover:scale-105 active:scale-95 transition-transform duration-200"
        >
          <img
            src="/images/rooms/bingkai-home.webp"
            alt="Kembali ke Ruang Belajar"
            draggable={false}
            className="w-full h-auto block select-none pointer-events-none drop-shadow-[0_0_12px_rgba(244,63,94,0.85)] group-hover:drop-shadow-[0_0_20px_rgba(244,63,94,1)] transition-all duration-200"
          />
        </Link>
      )}

      {/* Tombol Mute Global Melayang di Kanan Atas */}
      {!isEditMode && (
        <div className="fixed top-3 right-3 z-40">
          <SoundToggleButton />
        </div>
      )}

      {/* Panel Kontrol Editor Responsif Solid */}
      {isEditMode && (
        <div className="fixed bottom-2 inset-x-2 md:bottom-auto md:top-3 md:left-3 md:inset-x-auto z-50 md:w-84 rounded-xl bg-[#0B1741] text-white p-3.5 shadow-xl border border-[#223C94] space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-amber-300 flex items-center gap-1.5">
              <Move className="w-3.5 h-3.5" />
              <span>Editor</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#1554B8] text-[10px] text-white uppercase">
                {isMobileView ? (
                  <>
                    <Smartphone className="w-2.5 h-2.5" /> Mobile
                  </>
                ) : (
                  <>
                    <Monitor className="w-2.5 h-2.5" /> Desktop
                  </>
                )}
              </span>
            </span>
            <Link
              href={`/ruang/${room.slug}`}
              replace
              className="text-[11px] text-sky-300 hover:underline font-semibold"
            >
              Selesai
            </Link>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedTarget('__stage__')}
              className={`py-1 px-2.5 rounded-lg font-bold text-[11px] border transition-colors ${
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
                className={`py-1 px-2.5 rounded-lg font-bold text-[11px] border transition-colors ${
                  selectedTarget === spot.id
                    ? 'bg-[#1554B8] border-sky-300 text-white'
                    : 'bg-[#11225E] border-[#223C94] text-slate-200'
                }`}
              >
                {spot.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 pt-1 border-t border-[#162766]">
            <div className="flex-1 space-y-1">
              {selectedTarget === '__stage__' ? (
                <>
                  <div className="flex justify-between text-[10px] text-amber-200 font-semibold">
                    <span>Skala: {editStage.scale.toFixed(2)}x</span>
                    <span>
                      X:{editStage.x} Y:{editStage.y}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.6}
                    max={2.4}
                    step={0.02}
                    value={editStage.scale}
                    onChange={(e) =>
                      setEditStage((prev) => ({ ...prev, scale: Number(e.target.value) }))
                    }
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </>
              ) : (
                selectedSpotObj && (
                  <>
                    <div className="flex justify-between text-[10px] text-sky-200 font-semibold">
                      <span>Lebar: {selectedSpotObj.widthPercent ?? 12}%</span>
                      <span>
                        {selectedSpotObj.top}, {selectedSpotObj.left}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={80}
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
                  </>
                )
              )}
            </div>

            <div className="grid grid-cols-3 gap-0.5 shrink-0">
              <span />
              <button
                type="button"
                onClick={() => nudgeTarget(0, -0.3)}
                aria-label="Geser Atas"
                className="w-6 h-6 rounded bg-[#11225E] hover:bg-[#1554B8] flex items-center justify-center"
              >
                <ArrowUp className="w-3 h-3" />
              </button>
              <span />
              <button
                type="button"
                onClick={() => nudgeTarget(-0.3, 0)}
                aria-label="Geser Kiri"
                className="w-6 h-6 rounded bg-[#11225E] hover:bg-[#1554B8] flex items-center justify-center"
              >
                <ArrowLeft className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => nudgeTarget(0, 0.3)}
                aria-label="Geser Bawah"
                className="w-6 h-6 rounded bg-[#11225E] hover:bg-[#1554B8] flex items-center justify-center"
              >
                <ArrowDown className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => nudgeTarget(0.3, 0)}
                aria-label="Geser Kanan"
                className="w-6 h-6 rounded bg-[#11225E] hover:bg-[#1554B8] flex items-center justify-center"
              >
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="space-y-1 pt-1 border-t border-[#162766]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-emerald-300">
                Kode blok &apos;{modeKey}&apos;:
              </span>
              <button
                type="button"
                onClick={handleCopySnippet}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#1DB954] hover:bg-[#189e47] text-white font-bold text-[10px]"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Tersalin!' : `Salin Kode ${modeKey}`}</span>
              </button>
            </div>
            <pre className="p-2 rounded bg-[#050C24] text-[9px] text-sky-200 overflow-x-auto max-h-20 md:max-h-32 leading-tight">
              {generatedSnippet}
            </pre>
          </div>
        </div>
      )}

      {/* Kanvas Ruangan Full Layar (Desktop 16:9 & Mobile 9:16) */}
      <main className="relative w-full h-dvh flex items-center justify-center bg-[#081236] select-none overflow-hidden">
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
          className={`relative shrink-0 flex items-center justify-center ${
            isMobileView
              ? 'w-[max(100vw,calc(100dvh*9/16))] h-[max(100dvh,calc(100vw*16/9))]'
              : 'w-[max(100vw,calc(100dvh*16/9))] h-[max(100dvh,calc(100vw*9/16))]'
          } ${
            isEditMode && selectedTarget === '__stage__'
              ? 'cursor-grab active:cursor-grabbing ring-2 ring-dashed ring-amber-400'
              : ''
          }`}
        >
          <img
            src={isMobileView ? room.roomBgMobileSrc : room.roomBgSrc}
            alt={room.title}
            draggable={false}
            className="w-full h-full object-cover transition-all duration-300 brightness-[0.85] contrast-[1.05]"
          />

          {/* Overlay gelap untuk memperjelas kontras tombol gambar di seluruh ruangan */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-[#081236]/45"
          />

          {currentSpots.map((spot) => {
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
                  onClick={() => handleSpotClick(spot.id)}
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
                  <img
                    src={spot.imageSrc}
                    alt={spot.label}
                    draggable={false}
                    className={`relative w-full h-auto object-contain transition-all duration-300 ${
                      isDone
                        ? 'brightness-110 drop-shadow-[0_0_16px_rgba(29,185,84,0.85)]'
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
                onClick={() => handleSpotClick(spot.id)}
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

                <span className="mt-1 px-2.5 py-1 rounded-md bg-[#0B1741] text-white text-[10px] sm:text-[11px] font-bold whitespace-nowrap shadow-md border border-[#223C94] group-hover:bg-[#1554B8] transition-colors">
                  {spot.label}
                </span>
              </button>
            );
          })}
        </div>
      </main>

      {activeComponent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/75 overflow-y-auto">
          <div className="relative w-full max-w-3xl my-auto">
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setActiveComponentId(null);
              }}
              aria-label="Tutup Simulasi"
              className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-rose-600 hover:bg-rose-700 text-white border border-rose-400/50 flex items-center justify-center shadow-lg transition-colors"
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

      {selectedRegion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/75 overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl p-6 sm:p-7 border border-slate-300 shadow-2xl space-y-4 my-auto">
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setSelectedRegion(null);
              }}
              aria-label="Tutup Wilayah"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-slate-200">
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
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-300 border-l-4 border-l-[#C2410C]">
                <p className="font-extrabold text-[#0B1741]">Kearifan Lokal &amp; Sejarah</p>
                <p className="mt-1 text-slate-700 leading-relaxed">
                  {selectedRegion.localWisdom}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-300 border-l-4 border-l-[#1554B8]">
                <p className="font-extrabold text-[#0B1741]">Aksara &amp; Ragam Bahasa</p>
                <p className="mt-1 text-slate-700 leading-relaxed">
                  {selectedRegion.scriptOrLanguage}
                </p>
              </div>
            </div>

            <div className="pt-1">
              <p className="text-xs font-extrabold text-[#0B1741] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C2410C]" />
                <span>Tantangan Wilayah: {selectedRegion.quizQuestion}</span>
              </p>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedRegion.quizOptions.map((opt, idx) => {
                  const answered = regionQuizChoice !== null;
                  let style = 'bg-white border-slate-300 hover:border-[#0B1741] text-slate-800';
                  if (answered) {
                    if (idx === selectedRegion.correctIndex) {
                      style = 'border-[#1DB954] border-2 bg-white text-[#0B1741] font-bold';
                    } else if (idx === regionQuizChoice) {
                      style = 'border-rose-600 border-2 bg-white text-rose-700';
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
                          playSfx('success');
                          const updated = completeRoomActivity(
                            'literasi-nusantara',
                            selectedRegion.id
                          );
                          setProgress(updated);
                        } else {
                          playSfx('error');
                        }
                      }}
                      className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer disabled:cursor-default ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {regionQuizChoice !== null && (
                <div
                  className={`mt-3 p-3.5 rounded-xl border text-xs leading-relaxed ${
                    regionQuizChoice === selectedRegion.correctIndex
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                  }`}
                >
                  <p className="font-extrabold">
                    {regionQuizChoice === selectedRegion.correctIndex
                      ? 'Jawaban Tepat!'
                      : 'Belum Tepat'}
                  </p>
                  <p className="mt-1">{selectedRegion.explanation}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <BookReaderDrawer
        isOpen={isBookDrawerOpen}
        onClose={() => setIsBookDrawerOpen(false)}
        roomSlug={room.slug}
      />

      {!isEditMode && slug !== 'teknologi' && slug !== 'sains' && (
        <FloatingBookButton label="Pustaka Materi Ruang" roomSlug={slug} />
      )}
    </div>
  );
}

export default function RoomPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh w-full bg-[#081236] flex items-center justify-center text-white text-xs font-bold">
          Memuat ruang belajar...
        </div>
      }
    >
      <RoomCanvasContent />
    </Suspense>
  );
}
