'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Zap,
  RotateCcw,
  Power,
  Fan,
  Lightbulb,
  Volume2,
  Sun,
  Wind,
  BatteryCharging,
  Cloud,
  GitBranch,
  Link2,
} from 'lucide-react';
import { completeRoomActivity, getProgress } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

type SimulatorMode = 'visual-circuit' | 'ohm-load' | 'material' | 'renewable';
type VisualCircuitType = 'basic' | 'series' | 'parallel';
type CircuitTopology = 'series' | 'parallel';
type LoadDeviceType = 'bulb' | 'fan' | 'buzzer';
type RenewableSourceType = 'solar' | 'wind' | 'lemon';

interface MaterialSample {
  id: string;
  name: string;
  resistanceOhm: number;
  category: 'Konduktor Baik' | 'Konduktor Lemah' | 'Isolator';
  note: string;
  colorHex: string;
}

const LOAD_SPECS: Record<
  LoadDeviceType,
  { name: string; maxCurrent: number; baseOhm: number; unitLabel: string }
> = {
  bulb: { name: 'Bohlam Pijar', maxCurrent: 1.5, baseOhm: 10, unitLabel: 'Kecerahan' },
  fan: { name: 'Motor Kipas DC', maxCurrent: 2.0, baseOhm: 10, unitLabel: 'Putaran' },
  buzzer: { name: 'Buzzer Alarm', maxCurrent: 1.1, baseOhm: 10, unitLabel: 'Intensitas Bunyi' },
};

const MATERIAL_SAMPLES: MaterialSample[] = [
  {
    id: 'copper-coin',
    name: 'Koin Tembaga',
    resistanceOhm: 0.5,
    category: 'Konduktor Baik',
    note: 'Elektron bebas pada logam tembaga bergerak sangat lancar sehingga lampu menyala terang.',
    colorHex: '#D97706',
  },
  {
    id: 'iron-key',
    name: 'Kunci Besi',
    resistanceOhm: 2,
    category: 'Konduktor Baik',
    note: 'Logam besi menghantarkan arus listrik dengan hambatan kecil.',
    colorHex: '#64748B',
  },
  {
    id: 'graphite-lead',
    name: 'Isi Pensil (Grafit)',
    resistanceOhm: 18,
    category: 'Konduktor Lemah',
    note: 'Karbon grafit tetap bisa mengalirkan elektron, tetapi hambatannya besar sehingga nyala redup.',
    colorHex: '#1E293B',
  },
  {
    id: 'salt-water',
    name: 'Air Garam',
    resistanceOhm: 25,
    category: 'Konduktor Lemah',
    note: 'Ion natrium (Na+) dan klorida (Cl-) yang terlarut membawa muatan listrik di dalam air.',
    colorHex: '#0284C7',
  },
  {
    id: 'pure-water',
    name: 'Air Murni',
    resistanceOhm: 5000,
    category: 'Isolator',
    note: 'Tanpa ion garam terlarut, air murni hampir tidak dapat menghantarkan arus listrik.',
    colorHex: '#0EA5E9',
  },
  {
    id: 'rubber-eraser',
    name: 'Karet Penghapus',
    resistanceOhm: 100000,
    category: 'Isolator',
    note: 'Ikatan elektron pada karet sangat kuat sehingga arus listrik terblokir total.',
    colorHex: '#F43F5E',
  },
  {
    id: 'plastic-ruler',
    name: 'Penggaris Plastik',
    resistanceOhm: 100000,
    category: 'Isolator',
    note: 'Polimer plastik merupakan isolator yang aman digunakan sebagai pelindung kabel.',
    colorHex: '#8B5CF6',
  },
];

function KnifeSwitchSvg({
  x,
  y,
  isOn,
  label,
  onToggle,
}: {
  x: number;
  y: number;
  isOn: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <g
      onClick={onToggle}
      role="button"
      tabIndex={0}
      aria-label={label}
      className="cursor-pointer select-none"
    >
      <rect x={x - 75} y={y - 36} width={150} height={66} fill="transparent" />
      <rect
        x={x - 62}
        y={y - 13}
        width={124}
        height={26}
        rx={5}
        fill="#7C2D12"
        stroke="#9A3412"
        strokeWidth={2}
      />
      <circle cx={x - 44} cy={y} r={7} fill="#EA580C" stroke="#FDBA74" strokeWidth={1.5} />
      <circle cx={x + 44} cy={y} r={7} fill="#EA580C" stroke="#FDBA74" strokeWidth={1.5} />
      <line
        x1={x - 44}
        y1={y}
        x2={isOn ? x + 44 : x + 32}
        y2={isOn ? y : y - 30}
        stroke={isOn ? '#FACC15' : '#FB923C'}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <text
        x={x}
        y={y + 30}
        textAnchor="middle"
        fill={isOn ? '#34D399' : '#F87171'}
        fontSize="11"
        fontWeight="800"
        letterSpacing="0.4"
      >
        {label}
      </text>
    </g>
  );
}

