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
  Layers,
  Award,
  Move,
} from 'lucide-react';
import { completeRoomActivity, getProgress } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

type LabTab = 'slides' | 'organelles' | 'mission';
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
  latinName: string;
  category: 'Eukariotik • Tumbuhan' | 'Eukariotik • Hewan' | 'Prokariotik • Monera' | 'Eukariotik • Protista';
  imageSrc: string;
  optimalFocus: number;
  summary: string;
  keyTraits: string[];
  organelles: OrganellePin[];
}

interface ObservationMission {
  id: number;
  level: string;
  title: string;
  targetSpecimen: SpecimenId;
  targetOrganelleId: string;
  requiredZoom: ZoomLevel;
  instruction: string;
  hint: string;
}

const SPECIMENS: Record<SpecimenId, SpecimenData> = {
  tumbuhan: {
    id: 'tumbuhan',
    name: 'Sel Tumbuhan (Elodea)',
    latinName: 'Elodea canadensis',
    category: 'Eukariotik • Tumbuhan',
    imageSrc: '/images/ruang/sains/sel-tumbuhan.webp',
    optimalFocus: 76,
    summary:
      'Sel eukariotik berdinding selulosa kaku dengan kloroplas hijau untuk fotosintesis dan vakuola tengah besar.',
    keyTraits: ['Memiliki dinding sel selulosa', 'Memiliki kloroplas', 'Vakuola tengah berukuran besar'],
    organelles: [
      {
        id: 'dinding-sel',
        name: 'Dinding Sel',
        role: 'Pelindung & Penopang Kaku',
        detail:
          'Lapisan luar tersusun dari serat selulosa yang memberi bentuk geometris tetap dan melindungi sel dari tekanan turgor.',
        xPercent: 24,
        yPercent: 32,
      },
      {
        id: 'kloroplas',
        name: 'Kloroplas',
        role: 'Tempat Fotosintesis',
        detail:
          'Organel bermembran ganda yang mengandung pigmen klorofil untuk menangkap energi cahaya matahari menjadi glukosa.',
        xPercent: 68,
        yPercent: 38,
      },
      {
        id: 'nukleus-tumbuhan',
        name: 'Inti Sel (Nukleus)',
        role: 'Pusat Kendali Genetik',
        detail:
          'Menyimpan kromosom (DNA) dan mengatur seluruh metabolisme serta ekspresi gen sel tumbuhan.',
        xPercent: 42,
        yPercent: 58,
      },
      {
        id: 'vakuola',
        name: 'Vakuola Tengah',
        role: 'Cadangan Air & Turgor',
        detail:
          'Kantung berisi cairan sel yang menjaga tekanan dinding sel agar jaringan daun tetap segar.',
        xPercent: 62,
        yPercent: 68,
      },
    ],
  },
  hewan: {
    id: 'hewan',
    name: 'Sel Hewan (Epitel Pipi)',
    latinName: 'Homo sapiens (Mukosa)',
    category: 'Eukariotik • Hewan',
    imageSrc: '/images/ruang/sains/sel-hewan.webp',
    optimalFocus: 82,
    summary:
      'Sel eukariotik tanpa dinding sel sehingga bentuknya lentur, memiliki membran plasma tipis dan nukleus jelas di tengah.',
    keyTraits: ['Tidak memiliki dinding sel', 'Tidak memiliki kloroplas', 'Memiliki lisosom & sentriol'],
    organelles: [
      {
        id: 'membran-plasma',
        name: 'Membran Plasma',
        role: 'Pengatur Transportasi Zat',
        detail:
          'Lapisan fosfolipid bilayer selektif permeabel yang mengontrol keluar-masuknya ion dan molekul.',
        xPercent: 26,
        yPercent: 44,
      },
      {
        id: 'nukleus-hewan',
        name: 'Inti Sel (Nukleus)',
        role: 'Pusat Informasi Genetik',
        detail:
          'Terletak di bagian tengah sel epitel, tampak pekat saat diberi pewarna metilen biru.',
        xPercent: 50,
        yPercent: 50,
      },
      {
        id: 'mitokondria',
        name: 'Mitokondria',
        role: 'Pembangkit Energi (ATP)',
        detail:
          'Tempat berlangsungnya respirasi aerob untuk menghasilkan molekul energi ATP bagi aktivitas sel.',
        xPercent: 68,
        yPercent: 36,
      },
      {
        id: 'sitoplasma-hewan',
        name: 'Sitoplasma',
        role: 'Media Reaksi Metabolisme',
        detail:
          'Cairan sitosol tempat berlangsungnya glikolisis dan terlarutnya berbagai enzim seluler.',
        xPercent: 64,
        yPercent: 66,
      },
    ],
  },
  bakteri: {
    id: 'bakteri',
    name: 'Bakteri Prokariotik',
    latinName: 'Bacillus subtilis',
    category: 'Prokariotik • Monera',
    imageSrc: '/images/ruang/sains/bakteri.webp',
    optimalFocus: 68,
    summary:
      'Organisme uniseluler prokariotik yang tidak memiliki membran inti sel; materi genetiknya terkumpul di daerah nukleoid.',
    keyTraits: ['Tanpa membran inti (Prokariotik)', 'Dinding sel peptidoglikan', 'Alat gerak berupa flagela'],
    organelles: [
      {
        id: 'nukleoid',
        name: 'Daerah Nukleoid',
        role: 'DNA Sirkuler Tanpa Membran Inti',
        detail:
          'Ciri utama sel prokariotik: kromosom sirkuler berada langsung di dalam sitoplasma tanpa selubung nukleus.',
        xPercent: 48,
        yPercent: 48,
      },
      {
        id: 'peptidoglikan',
        name: 'Dinding Peptidoglikan',
        role: 'Pelindung Tekanan Osmotik',
        detail:
          'Struktur polimer gula dan asam amino yang melindungi sel bakteri dari lisis.',
        xPercent: 32,
        yPercent: 36,
      },
      {
        id: 'flagela',
        name: 'Flagela',
        role: 'Alat Gerak Bakteri',
        detail:
          'Struktur cambuk protein yang berputar seperti baling-baling untuk mendorong bakteri bergerak di medium cair.',
        xPercent: 74,
        yPercent: 62,
      },
      {
        id: 'ribosom-bakteri',
        name: 'Ribosom 70S',
        role: 'Sintesis Protein',
        detail:
          'Organel non-membran yang menerjemahkan kode mRNA menjadi rantai polipeptida/protein.',
        xPercent: 38,
        yPercent: 66,
      },
    ],
  },
  protista: {
    id: 'protista',
    name: 'Protista Air Tawar',
    latinName: 'Paramecium caudatum',
    category: 'Eukariotik • Protista',
    imageSrc: '/images/ruang/sains/protista.webp',
    optimalFocus: 74,
    summary:
      'Mikroorganisme eukariotik bersel satu yang hidup di air tawar, bergerak cepat menggunakan ribuan rambut getar (silia).',
    keyTraits: ['Eukariotik uniseluler', 'Bergerak dengan silia', 'Memiliki vakuola kontraktil'],
    organelles: [
      {
        id: 'silia',
        name: 'Silia (Rambut Getar)',
        role: 'Alat Gerak & Penangkap Makanan',
        detail:
          'Ribuan tonjolan halus di permukaan tubuh yang bergetar ritmis untuk berenang dan mengarahkan bakteri ke celah mulut.',
        xPercent: 25,
        yPercent: 40,
      },
      {
        id: 'vakuola-kontraktil',
        name: 'Vakuola Kontraktil',
        role: 'Osmoregulasi (Pompa Air)',
        detail:
          'Memompa kelebihan air yang masuk secara osmosis dari lingkungan air tawar agar sel tidak pecah.',
        xPercent: 66,
        yPercent: 34,
      },
      {
        id: 'makronukleus',
        name: 'Makronukleus',
        role: 'Pengatur Metabolisme Harian',
        detail:
          'Inti sel berukuran besar yang mengendalikan fungsi vegetatif dan sintesis RNA pada Paramecium.',
        xPercent: 50,
        yPercent: 52,
      },
      {
        id: 'vakuola-makanan',
        name: 'Vakuola Makanan',
        role: 'Pencernaan Intraseluler',
        detail:
          'Kantung pencernaan yang beredar di sitoplasma untuk mencerna mikroorganisme yang masuk.',
        xPercent: 62,
        yPercent: 68,
      },
    ],
  },
};

