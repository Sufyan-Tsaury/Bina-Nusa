'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Zap,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Power,
  Cpu,
  Gauge,
  Award,
  Sparkles,
} from 'lucide-react';
import { completeRoomActivity, getProgress } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

type LabTab = 'assemble' | 'ohm' | 'challenge';
type CircuitTopology = 'seri' | 'paralel';

interface ComponentSlot {
  id: 'battery' | 'switch' | 'resistor' | 'lamp';
  label: string;
  desc: string;
}

interface CalibrationMission {
  id: number;
  level: string;
  title: string;
  instruction: string;
  hint: string;
}

const REQUIRED_PARTS: ComponentSlot[] = [
  { id: 'battery', label: 'Catu Daya DC (6V–24V)', desc: 'Sumber beda potensial listrik searah' },
  { id: 'switch', label: 'Saklar Pisau SPST', desc: 'Pemutus dan penyambung arus rangkaian' },
  { id: 'resistor', label: 'Resistor Variabel (Ω)', desc: 'Pengatur hambatan total rangkaian' },
  { id: 'lamp', label: 'Lampu Beban (Maks 1.5 A)', desc: 'Indikator nyala & disipasi daya' },
];

const CALIBRATION_MISSIONS: CalibrationMission[] = [
  {
    id: 1,
    level: 'Level 1 • Dasar',
    title: 'Kalibrasi Rangkaian Seri (0.60 A)',
    instruction:
      'Susun rangkaian secara SERI dengan seluruh komponen aktif, lalu atur tegangan dan resistor sehingga kuat arus terbaca tepat 0.60 A (±0.05 A).',
    hint: 'Pada rangkaian seri, R_total = R1 + R2. Contoh: V = 12 V, R1 = 10 Ω, R2 = 10 Ω menghasilkan R_total = 20 Ω dan I = 0.60 A.',
  },
  {
    id: 2,
    level: 'Level 2 • Menengah',
    title: 'Kalibrasi Pembagi Arus Paralel (1.20 A)',
    instruction:
      'Ubah susunan menjadi PARALEL untuk memperkecil hambatan pengganti hingga kuat arus utama mencapai 1.20 A (±0.05 A).',
    hint: 'Gunakan rumus R_total = (R1 × R2) / (R1 + R2). Contoh: V = 12 V, R1 = 20 Ω, R2 = 20 Ω menghasilkan R_total = 10 Ω dan I = 1.20 A.',
  },
  {
    id: 3,
    level: 'Level 3 • Lanjut',
    title: 'Efisiensi Daya Aman pada 18 V',
    instruction:
      'Atur tegangan sumber tepat pada 18 V (Seri atau Paralel) sehingga daya lampu berada di rentang 20.0 W – 25.0 W tanpa melebihi batas aman arus 1.50 A.',
    hint: 'Dengan V = 18 V, arus I = 1.20 A menghasilkan daya P = 18 × 1.20 = 21.6 W (R_total = 15 Ω).',
  },
];