function BulbSvg({
  x,
  y,
  isLit,
  brightness = 1,
  label,
}: {
  x: number;
  y: number;
  isLit: boolean;
  brightness?: number;
  label: string;
}) {
  const glowOpacity = isLit ? Math.max(0.35, brightness) : 0;
  return (
    <g className="select-none">
      {isLit && (
        <circle
          cx={x}
          cy={y - 6}
          r={brightness > 0.8 ? 38 : 28}
          fill="#FACC15"
          opacity={0.22 * glowOpacity}
        />
      )}
      <path
        d={`M ${x - 16} ${y - 6} A 17 17 0 1 1 ${x + 16} ${y - 6} C ${x + 16} ${y + 5}, ${
          x + 9
        } ${y + 9}, ${x + 9} ${y + 15} L ${x - 9} ${y + 15} C ${x - 9} ${y + 9}, ${
          x - 16
        } ${y + 5}, ${x - 16} ${y - 6} Z`}
        fill={isLit ? (brightness > 0.8 ? '#FDE047' : '#FBBF24') : '#334155'}
        stroke={isLit ? '#FEF08A' : '#64748B'}
        strokeWidth={2}
      />
      <path
        d={`M ${x - 5} ${y + 12} L ${x - 5} ${y - 2} L ${x} ${y - 7} L ${x + 5} ${y - 2} L ${
          x + 5
        } ${y + 12}`}
        fill="none"
        stroke={isLit ? '#FFFFFF' : '#64748B'}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <rect x={x - 8} y={y + 15} width={16} height={8} rx={2} fill="#94A3B8" />
      <text
        x={x}
        y={y + 37}
        textAnchor="middle"
        fill={isLit ? '#FDE047' : '#CBD5E1'}
        fontSize="11"
        fontWeight="800"
        letterSpacing="0.4"
      >
        {label}
      </text>
    </g>
  );
}

function BatterySvg({ x, y, voltage }: { x: number; y: number; voltage: number }) {
  return (
    <g className="select-none">
      <rect x={x - 9} y={y - 58} width={18} height={8} rx={2} fill="#F59E0B" />
      <rect
        x={x - 24}
        y={y - 50}
        width={48}
        height={100}
        rx={7}
        fill="#1D4ED8"
        stroke="#60A5FA"
        strokeWidth={2}
      />
      <text
        x={x}
        y={y - 26}
        textAnchor="middle"
        fill="#93C5FD"
        fontSize="11"
        fontWeight="800"
      >
        +
      </text>
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="13"
        fontWeight="900"
      >
        {voltage}V
      </text>
      <text
        x={x}
        y={y + 34}
        textAnchor="middle"
        fill="#93C5FD"
        fontSize="12"
        fontWeight="800"
      >
        −
      </text>
    </g>
  );
}

