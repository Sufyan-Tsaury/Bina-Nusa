'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Microscope,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Sun,
  Focus,
  Eye,
  Award,
  Move,
} from 'lucide-react';
import { completeRoomActivity, getProgress } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

type LabTab = 'explore' | 'mission';
type ZoomLevel = '40x' | '100x' | '400x';
type StainFilter = 'normal' | 'methylene' | 'phase';
type SpecimenId = 'tumbuhan' | 'hewan' | 'bakteri' | 'protista';

interface OrganellePin {
  id: string;
  name: string;
  role: string;
  detail: string;
  xPercent: number;
  yPercent: number;
}

interface SpecimenData {
  id: SpecimenId;
  name: string;
  category: string;
  imageSrc: string;
  optimalFocus: number;
  keyTraits: string[];
  organelles: OrganellePin[];
}

interface ObservationMission {
  id: number;
  tag: string;
  title: string;
  targetSpecimen: SpecimenId;
  targetOrganelleId: string;
  requiredZoom: ZoomLevel;
  instruction: string;
}

const SPECIMENS: Record<SpecimenId, SpecimenData> = {
  tumbuhan: {
    id: 'tumbuhan',
    name: 'Sel Tumbuhan (Elodea)',
    category: 'Eukariotik • Tumbuhan',
    imageSrc: '/images/ruang/sains/sel-tumbuhan.webp',
    optimalFocus: 76,
    keyTraits: ['Dinding selulosa kaku', 'Punya kloroplas', 'Vakuola besar'],
    organelles: [
      {
        id: 'dinding-sel',
        name: 'Dinding Sel',
        role: 'Pelindung Kaku',
        detail: 'Lapisan selulosa terluar yang menjaga bentuk sel tumbuhan tetap kokoh.',
        xPercent: 24,
        yPercent: 32,
      },
      {
        id: 'kloroplas',
        name: 'Kloroplas',
        role: 'Fotosintesis',
        detail: 'Organel hijau berisi klorofil untuk mengubah cahaya matahari jadi energi.',
        xPercent: 68,
        yPercent: 38,
      },
      {
        id: 'nukleus-tumbuhan',
        name: 'Inti Sel (Nukleus)',
        role: 'Kendali Genetik',
        detail: 'Menyimpan DNA dan mengatur seluruh aktivitas metabolisme sel.',
        xPercent: 42,
        yPercent: 58,
      },
      {
        id: 'vakuola',
        name: 'Vakuola Tengah',
        role: 'Cadangan Air',
        detail: 'Kantung cairan besar yang menjaga tekanan turgor agar daun tetap segar.',
        xPercent: 62,
        yPercent: 68,
      },
    ],
  },
  hewan: {
    id: 'hewan',
    name: 'Sel Hewan (Epitel Pipi)',
    category: 'Eukariotik • Hewan',
    imageSrc: '/images/ruang/sains/sel-hewan.webp',
    optimalFocus: 82,
    keyTraits: ['Tanpa dinding sel', 'Bentuk lentur', 'Nukleus di tengah'],
    organelles: [
      {
        id: 'membran-plasma',
        name: 'Membran Plasma',
        role: 'Pintu Keluar-Masuk Zat',
        detail: 'Lapisan tipis selektif permeabel yang menyaring ion dan molekul ke dalam sel.',
        xPercent: 26,
        yPercent: 44,
      },
      {
        id: 'nukleus-hewan',
        name: 'Inti Sel (Nukleus)',
        role: 'Pusat Genetik',
        detail: 'Berada di tengah sel epitel dan tampak pekat saat diberi metilen biru.',
        xPercent: 50,
        yPercent: 50,
      },
      {
        id: 'mitokondria',
        name: 'Mitokondria',
        role: 'Pembangkit Energi',
        detail: 'Tempat respirasi sel untuk menghasilkan molekul energi ATP.',
        xPercent: 68,
        yPercent: 36,
      },
      {
        id: 'sitoplasma-hewan',
        name: 'Sitoplasma',
        role: 'Cairan Sel',
        detail: 'Media cair tempat terlarutnya enzim dan berlangsungnya reaksi kimia sel.',
        xPercent: 64,
        yPercent: 66,
      },
    ],
  },
  bakteri: {
    id: 'bakteri',
    name: 'Bakteri Prokariotik',
    category: 'Prokariotik • Monera',
    imageSrc: '/images/ruang/sains/bakteri.webp',
    optimalFocus: 68,
    keyTraits: ['Tanpa membran inti', 'Dinding peptidoglikan', 'Bergerak dengan flagela'],
    organelles: [
      {
        id: 'nukleoid',
        name: 'Daerah Nukleoid',
        role: 'DNA Tanpa Selubung',
        detail: 'Kromosom sirkuler bakteri yang berada langsung di sitoplasma tanpa membran inti.',
        xPercent: 48,
        yPercent: 48,
      },
      {
        id: 'peptidoglikan',
        name: 'Dinding Peptidoglikan',
        role: 'Pelindung Sel',
        detail: 'Lapisan polimer pelindung agar sel bakteri tidak pecah akibat tekanan osmosis.',
        xPercent: 32,
        yPercent: 36,
      },
      {
        id: 'flagela',
        name: 'Flagela',
        role: 'Alat Gerak',
        detail: 'Ekor cambuk protein yang berputar untuk mendorong bakteri berenang.',
        xPercent: 74,
        yPercent: 62,
      },
      {
        id: 'ribosom-bakteri',
        name: 'Ribosom 70S',
        role: 'Pembuat Protein',
        detail: 'Butiran halus yang menerjemahkan kode genetik menjadi protein sel.',
        xPercent: 38,
        yPercent: 66,
      },
    ],
  },
  protista: {
    id: 'protista',
    name: 'Protista Air Tawar',
    category: 'Eukariotik • Protista',
    imageSrc: '/images/ruang/sains/protista.webp',
    optimalFocus: 74,
    keyTraits: ['Bersel satu', 'Rambut getar silia', 'Vakuola kontraktil'],
    organelles: [
      {
        id: 'silia',
        name: 'Silia (Rambut Getar)',
        role: 'Alat Gerak & Makan',
        detail: 'Ribuan rambut halus di tepi sel yang bergetar untuk berenang di air tawar.',
        xPercent: 25,
        yPercent: 40,
      },
      {
        id: 'vakuola-kontraktil',
        name: 'Vakuola Kontraktil',
        role: 'Pompa Air Sel',
        detail: 'Memompa kelebihan air keluar dari sel agar Paramecium tidak menggembung pecah.',
        xPercent: 66,
        yPercent: 34,
      },
      {
        id: 'makronukleus',
        name: 'Makronukleus',
        role: 'Inti Metabolisme',
        detail: 'Inti sel utama berukuran besar yang mengatur fungsi harian organisme.',
        xPercent: 50,
        yPercent: 52,
      },
      {
        id: 'vakuola-makanan',
        name: 'Vakuola Makanan',
        role: 'Pencernaan Sel',
        detail: 'Kantung yang mencerna bakteri dan partikel makanan di dalam sitoplasma.',
        xPercent: 62,
        yPercent: 68,
      },
    ],
  },
};

