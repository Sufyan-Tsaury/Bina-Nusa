'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  Ruler,
  KeyRound,
  CheckCircle2,
  Award,
  Scale,
  Lock,
  Unlock,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { completeRoomActivity } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

type MathTab = 'arsitek' | 'aljabar';
type ArchitectMission = 'trapesium' | 'pythagoras' | 'balok';
type AlgebraSubMode = 'brankas' | 'timbangan';

interface VaultPuzzle {
  id: string;
  level: string;
  story: string;
  hint: string;
  answerCode: string;
  explanation: string;
}

const VAULT_PUZZLES: VaultPuzzle[] = [
  {
    id: 'v1',
    level: 'Pintu 1 • SPLDV',
    story: 'Umur kunci A adalah dua kali kunci B (A = 2B), dan jumlah keduanya adalah 18 (A + B = 18). Masukkan kode 2 digit [A][B]!',
    hint: 'Substitusikan A = 2B ke A + B = 18 → 3B = 18 → B = 6.',
    answerCode: '126',
    explanation: 'Tepat! B = 6 dan A = 2(6) = 12, sehingga kode brankas adalah 126.',
  },
  {
    id: 'v2',
    level: 'Pintu 2 • Persamaan Linear',
    story: 'Kode ruang rahasia memenuhi persamaan 3x - 7 = 20. Berapakah nilai x untuk membuka kunci?',
    hint: 'Tambahkan 7 di kedua sisi: 3x = 27.',
    answerCode: '9',
    explanation: 'Benar! 3(9) - 7 = 27 - 7 = 20.',
  },
  {
    id: 'v3',
    level: 'Pintu 3 • Persamaan Kuadrat',
    story: 'Kode terakhir adalah dua akar positif dari x² - 7x + 12 = 0 (urutkan dari terkecil ke terbesar, contoh: 25).',
    hint: 'Faktorkan: (x - 3)(x - 4) = 0.',
    answerCode: '34',
    explanation: 'Brankas terbuka! Akar persamaannya adalah x = 3 dan x = 4 → kode 34.',
  },
];

function MatematikaSimContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams?.get('tab') === 'aljabar' ? 'aljabar' : 'arsitek';

  const [activeTab, setActiveTab] = useState<MathTab>(initialTab);
  const [score, setScore] = useState(0);
  const [completedTags, setCompletedTags] = useState<string[]>([]);

  // =====================================
  // STATE 1: ARSITEK & GEOMETRI
  // =====================================
  const [archMission, setArchMission] = useState<ArchitectMission>('trapesium');

  // Trapesium: target luas = 60 m2
  const [trapTop, setTrapTop] = useState(6);
  const [trapBottom, setTrapBottom] = useState(10);
  const [trapHeight, setTrapHeight] = useState(5);
  const [trapMsg, setTrapMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Pythagoras: Menara a = 6m, Jarak b = 8m -> Kabel c harus 10m
  const [towerHeight, setTowerHeight] = useState(6);
  const [anchorDist, setAnchorDist] = useState(8);
  const [cableGuess, setCableGuess] = useState(9);
  const [pythMsg, setPythMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Balok: target volume = 120 m3
  const [boxP, setBoxP] = useState(5);
  const [boxL, setBoxL] = useState(4);
  const [boxT, setBoxT] = useState(4);
  const [boxMsg, setBoxMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // =====================================
  // STATE 2: LABIRIN ALJABAR
  // =====================================
  const [algebraSub, setAlgebraSub] = useState<AlgebraSubMode>('brankas');
  const [vaultIdx, setVaultIdx] = useState(0);
  const [vaultInput, setVaultInput] = useState('');
  const [vaultFeedback, setVaultFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [showHint, setShowHint] = useState(false);

  // Timbangan Persamaan: Sisi Kiri (2x + leftConst) vs Sisi Kanan (rightConst), dengan x = 4
  // Target: seimbangkan agar total kiri === total kanan
  const TRUE_X = 4;
  const [leftXCount, setLeftXCount] = useState(1);
  const [leftConst, setLeftConst] = useState(2);
  const [rightXCount, setRightXCount] = useState(0);
  const [rightConst, setRightConst] = useState(10);
  const [scaleMsg, setScaleMsg] = useState<string | null>(null);

  const markDone = (tag: string, activityId: string, pts: number) => {
    if (!completedTags.includes(tag)) {
      setCompletedTags((prev) => [...prev, tag]);
      setScore((s) => s + pts);
    }
    completeRoomActivity('matematika', activityId);
  };

  const trapArea = ((trapTop + trapBottom) / 2) * trapHeight;
  const pythExact = Math.sqrt(towerHeight * towerHeight + anchorDist * anchorDist);
  const boxVolume = boxP * boxL * boxT;

  // Timbangan calculations
  const leftTotal = leftXCount * TRUE_X + leftConst;
  const rightTotal = rightXCount * TRUE_X + rightConst;
  const isScaleBalanced = leftTotal === rightTotal;
  const tiltDeg = Math.max(-14, Math.min(14, (rightTotal - leftTotal) * 2));

  const handleDropOnPan = (pan: 'left' | 'right', token: string) => {
    playSfx('click');
    if (pan === 'left') {
      if (token === '+1') setLeftConst((v) => v + 1);
      if (token === '-1') setLeftConst((v) => Math.max(0, v - 1));
      if (token === '+x') setLeftXCount((v) => v + 1);
      if (token === '-x') setLeftXCount((v) => Math.max(0, v - 1));
    } else {
      if (token === '+1') setRightConst((v) => v + 1);
      if (token === '-1') setRightConst((v) => Math.max(0, v - 1));
      if (token === '+x') setRightXCount((v) => v + 1);
      if (token === '-x') setRightXCount((v) => Math.max(0, v - 1));
    }
  };

  const currentVault = VAULT_PUZZLES[vaultIdx];

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col overflow-x-hidden">
      {/* Header Solid Konsisten Sains & Teknologi */}
      <header className="sticky top-0 z-30 w-full bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between gap-2 border-b border-[#162766] shrink-0">
        <Link
          href="/ruang/matematika"
          onClick={() => playSfx('click')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-extrabold text-white transition-colors shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ruang Matematika</span>
        </Link>

        <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight min-w-0 flex-1">
          <Ruler className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Lab Simulasi Matematika</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <SoundToggleButton />
          <span className="px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-extrabold whitespace-nowrap bg-[#11225E] text-amber-300 border border-[#223C94] inline-flex items-center gap-1">
            <Award className="w-3.5 h-3.5" />
            <span>{score}</span>
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-3 sm:p-5 flex flex-col gap-3.5">
        {/* Bar Navigasi Tab ala Sains & Teknologi */}
        <div className="rounded-xl bg-white border border-slate-300 p-1.5 shadow-2xs grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              setActiveTab('arsitek');
            }}
            className={`inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
              activeTab === 'arsitek'
                ? 'bg-[#081236] text-white shadow-xs'
                : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/80 hover:text-[#0B1741]'
            }`}
          >
            <Ruler className="w-4 h-4" />
            <span>Arsitek &amp; Geometri</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx('click');
              setActiveTab('aljabar');
            }}
            className={`inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
              activeTab === 'aljabar'
                ? 'bg-[#081236] text-white shadow-xs'
                : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/80 hover:text-[#0B1741]'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>Labirin Aljabar (Escape Room)</span>
          </button>
        </div>
        {/* =====================================================
            TAB 1: SIMULATOR ARSITEK & GEOMETRI
        ===================================================== */}
        {activeTab === 'arsitek' && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'trapesium', label: 'Misi 1: Panggung Trapesium (60 m²)' },
                { id: 'pythagoras', label: 'Misi 2: Kabel Menara (Pythagoras)' },
                { id: 'balok', label: 'Misi 3: Tangki Balok (120 m³)' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setArchMission(m.id as ArchitectMission);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                    archMission === m.id
                      ? 'bg-[#F59E0B] border-amber-400 text-[#0B1741] shadow-2xs'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* MISI 1: TRAPESIUM */}
            {archMission === 'trapesium' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 bg-white rounded-xl border border-slate-300 shadow-xs p-4 sm:p-5 flex flex-col items-center justify-center space-y-3">
                  <p className="text-xs font-extrabold text-[#0B1741] self-start">
                    Pratinjau Blueprint Panggung (Real-Time)
                  </p>
                  <svg viewBox="0 0 360 220" className="w-full max-w-md bg-[#081236] rounded-xl border border-[#162766] p-2">
                    {(() => {
                      const scale = 14;
                      const topW = trapTop * scale;
                      const botW = trapBottom * scale;
                      const h = trapHeight * scale;
                      const cx = 180;
                      const baseY = 185;
                      const topY = baseY - h;
                      const p1 = `${cx - topW / 2},${topY}`;
                      const p2 = `${cx + topW / 2},${topY}`;
                      const p3 = `${cx + botW / 2},${baseY}`;
                      const p4 = `${cx - botW / 2},${baseY}`;
                      return (
                        <g>
                          <polygon
                            points={`${p1} ${p2} ${p3} ${p4}`}
                            fill="rgba(21, 84, 184, 0.45)"
                            stroke="#38BDF8"
                            strokeWidth="3"
                            className="transition-all duration-150"
                          />
                          <line
                            x1={cx}
                            y1={topY}
                            x2={cx}
                            y2={baseY}
                            stroke="#FBBF24"
                            strokeDasharray="4 4"
                            strokeWidth="2"
                          />
                          <text x={cx} y={topY - 8} textAnchor="middle" fill="#BAE6FD" fontSize="11" fontWeight="bold">
                            Atas (a) = {trapTop} m
                          </text>
                          <text x={cx} y={baseY + 16} textAnchor="middle" fill="#BAE6FD" fontSize="11" fontWeight="bold">
                            Bawah (b) = {trapBottom} m
                          </text>
                          <text x={cx + 8} y={(topY + baseY) / 2} fill="#FBBF24" fontSize="11" fontWeight="bold">
                            t = {trapHeight} m
                          </text>
                        </g>
                      );
                    })()}
                  </svg>
                  <div className="w-full flex items-center justify-between text-xs bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-[#0B1741]">
                    <span>Rumus: L = ½ × (a + b) × t</span>
                    <span className="font-extrabold text-[#1554B8] text-sm">
                      Luas = {trapArea} m² (Target: 60 m²)
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white rounded-xl border border-slate-300 shadow-xs p-4 sm:p-5 space-y-4 text-xs">
                  <div>
                    <h2 className="text-base font-extrabold text-[#0B1741]">Rancang Panggung 60 m²</h2>
                    <p className="text-slate-600 mt-0.5">
                      Geser ukuran sisi atas, sisi bawah, dan tinggi agar luas panggung trapesium tepat <strong>60 m²</strong>!
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between font-bold mb-1 text-[#0B1741]">
                        <span>Sisi Atas (a)</span>
                        <span className="text-[#1554B8]">{trapTop} m</span>
                      </div>
                      <input
                        type="range"
                        min={2}
                        max={16}
                        value={trapTop}
                        onChange={(e) => setTrapTop(Number(e.target.value))}
                        className="w-full accent-[#1554B8]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between font-bold mb-1 text-[#0B1741]">
                        <span>Sisi Bawah (b)</span>
                        <span className="text-[#1554B8]">{trapBottom} m</span>
                      </div>
                      <input
                        type="range"
                        min={4}
                        max={20}
                        value={trapBottom}
                        onChange={(e) => setTrapBottom(Number(e.target.value))}
                        className="w-full accent-[#1554B8]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between font-bold mb-1 text-[#0B1741]">
                        <span>Tinggi Panggung (t)</span>
                        <span className="text-amber-600">{trapHeight} m</span>
                      </div>
                      <input
                        type="range"
                        min={2}
                        max={10}
                        value={trapHeight}
                        onChange={(e) => setTrapHeight(Number(e.target.value))}
                        className="w-full accent-amber-500"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (trapArea === 60) {
                        playSfx('success');
                        markDone('trapesium', 'rak-bangun-ruang', 30);
                        setTrapMsg({
                          ok: true,
                          text: 'Desain disetujui! Luas panggung trapesium tepat 60 m² dan sesuai anggaran lahan.',
                        });
                      } else {
                        playSfx('error');
                        setTrapMsg({
                          ok: false,
                          text: `Luas saat ini ${trapArea} m². Ubah sisi/tinggi agar hasilnya tepat 60 m²!`,
                        });
                      }
                    }}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
                  >
                    Ajukan Desain Panggung
                  </button>

                  {trapMsg && (
                    <div
                      className={`p-3 rounded-xl border font-semibold ${
                        trapMsg.ok
                          ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                          : 'bg-rose-950/70 border-rose-500/50 text-rose-200'
                      }`}
                    >
                      {trapMsg.text}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* MISI 2: PYTHAGORAS */}
            {archMission === 'pythagoras' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 bg-white rounded-xl border border-slate-300 shadow-xs p-4 sm:p-5 space-y-3">
                  <p className="text-xs font-extrabold text-[#0B1741]">
                    Simulasi Kabel Penyangga Menara (Teorema Pythagoras)
                  </p>
                  <svg viewBox="0 0 360 220" className="w-full max-w-md mx-auto bg-[#081236] rounded-xl border border-[#162766]">
                    {(() => {
                      const scale = 12;
                      const originX = 70;
                      const groundY = 185;
                      const topY = groundY - towerHeight * scale;
                      const anchorX = originX + anchorDist * scale;
                      const isSafe = Math.abs(cableGuess - pythExact) < 0.05;
                      return (
                        <g>
                          <line x1="20" y1={groundY} x2="340" y2={groundY} stroke="#475569" strokeWidth="3" />
                          {/* Menara (a) */}
                          <rect x={originX - 8} y={topY} width="16" height={towerHeight * scale} fill="#38BDF8" rx="2" />
                          {/* Kabel Miring (c) */}
                          <line
                            x1={originX}
                            y1={topY}
                            x2={anchorX}
                            y2={groundY}
                            stroke={isSafe ? '#34D399' : '#F43F5E'}
                            strokeWidth="4"
                          />
                          <circle cx={anchorX} cy={groundY} r="5" fill="#FBBF24" />
                          <text x={originX - 14} y={(topY + groundY) / 2} textAnchor="end" fill="#BAE6FD" fontSize="11" fontWeight="bold">
                            a={towerHeight}m
                          </text>
                          <text x={(originX + anchorX) / 2} y={groundY + 16} textAnchor="middle" fill="#BAE6FD" fontSize="11" fontWeight="bold">
                            b={anchorDist}m
                          </text>
                          <text
                            x={(originX + anchorX) / 2 + 12}
                            y={(topY + groundY) / 2 - 6}
                            fill={isSafe ? '#34D399' : '#FDA4AF'}
                            fontSize="11"
                            fontWeight="bold"
                          >
                            c={cableGuess}m
                          </text>
                        </g>
                      );
                    })()}
                  </svg>
                  <p className="text-xs text-slate-600 text-center font-medium">
                    Rumus: c² = a² + b² → Hitung panjang kabel miring (c) yang pas agar menara berdiri kokoh!
                  </p>
                </div>

                <div className="lg:col-span-5 bg-white rounded-xl border border-slate-300 shadow-xs p-4 sm:p-5 space-y-4 text-xs">
                  <h2 className="text-base font-extrabold text-[#0B1741]">Pasang Kabel Penyangga</h2>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between font-bold mb-1">
                        <span>Tinggi Menara (a)</span>
                        <span className="text-[#1554B8]">{towerHeight} m</span>
                      </div>
                      <input
                        type="range"
                        min={3}
                        max={12}
                        step={3}
                        value={towerHeight}
                        onChange={(e) => setTowerHeight(Number(e.target.value))}
                        className="w-full accent-[#1554B8]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between font-bold mb-1">
                        <span>Jarak Jangkar (b)</span>
                        <span className="text-[#1554B8]">{anchorDist} m</span>
                      </div>
                      <input
                        type="range"
                        min={4}
                        max={16}
                        step={4}
                        value={anchorDist}
                        onChange={(e) => setAnchorDist(Number(e.target.value))}
                        className="w-full accent-[#1554B8]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1 text-[#0B1741]">
                        Masukkan Panjang Kabel (c) dalam meter:
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={cableGuess}
                        onChange={(e) => setCableGuess(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-[#0B1741] font-mono text-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (Math.abs(cableGuess - pythExact) < 0.05) {
                        playSfx('success');
                        markDone('pythagoras', 'rak-bangun-ruang', 30);
                        setPythMsg({
                          ok: true,
                          text: `Kokoh! √(${towerHeight}² + ${anchorDist}²) = ${pythExact.toFixed(1)} m. Menara aman dari terpaan angin.`,
                        });
                      } else {
                        playSfx('error');
                        setPythMsg({
                          ok: false,
                          text: `Kabel ${cableGuess} m terlalu ${cableGuess < pythExact ? 'pendek (putus!)' : 'kendur (menara roboh!)'}. Hitung √(${towerHeight}² + ${anchorDist}²).`,
                        });
                      }
                    }}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
                  >
                    Uji Kekuatan Kabel
                  </button>

                  {pythMsg && (
                    <div
                      className={`p-3 rounded-xl border font-semibold ${
                        pythMsg.ok
                          ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                          : 'bg-rose-950/70 border-rose-500/50 text-rose-200'
                      }`}
                    >
                      {pythMsg.text}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* MISI 3: VOLUME BALOK */}
            {archMission === 'balok' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 bg-white rounded-xl border border-slate-300 shadow-xs p-4 sm:p-5 space-y-3 flex flex-col items-center justify-center">
                  <p className="text-xs font-extrabold text-[#0B1741] self-start">
                    Visualisasi Tangki Air Balok 3D
                  </p>
                  <svg viewBox="0 0 360 220" className="w-full max-w-md bg-[#081236] rounded-xl border border-[#162766]">
                    {(() => {
                      const w = boxP * 16;
                      const h = boxT * 14;
                      const d = boxL * 8;
                      const x = 95;
                      const y = 180 - h;
                      return (
                        <g>
                          {/* Sisi Depan */}
                          <rect x={x} y={y} width={w} height={h} fill="rgba(21,84,184,0.55)" stroke="#38BDF8" strokeWidth="2.5" />
                          {/* Sisi Atas */}
                          <polygon
                            points={`${x},${y} ${x + d},${y - d * 0.6} ${x + w + d},${y - d * 0.6} ${x + w},${y}`}
                            fill="rgba(56,189,248,0.4)"
                            stroke="#38BDF8"
                            strokeWidth="2.5"
                          />
                          {/* Sisi Kanan */}
                          <polygon
                            points={`${x + w},${y} ${x + w + d},${y - d * 0.6} ${x + w + d},${y + h - d * 0.6} ${x + w},${y + h}`}
                            fill="rgba(15,23,42,0.5)"
                            stroke="#38BDF8"
                            strokeWidth="2.5"
                          />
                        </g>
                      );
                    })()}
                  </svg>
                  <div className="w-full flex justify-between text-xs bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-[#0B1741]">
                    <span>V = p × l × t</span>
                    <span className="font-extrabold text-[#1554B8]">
                      Volume = {boxVolume} m³ (Target: 120 m³)
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white rounded-xl border border-slate-300 shadow-xs p-4 sm:p-5 space-y-4 text-xs">
                  <h2 className="text-base font-extrabold text-[#0B1741]">Tangki Kapasitas 120 m³</h2>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between font-bold mb-1">
                        <span>Panjang (p)</span>
                        <span className="text-[#1554B8]">{boxP} m</span>
                      </div>
                      <input type="range" min={2} max={10} value={boxP} onChange={(e) => setBoxP(Number(e.target.value))} className="w-full accent-[#1554B8]" />
                    </div>
                    <div>
                      <div className="flex justify-between font-bold mb-1">
                        <span>Lebar (l)</span>
                        <span className="text-[#1554B8]">{boxL} m</span>
                      </div>
                      <input type="range" min={2} max={8} value={boxL} onChange={(e) => setBoxL(Number(e.target.value))} className="w-full accent-[#1554B8]" />
                    </div>
                    <div>
                      <div className="flex justify-between font-bold mb-1">
                        <span>Tinggi (t)</span>
                        <span className="text-amber-600">{boxT} m</span>
                      </div>
                      <input type="range" min={2} max={8} value={boxT} onChange={(e) => setBoxT(Number(e.target.value))} className="w-full accent-amber-500" />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (boxVolume === 120) {
                        playSfx('success');
                        markDone('balok', 'rak-bangun-ruang', 30);
                        setBoxMsg({ ok: true, text: 'Sempurna! Volume tangki balok tepat 120 m³.' });
                      } else {
                        playSfx('error');
                        setBoxMsg({ ok: false, text: `Volume saat ini ${boxVolume} m³. Sesuaikan p × l × t agar tepat 120 m³.` });
                      }
                    }}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
                  >
                    Verifikasi Volume Tangki
                  </button>

                  {boxMsg && (
                    <div className={`p-3 rounded-xl border font-semibold ${boxMsg.ok ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200' : 'bg-rose-950/70 border-rose-500/50 text-rose-200'}`}>
                      {boxMsg.text}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =====================================================
            TAB 2: GAME LABIRIN ALJABAR
        ===================================================== */}
        {activeTab === 'aljabar' && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setAlgebraSub('brankas')}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border inline-flex items-center gap-1.5 ${
                  algebraSub === 'brankas'
                    ? 'bg-[#F59E0B] border-amber-400 text-[#0B1741] shadow-2xs'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>A. Brankas Escape Room</span>
              </button>
              <button
                type="button"
                onClick={() => setAlgebraSub('timbangan')}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border inline-flex items-center gap-1.5 ${
                  algebraSub === 'timbangan'
                    ? 'bg-[#F59E0B] border-amber-400 text-[#0B1741] shadow-2xs'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>B. Timbangan Persamaan (Drag &amp; Drop)</span>
              </button>
            </div>

            {algebraSub === 'brankas' ? (
              <div className="bg-white rounded-xl border border-slate-300 shadow-xs p-5 sm:p-6 max-w-2xl mx-auto space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#081236] text-white">
                    {currentVault.level}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    Ruang {vaultIdx + 1} / {VAULT_PUZZLES.length}
                  </span>
                </div>

                <p className="text-sm font-bold text-[#0B1741] leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                  {currentVault.story}
                </p>

                {showHint && (
                  <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 p-3 rounded-xl font-semibold">
                    💡 Petunjuk: {currentVault.hint}
                  </p>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={vaultInput}
                    onChange={(e) => setVaultInput(e.target.value.replace(/\D/g, ''))}
                    placeholder="Masukkan kode brankas..."
                    className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 font-mono text-lg tracking-widest text-[#0B1741] focus:outline-none focus:border-[#1554B8]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (vaultInput.trim() === currentVault.answerCode) {
                        playSfx('success');
                        markDone(`vault-${currentVault.id}`, 'papan-tulis-grafik', 30);
                        setVaultFeedback({ ok: true, text: currentVault.explanation });
                      } else {
                        playSfx('error');
                        setVaultFeedback({ ok: false, text: 'Kode salah! Brankas masih terkunci.' });
                      }
                    }}
                    className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
                  >
                    {vaultFeedback?.ok ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    <span>Buka</span>
                  </button>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <button
                    type="button"
                    onClick={() => setShowHint((h) => !h)}
                    className="text-[#1554B8] hover:underline font-bold"
                  >
                    {showHint ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk?'}
                  </button>
                  {vaultFeedback?.ok && (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        setVaultFeedback(null);
                        setVaultInput('');
                        setShowHint(false);
                        setVaultIdx((i) => (i + 1) % VAULT_PUZZLES.length);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-[#081236] text-white font-extrabold"
                    >
                      Pintu Berikutnya →
                    </button>
                  )}
                </div>

                {vaultFeedback && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs font-bold ${
                      vaultFeedback.ok
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                    }`}
                  >
                    {vaultFeedback.text}
                  </div>
                )}
              </div>
            ) : (
              /* MODE B: TIMBANGAN PERSAMAAN DRAG-AND-DROP */
              <div className="bg-white rounded-xl border border-slate-300 shadow-xs p-5 space-y-5 max-w-3xl mx-auto">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span>Timbangan Persamaan Aljabar (Nilai x = {TRUE_X})</span>
                    </h2>
                    <p className="text-xs text-slate-600">
                      Seret (drag-and-drop) token di bawah ke piringan kiri atau kanan sampai timbangan tepat <strong>SEIMBANG</strong>!
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setLeftXCount(1);
                      setLeftConst(2);
                      setRightXCount(0);
                      setRightConst(10);
                      setScaleMsg(null);
                    }}
                    className="text-xs font-bold text-slate-600 hover:text-[#0B1741] inline-flex items-center gap-1 self-start"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset Soal
                  </button>
                </div>

                {/* Palet Token Drag & Drop */}
                <div className="flex flex-wrap items-center justify-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-500 mr-1">Seret Token:</span>
                  {['+x', '-x', '+1', '-1'].map((tok) => (
                    <div
                      key={tok}
                      draggable
                      onDragStart={(e) => e.dataTransfer.setData('text/plain', tok)}
                      className="px-3.5 py-1.5 rounded-lg bg-[#1554B8] hover:bg-blue-700 text-white font-mono text-xs font-extrabold cursor-grab active:cursor-grabbing select-none"
                    >
                      {tok}
                    </div>
                  ))}
                </div>

                {/* Visual Timbangan */}
                <div className="py-4 px-3 rounded-xl bg-[#081236] border border-[#162766] space-y-3 text-white">
                  <div
                    className="grid grid-cols-2 gap-4 sm:gap-8 transition-transform duration-300"
                    style={{ transform: `rotate(${tiltDeg}deg)` }}
                  >
                    {/* Piringan Kiri */}
                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const tok = e.dataTransfer.getData('text/plain');
                        if (tok) handleDropOnPan('left', tok);
                      }}
                      className={`p-4 rounded-2xl border-2 border-dashed text-center space-y-2 transition-colors ${
                        isScaleBalanced
                          ? 'bg-emerald-950/50 border-emerald-400'
                          : 'bg-[#081236] border-sky-400/60'
                      }`}
                    >
                      <p className="text-[11px] font-bold text-sky-300 uppercase">Sisi Kiri</p>
                      <p className="text-lg sm:text-xl font-mono font-extrabold text-white">
                        {leftXCount > 0 ? `${leftXCount}x` : ''}{leftXCount > 0 && leftConst > 0 ? ' + ' : ''}{leftConst > 0 || leftXCount === 0 ? leftConst : ''}
                      </p>
                      <div className="flex justify-center gap-1 pt-1">
                        {['+x', '+1', '-1'].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => handleDropOnPan('left', t)}
                            className="px-2 py-0.5 rounded bg-[#11225E] hover:bg-[#1554B8] text-[10px] font-mono font-bold"
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Piringan Kanan */}
                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const tok = e.dataTransfer.getData('text/plain');
                        if (tok) handleDropOnPan('right', tok);
                      }}
                      className={`p-4 rounded-2xl border-2 border-dashed text-center space-y-2 transition-colors ${
                        isScaleBalanced
                          ? 'bg-emerald-950/50 border-emerald-400'
                          : 'bg-[#081236] border-amber-400/60'
                      }`}
                    >
                      <p className="text-[11px] font-bold text-amber-300 uppercase">Sisi Kanan</p>
                      <p className="text-lg sm:text-xl font-mono font-extrabold text-white">
                        {rightXCount > 0 ? `${rightXCount}x` : ''}{rightXCount > 0 && rightConst > 0 ? ' + ' : ''}{rightConst > 0 || rightXCount === 0 ? rightConst : ''}
                      </p>
                      <div className="flex justify-center gap-1 pt-1">
                        {['+x', '+1', '-1'].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => handleDropOnPan('right', t)}
                            className="px-2 py-0.5 rounded bg-[#11225E] hover:bg-[#1554B8] text-[10px] font-mono font-bold"
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="w-6 h-8 bg-slate-500 rounded-t-full" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (isScaleBalanced) {
                      playSfx('success');
                      markDone('timbangan-ok', 'papan-tulis-grafik', 30);
                      setScaleMsg(`Seimbang! Nilai sisi kiri (${leftTotal}) = sisi kanan (${rightTotal}) dengan x = ${TRUE_X}.`);
                    } else {
                      playSfx('error');
                      setScaleMsg(`Belum seimbang (Kiri: ${leftTotal} vs Kanan: ${rightTotal}). Sesuaikan lagi!`);
                    }
                  }}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Periksa Keseimbangan Neraca</span>
                </button>

                {scaleMsg && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs font-bold ${
                      isScaleBalanced
                        ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                        : 'bg-rose-950/70 border-rose-500/50 text-rose-200'
                    }`}
                  >
                    {scaleMsg}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default function MatematikaSimulPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh bg-[#081236] flex items-center justify-center text-white text-xs font-bold">
          Memuat Simulator Matematika...
        </div>
      }
    >
      <MatematikaSimContent />
    </Suspense>
  );
}
