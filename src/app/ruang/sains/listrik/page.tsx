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
} from 'lucide-react';
import { completeRoomActivity, getProgress } from '@/lib/storage';

type LabTab = 'assemble' | 'ohm' | 'challenge';
type CircuitTopology = 'seri' | 'paralel';

interface ComponentSlot {
  id: 'battery' | 'switch' | 'resistor' | 'lamp';
  label: string;
  desc: string;
}

const REQUIRED_PARTS: ComponentSlot[] = [
  { id: 'battery', label: 'Catu Daya DC (6V–24V)', desc: 'Sumber beda potensial listrik searah' },
  { id: 'switch', label: 'Saklar Pisau SPST', desc: 'Pemutus dan penyambung arus rangkaian' },
  { id: 'resistor', label: 'Resistor Variabel (Ω)', desc: 'Pengatur hambatan total rangkaian' },
  { id: 'lamp', label: 'Lampu Beban (Maks 1.5 A)', desc: 'Indikator nyala & disipasi daya' },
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

  // Tab 3: Tantangan Kalibrasi SMP/SMA
  const [challengeSolved, setChallengeSolved] = useState(false);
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

  const handleTogglePart = (partId: ComponentSlot['id']) => {
    setInstalledParts((prev) => {
      const next = { ...prev, [partId]: !prev[partId] };
      if (!next.battery || !next.switch || !next.resistor || !next.lamp) {
        setSwitchClosed(false);
      }
      return next;
    });
  };

  const handleVerifyChallenge = () => {
    if (!allPartsInstalled) {
      setChallengeFeedback({
        type: 'error',
        title: 'Sirkuit Belum Terpasang Lengkap',
        detail: 'Pasang keempat komponen utama pada tab 1. Rakit Sirkuit terlebih dahulu.',
      });
      return;
    }

    if (!switchClosed) {
      setChallengeFeedback({
        type: 'error',
        title: 'Saklar Masih Terbuka (OFF)',
        detail: 'Tutup saklar rangkaian pada tab 2 atau tombol di atas agar arus listrik mengalir.',
      });
      return;
    }

    if (topology !== 'paralel') {
      setChallengeFeedback({
        type: 'error',
        title: 'Topologi Rangkaian Belum Tepat',
        detail: 'Misi meminta rangkaian disusun secara PARALEL untuk memperkecil hambatan pengganti.',
      });
      return;
    }

    const diff = Math.abs(currentAmpere - 1.2);
    if (diff > 0.05) {
      setChallengeFeedback({
        type: 'error',
        title: `Arus Terukur ${currentAmpere} A (Target: 1.20 A)`,
        detail:
          'Gunakan rumus R_total = (R1 × R2) / (R1 + R2) dan I = V / R_total. Contoh: V = 12V, R1 = 20Ω, R2 = 20Ω menghasilkan R_total = 10Ω dan I = 1.20 A.',
      });
      return;
    }

    setChallengeSolved(true);
    setChallengeFeedback({
      type: 'success',
      title: 'Kalibrasi Hukum Ohm Berhasil (+30 XP)',
      detail: `Arus stabil pada ${currentAmpere} A (Daya ${powerWatt} W) tanpa membakar beban lampu.`,
    });

    if (!isCompleted) {
      completeRoomActivity('sains', 'rangkaian-listrik', 30);
      setIsCompleted(true);
    }
  };

  const handleResetLab = () => {
    setInstalledParts({ battery: false, switch: false, resistor: false, lamp: false });
    setSwitchClosed(false);
    setTopology('seri');
    setVoltage(12);
    setR1(10);
    setR2(10);
    setChallengeSolved(false);
    setChallengeFeedback(null);
    setActiveTab('assemble');
  };

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Header Solid */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white px-3 sm:px-6 h-13 flex items-center justify-between border-b border-[#162766] shrink-0">
        <button
          type="button"
          onClick={() => router.replace('/ruang/sains')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Lab</span>
        </button>

        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight">
          <Zap className="w-4 h-4 text-[#1DB954]" />
          <span>Lab Listrik &amp; Hukum Ohm</span>
        </div>

        <span
          className={`px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-extrabold ${
            isCompleted
              ? 'bg-[#1DB954] text-white'
              : 'bg-[#11225E] text-slate-200 border border-[#223C94]'
          }`}
        >
          {isCompleted ? 'Selesai (+30 XP)' : 'Fisika SMP/SMA'}
        </span>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-3 sm:p-5 flex flex-col gap-3.5 sm:gap-4">
        {/* Panel Kanvas Sirkuit & Multimeter Digital */}
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs overflow-hidden shrink-0">
          <div className="bg-[#0B1741] text-white px-3.5 py-2 border-b border-[#223C94] flex items-center justify-between text-[11px]">
            <span className="font-extrabold flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-[#1DB954]" />
              <span>Papan Uji Rangkaian ({topology === 'seri' ? 'Seri' : 'Paralel'})</span>
            </span>
            <button
              type="button"
              disabled={!allPartsInstalled}
              onClick={() => setSwitchClosed((prev) => !prev)}
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded font-extrabold text-[10px] transition-colors cursor-pointer ${
                !allPartsInstalled
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                  : switchClosed
                  ? 'bg-[#1DB954] text-white'
                  : 'bg-rose-600 text-white'
              }`}
            >
              <Power className="w-3 h-3" />
              <span>{switchClosed ? 'SAKLAR: ON' : 'SAKLAR: OFF'}</span>
            </button>
          </div>

          <div className="p-4 sm:p-5 bg-slate-100 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            {/* Visual Sirkuit SVG */}
            <div className="sm:col-span-7 rounded-lg bg-[#081236] border border-[#223C94] p-3 flex flex-col items-center justify-center">
              <svg
                viewBox="0 0 320 165"
                className="w-full max-w-[310px] h-36"
                aria-label="Diagram Rangkaian Hukum Ohm"
              >
                {/* Jalur Kabel Utama */}
                <rect
                  x="42"
                  y="32"
                  width="236"
                  height="104"
                  rx="10"
                  fill="none"
                  stroke={currentAmpere > 0 && !isOverload ? '#1DB954' : '#334155'}
                  strokeWidth="4"
                />

                {/* Jalur Cabang Paralel Tambahan */}
                {topology === 'paralel' && (
                  <path
                    d="M 135 136 L 135 154 L 225 154 L 225 136"
                    fill="none"
                    stroke={currentAmpere > 0 && !isOverload ? '#38BDF8' : '#334155'}
                    strokeWidth="3.5"
                  />
                )}

                {/* Slot 1: Baterai (Kiri) */}
                <rect
                  x="22"
                  y="58"
                  width="40"
                  height="52"
                  rx="5"
                  fill={installedParts.battery ? '#1554B8' : '#0F1E54'}
                  stroke={installedParts.battery ? '#7DD3FC' : '#64748B'}
                  strokeDasharray={installedParts.battery ? undefined : '4 3'}
                  strokeWidth="2"
                />
                <text x="42" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">
                  {installedParts.battery ? `${voltage}V` : 'Baterai'}
                </text>

                {/* Slot 2: Saklar (Atas) */}
                <rect
                  x="126"
                  y="16"
                  width="68"
                  height="30"
                  rx="5"
                  fill={installedParts.switch ? '#0B1741' : '#0F1E54'}
                  stroke={installedParts.switch ? '#F59E0B' : '#64748B'}
                  strokeDasharray={installedParts.switch ? undefined : '4 3'}
                  strokeWidth="2"
                />
                {installedParts.switch ? (
                  <line
                    x1="138"
                    y1="32"
                    x2={switchClosed ? '182' : '176'}
                    y2={switchClosed ? '32' : '21'}
                    stroke={switchClosed ? '#1DB954' : '#F59E0B'}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                ) : (
                  <text x="160" y="34" textAnchor="middle" fill="#94A3B8" fontSize="9" fontWeight="bold">
                    Saklar
                  </text>
                )}

                {/* Slot 3: Lampu Beban (Kanan) */}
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
                  {!installedParts.lamp ? 'Lampu' : isOverload ? 'PUTUS' : currentAmpere > 0 ? 'NYALA' : 'OFF'}
                </text>

                {/* Slot 4: Resistor R1 & R2 (Bawah) */}
                <rect
                  x="138"
                  y="124"
                  width="38"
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
                  y={topology === 'paralel' ? 143 : 124}
                  width="38"
                  height="22"
                  rx="4"
                  fill={installedParts.resistor ? '#1E293B' : '#0F1E54'}
                  stroke={installedParts.resistor ? '#38BDF8' : '#64748B'}
                  strokeDasharray={installedParts.resistor ? undefined : '4 3'}
                  strokeWidth="2"
                />
                <text
                  x="203"
                  y={topology === 'paralel' ? 157 : 138}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="8.5"
                  fontWeight="bold"
                >
                  {installedParts.resistor ? `R2:${r2}Ω` : 'R2'}
                </text>
              </svg>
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
                  ? 'Pasang seluruh komponen pada tab 1 untuk menutup lintasan arus listrik.'
                  : isOverload
                  ? 'Peringatan: Arus melebihi 1.50 A menyebabkan filamen lampu putus! Perbesar nilai resistor.'
                  : 'Rumus Hukum Ohm: I = V / R_total. Ubah nilai V, R1, dan R2 untuk mengamati perubahan arus.'}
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
                { key: 'challenge', label: '3. Misi Kalibrasi', done: challengeSolved },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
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
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-700">
                  Klik setiap komponen untuk memasangnya ke slot papan rangkaian:
                </p>
                <button
                  type="button"
                  onClick={handleResetLab}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-rose-600 shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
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
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700">
                  Pilih susunan resistor (Seri vs Paralel):
                </span>
                <div className="inline-flex rounded-lg bg-slate-200 p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => setTopology('seri')}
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
                    onClick={() => setTopology('paralel')}
                    className={`px-3 py-1 rounded text-xs font-extrabold cursor-pointer ${
                      topology === 'paralel'
                        ? 'bg-[#1554B8] text-white'
                        : 'text-slate-700 hover:text-[#0B1741]'
                    }`}
                  >
                    Paralel (R1 || R2)
                  </button>
                </div>
              </div>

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

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-300 text-[11px] text-slate-700 leading-relaxed">
                <strong>Analisis Fisika:</strong> Pada rangkaian{' '}
                <strong>{topology === 'seri' ? 'Seri' : 'Paralel'}</strong>, hambatan pengganti
                adalah{' '}
                <code className="font-mono font-bold text-[#0B1741]">
                  {topology === 'seri'
                    ? `${r1} + ${r2} = ${rTotal} Ω`
                    : `(${r1} × ${r2}) / (${r1} + ${r2}) = ${rTotal} Ω`}
                </code>
                . Dengan tegangan <strong>{voltage} V</strong>, kuat arus yang mengalir sebesar{' '}
                <strong className="text-[#1DB954]">{currentAmpere.toFixed(2)} A</strong>.
              </div>
            </div>
          )}

          {/* TAB 3: TANTANGAN KALIBRASI */}
          {activeTab === 'challenge' && (
            <div className="space-y-3.5">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-300 border-l-4 border-l-[#1554B8] space-y-1.5 text-xs">
                <p className="font-extrabold text-[#0B1741] flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-[#1554B8]" />
                  <span>Studi Kasus Kalibrasi Rangkaian Paralel</span>
                </p>
                <p className="text-[11px] text-slate-700 leading-relaxed">
                  Atur rangkaian pada <strong>Tab 2</strong> menggunakan susunan{' '}
                  <strong>PARALEL</strong> sehingga multimeter membaca kuat arus tepat{' '}
                  <strong>1.20 A</strong> (±0.05 A).
                </p>
                <p className="text-[11px] font-bold text-[#0B1741] pt-1">
                  Status Saat Ini: Topologi{' '}
                  <span className="uppercase text-[#1554B8]">{topology}</span> • Arus{' '}
                  <span className="text-[#1DB954]">{currentAmpere.toFixed(2)} A</span>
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

              <div className="flex justify-end pt-1">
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