export default function ElectricityMultiLabPage() {
  const router = useRouter();
  const [simMode, setSimMode] = useState<SimulatorMode>('visual-circuit');
  const [isCompleted, setIsCompleted] = useState(false);

  // State Simulator: Sirkuit Visual (Dasar, Seri, Paralel)
  const [visualType, setVisualType] = useState<VisualCircuitType>('parallel');
  const [visualVoltage, setVisualVoltage] = useState<number>(1.5);
  const [basicSwitchOn, setBasicSwitchOn] = useState<boolean>(false);
  const [seriesSwitchOn, setSeriesSwitchOn] = useState<boolean>(false);
  const [parallelBranch1On, setParallelBranch1On] = useState<boolean>(false);
  const [parallelBranch2On, setParallelBranch2On] = useState<boolean>(false);

  // State Simulator: Hukum Ohm & Multi-Beban
  const [topology, setTopology] = useState<CircuitTopology>('series');
  const [loadType, setLoadType] = useState<LoadDeviceType>('bulb');
  const [switchOn, setSwitchOn] = useState<boolean>(true);
  const [voltage, setVoltage] = useState<number>(12);
  const [resistorOhm, setResistorOhm] = useState<number>(10);

  // State Simulator: Konduktor & Isolator
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>('copper-coin');
  const [testerSwitchOn, setTesterSwitchOn] = useState<boolean>(true);

  // State Simulator: Energi Terbarukan
  const [renewableSource, setRenewableSource] = useState<RenewableSourceType>('solar');
  const [sunlightPercent, setSunlightPercent] = useState<number>(80);
  const [isCloudy, setIsCloudy] = useState<boolean>(false);
  const [windKmh, setWindKmh] = useState<number>(36);
  const [lemonCount, setLemonCount] = useState<number>(2);

  useEffect(() => {
    const progress = getProgress();
    if (progress.completedActivities.sains?.includes('papan-atom')) {
      setIsCompleted(true);
    }
  }, []);

  const markLabExplored = () => {
    if (!isCompleted) {
      completeRoomActivity('sains', 'papan-atom', 30);
      setIsCompleted(true);
    }
  };

  // Kalkulasi Hukum Ohm & Beban
  const loadSpec = LOAD_SPECS[loadType];
  const branchResistance = resistorOhm + loadSpec.baseOhm;
  const totalResistance =
    topology === 'series' ? branchResistance : Number((branchResistance / 2).toFixed(1));
  const rawCurrent = switchOn ? voltage / totalResistance : 0;
  const isOverload = switchOn && rawCurrent > loadSpec.maxCurrent;
  const effectiveCurrent = isOverload ? 0 : rawCurrent;
  const effectivePower = voltage * effectiveCurrent;
  const loadIntensityPercent = isOverload
    ? 0
    : Math.min(100, Math.round((effectiveCurrent / loadSpec.maxCurrent) * 100));

  // Kalkulasi Konduktor & Isolator
  const activeMaterial =
    MATERIAL_SAMPLES.find((m) => m.id === selectedMaterialId) || MATERIAL_SAMPLES[0];
  const testerVoltage = 9;
  const bulbInternalOhm = 5;
  const testerCurrent = testerSwitchOn
    ? testerVoltage / (bulbInternalOhm + activeMaterial.resistanceOhm)
    : 0;
  const testerGlowPercent =
    testerCurrent <= 0.02 ? 0 : Math.min(100, Math.round((testerCurrent / 1.65) * 100));

  // Kalkulasi Energi Terbarukan
  const generatedVoltage =
    renewableSource === 'solar'
      ? Number((((isCloudy ? sunlightPercent * 0.35 : sunlightPercent) / 100) * 12).toFixed(1))
      : renewableSource === 'wind'
      ? Number(((windKmh / 60) * 15).toFixed(1))
      : Number((lemonCount * 0.9).toFixed(1));

  const minThresholdV = renewableSource === 'lemon' ? 2.5 : 3.0;
  const isRenewableActive = generatedVoltage >= minThresholdV;
  const renewableOutputWatt = isRenewableActive
    ? Number(((generatedVoltage * generatedVoltage) / 24).toFixed(2))
    : 0;

  const handleResetAll = () => {
    playSfx('click');
    setVisualVoltage(1.5);
    setBasicSwitchOn(false);
    setSeriesSwitchOn(false);
    setParallelBranch1On(false);
    setParallelBranch2On(false);
    setTopology('series');
    setLoadType('bulb');
    setSwitchOn(true);
    setVoltage(12);
    setResistorOhm(10);
    setSelectedMaterialId('copper-coin');
    setTesterSwitchOn(true);
    setRenewableSource('solar');
    setSunlightPercent(80);
    setIsCloudy(false);
    setWindKmh(36);
    setLemonCount(2);
  };

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col overflow-x-hidden">
      {/* Header Solid */}
      <header className="sticky top-0 z-30 w-full bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between gap-2 border-b border-[#162766] shrink-0">
        <button
          type="button"
          onClick={() => {
            playSfx('click');
            router.replace('/ruang/sains');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-extrabold text-white transition-colors shrink-0 whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ruang Sains</span>
        </button>

        <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight min-w-0 flex-1">
          <Zap className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Lab Listrik &amp; Energi</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <SoundToggleButton />
          <span
            className={`px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-extrabold whitespace-nowrap ${
              isCompleted
                ? 'bg-[#1DB954] text-white'
                : 'bg-[#11225E] text-slate-200 border border-[#223C94]'
            }`}
          >
            {isCompleted ? 'Selesai' : 'Fisika'}
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-3 sm:p-5 flex flex-col gap-3.5">
        {/* Bar Navigasi Simulator Tanpa Angka */}
        <div className="rounded-xl bg-white border border-slate-300 p-1.5 shadow-2xs grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {(
            [
              { id: 'visual-circuit', label: 'Sirkuit Visual' },
              { id: 'ohm-load', label: 'Hukum Ohm & Beban' },
              { id: 'material', label: 'Konduktor & Isolator' },
              { id: 'renewable', label: 'Energi Terbarukan' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playSfx('tab');
                setSimMode(item.id);
              }}
              className={`px-2.5 py-2 rounded-lg text-[11px] sm:text-xs font-extrabold text-center transition-all cursor-pointer ${
                simMode === item.id
                  ? 'bg-[#081236] text-white shadow-xs'
                  : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/80 hover:text-[#0B1741]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* ===================================================== */}
        {/* SIMULATOR: SIRKUIT VISUAL (DASAR, SERI, PARALEL)      */}
        {/* ===================================================== */}
        {simMode === 'visual-circuit' && (
          <section className="rounded-xl bg-white border border-slate-300 shadow-xs overflow-hidden">
            {/* Toolbar Rapi: 3 Jenis Rangkaian Sejajar + Tegangan & Reset Sejajar */}
            <div className="bg-slate-50 px-3 sm:px-4 py-2.5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="grid grid-cols-3 sm:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    playSfx('tab');
                    setVisualType('basic');
                  }}
                  className={`h-8 inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 rounded-lg text-xs font-extrabold border transition-all cursor-pointer ${
                    visualType === 'basic'
                      ? 'bg-amber-400 border-amber-500 text-[#081236] shadow-2xs'
                      : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                  <span className="sm:hidden">Dasar</span>
                  <span className="hidden sm:inline">Rangkaian Dasar</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSfx('tab');
                    setVisualType('series');
                  }}
                  className={`h-8 inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 rounded-lg text-xs font-extrabold border transition-all cursor-pointer ${
                    visualType === 'series'
                      ? 'bg-amber-400 border-amber-500 text-[#081236] shadow-2xs'
                      : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <Link2 className="w-3.5 h-3.5 shrink-0" />
                  <span className="sm:hidden">Seri</span>
                  <span className="hidden sm:inline">Rangkaian Seri</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSfx('tab');
                    setVisualType('parallel');
                  }}
                  className={`h-8 inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 rounded-lg text-xs font-extrabold border transition-all cursor-pointer ${
                    visualType === 'parallel'
                      ? 'bg-amber-400 border-amber-500 text-[#081236] shadow-2xs'
                      : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <GitBranch className="w-3.5 h-3.5 shrink-0" />
                  <span className="sm:hidden">Paralel</span>
                  <span className="hidden sm:inline">Rangkaian Paralel</span>
                </button>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2">
                <div className="h-8 inline-flex items-center rounded-lg bg-white border border-slate-300 p-0.5 text-[11px] font-extrabold">
                  {[1.5, 3, 9].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        setVisualVoltage(v);
                      }}
                      className={`h-full px-2.5 rounded-md transition-colors cursor-pointer ${
                        visualVoltage === v
                          ? 'bg-[#1554B8] text-white'
                          : 'text-slate-600 hover:text-[#0B1741]'
                      }`}
                    >
                      {v}V
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleResetAll}
                  className="h-8 inline-flex items-center gap-1 px-2.5 rounded-lg bg-white border border-slate-300 text-[11px] font-extrabold text-slate-600 hover:text-rose-600 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Kanvas Sirkuit Gelap Interaktif */}
            <div className="p-3 sm:p-4 space-y-3">
              <div className="w-full rounded-2xl bg-[#040B1E] border-2 border-[#162766] overflow-hidden shadow-inner">
                <svg
                  viewBox="0 0 640 320"
                  className="w-full h-auto block"
                  role="img"
                  aria-label="Diagram Sirkuit Listrik Interaktif"
                >
                  {visualType === 'basic' && (
                    <>
                      <path
                        d="M 130 112 L 130 68 L 258 68 M 382 68 L 510 68 L 510 138 M 510 198 L 510 264 L 130 264 L 130 220"
                        fill="none"
                        stroke="#2563EB"
                        strokeWidth={7}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {basicSwitchOn && (
                        <path
                          d="M 130 112 L 130 68 L 510 68 L 510 264 L 130 264 L 130 220"
                          fill="none"
                          stroke="#FDE047"
                          strokeWidth={3}
                          strokeDasharray="8 16"
                          className="animate-pulse"
                        />
                      )}

                      <BatterySvg x={130} y={170} voltage={visualVoltage} />

                      <KnifeSwitchSvg
                        x={320}
                        y={68}
                        isOn={basicSwitchOn}
                        label={basicSwitchOn ? 'SAKLAR: TERTUTUP (ON)' : 'SAKLAR: TERBUKA (OFF)'}
                        onToggle={() => {
                          setBasicSwitchOn((prev) => {
                            const next = !prev;
                            playSfx(next ? 'cablePlug' : 'cableUnplug');
                            if (next) markLabExplored();
                            return next;
                          });
                        }}
                      />

                      <BulbSvg
                        x={510}
                        y={162}
                        isLit={basicSwitchOn}
                        brightness={1}
                        label={basicSwitchOn ? 'MENYALA' : 'PADAM'}
                      />
                    </>
                  )}

                  {visualType === 'series' && (
                    <>
                      <path
                        d="M 130 112 L 130 68 L 258 68 M 382 68 L 510 68 L 510 96 M 510 156 L 510 184 M 510 244 L 510 268 L 130 268 L 130 220"
                        fill="none"
                        stroke="#2563EB"
                        strokeWidth={7}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {seriesSwitchOn && (
                        <path
                          d="M 130 112 L 130 68 L 510 68 L 510 268 L 130 268 L 130 220"
                          fill="none"
                          stroke="#FBBF24"
                          strokeWidth={3}
                          strokeDasharray="8 16"
                          className="animate-pulse"
                        />
                      )}

                      <BatterySvg x={130} y={170} voltage={visualVoltage} />

                      <KnifeSwitchSvg
                        x={320}
                        y={68}
                        isOn={seriesSwitchOn}
                        label={seriesSwitchOn ? 'SAKLAR SERI: ON' : 'SAKLAR SERI: OFF'}
                        onToggle={() => {
                          setSeriesSwitchOn((prev) => {
                            const next = !prev;
                            playSfx(next ? 'cablePlug' : 'cableUnplug');
                            if (next) markLabExplored();
                            return next;
                          });
                        }}
                      />

                      <BulbSvg
                        x={510}
                        y={118}
                        isLit={seriesSwitchOn}
                        brightness={0.55}
                        label="LAMPU A"
                      />
                      <BulbSvg
                        x={510}
                        y={206}
                        isLit={seriesSwitchOn}
                        brightness={0.55}
                        label="LAMPU B"
                      />
                    </>
                  )}

                  {visualType === 'parallel' && (
                    <>
                      <path
                        d="M 130 110 L 130 65 L 258 65 M 382 65 L 500 65 L 500 94"
                        fill="none"
                        stroke="#2563EB"
                        strokeWidth={7}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M 130 220 L 130 265 L 258 265 M 382 265 L 500 265 L 500 192"
                        fill="none"
                        stroke="#2563EB"
                        strokeWidth={7}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M 500 144 L 500 165 L 568 165 L 568 292 L 106 292 L 106 220 L 130 220 M 500 242 L 500 250 L 568 250 L 568 165"
                        fill="none"
                        stroke="#1E40AF"
                        strokeWidth={4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {parallelBranch1On && (
                        <path
                          d="M 130 110 L 130 65 L 500 65 L 500 94"
                          fill="none"
                          stroke="#FDE047"
                          strokeWidth={3}
                          strokeDasharray="8 14"
                          className="animate-pulse"
                        />
                      )}

                      {parallelBranch2On && (
                        <path
                          d="M 130 220 L 130 265 L 500 265 L 500 192"
                          fill="none"
                          stroke="#FDE047"
                          strokeWidth={3}
                          strokeDasharray="8 14"
                          className="animate-pulse"
                        />
                      )}

                      <BatterySvg x={130} y={165} voltage={visualVoltage} />

                      <KnifeSwitchSvg
                        x={320}
                        y={65}
                        isOn={parallelBranch1On}
                        label={parallelBranch1On ? 'CABANG ATAS: ON' : 'CABANG ATAS: OFF'}
                        onToggle={() => {
                          setParallelBranch1On((prev) => {
                            const next = !prev;
                            playSfx(next ? 'cablePlug' : 'cableUnplug');
                            if (next) markLabExplored();
                            return next;
                          });
                        }}
                      />

                      <KnifeSwitchSvg
                        x={320}
                        y={265}
                        isOn={parallelBranch2On}
                        label={parallelBranch2On ? 'CABANG BAWAH: ON' : 'CABANG BAWAH: OFF'}
                        onToggle={() => {
                          setParallelBranch2On((prev) => {
                            const next = !prev;
                            playSfx(next ? 'cablePlug' : 'cableUnplug');
                            if (next) markLabExplored();
                            return next;
                          });
                        }}
                      />

                      <BulbSvg
                        x={500}
                        y={114}
                        isLit={parallelBranch1On}
                        brightness={1}
                        label="LAMPU A"
                      />
                      <BulbSvg
                        x={500}
                        y={212}
                        isLit={parallelBranch2On}
                        brightness={1}
                        label="LAMPU B"
                      />
                    </>
                  )}
                </svg>
              </div>

              <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-[#0B1741] leading-relaxed">
                {visualType === 'basic' && (
                  <>
                    <strong>Tip:</strong> Klik langsung <strong>tuas saklar coklat</strong> di atas
                    untuk menutup rangkaian ({visualVoltage} V) dan menyalakan bohlam.
                  </>
                )}
                {visualType === 'series' && (
                  <>
                    <strong>Rangkaian Seri:</strong> Satu saklar mengendalikan kedua lampu
                    sekaligus. Tegangan {visualVoltage} V terbagi dua ({(visualVoltage / 2).toFixed(2)}{' '}
                    V per lampu) sehingga nyala lebih redup.
                  </>
                )}
                {visualType === 'parallel' && (
                  <>
                    <strong>Rangkaian Paralel:</strong> Klik <strong>CABANG ATAS</strong> atau{' '}
                    <strong>CABANG BAWAH</strong> secara terpisah. Tiap lampu menerima tegangan
                    penuh {visualVoltage} V sehingga menyala sama terang!
                  </>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ===================================================== */}
        {/* SIMULATOR: HUKUM OHM & MULTI-BEBAN                    */}
        {/* ===================================================== */}
        {simMode === 'ohm-load' && (
          <section className="rounded-xl bg-white border border-slate-300 shadow-xs overflow-hidden">
            <div className="bg-[#0B1741] text-white px-3 sm:px-4 py-2.5 border-b border-[#223C94] flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sky-300">Tipe:</span>
                <div className="inline-flex rounded-md bg-[#060E2B] p-0.5 border border-[#223C94]">
                  {(
                    [
                      { id: 'series', label: 'Seri' },
                      { id: 'parallel', label: 'Paralel' },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        playSfx('tab');
                        setTopology(t.id);
                      }}
                      className={`px-2.5 py-0.5 rounded text-[11px] font-extrabold cursor-pointer ${
                        topology === t.id ? 'bg-[#1554B8] text-white' : 'text-slate-300'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSwitchOn((prev) => {
                      const next = !prev;
                      playSfx(next ? 'cablePlug' : 'cableUnplug');
                      if (next) markLabExplored();
                      return next;
                    });
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-extrabold text-[11px] cursor-pointer ${
                    switchOn ? 'bg-[#1DB954] text-white' : 'bg-rose-600 text-white'
                  }`}
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>{switchOn ? 'SAKLAR: ON' : 'SAKLAR: OFF'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetAll}
                  aria-label="Reset Simulator"
                  className="p-1.5 rounded-md bg-[#11225E] hover:bg-[#1554B8] text-slate-200 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="p-3.5 sm:p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-7 rounded-xl bg-[#071133] border border-[#1E3582] p-3.5 sm:p-4 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between text-[11px] text-slate-300">
                  <span className="font-bold">
                    {topology === 'series' ? 'Lintasan Tunggal' : 'Lintasan Bercabang'}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded font-extrabold text-[10px] ${
                      isOverload
                        ? 'bg-rose-600 text-white animate-pulse'
                        : effectiveCurrent > 0
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {isOverload
                      ? `OVERLOAD (> ${loadSpec.maxCurrent} A)`
                      : effectiveCurrent > 0
                      ? 'ARUS MENGALIR'
                      : 'RANGKAIAN TERBUKA'}
                  </span>
                </div>

                <div className="my-1 flex flex-col sm:flex-row items-center justify-between gap-2">
                  <div className="w-full sm:w-auto px-3 py-2 rounded-lg bg-[#11225E] border border-amber-400/60 text-center shrink-0">
                    <p className="text-[10px] font-bold text-amber-300">BATERAI</p>
                    <p className="text-sm font-black text-white">{voltage} V</p>
                  </div>

                  <div className="w-1.5 h-4 sm:w-auto sm:flex-1 sm:h-1.5 rounded-full bg-slate-700 overflow-hidden">
                    {effectiveCurrent > 0 && (
                      <div className="w-full h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-sky-400 animate-pulse" />
                    )}
                  </div>

                  <div className="w-full sm:w-auto flex flex-col gap-2 items-center">
                    {(topology === 'parallel' ? ['A', 'B'] : ['']).map((branchTag) => (
                      <div
                        key={branchTag || 'single'}
                        className={`w-full sm:w-auto px-3.5 py-2.5 rounded-xl border flex items-center justify-center sm:justify-start gap-2.5 transition-all ${
                          isOverload
                            ? 'bg-rose-950/90 border-rose-500 text-rose-200'
                            : effectiveCurrent > 0
                            ? 'bg-[#10255E] border-emerald-400/70 text-white shadow-[0_0_16px_rgba(29,185,84,0.25)]'
                            : 'bg-slate-900 border-slate-700 text-slate-400'
                        }`}
                      >
                        {loadType === 'bulb' && (
                          <Lightbulb
                            className={`w-6 h-6 shrink-0 ${
                              isOverload
                                ? 'text-rose-500'
                                : effectiveCurrent > 0
                                ? 'text-amber-300 fill-amber-300'
                                : 'text-slate-500'
                            }`}
                          />
                        )}
                        {loadType === 'fan' && (
                          <Fan
                            style={{
                              animationDuration:
                                effectiveCurrent > 0
                                  ? `${Math.max(0.25, 1.8 - loadIntensityPercent * 0.015)}s`
                                  : '0s',
                            }}
                            className={`w-6 h-6 shrink-0 ${
                              effectiveCurrent > 0 ? 'text-sky-300 animate-spin' : 'text-slate-500'
                            }`}
                          />
                        )}
                        {loadType === 'buzzer' && (
                          <Volume2
                            className={`w-6 h-6 shrink-0 ${
                              effectiveCurrent > 0
                                ? 'text-emerald-400 animate-bounce'
                                : 'text-slate-500'
                            }`}
                          />
                        )}
                        <div className="text-left">
                          <p className="text-[11px] font-extrabold leading-tight">
                            {loadSpec.name} {branchTag}
                          </p>
                          <p className="text-[10px] text-sky-200">
                            {isOverload
                              ? 'Komponen Putus!'
                              : `${loadSpec.unitLabel}: ${loadIntensityPercent}%`}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="w-1.5 h-4 sm:w-auto sm:flex-1 sm:h-1.5 rounded-full bg-slate-700 overflow-hidden">
                    {effectiveCurrent > 0 && (
                      <div className="w-full h-full bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-400 animate-pulse" />
                    )}
                  </div>

                  <div className="w-full sm:w-auto px-3 py-2 rounded-lg bg-[#11225E] border border-sky-400/60 text-center shrink-0">
                    <p className="text-[10px] font-bold text-sky-300">RESISTOR</p>
                    <p className="text-sm font-black text-white">{resistorOhm} Ω</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-800 text-center">
                  <div className="p-2 rounded-lg bg-[#0B1741]">
                    <p className="text-[10px] text-slate-400">Hambatan</p>
                    <p className="text-xs sm:text-sm font-black text-sky-300">
                      {totalResistance} Ω
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-[#0B1741]">
                    <p className="text-[10px] text-slate-400">Arus (I)</p>
                    <p
                      className={`text-xs sm:text-sm font-black ${
                        isOverload ? 'text-rose-400' : 'text-[#1DB954]'
                      }`}
                    >
                      {rawCurrent.toFixed(2)} A
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-[#0B1741]">
                    <p className="text-[10px] text-slate-400">Tegangan</p>
                    <p className="text-xs sm:text-sm font-black text-amber-300">{voltage} V</p>
                  </div>
                  <div className="p-2 rounded-lg bg-[#0B1741]">
                    <p className="text-[10px] text-slate-400">Daya (P)</p>
                    <p className="text-xs sm:text-sm font-black text-white">
                      {effectivePower.toFixed(1)} W
                    </p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-5 space-y-3 text-xs">
                <div>
                  <p className="font-extrabold text-[#0B1741] mb-1.5">Pilih Komponen Beban:</p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'bulb', label: 'Bohlam' },
                        { id: 'fan', label: 'Kipas DC' },
                        { id: 'buzzer', label: 'Buzzer' },
                      ] as const
                    ).map((dev) => (
                      <button
                        key={dev.id}
                        type="button"
                        onClick={() => {
                          playSfx('tab');
                          setLoadType(dev.id);
                        }}
                        className={`py-2 px-2 rounded-lg border font-extrabold text-[11px] transition-colors cursor-pointer ${
                          loadType === dev.id
                            ? 'bg-[#081236] border-[#081236] text-white'
                            : 'bg-slate-50 border-slate-300 text-[#0B1741] hover:border-[#1554B8]'
                        }`}
                      >
                        {dev.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-300 space-y-1">
                  <div className="flex justify-between font-extrabold">
                    <span>Tegangan Sumber (V)</span>
                    <span className="text-[#1554B8]">{voltage} Volt</span>
                  </div>
                  <input
                    type="range"
                    min={3}
                    max={24}
                    step={3}
                    value={voltage}
                    onChange={(e) => setVoltage(Number(e.target.value))}
                    className="w-full accent-[#1554B8] cursor-pointer"
                  />
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-300 space-y-1">
                  <div className="flex justify-between font-extrabold">
                    <span>Hambatan Resistor (R)</span>
                    <span className="text-[#1554B8]">{resistorOhm} Ω</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={50}
                    step={5}
                    value={resistorOhm}
                    onChange={(e) => setResistorOhm(Number(e.target.value))}
                    className="w-full accent-[#1554B8] cursor-pointer"
                  />
                </div>

                {isOverload && (
                  <p className="p-2.5 rounded-lg bg-rose-50 border border-rose-300 text-[11px] font-bold text-rose-800">
                    Arus {rawCurrent.toFixed(2)} A melewati batas {loadSpec.name} ({loadSpec.maxCurrent} A).
                    Turunkan tegangan atau naikkan hambatan resistor!
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ===================================================== */}
        {/* SIMULATOR: UJI KONDUKTOR & ISOLATOR                   */}
        {/* ===================================================== */}
        {simMode === 'material' && (
          <section className="rounded-xl bg-white border border-slate-300 shadow-xs overflow-hidden">
            <div className="bg-[#0B1741] text-white px-3 sm:px-4 py-2.5 border-b border-[#223C94] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-extrabold text-sky-300">
                Meja Uji Penjepit Buaya (Sumber Baterai 9 V)
              </span>
              <button
                type="button"
                onClick={() => {
                  setTesterSwitchOn((prev) => {
                    const next = !prev;
                    playSfx(next ? 'cablePlug' : 'cableUnplug');
                    if (next) markLabExplored();
                    return next;
                  });
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-extrabold text-[11px] cursor-pointer ${
                  testerSwitchOn ? 'bg-[#1DB954] text-white' : 'bg-rose-600 text-white'
                }`}
              >
                <Power className="w-3.5 h-3.5" />
                <span>{testerSwitchOn ? 'SAKLAR UJI: ON' : 'SAKLAR UJI: OFF'}</span>
              </button>
            </div>

            <div className="p-3.5 sm:p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-6 rounded-xl bg-[#071133] border border-[#1E3582] p-4 flex flex-col items-center justify-between gap-3">
                <div className="flex items-center gap-3 w-full">
                  <div
                    className={`w-14 h-14 rounded-full shrink-0 flex items-center justify-center border-2 transition-all ${
                      testerGlowPercent > 60
                        ? 'bg-amber-300/30 border-amber-300 shadow-[0_0_28px_rgba(251,191,36,0.9)]'
                        : testerGlowPercent > 0
                        ? 'bg-amber-300/15 border-amber-400/50 shadow-[0_0_12px_rgba(251,191,36,0.4)]'
                        : 'bg-slate-900 border-slate-700'
                    }`}
                  >
                    <Lightbulb
                      className={`w-7 h-7 ${
                        testerGlowPercent > 60
                          ? 'text-amber-300 fill-amber-300'
                          : testerGlowPercent > 0
                          ? 'text-amber-200'
                          : 'text-slate-600'
                      }`}
                    />
                  </div>
                  <div className="text-left text-white min-w-0">
                    <p className="text-xs font-extrabold">
                      Status Lampu:{' '}
                      <span className="text-amber-300">
                        {testerGlowPercent > 60
                          ? 'Menyala Terang'
                          : testerGlowPercent > 0
                          ? 'Menyala Redup'
                          : 'Mati'}
                      </span>
                    </p>
                    <p className="text-[11px] text-sky-200 mt-0.5">
                      Arus: <strong>{testerCurrent.toFixed(2)} A</strong> • Hambatan:{' '}
                      <strong>
                        {activeMaterial.resistanceOhm >= 1000
                          ? `${activeMaterial.resistanceOhm / 1000} kΩ`
                          : `${activeMaterial.resistanceOhm} Ω`}
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="w-full py-3 px-3 rounded-lg bg-[#0B1741] border border-slate-700 flex items-center justify-between gap-2">
                  <span className="px-2 py-1 rounded bg-rose-600 text-white text-[10px] font-extrabold shrink-0">
                    Jepit (+)
                  </span>
                  <div
                    style={{ backgroundColor: activeMaterial.colorHex }}
                    className="flex-1 py-2.5 px-2 rounded-lg text-center text-white font-extrabold text-xs shadow-inner border border-white/25 truncate"
                  >
                    {activeMaterial.name}
                  </div>
                  <span className="px-2 py-1 rounded bg-slate-700 text-white text-[10px] font-extrabold shrink-0">
                    Jepit (-)
                  </span>
                </div>

                <div className="w-full p-2.5 rounded-lg bg-[#0B1741] text-xs text-slate-200 leading-relaxed">
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-[10px] font-extrabold mr-2 ${
                      activeMaterial.category === 'Konduktor Baik'
                        ? 'bg-[#1DB954] text-white'
                        : activeMaterial.category === 'Konduktor Lemah'
                        ? 'bg-amber-500 text-[#081236]'
                        : 'bg-rose-600 text-white'
                    }`}
                  >
                    {activeMaterial.category}
                  </span>
                  {activeMaterial.note}
                </div>
              </div>

              <div className="md:col-span-6 space-y-2">
                <p className="text-xs font-extrabold text-[#0B1741]">
                  Klik Benda untuk Dijepit ke Rangkaian:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {MATERIAL_SAMPLES.map((item) => {
                    const selected = item.id === selectedMaterialId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          playSfx('cablePlug');
                          setSelectedMaterialId(item.id);
                          markLabExplored();
                        }}
                        className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#081236] border-[#081236] text-white'
                            : 'bg-slate-50 border-slate-300 text-[#0B1741] hover:border-[#1554B8]'
                        }`}
                      >
                        <p className="text-xs font-extrabold">{item.name}</p>
                        <p
                          className={`text-[10px] font-semibold mt-0.5 ${
                            selected ? 'text-sky-300' : 'text-slate-500'
                          }`}
                        >
                          {item.category}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===================================================== */}
        {/* SIMULATOR: ENERGI TERBARUKAN & SEL VOLTA              */}
        {/* ===================================================== */}
        {simMode === 'renewable' && (
          <section className="rounded-xl bg-white border border-slate-300 shadow-xs overflow-hidden">
            <div className="bg-[#0B1741] text-white px-3 sm:px-4 py-2.5 border-b border-[#223C94] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-extrabold text-sky-300">Pilih Pembangkit:</span>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'solar', label: 'Panel Surya' },
                    { id: 'wind', label: 'Turbin Angin' },
                    { id: 'lemon', label: 'Baterai Jeruk' },
                  ] as const
                ).map((src) => (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => {
                      playSfx('tab');
                      setRenewableSource(src.id);
                      markLabExplored();
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-extrabold cursor-pointer ${
                      renewableSource === src.id
                        ? 'bg-[#1DB954] text-white'
                        : 'bg-[#11225E] text-slate-200 hover:bg-[#1554B8]'
                    }`}
                  >
                    {src.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3.5 sm:p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-6 rounded-xl bg-[#071133] border border-[#1E3582] p-4 flex flex-col items-center justify-between gap-3 text-white">
                <div className="flex items-center justify-around w-full py-1 gap-2">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#11225E] border border-sky-400/50 flex items-center justify-center relative">
                      {renewableSource === 'solar' && (
                        <>
                          <Sun
                            className={`w-8 h-8 ${
                              sunlightPercent > 20 ? 'text-amber-300' : 'text-slate-500'
                            }`}
                          />
                          {isCloudy && (
                            <Cloud className="w-6 h-6 text-slate-200 fill-slate-200 absolute -bottom-1 -right-1" />
                          )}
                        </>
                      )}
                      {renewableSource === 'wind' && (
                        <Wind
                          className={`w-8 h-8 ${
                            windKmh > 10 ? 'text-sky-300 animate-pulse' : 'text-slate-500'
                          }`}
                        />
                      )}
                      {renewableSource === 'lemon' && (
                        <BatteryCharging className="w-8 h-8 text-lime-400" />
                      )}
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-extrabold text-sky-200 text-center">
                      {renewableSource === 'solar'
                        ? 'Sel Fotovoltaik'
                        : renewableSource === 'wind'
                        ? 'Generator Turbin'
                        : `${lemonCount} Sel Jeruk`}
                    </span>
                  </div>

                  <div className="text-center px-3 py-2 rounded-lg bg-[#0B1741] border border-slate-700">
                    <p className="text-[10px] text-slate-400">Tegangan</p>
                    <p className="text-base sm:text-lg font-black text-amber-300">
                      {generatedVoltage} V
                    </p>
                    <p className="text-[10px] text-emerald-300">{renewableOutputWatt} W</p>
                  </div>

                  <div className="flex flex-col items-center gap-1.5">
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border flex items-center justify-center transition-all ${
                        isRenewableActive
                          ? 'bg-emerald-500/20 border-emerald-400 shadow-[0_0_24px_rgba(29,185,84,0.8)]'
                          : 'bg-slate-900 border-slate-700'
                      }`}
                    >
                      <Lightbulb
                        className={`w-8 h-8 ${
                          isRenewableActive
                            ? 'text-[#1DB954] fill-[#1DB954]'
                            : 'text-slate-600'
                        }`}
                      />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-extrabold text-center">
                      {isRenewableActive ? 'LED Menyala!' : `Butuh ≥ ${minThresholdV} V`}
                    </span>
                  </div>
                </div>

                <p className="w-full text-[11px] text-slate-200 bg-[#0B1741] p-2.5 rounded-lg leading-relaxed">
                  {renewableSource === 'solar' &&
                    'Panel surya mengubah energi foton cahaya matahari langsung menjadi listrik arus searah (DC).'}
                  {renewableSource === 'wind' &&
                    'Angin memutar sudu turbin yang menggerakkan kumparan magnet di dalam dinamo untuk menghasilkan induksi listrik.'}
                  {renewableSource === 'lemon' &&
                    'Asam sitrat pada jeruk bertindak sebagai elektrolit di antara lempeng seng (-) dan tembaga (+). Satu jeruk menghasilkan ~0,9 V.'}
                </p>
              </div>

              <div className="md:col-span-6 space-y-3 text-xs">
                {renewableSource === 'solar' && (
                  <>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-300 space-y-1">
                      <div className="flex justify-between font-extrabold">
                        <span>Intensitas Cahaya Matahari</span>
                        <span className="text-[#1554B8]">{sunlightPercent}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={sunlightPercent}
                        onChange={(e) => setSunlightPercent(Number(e.target.value))}
                        className="w-full accent-amber-500 cursor-pointer"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        setIsCloudy((prev) => !prev);
                      }}
                      className={`w-full py-2.5 px-3 rounded-lg border font-extrabold text-xs cursor-pointer ${
                        isCloudy
                          ? 'bg-slate-800 border-slate-800 text-white'
                          : 'bg-amber-50 border-amber-300 text-amber-950'
                      }`}
                    >
                      {isCloudy ? 'Cuaca: Mendung Berawan (Klik untuk Cerah)' : 'Cuaca: Langit Cerah'}
                    </button>
                  </>
                )}

                {renewableSource === 'wind' && (
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-300 space-y-1">
                    <div className="flex justify-between font-extrabold">
                      <span>Kecepatan Tiupan Angin</span>
                      <span className="text-[#1554B8]">{windKmh} km/jam</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={60}
                      step={4}
                      value={windKmh}
                      onChange={(e) => setWindKmh(Number(e.target.value))}
                      className="w-full accent-[#1554B8] cursor-pointer"
                    />
                  </div>
                )}

                {renewableSource === 'lemon' && (
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-300 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold">Jumlah Buah Jeruk (Seri):</span>
                      <span className="px-2.5 py-0.5 rounded bg-[#081236] text-white font-extrabold">
                        {lemonCount} Buah ({generatedVoltage} V)
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          playSfx('click');
                          setLemonCount((c) => Math.max(1, c - 1));
                        }}
                        className="flex-1 py-2 rounded-lg bg-white border border-slate-300 font-extrabold hover:bg-slate-100 cursor-pointer"
                      >
                        Kurangi
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playSfx('cablePlug');
                          setLemonCount((c) => Math.min(4, c + 1));
                          markLabExplored();
                        }}
                        className="flex-1 py-2 rounded-lg bg-[#1DB954] text-white font-extrabold hover:bg-[#189e47] cursor-pointer"
                      >
                        Tambah Jeruk
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}