export default function OhmCircuitLabPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<LabTab>('assemble');
  const [isCompleted, setIsCompleted] = useState(false);

  // Tab 1: Perakitan Komponen Sirkuit
  const [installedParts, setInstalledParts] = useState<Record<ComponentSlot['id'], boolean>>({
    battery: false,
    switch: false,
    resistor: false,
    lamp: false,
  });

  // Tab 2: Eksperimen Hukum Ohm & Topologi
  const [switchClosed, setSwitchClosed] = useState(false);
  const [topology, setTopology] = useState<CircuitTopology>('seri');
  const [voltage, setVoltage] = useState<number>(12);
  const [r1, setR1] = useState<number>(10);
  const [r2, setR2] = useState<number>(10);

  // Tab 3: Tantangan Kalibrasi Multi-Level SMP/SMA
  const [selectedMissionId, setSelectedMissionId] = useState<number>(2);
  const [solvedMissions, setSolvedMissions] = useState<number[]>([]);
  const [challengeFeedback, setChallengeFeedback] = useState<{
    type: 'error' | 'success';
    title: string;
    detail: string;
  } | null>(null);

  useEffect(() => {
    const progress = getProgress();
    if (progress.completedActivities.sains?.includes('rangkaian-listrik')) {
      setIsCompleted(true);
    }
  }, []);

  const allPartsInstalled =
    installedParts.battery &&
    installedParts.switch &&
    installedParts.resistor &&
    installedParts.lamp;

  // Perhitungan Fisika Real-Time (Hukum Ohm & Rangkaian Seri/Paralel)
  const rTotal =
    topology === 'seri'
      ? r1 + r2
      : Number(((r1 * r2) / (r1 + r2)).toFixed(2));

  const currentAmpere =
    allPartsInstalled && switchClosed ? Number((voltage / rTotal).toFixed(2)) : 0;

  const powerWatt = Number((voltage * currentAmpere).toFixed(2));
  const isOverload = currentAmpere > 1.5;

  // Rincian Pembagi Tegangan (Seri) & Pembagi Arus Kirchhoff (Paralel)
  const v1Drop = topology === 'seri' ? Number((currentAmpere * r1).toFixed(2)) : voltage;
  const v2Drop = topology === 'seri' ? Number((currentAmpere * r2).toFixed(2)) : voltage;
  const i1Branch =
    allPartsInstalled && switchClosed
      ? topology === 'paralel'
        ? Number((voltage / r1).toFixed(2))
        : currentAmpere
      : 0;
  const i2Branch =
    allPartsInstalled && switchClosed
      ? topology === 'paralel'
        ? Number((voltage / r2).toFixed(2))
        : currentAmpere
      : 0;

  // Kecerahan lampu proporsional terhadap daya (maks ~36W aman)
  const lampBrightness =
    currentAmpere > 0 && !isOverload ? Math.min(1, Math.max(0.25, powerWatt / 28)) : 0;

  // Kecepatan animasi aliran arus pada kabel SVG
  const flowDurationSec =
    currentAmpere > 0 && !isOverload ? Math.max(0.45, Number((1.6 / currentAmpere).toFixed(2))) : 0;

  const handleTogglePart = (partId: ComponentSlot['id']) => {
    setInstalledParts((prev) => {
      const willInstall = !prev[partId];
      playSfx(willInstall ? 'cablePlug' : 'cableUnplug');
      const next = { ...prev, [partId]: willInstall };
      if (!next.battery || !next.switch || !next.resistor || !next.lamp) {
        setSwitchClosed(false);
      }
      return next;
    });
  };

  const handleToggleSwitch = () => {
    setSwitchClosed((prev) => {
      const nextClosed = !prev;
      const nextCurrent = nextClosed ? Number((voltage / rTotal).toFixed(2)) : 0;
      if (!nextClosed) {
        playSfx('cableUnplug');
      } else if (nextCurrent > 1.5) {
        playSfx('error');
      } else {
        playSfx('cablePlug');
      }
      return nextClosed;
    });
  };

  const applyPreset = (preset: 'seri-dasar' | 'paralel-optimal' | 'overload-test') => {
    setInstalledParts({ battery: true, switch: true, resistor: true, lamp: true });
    setSwitchClosed(true);
    if (preset === 'seri-dasar') {
      playSfx('success');
      setTopology('seri');
      setVoltage(12);
      setR1(10);
      setR2(10);
    } else if (preset === 'paralel-optimal') {
      playSfx('success');
      setTopology('paralel');
      setVoltage(12);
      setR1(20);
      setR2(20);
    } else {
      playSfx('error');
      setTopology('paralel');
      setVoltage(24);
      setR1(10);
      setR2(10);
    }
  };

  const currentMission =
    CALIBRATION_MISSIONS.find((m) => m.id === selectedMissionId) || CALIBRATION_MISSIONS[1];

  const handleVerifyChallenge = () => {
    if (!allPartsInstalled) {
      playSfx('error');
      setChallengeFeedback({
        type: 'error',
        title: 'Sirkuit Belum Terpasang Lengkap',
        detail: 'Pasang keempat komponen utama pada Tab 1 atau klik langsung slot pada papan sirkuit.',
      });
      return;
    }

    if (!switchClosed) {
      playSfx('error');
      setChallengeFeedback({
        type: 'error',
        title: 'Saklar Masih Terbuka (OFF)',
        detail: 'Tutup saklar rangkaian pada tombol SAKLAR di atas agar arus listrik mengalir.',
      });
      return;
    }

    if (isOverload) {
      playSfx('error');
      setChallengeFeedback({
        type: 'error',
        title: `Arus Berlebih (${currentAmpere.toFixed(2)} A > 1.50 A)`,
        detail: 'Lampu mengalami beban berlebih! Perbesar nilai resistor R1/R2 atau turunkan tegangan.',
      });
      return;
    }

    if (selectedMissionId === 1) {
      if (topology !== 'seri') {
        playSfx('error');
        setChallengeFeedback({
          type: 'error',
          title: 'Topologi Harus SERI',
          detail: 'Level 1 meminta rangkaian disusun secara SERI (R1 + R2).',
        });
        return;
      }
      if (Math.abs(currentAmpere - 0.6) > 0.05) {
        playSfx('error');
        setChallengeFeedback({
          type: 'error',
          title: `Arus Terukur ${currentAmpere.toFixed(2)} A (Target: 0.60 A)`,
          detail: currentMission.hint,
        });
        return;
      }
    } else if (selectedMissionId === 2) {
      if (topology !== 'paralel') {
        playSfx('error');
        setChallengeFeedback({
          type: 'error',
          title: 'Topologi Harus PARALEL',
          detail: 'Level 2 meminta rangkaian disusun secara PARALEL untuk memperkecil hambatan total.',
        });
        return;
      }
      if (Math.abs(currentAmpere - 1.2) > 0.05) {
        playSfx('error');
        setChallengeFeedback({
          type: 'error',
          title: `Arus Terukur ${currentAmpere.toFixed(2)} A (Target: 1.20 A)`,
          detail: currentMission.hint,
        });
        return;
      }
    } else if (selectedMissionId === 3) {
      if (voltage !== 18) {
        playSfx('error');
        setChallengeFeedback({
          type: 'error',
          title: `Tegangan Saat Ini ${voltage} V (Target: 18 V)`,
          detail: 'Atur slider Tegangan (V) pada Tab 2 tepat ke angka 18 V terlebih dahulu.',
        });
        return;
      }
      if (powerWatt < 20 || powerWatt > 25) {
        playSfx('error');
        setChallengeFeedback({
          type: 'error',
          title: `Daya Terukur ${powerWatt.toFixed(1)} W (Target: 20.0 W – 25.0 W)`,
          detail: currentMission.hint,
        });
        return;
      }
    }

    playSfx('success');
    setSolvedMissions((prev) => (prev.includes(selectedMissionId) ? prev : [...prev, selectedMissionId]));
    setChallengeFeedback({
      type: 'success',
      title: `${currentMission.title} Berhasil!`,
      detail: `Terukur V = ${voltage} V, R_total = ${rTotal} Ω, I = ${currentAmpere.toFixed(2)} A, dan Daya = ${powerWatt.toFixed(1)} W.`,
    });

    if (!isCompleted) {
      completeRoomActivity('sains', 'rangkaian-listrik', 30);
      setIsCompleted(true);
    }
  };

  const handleResetLab = () => {
    playSfx('click');
    setInstalledParts({ battery: false, switch: false, resistor: false, lamp: false });
    setSwitchClosed(false);
    setTopology('seri');
    setVoltage(12);
    setR1(10);
    setR2(10);
    setSolvedMissions([]);
    setChallengeFeedback(null);
    setActiveTab('assemble');
  };

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Animasi Aliran Elektron SVG */}
      <style jsx>{`
        @keyframes circuitFlow {
          to {
            stroke-dashoffset: -24;
          }
        }
        .animate-circuit-flow {
          animation: circuitFlow linear infinite;
        }
      `}</style>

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
          <Zap className="w-4 h-4 text-[#1DB954]" />
          <span>Lab Listrik &amp; Hukum Ohm</span>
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
            {isCompleted ? 'Selesai' : 'Fisika SMP/SMA'}
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-3 sm:p-5 flex flex-col gap-3.5 sm:gap-4">
        {/* Panel Kanvas Sirkuit & Multimeter Digital */}
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs overflow-hidden shrink-0">
          <div className="bg-[#0B1741] text-white px-3.5 py-2 border-b border-[#223C94] flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="font-extrabold flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-[#1DB954]" />
              <span>Papan Uji Rangkaian ({topology === 'seri' ? 'Seri' : 'Paralel'})</span>
            </span>

            <div className="flex items-center gap-2">
              {isOverload && (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('cablePlug');
                    setR1(20);
                    setR2(20);
                    setVoltage(12);
                  }}
                  className="px-2.5 py-0.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-[10px] cursor-pointer"
                >
                  Ganti Sekering Aman
                </button>
              )}

              <button
                type="button"
                disabled={!allPartsInstalled}
                onClick={handleToggleSwitch}
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded font-extrabold text-[10px] transition-colors ${
                  !allPartsInstalled
                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                    : switchClosed
                    ? 'bg-[#1DB954] text-white cursor-pointer'
                    : 'bg-rose-600 text-white cursor-pointer'
                }`}
              >
                <Power className="w-3 h-3" />
                <span>{switchClosed ? 'SAKLAR: ON' : 'SAKLAR: OFF'}</span>
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-5 bg-slate-100 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            {/* Visual Sirkuit SVG Interaktif */}
            <div className="sm:col-span-7 rounded-lg bg-[#081236] border border-[#223C94] p-3 flex flex-col items-center justify-center">
              <svg
                viewBox="0 0 320 170"
                className="w-full max-w-[320px] h-40"
                aria-label="Diagram Rangkaian Hukum Ohm Interaktif"
              >
                {/* Jalur Kabel Dasar */}
                <rect
                  x="42"
                  y="32"
                  width="236"
                  height="104"
                  rx="10"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="4"
                />

                {/* Animasi Aliran Arus Kabel Utama */}
                {currentAmpere > 0 && !isOverload && (
                  <rect
                    x="42"
                    y="32"
                    width="236"
                    height="104"
                    rx="10"
                    fill="none"
                    stroke="#1DB954"
                    strokeWidth="4"
                    strokeDasharray="6 6"
                    style={{ animationDuration: `${flowDurationSec}s` }}
                    className="animate-circuit-flow"
                  />
                )}

                {/* Jalur Cabang Paralel Tambahan */}
                {topology === 'paralel' && (
                  <>
                    <path
                      d="M 135 136 L 135 156 L 225 156 L 225 136"
                      fill="none"
                      stroke="#334155"
                      strokeWidth="3.5"
                    />
                    {currentAmpere > 0 && !isOverload && (
                      <path
                        d="M 135 136 L 135 156 L 225 156 L 225 136"
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="3.5"
                        strokeDasharray="5 5"
                        style={{ animationDuration: `${flowDurationSec * 1.15}s` }}
                        className="animate-circuit-flow"
                      />
                    )}
                  </>
                )}

                {/* Halo Cahaya Lampu Proporsional Daya */}
                {currentAmpere > 0 && !isOverload && (
                  <circle
                    cx="278"
                    cy="84"
                    r={24 + lampBrightness * 10}
                    fill="#FACC15"
                    fillOpacity={lampBrightness * 0.35}
                  />
                )}

                {/* Slot 1: Baterai (Kiri - Klik Langsung) */}
                <g
                  onClick={() => handleTogglePart('battery')}
                  className="cursor-pointer"
                >
                  <rect
                    x="20"
                    y="58"
                    width="44"
                    height="52"
                    rx="6"
                    fill={installedParts.battery ? '#1554B8' : '#0F1E54'}
                    stroke={installedParts.battery ? '#7DD3FC' : '#64748B'}
                    strokeDasharray={installedParts.battery ? undefined : '4 3'}
                    strokeWidth="2"
                  />
                  <text x="42" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="bold">
                    {installedParts.battery ? `${voltage}V` : 'Baterai'}
                  </text>
                  <text x="42" y="94" textAnchor="middle" fill="#BAE6FD" fontSize="7.5">
                    {installedParts.battery ? 'DC Sumber' : '+ Klik'}
                  </text>
                </g>

                {/* Slot 2: Saklar (Atas - Klik Langsung) */}
                <g
                  onClick={() => {
                    if (!installedParts.switch) {
                      handleTogglePart('switch');
                    } else if (allPartsInstalled) {
                      handleToggleSwitch();
                    } else {
                      handleTogglePart('switch');
                    }
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="126"
                    y="15"
                    width="68"
                    height="32"
                    rx="6"
                    fill={installedParts.switch ? '#0B1741' : '#0F1E54'}
                    stroke={installedParts.switch ? '#F59E0B' : '#64748B'}
                    strokeDasharray={installedParts.switch ? undefined : '4 3'}
                    strokeWidth="2"
                  />
                  {installedParts.switch ? (
                    <>
                      <line
                        x1="138"
                        y1="31"
                        x2={switchClosed ? '182' : '176'}
                        y2={switchClosed ? '31' : '20'}
                        stroke={switchClosed ? '#1DB954' : '#F59E0B'}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      <text x="160" y="42" textAnchor="middle" fill="#CBD5E1" fontSize="7">
                        {switchClosed ? 'Tertutup' : 'Terbuka'}
                      </text>
                    </>
                  ) : (
                    <text x="160" y="34" textAnchor="middle" fill="#94A3B8" fontSize="9" fontWeight="bold">
                      Saklar (+Klik)
                    </text>
                  )}
                </g>

                {/* Slot 3: Lampu Beban (Kanan - Klik Langsung) */}
                <g
                  onClick={() => handleTogglePart('lamp')}
                  className="cursor-pointer"
                >
                  <circle
                    cx="278"
                    cy="84"
                    r="21"
                    fill={
                      !installedParts.lamp
                        ? '#0F1E54'
                        : isOverload
                        ? '#DC2626'
                        : currentAmpere > 0
                        ? '#FACC15'
                        : '#1E293B'
                    }
                    stroke={installedParts.lamp ? '#FFFFFF' : '#64748B'}
                    strokeDasharray={installedParts.lamp ? undefined : '4 3'}
                    strokeWidth="2"
                  />
                  <text
                    x="278"
                    y="87"
                    textAnchor="middle"
                    fill={currentAmpere > 0 && !isOverload ? '#081236' : '#FFFFFF'}
                    fontSize="8.5"
                    fontWeight="bold"
                  >
                    {!installedParts.lamp
                      ? 'Lampu'
                      : isOverload
                      ? 'PUTUS'
                      : currentAmpere > 0
                      ? 'NYALA'
                      : 'OFF'}
                  </text>
                </g>

                {/* Slot 4: Resistor R1 & R2 (Bawah - Klik Langsung) */}
                <g
                  onClick={() => handleTogglePart('resistor')}
                  className="cursor-pointer"
                >
                  <rect
                    x="136"
                    y="124"
                    width="42"
                    height="22"
                    rx="4"
                    fill={installedParts.resistor ? '#1E293B' : '#0F1E54'}
                    stroke={installedParts.resistor ? '#38BDF8' : '#64748B'}
                    strokeDasharray={installedParts.resistor ? undefined : '4 3'}
                    strokeWidth="2"
                  />
                  <text x="157" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="bold">
                    {installedParts.resistor ? `R1:${r1}Ω` : 'R1'}
                  </text>

                  <rect
                    x="184"
                    y={topology === 'paralel' ? 145 : 124}
                    width="42"
                    height="22"
                    rx="4"
                    fill={installedParts.resistor ? '#1E293B' : '#0F1E54'}
                    stroke={installedParts.resistor ? '#38BDF8' : '#64748B'}
                    strokeDasharray={installedParts.resistor ? undefined : '4 3'}
                    strokeWidth="2"
                  />
                  <text
                    x="205"
                    y={topology === 'paralel' ? 159 : 138}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="8.5"
                    fontWeight="bold"
                  >
                    {installedParts.resistor ? `R2:${r2}Ω` : 'R2'}
                  </text>
                </g>
              </svg>
              <span className="text-[10px] text-slate-300 mt-1">
                Tip: Klik langsung komponen pada diagram untuk pasang/lepas atau ubah saklar
              </span>
            </div>

            {/* Multimeter Digital */}
            <div className="sm:col-span-5 space-y-2.5 text-xs">
              <div className="p-3 rounded-lg bg-[#081236] text-white border border-[#223C94] space-y-2">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-300">
                  Pembacaan Multimeter Digital
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 rounded bg-[#0B1741] border border-[#223C94]">
                    <span className="text-[10px] text-slate-400 block">Hambatan Total</span>
                    <strong className="text-sm font-mono text-sky-300">{rTotal} Ω</strong>
                  </div>
                  <div className="p-2 rounded bg-[#0B1741] border border-[#223C94]">
                    <span className="text-[10px] text-slate-400 block">Kuat Arus (I)</span>
                    <strong
                      className={`text-sm font-mono ${
                        isOverload ? 'text-rose-400' : 'text-[#1DB954]'
                      }`}
                    >
                      {currentAmpere.toFixed(2)} A
                    </strong>
                  </div>
                  <div className="p-2 rounded bg-[#0B1741] border border-[#223C94]">
                    <span className="text-[10px] text-slate-400 block">Tegangan (V)</span>
                    <strong className="text-sm font-mono text-amber-300">{voltage} V</strong>
                  </div>
                  <div className="p-2 rounded bg-[#0B1741] border border-[#223C94]">
                    <span className="text-[10px] text-slate-400 block">Daya (P = V·I)</span>
                    <strong className="text-sm font-mono text-white">{powerWatt.toFixed(1)} W</strong>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-600 leading-relaxed">
                {!allPartsInstalled
                  ? 'Pasang seluruh komponen pada Tab 1 (atau klik slot di diagram) untuk menutup lintasan arus.'
                  : isOverload
                  ? 'Peringatan: Arus melebihi 1.50 A menyebabkan filamen lampu putus! Perbesar nilai resistor.'
                  : 'Rumus Hukum Ohm: I = V / R_total. Ubah V, R1, dan R2 pada Tab 2 untuk mengamati respons arus.'}
              </p>
            </div>
          </div>
        </section>

        {/* Panel Kontrol 3 Tab */}
        <section className="flex-1 rounded-xl bg-white border border-slate-300 shadow-xs p-3 sm:p-5 flex flex-col gap-3.5">
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 p-1 rounded-lg bg-slate-200">
            {(
              [
                { key: 'assemble', label: '1. Rakit Sirkuit', done: allPartsInstalled },
                { key: 'ohm', label: '2. Uji Hukum Ohm', done: switchClosed && !isOverload },
                { key: 'challenge', label: '3. Misi Kalibrasi', done: solvedMissions.length > 0 },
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

          {/* TAB 1: RAKIT KOMPONEN */}
          {activeTab === 'assemble' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-700">
                  Klik setiap komponen untuk memasangnya ke slot papan rangkaian:
                </p>
                <div className="flex items-center gap-2">
                  {!allPartsInstalled && (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('cablePlug');
                        setInstalledParts({ battery: true, switch: true, resistor: true, lamp: true });
                      }}
                      className="text-[11px] font-extrabold text-[#1554B8] hover:underline cursor-pointer"
                    >
                      Pasang Semua Otomatis
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleResetLab}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-rose-600 shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {REQUIRED_PARTS.map((part) => {
                  const installed = installedParts[part.id];
                  return (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => handleTogglePart(part.id)}
                      className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer flex items-start justify-between gap-2 ${
                        installed
                          ? 'bg-[#0B1741] border-[#0B1741] text-white'
                          : 'bg-slate-50 border-slate-300 text-[#0B1741] hover:border-[#0B1741]'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-extrabold">{part.label}</p>
                        <p
                          className={`mt-0.5 text-[11px] ${
                            installed ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {part.desc}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-extrabold shrink-0 ${
                          installed
                            ? 'bg-[#1DB954] text-white'
                            : 'bg-white border border-slate-300 text-slate-700'
                        }`}
                      >
                        {installed ? 'Terpasang' : '+ Pasang'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {allPartsInstalled && (
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      const nextCurrent = Number((voltage / rTotal).toFixed(2));
                      playSfx(nextCurrent > 1.5 ? 'error' : 'success');
                      setSwitchClosed(true);
                      setActiveTab('ohm');
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-extrabold cursor-pointer"
                  >
                    Nyalakan Saklar &amp; Lanjut ke Uji Hukum Ohm
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: EKSPERIMEN HUKUM OHM */}
          {activeTab === 'ohm' && (
            <div className="space-y-3.5">
              {/* Topologi + Preset Eksperimen */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-lg bg-slate-200 p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('tab');
                      setTopology('seri');
                    }}
                    className={`px-3 py-1 rounded text-xs font-extrabold cursor-pointer ${
                      topology === 'seri'
                        ? 'bg-[#1554B8] text-white'
                        : 'text-slate-700 hover:text-[#0B1741]'
                    }`}
                  >
                    Seri (R1 + R2)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('tab');
                      setTopology('paralel');
                    }}
                    className={`px-3 py-1 rounded text-xs font-extrabold cursor-pointer ${
                      topology === 'paralel'
                        ? 'bg-[#1554B8] text-white'
                        : 'text-slate-700 hover:text-[#0B1741]'
                    }`}
                  >
                    Paralel (R1 || R2)
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="text-slate-500 font-bold inline-flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#1554B8]" />
                    <span>Preset:</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => applyPreset('seri-dasar')}
                    className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 cursor-pointer"
                  >
                    Seri Dasar
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('paralel-optimal')}
                    className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 cursor-pointer"
                  >
                    Paralel Optimal
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('overload-test')}
                    className="px-2.5 py-1 rounded bg-rose-50 hover:bg-rose-100 font-bold text-rose-700 cursor-pointer"
                  >
                    Uji Overload
                  </button>
                </div>
              </div>

              {/* Slider Parameter */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-300">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-extrabold">
                    <span>Tegangan (V)</span>
                    <span className="text-amber-600">{voltage} V</span>
                  </div>
                  <input
                    type="range"
                    min={6}
                    max={24}
                    step={2}
                    value={voltage}
                    onChange={(e) => setVoltage(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-extrabold">
                    <span>Resistor 1 (R1)</span>
                    <span className="text-[#1554B8]">{r1} Ω</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={40}
                    step={5}
                    value={r1}
                    onChange={(e) => setR1(Number(e.target.value))}
                    className="w-full accent-[#1554B8] cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-extrabold">
                    <span>Resistor 2 (R2)</span>
                    <span className="text-[#1554B8]">{r2} Ω</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={40}
                    step={5}
                    value={r2}
                    onChange={(e) => setR2(Number(e.target.value))}
                    className="w-full accent-[#1554B8] cursor-pointer"
                  />
                </div>
              </div>

              {/* Analisis Pembagi Tegangan & Hukum I Kirchhoff */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-300 text-slate-700 leading-relaxed">
                  <strong className="text-[#0B1741] block mb-0.5">Hambatan Pengganti:</strong>
                  <code className="font-mono font-bold text-[#1554B8]">
                    {topology === 'seri'
                      ? `R_total = ${r1} + ${r2} = ${rTotal} Ω`
                      : `R_total = (${r1}×${r2})/(${r1}+${r2}) = ${rTotal} Ω`}
                  </code>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-300 text-slate-700 leading-relaxed">
                  <strong className="text-[#0B1741] block mb-0.5">
                    {topology === 'seri'
                      ? 'Pembagi Tegangan (V1 & V2):'
                      : 'Hukum I Kirchhoff (I1 & I2):'}
                  </strong>
                  <code className="font-mono font-bold text-[#1DB954]">
                    {topology === 'seri'
                      ? `V1 = ${v1Drop.toFixed(1)} V • V2 = ${v2Drop.toFixed(1)} V`
                      : `I1 = ${i1Branch.toFixed(2)} A • I2 = ${i2Branch.toFixed(2)} A`}
                  </code>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: TANTANGAN KALIBRASI MULTI-LEVEL */}
          {activeTab === 'challenge' && (
            <div className="space-y-3.5">
              {/* Pilihan Level Misi */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {CALIBRATION_MISSIONS.map((m) => {
                  const active = m.id === selectedMissionId;
                  const solved = solvedMissions.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        playSfx('tab');
                        setSelectedMissionId(m.id);
                        setChallengeFeedback(null);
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

              {/* Detail Misi Terpilih */}
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-300 border-l-4 border-l-[#1554B8] space-y-1.5 text-xs">
                <p className="font-extrabold text-[#0B1741] flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-[#1554B8]" />
                  <span>{currentMission.title}</span>
                </p>
                <p className="text-[11px] text-slate-700 leading-relaxed">
                  {currentMission.instruction}
                </p>
                <p className="text-[11px] font-bold text-[#0B1741] pt-1">
                  Pembacaan Saat Ini: Topologi{' '}
                  <span className="uppercase text-[#1554B8]">{topology}</span> • V ={' '}
                  <span className="text-amber-600">{voltage} V</span> • Arus{' '}
                  <span className="text-[#1DB954]">{currentAmpere.toFixed(2)} A</span> • Daya{' '}
                  <span className="text-[#0B1741]">{powerWatt.toFixed(1)} W</span>
                </p>
              </div>

              {challengeFeedback && (
                <div
                  className={`rounded-lg p-3 bg-white border border-slate-300 border-l-4 text-xs flex items-start gap-2.5 ${
                    challengeFeedback.type === 'error' ? 'border-l-rose-600' : 'border-l-[#1DB954]'
                  }`}
                >
                  {challengeFeedback.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-extrabold text-[#0B1741]">{challengeFeedback.title}</p>
                    <p className="mt-0.5 text-[11px] text-slate-600">{challengeFeedback.detail}</p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-[11px] font-bold text-slate-600">
                  Misi Selesai: {solvedMissions.length}/{CALIBRATION_MISSIONS.length} Level
                </span>
                <button
                  type="button"
                  onClick={handleVerifyChallenge}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1DB954] hover:bg-[#189e47] text-white text-xs sm:text-sm font-extrabold cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>Verifikasi Hasil Kalibrasi</span>
                </button>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}