const OBSERVATION_MISSIONS: ObservationMission[] = [
  {
    id: 1,
    level: 'Level 1 • Botani',
    title: 'Identifikasi Kloroplas Sel Tumbuhan',
    targetSpecimen: 'tumbuhan',
    targetOrganelleId: 'kloroplas',
    requiredZoom: '400x',
    instruction:
      'Pasang preparat Sel Tumbuhan (Elodea), atur perbesaran lensa ke 400x, pertajam fokus lensa, lalu klik pin Kloroplas.',
    hint: 'Pilih Sel Tumbuhan pada Tab 1, ubah perbesaran ke 400x, geser fokus mikrometer ke sekitar 76%, lalu klik Kloroplas.',
  },
  {
    id: 2,
    level: 'Level 2 • Mikrobiologi',
    title: 'Amati Daerah Nukleoid Bakteri',
    targetSpecimen: 'bakteri',
    targetOrganelleId: 'nukleoid',
    requiredZoom: '400x',
    instruction:
      'Ganti preparat ke Bakteri Prokariotik, perbesar hingga 400x dengan fokus tajam, lalu periksa Daerah Nukleoid.',
    hint: 'Bakteri tidak memiliki membran inti sejati; fokus optimalnya berada di kisaran 68%.',
  },
  {
    id: 3,
    level: 'Level 3 • Protista',
    title: 'Temukan Vakuola Kontraktil Paramecium',
    targetSpecimen: 'protista',
    targetOrganelleId: 'vakuola-kontraktil',
    requiredZoom: '400x',
    instruction:
      'Amati Protista Air Tawar pada perbesaran 400x dalam kondisi fokus tajam dan identifikasi organel pengatur kadar airnya.',
    hint: 'Pilih Protista Air Tawar, setel perbesaran 400x, atur fokus sekitar 74%, lalu klik Vakuola Kontraktil.',
  },
];

export default function MicroscopeBiologyLabPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<LabTab>('slides');
  const [isCompleted, setIsCompleted] = useState(false);

  // State Optik Mikroskop
  const [specimenId, setSpecimenId] = useState<SpecimenId>('tumbuhan');
  const [zoom, setZoom] = useState<ZoomLevel>('100x');
  const [focusValue, setFocusValue] = useState<number>(76);
  const [lampOn, setLampOn] = useState<boolean>(true);
  const [stainFilter, setStainFilter] = useState<StainFilter>('normal');
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [imgErrorMap, setImgErrorMap] = useState<Record<string, boolean>>({});

  // State Organel & Misi
  const [selectedOrganelleId, setSelectedOrganelleId] = useState<string>('dinding-sel');
  const [inspectedIds, setInspectedIds] = useState<string[]>(['dinding-sel']);
  const [selectedMissionId, setSelectedMissionId] = useState<number>(1);
  const [solvedMissions, setSolvedMissions] = useState<number[]>([]);
  const [missionFeedback, setMissionFeedback] = useState<{
    type: 'error' | 'success';
    title: string;
    detail: string;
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

  // Kalkulasi ketajaman fokus lensa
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
    const firstOrg = SPECIMENS[nextId].organelles[0].id;
    setSelectedOrganelleId(firstOrg);
    setMissionFeedback(null);
  };

  const handleSelectOrganelle = (orgId: string) => {
    playSfx('click');
    setSelectedOrganelleId(orgId);
    setInspectedIds((prev) => (prev.includes(orgId) ? prev : [...prev, orgId]));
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

  const handleVerifyMission = () => {
    if (!lampOn) {
      playSfx('error');
      setMissionFeedback({
        type: 'error',
        title: 'Lampu Kondensor Mati',
        detail: 'Nyalakan lampu kondensor mikroskop terlebih dahulu agar preparat terlihat.',
      });
      return;
    }

    if (specimenId !== currentMission.targetSpecimen) {
      playSfx('error');
      setMissionFeedback({
        type: 'error',
        title: 'Preparat Kaca Belum Sesuai',
        detail: `Misi ini membutuhkan preparat ${SPECIMENS[currentMission.targetSpecimen].name}. Ganti preparat pada Tab 1.`,
      });
      return;
    }

    if (zoom !== currentMission.requiredZoom) {
      playSfx('error');
      setMissionFeedback({
        type: 'error',
        title: `Perbesaran Saat Ini ${zoom} (Target: ${currentMission.requiredZoom})`,
        detail: `Putar revolver lensa objektif ke perbesaran ${currentMission.requiredZoom} untuk melihat detail organel.`,
      });
      return;
    }

    if (!isSharp) {
      playSfx('error');
      setMissionFeedback({
        type: 'error',
        title: 'Bayangan Lensa Masih Kabur',
        detail: `Putar slider Fokus Mikrometer mendekati ${currentSpecimen.optimalFocus}% hingga status menjadi Fokus Tajam.`,
      });
      return;
    }

    if (selectedOrganelleId !== currentMission.targetOrganelleId) {
      playSfx('error');
      const targetOrgName =
        currentSpecimen.organelles.find((o) => o.id === currentMission.targetOrganelleId)?.name ||
        'organel target';
      setMissionFeedback({
        type: 'error',
        title: 'Organel Target Belum Dipilih',
        detail: `Klik pin atau tombol "${targetOrgName}" untuk mengidentifikasi struktur yang diminta.`,
      });
      return;
    }

    playSfx('success');
    setSolvedMissions((prev) => (prev.includes(selectedMissionId) ? prev : [...prev, selectedMissionId]));
    setMissionFeedback({
      type: 'success',
      title: `${currentMission.title} Berhasil!`,
      detail: `${activeOrganelle.name} berhasil diamati pada perbesaran ${zoom} (${activeOrganelle.role}).`,
    });

    if (!isCompleted) {
      completeRoomActivity('sains', 'mikroskop-sel', 30);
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
    setInspectedIds(['dinding-sel']);
    setSolvedMissions([]);
    setMissionFeedback(null);
    setActiveTab('slides');
  };

  const showFallbackIllustration = Boolean(imgErrorMap[currentSpecimen.imageSrc]);

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Header Solid */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between border-b border-[#162766] shrink-0">
        <button
          type="button"
          onClick={() => {
            playSfx('click');
            router.replace('/ruang/sains');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-extrabold text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Lab</span>
        </button>

        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight">
          <Microscope className="w-4 h-4 text-[#1DB954]" />
          <span>Lab Mikroskop Biologi Sel</span>
        </div>

        <div className="flex items-center gap-2">
          <SoundToggleButton />
          <span
            className={`px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-extrabold ${
              isCompleted
                ? 'bg-[#1DB954] text-white'
                : 'bg-[#11225E] text-slate-200 border border-[#223C94]'
            }`}
          >
            {isCompleted ? 'Selesai' : 'Biologi SMP/SMA'}
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-3 sm:p-5 flex flex-col gap-3.5 sm:gap-4">
        {/* Panel Lensa Okuler & Kontrol Optik Mikroskop */}
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs overflow-hidden shrink-0">
          <div className="bg-[#0B1741] text-white px-3.5 py-2 border-b border-[#223C94] flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="font-extrabold flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-[#1DB954]" />
              <span>
                Lensa Okuler • {currentSpecimen.name} ({zoom})
              </span>
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setLampOn((prev) => {
                    playSfx(!prev ? 'cablePlug' : 'cableUnplug');
                    return !prev;
                  });
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded font-extrabold text-[10px] transition-colors cursor-pointer ${
                  lampOn ? 'bg-[#1DB954] text-white' : 'bg-rose-600 text-white'
                }`}
              >
                <Sun className="w-3 h-3" />
                <span>{lampOn ? 'LAMPU: ON' : 'LAMPU: OFF'}</span>
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-5 bg-slate-100 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            {/* Viewport Lensa Melingkar */}
            <div className="sm:col-span-6 flex flex-col items-center">
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full border-[6px] border-[#081236] shadow-inner bg-slate-950 overflow-hidden flex items-center justify-center">
                {/* Layer Gambar Preparat / Ilustrasi Cadangan */}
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

                  {/* Pin Organel Interaktif di Atas Preparat */}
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

                {/* Garis Skala Mikrometer Lensa */}
                <div className="pointer-events-none absolute inset-0 border border-white/10 rounded-full" />
                <div className="pointer-events-none absolute bottom-3 px-2.5 py-0.5 rounded-full bg-[#081236]/85 text-[10px] font-mono font-bold text-white border border-white/15">
                  {zoom} • {isSharp ? 'FOKUS TAJAM' : !lampOn ? 'GELAP' : 'KABUR'}
                </div>
              </div>

              {/* Tombol Geser Meja Preparat (XY Stage) */}
              <div className="mt-2.5 flex items-center gap-1.5 text-[10px] font-bold text-slate-600">
                <Move className="w-3 h-3 text-[#1554B8]" />
                <span>Geser Meja:</span>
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

            {/* Panel Pengaturan Lensa & Detail Organel Aktif */}
            <div className="sm:col-span-6 space-y-2.5 text-xs">
              {/* Lensa Objektif */}
              <div className="p-3 rounded-lg bg-white border border-slate-300 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#0B1741]">
                    Lensa Objektif (Perbesaran)
                  </span>
                  <span className="text-[10px] font-bold text-[#1554B8]">{currentSpecimen.category}</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['40x', '100x', '400x'] as const).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => {
                        playSfx('tab');
                        setZoom(level);
                      }}
                      className={`py-1.5 rounded-md font-extrabold text-xs transition-colors cursor-pointer ${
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

              {/* Sekrup Fokus Mikrometer */}
              <div className="p-3 rounded-lg bg-white border border-slate-300 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-extrabold">
                  <span className="inline-flex items-center gap-1 text-[#0B1741]">
                    <Focus className="w-3.5 h-3.5 text-[#1554B8]" />
                    <span>Sekrup Fokus: {focusValue}%</span>
                  </span>
                  <span className={isSharp ? 'text-[#1DB954]' : 'text-amber-600'}>
                    {isSharp ? 'Fokus Tajam' : `Target ~${currentSpecimen.optimalFocus}%`}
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

                {/* Filter Pewarnaan Preparat */}
                <div className="flex items-center justify-between gap-1.5 pt-1">
                  <span className="text-[10px] font-bold text-slate-500">Pewarnaan:</span>
                  <div className="flex gap-1">
                    {(
                      [
                        { id: 'normal', label: 'Alami' },
                        { id: 'methylene', label: 'Metilen Biru' },
                        { id: 'phase', label: 'Kontras Fase' },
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

              {/* Kartu Organel Terpilih */}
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

        {/* Panel Navigasi 3 Tab */}
        <section className="flex-1 rounded-xl bg-white border border-slate-300 shadow-xs p-3 sm:p-5 flex flex-col gap-3.5">
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 p-1 rounded-lg bg-slate-200">
            {(
              [
                { key: 'slides', label: '1. Baki Preparat', done: true },
                { key: 'organelles', label: '2. Bedah Organel', done: inspectedIds.length >= 3 },
                { key: 'mission', label: '3. Misi Pengamatan', done: solvedMissions.length > 0 },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    playSfx('tab');
                    setActiveTab(tab.key);
                  }}
                  className={`py-2 px-2 rounded-md text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#081236] text-white shadow-xs'
                      : 'text-slate-700 hover:text-[#0B1741]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.done && <CheckCircle2 className="w-3.5 h-3.5 text-[#1DB954] shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* TAB 1: BAKI KACA PREPARAT */}
          {activeTab === 'slides' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-700">
                  Pilih kaca preparat untuk diletakkan di meja benda mikroskop:
                </p>
                <button
                  type="button"
                  onClick={handleResetLab}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-rose-600 shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Lab</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(Object.keys(SPECIMENS) as SpecimenId[]).map((key) => {
                  const item = SPECIMENS[key];
                  const selected = item.id === specimenId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectSpecimen(item.id)}
                      className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer flex items-start justify-between gap-2.5 ${
                        selected
                          ? 'bg-[#0B1741] border-[#0B1741] text-white'
                          : 'bg-slate-50 border-slate-300 text-[#0B1741] hover:border-[#1554B8]'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold">{item.name}</span>
                        </div>
                        <p
                          className={`text-[10px] italic ${
                            selected ? 'text-sky-300' : 'text-[#1554B8]'
                          }`}
                        >
                          {item.latinName} • {item.category}
                        </p>
                        <p
                          className={`text-[11px] leading-relaxed ${
                            selected ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {item.summary}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-extrabold shrink-0 ${
                          selected
                            ? 'bg-[#1DB954] text-white'
                            : 'bg-white border border-slate-300 text-slate-700'
                        }`}
                      >
                        {selected ? 'Terpasang' : 'Pilih'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Ciri Kunci Preparat Aktif */}
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-300 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-extrabold text-[#0B1741]">Ciri Utama:</span>
                  {currentSpecimen.keyTraits.map((trait) => (
                    <span
                      key={trait}
                      className="px-2.5 py-0.5 rounded-md bg-white border border-slate-300 font-semibold text-slate-700"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSfx('tab');
                    setActiveTab('organelles');
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-[#1554B8] hover:bg-[#114394] text-white font-extrabold cursor-pointer"
                >
                  Bedah Struktur Organel
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: BEDAH ORGANEL */}
          {activeTab === 'organelles' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-[#1554B8]" />
                  <span>Daftar Struktur &amp; Organel pada {currentSpecimen.name}:</span>
                </p>
                <span className="text-[11px] font-bold text-slate-500">
                  Diperiksa: {inspectedIds.length} struktur
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentSpecimen.organelles.map((org, idx) => {
                  const active = org.id === activeOrganelle.id;
                  return (
                    <button
                      key={org.id}
                      type="button"
                      onClick={() => handleSelectOrganelle(org.id)}
                      className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer space-y-1 ${
                        active
                          ? 'bg-[#081236] border-[#081236] text-white'
                          : 'bg-slate-50 border-slate-300 text-[#0B1741] hover:border-[#1554B8]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold">
                          {idx + 1}. {org.name}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            active ? 'bg-[#1DB954] text-white' : 'bg-white border border-slate-300 text-slate-700'
                          }`}
                        >
                          {org.role}
                        </span>
                      </div>
                      <p className={`text-[11px] leading-relaxed ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                        {org.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: MISI PENGAMATAN */}
          {activeTab === 'mission' && (
            <div className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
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
                      className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#081236] border-[#081236] text-white'
                          : 'bg-slate-50 border-slate-300 text-[#0B1741] hover:border-[#1554B8]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 text-[10px] font-extrabold">
                        <span className={active ? 'text-sky-300' : 'text-[#1554B8]'}>{m.level}</span>
                        {solved && <CheckCircle2 className="w-3.5 h-3.5 text-[#1DB954]" />}
                      </div>
                      <p className="text-xs font-extrabold mt-0.5 line-clamp-1">{m.title}</p>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-300 border-l-4 border-l-[#1554B8] space-y-1.5 text-xs">
                <p className="font-extrabold text-[#0B1741]">{currentMission.title}</p>
                <p className="text-[11px] text-slate-700 leading-relaxed">{currentMission.instruction}</p>
                <p className="text-[11px] font-bold text-[#0B1741] pt-1">
                  Status Lensa: <span className="text-[#1554B8]">{currentSpecimen.name}</span> • Zoom{' '}
                  <span className="text-[#1554B8]">{zoom}</span> • Organel Terpilih:{' '}
                  <span className="text-[#1DB954]">{activeOrganelle.name}</span>
                </p>
              </div>

              {missionFeedback && (
                <div
                  className={`rounded-lg p-3 bg-white border border-slate-300 border-l-4 text-xs flex items-start gap-2.5 ${
                    missionFeedback.type === 'error' ? 'border-l-rose-600' : 'border-l-[#1DB954]'
                  }`}
                >
                  {missionFeedback.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-extrabold text-[#0B1741]">{missionFeedback.title}</p>
                    <p className="mt-0.5 text-[11px] text-slate-600">{missionFeedback.detail}</p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-[11px] font-bold text-slate-600">
                  Misi Selesai: {solvedMissions.length}/{OBSERVATION_MISSIONS.length} Level
                </span>
                <button
                  type="button"
                  onClick={handleVerifyMission}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1DB954] hover:bg-[#189e47] text-white text-xs sm:text-sm font-extrabold cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>Verifikasi Pengamatan</span>
                </button>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}