const OBSERVATION_MISSIONS: ObservationMission[] = [
  {
    id: 1,
    tag: 'Kloroplas',
    title: 'Temukan Kloroplas Sel Tumbuhan',
    targetSpecimen: 'tumbuhan',
    targetOrganelleId: 'kloroplas',
    requiredZoom: '400x',
    instruction: 'Pasang Sel Tumbuhan, atur zoom 400x dengan fokus tajam, lalu klik pin Kloroplas.',
  },
  {
    id: 2,
    tag: 'Nukleoid',
    title: 'Amati Nukleoid Bakteri',
    targetSpecimen: 'bakteri',
    targetOrganelleId: 'nukleoid',
    requiredZoom: '400x',
    instruction: 'Ganti ke Bakteri Prokariotik, setel zoom 400x dan fokus tajam, lalu pilih Daerah Nukleoid.',
  },
  {
    id: 3,
    tag: 'Vakuola',
    title: 'Cek Vakuola Kontraktil Protista',
    targetSpecimen: 'protista',
    targetOrganelleId: 'vakuola-kontraktil',
    requiredZoom: '400x',
    instruction: 'Buka Protista Air Tawar pada zoom 400x dengan fokus tajam, lalu klik Vakuola Kontraktil.',
  },
];

export default function MicroscopeBiologyLabPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<LabTab>('explore');
  const [isCompleted, setIsCompleted] = useState(false);

  const [specimenId, setSpecimenId] = useState<SpecimenId>('tumbuhan');
  const [zoom, setZoom] = useState<ZoomLevel>('100x');
  const [focusValue, setFocusValue] = useState<number>(76);
  const [lampOn, setLampOn] = useState<boolean>(true);
  const [stainFilter, setStainFilter] = useState<StainFilter>('normal');
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [imgErrorMap, setImgErrorMap] = useState<Record<string, boolean>>({});

  const [selectedOrganelleId, setSelectedOrganelleId] = useState<string>('dinding-sel');
  const [selectedMissionId, setSelectedMissionId] = useState<number>(1);
  const [solvedMissions, setSolvedMissions] = useState<number[]>([]);
  const [missionFeedback, setMissionFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  useEffect(() => {
    const progress = getProgress();
    if (progress.completedActivities.sains?.includes('mikroskop-sel')) {
      setIsCompleted(true);
    }
  }, []);

  const currentSpecimen = SPECIMENS[specimenId];
  const activeOrganelle =
    currentSpecimen.organelles.find((o) => o.id === selectedOrganelleId) ||
    currentSpecimen.organelles[0];

  const focusDiff = Math.abs(focusValue - currentSpecimen.optimalFocus);
  const blurPx = focusDiff <= 7 ? 0 : Math.min(6, Number(((focusDiff - 7) * 0.1).toFixed(2)));
  const isSharp = blurPx === 0 && lampOn;
  const zoomScale = zoom === '40x' ? 1 : zoom === '100x' ? 1.45 : 2.15;

  const filterCss =
    stainFilter === 'methylene'
      ? 'hue-rotate(190deg) saturate(1.4) contrast(1.15)'
      : stainFilter === 'phase'
      ? 'grayscale(0.85) contrast(1.45) brightness(1.05)'
      : 'none';

  const handleSelectSpecimen = (nextId: SpecimenId) => {
    playSfx('tab');
    setSpecimenId(nextId);
    setPanOffset({ x: 0, y: 0 });
    setSelectedOrganelleId(SPECIMENS[nextId].organelles[0].id);
    setMissionFeedback(null);
  };

  const handleSelectOrganelle = (orgId: string) => {
    playSfx('click');
    setSelectedOrganelleId(orgId);
  };

  const handleNudgePan = (dx: number, dy: number) => {
    playSfx('click');
    setPanOffset((prev) => ({
      x: Math.max(-45, Math.min(45, prev.x + dx)),
      y: Math.max(-45, Math.min(45, prev.y + dy)),
    }));
  };

  const currentMission =
    OBSERVATION_MISSIONS.find((m) => m.id === selectedMissionId) || OBSERVATION_MISSIONS[0];

  const isSpecimenReady = specimenId === currentMission.targetSpecimen;
  const isZoomReady = zoom === currentMission.requiredZoom;
  const isOrganelleReady = selectedOrganelleId === currentMission.targetOrganelleId;

  const handleVerifyMission = () => {
    if (!lampOn) {
      playSfx('error');
      setMissionFeedback({ type: 'error', text: 'Nyalakan lampu kondensor mikroskop dulu.' });
      return;
    }
    if (!isSpecimenReady) {
      playSfx('error');
      setMissionFeedback({
        type: 'error',
        text: `Ganti preparat ke ${SPECIMENS[currentMission.targetSpecimen].name}.`,
      });
      return;
    }
    if (!isZoomReady) {
      playSfx('error');
      setMissionFeedback({
        type: 'error',
        text: `Ubah perbesaran lensa ke ${currentMission.requiredZoom}.`,
      });
      return;
    }
    if (!isSharp) {
      playSfx('error');
      setMissionFeedback({
        type: 'error',
        text: `Geser sekrup fokus ke sekitar ${currentSpecimen.optimalFocus}% sampai tajam.`,
      });
      return;
    }
    if (!isOrganelleReady) {
      playSfx('error');
      const targetName =
        currentSpecimen.organelles.find((o) => o.id === currentMission.targetOrganelleId)?.name ||
        'organel target';
      setMissionFeedback({
        type: 'error',
        text: `Klik pin "${targetName}" di dalam lensa mikroskop.`,
      });
      return;
    }

    playSfx('success');
    setSolvedMissions((prev) => (prev.includes(selectedMissionId) ? prev : [...prev, selectedMissionId]));
    setMissionFeedback({
      type: 'success',
      text: `Tepat! ${activeOrganelle.name} (${activeOrganelle.role}) berhasil diamati.`,
    });

    if (!isCompleted) {
      completeRoomActivity('sains', 'mikroskop-sel');
      setIsCompleted(true);
    }
  };

  const handleResetLab = () => {
    playSfx('click');
    setSpecimenId('tumbuhan');
    setZoom('100x');
    setFocusValue(76);
    setLampOn(true);
    setStainFilter('normal');
    setPanOffset({ x: 0, y: 0 });
    setSelectedOrganelleId('dinding-sel');
    setSolvedMissions([]);
    setMissionFeedback(null);
  };

  const showFallbackIllustration = Boolean(imgErrorMap[currentSpecimen.imageSrc]);

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Header Solid */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between gap-2 border-b border-[#162766] shrink-0">
        <button
          type="button"
          onClick={() => {
            playSfx('click');
            router.replace('/ruang/sains');
          }}
          aria-label="Kembali ke Ruang Sains"
          title="Kembali ke Ruang Sains"
          className="w-9 h-9 rounded-lg bg-red-600 hover:bg-red-700 text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold tracking-tight min-w-0">
          <Microscope className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Lab Mikroskop Sel</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <SoundToggleButton />
          <span
            className={`px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-extrabold ${
              isCompleted
                ? 'bg-[#1DB954] text-white'
                : 'bg-[#11225E] text-slate-200 border border-[#223C94]'
            }`}
          >
            {isCompleted ? 'Selesai' : 'Biologi'}
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-3 sm:p-5 flex flex-col gap-3.5">
        {/* Panel Lensa Okuler & Pengaturan Optik */}
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs overflow-hidden">
          <div className="bg-[#0B1741] text-white px-3.5 py-2 border-b border-[#223C94] flex items-center justify-between gap-2 text-[11px]">
            <span className="font-extrabold flex items-center gap-1.5 truncate">
              <Eye className="w-3.5 h-3.5 text-[#1DB954] shrink-0" />
              <span className="truncate">
                {currentSpecimen.name} • {zoom}
              </span>
            </span>

            <button
              type="button"
              onClick={() => {
                setLampOn((prev) => {
                  playSfx(!prev ? 'cablePlug' : 'cableUnplug');
                  return !prev;
                });
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded font-extrabold text-[10px] shrink-0 transition-colors cursor-pointer ${
                lampOn ? 'bg-[#1DB954] text-white' : 'bg-rose-600 text-white'
              }`}
            >
              <Sun className="w-3 h-3" />
              <span>{lampOn ? 'LAMPU ON' : 'LAMPU OFF'}</span>
            </button>
          </div>

          <div className="p-3.5 sm:p-5 bg-slate-100 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            {/* Viewport Lensa */}
            <div className="sm:col-span-6 flex flex-col items-center">
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-full border-[6px] border-[#081236] shadow-inner bg-slate-950 overflow-hidden flex items-center justify-center">
                <div
                  style={{
                    transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomScale})`,
                    filter: `blur(${blurPx}px) ${filterCss}`,
                    opacity: lampOn ? 1 : 0.12,
                  }}
                  className="w-full h-full relative transition-all duration-300 flex items-center justify-center"
                >
                  {!showFallbackIllustration ? (
                    <img
                      src={currentSpecimen.imageSrc}
                      alt={currentSpecimen.name}
                      onError={() =>
                        setImgErrorMap((prev) => ({ ...prev, [currentSpecimen.imageSrc]: true }))
                      }
                      className="w-full h-full object-cover select-none"
                    />
                  ) : (
                    <svg viewBox="0 0 200 200" className="w-full h-full bg-emerald-950">
                      <rect
                        x="22"
                        y="26"
                        width="156"
                        height="148"
                        rx="22"
                        fill="#065F46"
                        stroke="#34D399"
                        strokeWidth="6"
                      />
                      <circle cx="95" cy="105" r="22" fill="#FBBF24" stroke="#FEF08A" strokeWidth="2.5" />
                      <circle cx="136" cy="74" r="11" fill="#84CC16" />
                      <circle cx="62" cy="68" r="11" fill="#84CC16" />
                      <circle cx="132" cy="136" r="11" fill="#84CC16" />
                    </svg>
                  )}

                  {isSharp &&
                    currentSpecimen.organelles.map((org, index) => {
                      const active = org.id === activeOrganelle.id;
                      return (
                        <button
                          key={org.id}
                          type="button"
                          onClick={() => handleSelectOrganelle(org.id)}
                          style={{
                            left: `${org.xPercent}%`,
                            top: `${org.yPercent}%`,
                            transform: `translate(-50%, -50%) scale(${1 / zoomScale})`,
                          }}
                          title={org.name}
                          className={`absolute w-6 h-6 rounded-full font-extrabold text-[10px] flex items-center justify-center border-2 transition-all cursor-pointer shadow-md ${
                            active
                              ? 'bg-[#1DB954] border-white text-white scale-110 z-10'
                              : 'bg-[#081236]/90 border-sky-300 text-white hover:bg-[#1554B8]'
                          }`}
                        >
                          {index + 1}
                        </button>
                      );
                    })}
                </div>

                <div className="pointer-events-none absolute inset-0 border border-white/10 rounded-full" />
                <div className="pointer-events-none absolute bottom-2.5 px-2.5 py-0.5 rounded-full bg-[#081236]/85 text-[10px] font-mono font-bold text-white border border-white/15">
                  {zoom} • {isSharp ? 'TAJAM' : !lampOn ? 'GELAP' : 'KABUR'}
                </div>
              </div>

              {/* Geser Meja */}
              <div className="mt-2 flex items-center gap-1 text-[10px] font-bold text-slate-600">
                <Move className="w-3 h-3 text-[#1554B8]" />
                <button
                  type="button"
                  onClick={() => handleNudgePan(14, 0)}
                  className="px-2 py-0.5 rounded bg-white border border-slate-300 hover:bg-slate-200 cursor-pointer"
                >
                  Kiri
                </button>
                <button
                  type="button"
                  onClick={() => handleNudgePan(-14, 0)}
                  className="px-2 py-0.5 rounded bg-white border border-slate-300 hover:bg-slate-200 cursor-pointer"
                >
                  Kanan
                </button>
                <button
                  type="button"
                  onClick={() => handleNudgePan(0, 14)}
                  className="px-2 py-0.5 rounded bg-white border border-slate-300 hover:bg-slate-200 cursor-pointer"
                >
                  Atas
                </button>
                <button
                  type="button"
                  onClick={() => handleNudgePan(0, -14)}
                  className="px-2 py-0.5 rounded bg-white border border-slate-300 hover:bg-slate-200 cursor-pointer"
                >
                  Bawah
                </button>
                {(panOffset.x !== 0 || panOffset.y !== 0) && (
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setPanOffset({ x: 0, y: 0 });
                    }}
                    className="px-2 py-0.5 rounded bg-[#1554B8] text-white cursor-pointer"
                  >
                    Tengah
                  </button>
                )}
              </div>
            </div>

            {/* Kontrol Lensa & Info Organel Aktif */}
            <div className="sm:col-span-6 space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-white border border-slate-300 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#0B1741]">Perbesaran</span>
                  <div className="flex gap-1">
                    {(['40x', '100x', '400x'] as const).map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => {
                          playSfx('tab');
                          setZoom(level);
                        }}
                        className={`px-2.5 py-1 rounded font-extrabold text-[11px] transition-colors cursor-pointer ${
                          zoom === level
                            ? 'bg-[#1554B8] text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1 pt-1 border-t border-slate-200">
                  <div className="flex items-center justify-between text-[11px] font-extrabold">
                    <span className="inline-flex items-center gap-1 text-[#0B1741]">
                      <Focus className="w-3.5 h-3.5 text-[#1554B8]" />
                      <span>Fokus: {focusValue}%</span>
                    </span>
                    <span className={isSharp ? 'text-[#1DB954]' : 'text-amber-600'}>
                      {isSharp ? 'Tajam' : `~${currentSpecimen.optimalFocus}%`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={focusValue}
                    onChange={(e) => setFocusValue(Number(e.target.value))}
                    className="w-full accent-[#1554B8] cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between gap-1 pt-1 border-t border-slate-200">
                  <span className="text-[10px] font-bold text-slate-500">Filter:</span>
                  <div className="flex gap-1">
                    {(
                      [
                        { id: 'normal', label: 'Alami' },
                        { id: 'methylene', label: 'Metilen Biru' },
                        { id: 'phase', label: 'Kontras' },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => {
                          playSfx('tab');
                          setStainFilter(f.id);
                        }}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                          stainFilter === f.id
                            ? 'bg-[#081236] text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Kartu Organel Ringkas */}
              <div className="p-3 rounded-lg bg-[#081236] text-white border border-[#223C94] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-sky-300">{activeOrganelle.name}</span>
                  <span className="px-2 py-0.5 rounded bg-[#1DB954] text-white text-[10px] font-extrabold">
                    {activeOrganelle.role}
                  </span>
                </div>
                <p className="text-[11px] text-slate-200 leading-relaxed">{activeOrganelle.detail}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Panel Bawah: Tab Ringkas */}
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-3.5 sm:p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex p-0.5 rounded-lg bg-slate-200 border border-slate-300/80">
              <button
                type="button"
                onClick={() => {
                  playSfx('tab');
                  setActiveTab('explore');
                }}
                className={`px-3 py-1 rounded-md text-xs font-extrabold transition-all cursor-pointer ${
                  activeTab === 'explore'
                    ? 'bg-[#081236] text-white shadow-2xs'
                    : 'text-slate-700 hover:text-[#0B1741]'
                }`}
              >
                Eksplorasi
              </button>
              <button
                type="button"
                onClick={() => {
                  playSfx('tab');
                  setActiveTab('mission');
                }}
                className={`px-3 py-1 rounded-md text-xs font-extrabold inline-flex items-center gap-1 transition-all cursor-pointer ${
                  activeTab === 'mission'
                    ? 'bg-[#081236] text-white shadow-2xs'
                    : 'text-slate-700 hover:text-[#0B1741]'
                }`}
              >
                <span>Misi</span>
                {solvedMissions.length > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-[#1DB954] text-white text-[10px]">
                    {solvedMissions.length}/{OBSERVATION_MISSIONS.length}
                  </span>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={handleResetLab}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-rose-600 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {activeTab === 'explore' ? (
            <div className="space-y-3">
              {/* Pilihan Preparat Ringkas */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(Object.keys(SPECIMENS) as SpecimenId[]).map((key) => {
                  const item = SPECIMENS[key];
                  const selected = item.id === specimenId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectSpecimen(item.id)}
                      className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#0B1741] border-[#0B1741] text-white'
                          : 'bg-slate-50 border-slate-300 text-[#0B1741] hover:border-[#1554B8]'
                      }`}
                    >
                      <p className="text-xs font-extrabold leading-snug">{item.name}</p>
                      <p
                        className={`mt-0.5 text-[10px] font-semibold ${
                          selected ? 'text-sky-300' : 'text-slate-500'
                        }`}
                      >
                        {item.category}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Chip Organel Terhubung ke Pin Lensa */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-200">
                <span className="text-[11px] font-extrabold text-slate-600 mr-1">Organel:</span>
                {currentSpecimen.organelles.map((org, idx) => {
                  const active = org.id === activeOrganelle.id;
                  return (
                    <button
                      key={org.id}
                      type="button"
                      onClick={() => handleSelectOrganelle(org.id)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1DB954] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {idx + 1}. {org.name}
                    </button>
                  );
                })}
              </div>

              {/* Ciri Singkat */}
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-600">
                <span className="font-extrabold text-[#0B1741]">Ciri:</span>
                {currentSpecimen.keyTraits.map((trait) => (
                  <span
                    key={trait}
                    className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-semibold"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Pemilih 3 Misi */}
              <div className="flex flex-wrap gap-1.5">
                {OBSERVATION_MISSIONS.map((m) => {
                  const active = m.id === selectedMissionId;
                  const solved = solvedMissions.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        playSfx('tab');
                        setSelectedMissionId(m.id);
                        setMissionFeedback(null);
                      }}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-extrabold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                        active
                          ? 'bg-[#081236] border-[#081236] text-white'
                          : 'bg-slate-50 border-slate-300 text-[#0B1741] hover:border-[#1554B8]'
                      }`}
                    >
                      <span>{m.tag}</span>
                      {solved && <CheckCircle2 className="w-3.5 h-3.5 text-[#1DB954]" />}
                    </button>
                  );
                })}
              </div>

              {/* Instruksi & Checklist Syarat Otomatis */}
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-300 space-y-2 text-xs">
                <p className="font-extrabold text-[#0B1741]">{currentMission.title}</p>
                <p className="text-[11px] text-slate-600">{currentMission.instruction}</p>

                <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-extrabold">
                  <span
                    className={`px-2 py-0.5 rounded ${
                      isSpecimenReady ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    Preparat {isSpecimenReady ? '✓' : '•'}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded ${
                      isZoomReady ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    Zoom {currentMission.requiredZoom} {isZoomReady ? '✓' : '•'}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded ${
                      isSharp ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    Fokus Tajam {isSharp ? '✓' : '•'}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded ${
                      isOrganelleReady ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    Pin Organel {isOrganelleReady ? '✓' : '•'}
                  </span>
                </div>
              </div>

              {missionFeedback && (
                <div
                  className={`rounded-lg p-2.5 bg-white border border-slate-300 border-l-4 text-xs flex items-center gap-2 ${
                    missionFeedback.type === 'error' ? 'border-l-rose-600' : 'border-l-[#1DB954]'
                  }`}
                >
                  {missionFeedback.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0" />
                  )}
                  <span className="font-bold text-[#0B1741]">{missionFeedback.text}</span>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleVerifyMission}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-extrabold cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>Cek Pengamatan</span>
                </button>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}