'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  Ruler,
  CheckCircle2,
  Lock,
  Unlock,
  RotateCcw,
  ChevronRight,
  Trophy,
  Delete,
} from 'lucide-react';
import { completeRoomActivity } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

type MathTab = 'arsitek' | 'aljabar';
type ArchitectMission = 'trapesium' | 'pythagoras' | 'balok';
type AlgebraSubMode = 'brankas' | 'timbangan';
type VaultMode = 'cerita' | 'acak';

interface Feedback {
  ok: boolean;
  text: string;
}

interface TrapLevel {
  id: string;
  label: string;
  targetArea: number;
  ruleText: string;
  hint: string;
  validateRule: (a: number, b: number, t: number) => boolean;
  initA: number;
  initB: number;
  initT: number;
}

interface PythLevel {
  id: string;
  label: string;
  a: number;
  b: number;
  c: number;
  context: string;
}

interface BalokLevel {
  id: string;
  label: string;
  targetVolume: number;
  ruleText: string;
  hint: string;
  validateRule: (p: number, l: number, t: number) => boolean;
  initP: number;
  initL: number;
  initT: number;
}

interface VaultPuzzle {
  id: string;
  level: string;
  story: string;
  hint: string;
  answerCode: string;
  explanation: string;
}

interface ScaleLevel {
  id: string;
  label: string;
  trueX: number;
  leftX: number;
  leftConst: number;
  rightX: number;
  rightConst: number;
  hint: string;
}

const STORAGE_KEY = 'bina-nusa-math-sim-v2';

const TRAP_LEVELS: TrapLevel[] = [
  {
    id: 'trap-1',
    label: 'Level 1',
    targetArea: 60,
    ruleText: 'Luas panggung tepat 60 m².',
    hint: 'Gunakan L = ½ × (a + b) × t. Cari pasangan (a + b) × t = 120.',
    validateRule: () => true,
    initA: 6,
    initB: 10,
    initT: 5,
  },
  {
    id: 'trap-2',
    label: 'Level 2',
    targetArea: 84,
    ruleText: 'Luas tepat 84 m² dengan syarat b > a dan t ≥ 6 m.',
    hint: 'Cari (a + b) × t = 168. Coba t = 6 m atau t = 7 m lalu bagi 168 dengan t.',
    validateRule: (a, b, t) => b > a && t >= 6,
    initA: 8,
    initB: 10,
    initT: 5,
  },
  {
    id: 'trap-3',
    label: 'Level 3',
    targetArea: 108,
    ruleText: 'Luas tepat 108 m² dengan syarat jumlah sisi sejajar a + b = 24 m.',
    hint: 'Substitusikan a + b = 24 ke L = ½ × 24 × t = 108 untuk menemukan t.',
    validateRule: (a, b) => a + b === 24,
    initA: 8,
    initB: 12,
    initT: 6,
  },
  {
    id: 'trap-4',
    label: 'Level 4',
    targetArea: 120,
    ruleText: 'Luas tepat 120 m² dengan syarat b − a = 4 m dan t ≥ 6 m.',
    hint: 'Coba t = 8, 10, atau 12 m lalu cari dua bilangan yang berselisih 4.',
    validateRule: (a, b, t) => b - a === 4 && t >= 6,
    initA: 6,
    initB: 10,
    initT: 6,
  },
];

const PYTH_LEVELS: PythLevel[] = [
  { id: 'pyth-1', label: 'Level 1', a: 3, b: 4, c: 5, context: 'Tiang lampu taman' },
  { id: 'pyth-2', label: 'Level 2', a: 6, b: 8, c: 10, context: 'Menara pemancar sekolah' },
  { id: 'pyth-3', label: 'Level 3', a: 5, b: 12, c: 13, context: 'Tiang bendera upacara' },
  { id: 'pyth-4', label: 'Level 4', a: 9, b: 12, c: 15, context: 'Menara pantau pesisir' },
  { id: 'pyth-5', label: 'Level 5', a: 8, b: 15, c: 17, context: 'Tower sinyal utama' },
];

const BALOK_LEVELS: BalokLevel[] = [
  {
    id: 'balok-1',
    label: 'Level 1',
    targetVolume: 120,
    ruleText: 'Volume tangki tepat 120 m³.',
    hint: 'Gunakan V = p × l × t. Faktorkan 120 menjadi tiga bilangan bulat.',
    validateRule: () => true,
    initP: 5,
    initL: 4,
    initT: 4,
  },
  {
    id: 'balok-2',
    label: 'Level 2',
    targetVolume: 180,
    ruleText: 'Volume tepat 180 m³ dengan syarat p > l dan t ≥ 5 m.',
    hint: 'Coba t = 5 m sehingga luas alas p × l = 36 m², lalu pilih p > l.',
    validateRule: (p, l, t) => p > l && t >= 5,
    initP: 6,
    initL: 6,
    initT: 4,
  },
  {
    id: 'balok-3',
    label: 'Level 3',
    targetVolume: 240,
    ruleText: 'Volume tepat 240 m³ dengan syarat berurutan ketat p > l > t.',
    hint: 'Uji kombinasi seperti 8 × 6 × 5 atau 10 × 6 × 4.',
    validateRule: (p, l, t) => p > l && l > t,
    initP: 6,
    initL: 5,
    initT: 5,
  },
  {
    id: 'balok-4',
    label: 'Level 4',
    targetVolume: 360,
    ruleText: 'Volume tepat 360 m³ dengan luas alas (p × l) wajib 60 m².',
    hint: 'Dari V = luas alas × t = 360 dan luas alas = 60, tentukan tinggi t lebih dulu.',
    validateRule: (p, l) => p * l === 60,
    initP: 10,
    initL: 5,
    initT: 4,
  },
];

const VAULT_PUZZLES: VaultPuzzle[] = [
  {
    id: 'v1',
    level: 'Pintu 1 • SPLDV',
    story:
      'Nilai kunci A adalah dua kali kunci B (A = 2B), dan jumlah keduanya 18 (A + B = 18). Masukkan kode 3 digit [A][B] (contoh: jika A = 10 dan B = 4, ketik 104).',
    hint: 'Substitusikan A = 2B ke A + B = 18 sehingga 3B = 18, maka B = 6.',
    answerCode: '126',
    explanation: 'Tepat! B = 6 dan A = 2(6) = 12, sehingga kode 3 digit [A][B] adalah 126.',
  },
  {
    id: 'v2',
    level: 'Pintu 2 • Persamaan Linear',
    story: 'Kode kunci memenuhi persamaan 3x − 7 = 20. Berapakah nilai x?',
    hint: 'Tambahkan 7 di kedua sisi sehingga 3x = 27.',
    answerCode: '9',
    explanation: 'Benar! 3(9) − 7 = 27 − 7 = 20.',
  },
  {
    id: 'v3',
    level: 'Pintu 3 • Persamaan Kurung',
    story: 'Pintu ketiga terkunci dengan rumus 4(x + 2) = 36. Tentukan nilai x!',
    hint: 'Bagi kedua sisi dengan 4 sehingga diperoleh x + 2 = 9.',
    answerCode: '7',
    explanation: 'Benar! 4(7 + 2) = 4 × 9 = 36.',
  },
  {
    id: 'v4',
    level: 'Pintu 4 • Variabel Dua Sisi',
    story: 'Seimbangkan kedua sisi persamaan 6x − 5 = 2x + 19. Berapakah nilai x?',
    hint: 'Kurangi 2x dan tambahkan 5 di kedua sisi: 4x = 24.',
    answerCode: '6',
    explanation: 'Tepat! 6(6) − 5 = 31 dan 2(6) + 19 = 31.',
  },
  {
    id: 'v5',
    level: 'Pintu 5 • Perbandingan',
    story:
      'Rasio koin emas dan perak di brankas adalah 3 : 5. Jika totalnya 64 koin, berapa jumlah koin emas?',
    hint: 'Jumlah perbandingan adalah 3 + 5 = 8. Hitung (3/8) × 64.',
    answerCode: '24',
    explanation: 'Benar! Koin emas = 24 dan koin perak = 40 (total 64).',
  },
  {
    id: 'v6',
    level: 'Pintu 6 • Barisan Aritmetika',
    story:
      'Pola kode muncul berurutan: 4, 9, 14, 19, ... Berapakah angka ke-8 dari barisan tersebut?',
    hint: 'Suku pertama a = 4 dan beda b = 5. Gunakan Un = a + (n − 1) × b.',
    answerCode: '39',
    explanation: 'Tepat! U8 = 4 + (7 × 5) = 4 + 35 = 39.',
  },
  {
    id: 'v7',
    level: 'Pintu 7 • SPLDV Kontekstual',
    story:
      '2 tiket dewasa + 1 tiket anak = Rp50.000. 1 tiket dewasa + 1 tiket anak = Rp30.000. Masukkan harga 1 tiket dewasa dalam satuan ribu rupiah!',
    hint: 'Kurangkan persamaan pertama dengan persamaan kedua untuk langsung mendapatkan harga 1 tiket dewasa.',
    answerCode: '20',
    explanation: 'Benar! Harga tiket dewasa Rp20.000 (kode: 20) dan tiket anak Rp10.000.',
  },
  {
    id: 'v8',
    level: 'Pintu 8 • Persamaan Kuadrat',
    story:
      'Masukkan dua akar positif dari x² − 7x + 12 = 0 (urutkan dari terkecil ke terbesar, contoh: 25).',
    hint: 'Cari dua bilangan yang jumlahnya 7 dan hasil kalinya 12.',
    answerCode: '34',
    explanation: 'Brankas terbuka! (x − 3)(x − 4) = 0, jadi akar-akarnya 3 dan 4 (kode 34).',
  },
  {
    id: 'v9',
    level: 'Pintu 9 • Persamaan Kuadrat II',
    story:
      'Masukkan dua akar positif dari x² − 9x + 14 = 0 (urutkan dari terkecil ke terbesar).',
    hint: 'Faktorkan menjadi (x − p)(x − q) = 0 dengan p × q = 14 dan p + q = 9.',
    answerCode: '27',
    explanation: 'Tepat! (x − 2)(x − 7) = 0, sehingga kodenya 27.',
  },
  {
    id: 'v10',
    level: 'Pintu 10 • Kunci Utama',
    story:
      'Dua bilangan memenuhi x + y = 10 dan x − y = 4 (dengan x > y). Masukkan kode 2 digit [x][y]!',
    hint: 'Jumlahkan kedua persamaan: 2x = 14, lalu cari nilai y.',
    answerCode: '73',
    explanation: 'Luar biasa! x = 7 dan y = 3 sehingga kode pintu utama adalah 73.',
  },
];

const SCALE_LEVELS: ScaleLevel[] = [
  {
    id: 'scale-1',
    label: 'Level 1',
    trueX: 4,
    leftX: 1,
    leftConst: 3,
    rightX: 0,
    rightConst: 7,
    hint: 'Kurangi 3 di kedua sisi neraca agar hanya tersisa x di sisi kiri.',
  },
  {
    id: 'scale-2',
    label: 'Level 2',
    trueX: 5,
    leftX: 2,
    leftConst: 2,
    rightX: 1,
    rightConst: 7,
    hint: 'Kurangi x di kedua sisi, lalu kurangi 2 di kedua sisi.',
  },
  {
    id: 'scale-3',
    label: 'Level 3',
    trueX: 4,
    leftX: 3,
    leftConst: -2,
    rightX: 1,
    rightConst: 6,
    hint: 'Tambahkan 2 di kedua sisi, lalu kurangi x sehingga diperoleh 2x = 8.',
  },
  {
    id: 'scale-4',
    label: 'Level 4',
    trueX: 6,
    leftX: 4,
    leftConst: 1,
    rightX: 2,
    rightConst: 13,
    hint: 'Kurangi 2x dan kurangi 1 di kedua sisi sehingga diperoleh 2x = 12.',
  },
  {
    id: 'scale-5',
    label: 'Level 5',
    trueX: 5,
    leftX: 5,
    leftConst: -6,
    rightX: 2,
    rightConst: 9,
    hint: 'Tambahkan 6 dan kurangi 2x di kedua sisi sehingga diperoleh 3x = 15.',
  },
];

function formatAlgebraExpr(xCount: number, constVal: number): string {
  if (xCount === 0) {
    return constVal < 0 ? `−${Math.abs(constVal)}` : String(constVal);
  }
  const xPart =
    xCount === 1
      ? 'x'
      : xCount === -1
        ? '−x'
        : xCount < 0
          ? `−${Math.abs(xCount)}x`
          : `${xCount}x`;
  if (constVal === 0) return xPart;
  if (constVal > 0) return `${xPart} + ${constVal}`;
  return `${xPart} − ${Math.abs(constVal)}`;
}

function generateRandomVaultPuzzle(counter: number): VaultPuzzle {
  const kind = counter % 3;
  if (kind === 0) {
    const x = Math.floor(Math.random() * 12) + 2;
    const a = Math.floor(Math.random() * 6) + 2;
    const b = Math.floor(Math.random() * 15) + 1;
    const c = a * x + b;
    return {
      id: `rand-${counter}-${c}`,
      level: `Acak #${counter + 1} • Linear`,
      story: `Tentukan nilai x pada persamaan ${a}x + ${b} = ${c}.`,
      hint: `Kurangi ${b} di kedua sisi sehingga ${a}x = ${c - b}.`,
      answerCode: String(x),
      explanation: `Benar! ${a}(${x}) + ${b} = ${c}.`,
    };
  }
  if (kind === 1) {
    const a = Math.floor(Math.random() * 10) + 2;
    const d = Math.floor(Math.random() * 7) + 2;
    const n = Math.floor(Math.random() * 6) + 6;
    const ans = a + (n - 1) * d;
    return {
      id: `rand-${counter}-${ans}`,
      level: `Acak #${counter + 1} • Barisan`,
      story: `Pola kode: ${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, ... Tentukan suku ke-${n}!`,
      hint: `Gunakan Un = ${a} + (${n} − 1) × ${d}.`,
      answerCode: String(ans),
      explanation: `Tepat! Suku ke-${n} adalah ${a} + ${(n - 1) * d} = ${ans}.`,
    };
  }
  const x = Math.floor(Math.random() * 10) + 2;
  const c = Math.floor(Math.random() * 3) + 1;
  const diff = Math.floor(Math.random() * 4) + 2;
  const a = c + diff;
  const b = Math.floor(Math.random() * 12) + 1;
  const d = diff * x + b;
  return {
    id: `rand-${counter}-${d}`,
    level: `Acak #${counter + 1} • Dua Sisi`,
    story: `Pecahkan persamaan ${a}x + ${b} = ${c}x + ${d}. Berapakah nilai x?`,
    hint: `Kurangi ${c}x dan ${b} di kedua sisi sehingga ${diff}x = ${d - b}.`,
    answerCode: String(x),
    explanation: `Tepat! ${a}(${x}) + ${b} = ${a * x + b} dan ${c}(${x}) + ${d} = ${c * x + d}.`,
  };
}

function MatematikaSimContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams?.get('tab') === 'aljabar' ? 'aljabar' : 'arsitek';

  const [activeTab, setActiveTab] = useState<MathTab>(initialTab);
  const [hydrated, setHydrated] = useState(false);
  const [score, setScore] = useState(0);
  const [completedTags, setCompletedTags] = useState<string[]>([]);
  const [examMode, setExamMode] = useState(true);

  // STATE 1: ARSITEK & GEOMETRI
  const [archMission, setArchMission] = useState<ArchitectMission>('trapesium');

  const [trapIdx, setTrapIdx] = useState(0);
  const [trapTop, setTrapTop] = useState(TRAP_LEVELS[0].initA);
  const [trapBottom, setTrapBottom] = useState(TRAP_LEVELS[0].initB);
  const [trapHeight, setTrapHeight] = useState(TRAP_LEVELS[0].initT);
  const [trapMsg, setTrapMsg] = useState<Feedback | null>(null);
  const [trapHint, setTrapHint] = useState(false);

  const [pythIdx, setPythIdx] = useState(0);
  const [cableGuess, setCableGuess] = useState('');
  const [pythMsg, setPythMsg] = useState<Feedback | null>(null);

  const [balokIdx, setBalokIdx] = useState(0);
  const [boxP, setBoxP] = useState(BALOK_LEVELS[0].initP);
  const [boxL, setBoxL] = useState(BALOK_LEVELS[0].initL);
  const [boxT, setBoxT] = useState(BALOK_LEVELS[0].initT);
  const [boxMsg, setBoxMsg] = useState<Feedback | null>(null);
  const [boxHint, setBoxHint] = useState(false);

  // STATE 2: LABIRIN ALJABAR
  const [algebraSub, setAlgebraSub] = useState<AlgebraSubMode>('brankas');
  const [vaultMode, setVaultMode] = useState<VaultMode>('cerita');
  const [vaultIdx, setVaultIdx] = useState(0);
  const [vaultInput, setVaultInput] = useState('');
  const [vaultFeedback, setVaultFeedback] = useState<Feedback | null>(null);
  const [showVaultHint, setShowVaultHint] = useState(false);
  const [vaultFinished, setVaultFinished] = useState(false);
  const [randomCount, setRandomCount] = useState(0);
  const [randomPuzzle, setRandomPuzzle] = useState<VaultPuzzle | null>(null);

  // Timbangan Persamaan (misteri x)
  const [scaleIdx, setScaleIdx] = useState(0);
  const [leftXCount, setLeftXCount] = useState(SCALE_LEVELS[0].leftX);
  const [leftConst, setLeftConst] = useState(SCALE_LEVELS[0].leftConst);
  const [rightXCount, setRightXCount] = useState(SCALE_LEVELS[0].rightX);
  const [rightConst, setRightConst] = useState(SCALE_LEVELS[0].rightConst);
  const [scaleGuess, setScaleGuess] = useState('');
  const [scaleHint, setScaleHint] = useState(false);
  const [scaleMsg, setScaleMsg] = useState<Feedback | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          score?: number;
          completedTags?: string[];
        };
        if (typeof parsed.score === 'number') setScore(parsed.score);
        if (Array.isArray(parsed.completedTags)) setCompletedTags(parsed.completedTags);
      }
    } catch {
      // Abaikan jika penyimpanan lokal tidak tersedia
    }
    setRandomPuzzle(generateRandomVaultPuzzle(0));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ score, completedTags }));
    } catch {
      // Abaikan kegagalan simpan
    }
  }, [hydrated, score, completedTags]);

  const markDone = (tag: string, pts: number) => {
    const nextTags = completedTags.includes(tag) ? completedTags : [...completedTags, tag];
    if (!completedTags.includes(tag)) {
      setCompletedTags(nextTags);
      setScore((s) => s + pts);
    }

    const trapCleared = TRAP_LEVELS.some((l) => nextTags.includes(l.id));
    const pythCleared = PYTH_LEVELS.some((l) => nextTags.includes(l.id));
    const balokCleared = BALOK_LEVELS.some((l) => nextTags.includes(l.id));
    if (trapCleared && pythCleared && balokCleared) {
      completeRoomActivity('matematika', 'rak-bangun-ruang');
    }

    const vaultCleared = VAULT_PUZZLES.some((v) => nextTags.includes(`vault-${v.id}`));
    const scaleCleared = SCALE_LEVELS.some((s) => nextTags.includes(s.id));
    if (vaultCleared && scaleCleared) {
      completeRoomActivity('matematika', 'papan-tulis-grafik');
    }
  };

  const curTrap = TRAP_LEVELS[trapIdx];
  const curPyth = PYTH_LEVELS[pythIdx];
  const curBalok = BALOK_LEVELS[balokIdx];
  const curVault =
    vaultMode === 'cerita' ? VAULT_PUZZLES[vaultIdx] : randomPuzzle ?? VAULT_PUZZLES[0];
  const curScale = SCALE_LEVELS[scaleIdx];

  const trapArea = ((trapTop + trapBottom) / 2) * trapHeight;
  const boxVolume = boxP * boxL * boxT;

  const trapDoneCount = TRAP_LEVELS.filter((l) => completedTags.includes(l.id)).length;
  const pythDoneCount = PYTH_LEVELS.filter((l) => completedTags.includes(l.id)).length;
  const balokDoneCount = BALOK_LEVELS.filter((l) => completedTags.includes(l.id)).length;
  const vaultDoneCount = VAULT_PUZZLES.filter((v) =>
    completedTags.includes(`vault-${v.id}`)
  ).length;
  const scaleDoneCount = SCALE_LEVELS.filter((s) => completedTags.includes(s.id)).length;

  const selectTrapLevel = (idx: number) => {
    playSfx('click');
    const lv = TRAP_LEVELS[idx];
    setTrapIdx(idx);
    setTrapTop(lv.initA);
    setTrapBottom(lv.initB);
    setTrapHeight(lv.initT);
    setTrapMsg(null);
    setTrapHint(false);
  };

  const selectPythLevel = (idx: number) => {
    playSfx('click');
    setPythIdx(idx);
    setCableGuess('');
    setPythMsg(null);
  };

  const selectBalokLevel = (idx: number) => {
    playSfx('click');
    const lv = BALOK_LEVELS[idx];
    setBalokIdx(idx);
    setBoxP(lv.initP);
    setBoxL(lv.initL);
    setBoxT(lv.initT);
    setBoxMsg(null);
    setBoxHint(false);
  };

  const selectScaleLevel = (idx: number) => {
    playSfx('click');
    const lv = SCALE_LEVELS[idx];
    setScaleIdx(idx);
    setLeftXCount(lv.leftX);
    setLeftConst(lv.leftConst);
    setRightXCount(lv.rightX);
    setRightConst(lv.rightConst);
    setScaleGuess('');
    setScaleHint(false);
    setScaleMsg(null);
  };

  const leftTotal = leftXCount * curScale.trueX + leftConst;
  const rightTotal = rightXCount * curScale.trueX + rightConst;
  const isScaleBalanced = leftTotal === rightTotal;
  const tiltDeg = Math.max(-10, Math.min(10, (rightTotal - leftTotal) * 2));

  const isIsolatedLeft = leftXCount === 1 && leftConst === 0 && rightXCount === 0;
  const isIsolatedRight = rightXCount === 1 && rightConst === 0 && leftXCount === 0;
  const isSolvedByIsolation = isScaleBalanced && (isIsolatedLeft || isIsolatedRight);

  const applyToken = (pan: 'left' | 'right' | 'both', token: string) => {
    playSfx('click');
    setScaleMsg(null);
    const applyOne = (side: 'left' | 'right') => {
      if (side === 'left') {
        if (token === '+1') setLeftConst((v) => v + 1);
        if (token === '-1') setLeftConst((v) => v - 1);
        if (token === '+x') setLeftXCount((v) => v + 1);
        if (token === '-x') setLeftXCount((v) => v - 1);
      } else {
        if (token === '+1') setRightConst((v) => v + 1);
        if (token === '-1') setRightConst((v) => v - 1);
        if (token === '+x') setRightXCount((v) => v + 1);
        if (token === '-x') setRightXCount((v) => v - 1);
      }
    };
    if (pan === 'both') {
      applyOne('left');
      applyOne('right');
    } else {
      applyOne(pan);
    }
  };

  const handleCheckScale = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isSolvedByIsolation) {
      playSfx('success');
      markDone(curScale.id, 30);
      setScaleMsg({
        ok: true,
        text: `Tepat! Neraca berhasil disederhanakan menjadi x = ${curScale.trueX}.`,
      });
      return;
    }
    const parsed = Number(scaleGuess.trim());
    if (scaleGuess.trim() !== '' && Number.isFinite(parsed) && parsed === curScale.trueX) {
      playSfx('success');
      markDone(curScale.id, 30);
      setScaleMsg({
        ok: true,
        text: `Benar! Nilai misteri x adalah ${curScale.trueX}.`,
      });
    } else if (scaleGuess.trim() === '') {
      playSfx('error');
      setScaleMsg({
        ok: false,
        text: isScaleBalanced
          ? 'Neraca sudah seimbang, tetapi x belum terisolasi. Sederhanakan ke bentuk x = angka atau isi tebakan nilai x.'
          : 'Neraca belum seimbang. Lakukan operasi yang sama di kedua sisi agar tetap seimbang.',
      });
    } else {
      playSfx('error');
      setScaleMsg({
        ok: false,
        text: `Nilai x = ${scaleGuess} belum tepat. Coba sederhanakan neraca dengan tombol kedua sisi.`,
      });
    }
  };

  const handleCheckVault = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (vaultFeedback?.ok || !vaultInput.trim()) return;

    if (vaultInput.trim() === curVault.answerCode) {
      playSfx('success');
      const tag = vaultMode === 'cerita' ? `vault-${curVault.id}` : curVault.id;
      markDone(tag, vaultMode === 'cerita' ? 30 : 20);
      setVaultFeedback({ ok: true, text: curVault.explanation });
    } else {
      playSfx('error');
      setVaultFeedback({
        ok: false,
        text: 'Kode belum tepat. Periksa kembali perhitungan lalu coba lagi.',
      });
    }
  };

  const handleVaultDigit = (digit: string) => {
    playSfx('click');
    if (vaultFeedback && !vaultFeedback.ok) setVaultFeedback(null);
    setVaultInput((v) => (v + digit).slice(0, 6));
  };

  const handleNextVault = () => {
    playSfx('click');
    setVaultFeedback(null);
    setVaultInput('');
    setShowVaultHint(false);

    if (vaultMode === 'acak') {
      const nextCount = randomCount + 1;
      setRandomCount(nextCount);
      setRandomPuzzle(generateRandomVaultPuzzle(nextCount));
      return;
    }

    if (vaultIdx + 1 >= VAULT_PUZZLES.length) {
      setVaultFinished(true);
    } else {
      setVaultIdx((i) => i + 1);
    }
  };

  const handleResetAllProgress = () => {
    playSfx('click');
    setScore(0);
    setCompletedTags([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan
    }
  };

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-30 w-full bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between gap-2 border-b border-[#162766] shrink-0">
        <Link
          href="/ruang/matematika"
          onClick={() => playSfx('click')}
          aria-label="Kembali ke Ruang Matematika"
          title="Kembali ke Ruang Matematika"
          className="w-9 h-9 rounded-lg bg-red-600 hover:bg-red-700 text-white inline-flex items-center justify-center transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>

        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold tracking-tight min-w-0">
          <Ruler className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Lab Simulasi Matematika</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          
          <SoundToggleButton />
          
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-3 sm:px-5 py-4 sm:py-6 flex flex-col gap-3.5">
        {/* Ringkasan Progres — Rata Tengah */}
        <div className="flex flex-wrap items-center justify-center gap-2 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-[11px] font-bold text-slate-600 shadow-2xs">
          <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 whitespace-nowrap">
            Geometri:{' '}
            <strong className="text-[#0B1741]">
              {trapDoneCount + pythDoneCount + balokDoneCount}/
              {TRAP_LEVELS.length + PYTH_LEVELS.length + BALOK_LEVELS.length}
            </strong>
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 whitespace-nowrap">
            Brankas:{' '}
            <strong className="text-[#0B1741]">
              {vaultDoneCount}/{VAULT_PUZZLES.length}
            </strong>
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 whitespace-nowrap">
            Timbangan:{' '}
            <strong className="text-[#0B1741]">
              {scaleDoneCount}/{SCALE_LEVELS.length}
            </strong>
          </span>
          {completedTags.length > 0 && (
            <button
              type="button"
              onClick={handleResetAllProgress}
              className="px-2.5 py-1 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Skor</span>
            </button>
          )}
        </div>

        {/* Bar Navigasi Tab Utama */}
        <div className="rounded-xl bg-white border border-slate-200 p-1.5 shadow-2xs grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              setActiveTab('arsitek');
            }}
            className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2.5 py-2.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer text-center ${
              activeTab === 'arsitek'
                ? 'bg-[#081236] text-white shadow-xs'
                : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/80 hover:text-[#0B1741]'
            }`}
          >
            <span>Arsitek &amp; Geometri</span>
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                activeTab === 'arsitek'
                  ? 'bg-white/15 text-sky-200'
                  : 'bg-slate-200/80 text-slate-600'
              }`}
            >
              13 Level
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx('click');
              setActiveTab('aljabar');
            }}
            className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2.5 py-2.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer text-center ${
              activeTab === 'aljabar'
                ? 'bg-[#081236] text-white shadow-xs'
                : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/80 hover:text-[#0B1741]'
            }`}
          >
            <span>Labirin Aljabar</span>
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                activeTab === 'aljabar'
                  ? 'bg-white/15 text-amber-200'
                  : 'bg-slate-200/80 text-slate-600'
              }`}
            >
              15+ Soal
            </span>
          </button>
        </div>

        {/* =====================================================
            TAB 1: SIMULATOR ARSITEK & GEOMETRI
        ===================================================== */}
        {activeTab === 'arsitek' && (
          <div className="space-y-3.5">
            {/* Sub-materi: Grid 3 Kolom Rata 1 Baris */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {[
                {
                  id: 'trapesium' as ArchitectMission,
                  label: `Trapesium (${trapDoneCount}/${TRAP_LEVELS.length})`,
                },
                {
                  id: 'pythagoras' as ArchitectMission,
                  label: `Pythagoras (${pythDoneCount}/${PYTH_LEVELS.length})`,
                },
                {
                  id: 'balok' as ArchitectMission,
                  label: `Tangki Balok (${balokDoneCount}/${BALOK_LEVELS.length})`,
                },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setArchMission(m.id);
                  }}
                  className={`px-2 sm:px-3.5 py-2 rounded-xl text-[11px] sm:text-xs font-extrabold border transition-all cursor-pointer text-center leading-tight ${
                    archMission === m.id
                      ? 'bg-[#F59E0B] border-amber-400 text-[#0B1741] shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* MISI 1: TRAPESIUM */}
            {archMission === 'trapesium' && (
              <div className="space-y-3.5">
                <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-2xs space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                      Pilih Level
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        setExamMode((v) => !v);
                      }}
                      className={`px-3 py-1 rounded-lg text-[11px] font-extrabold border cursor-pointer transition-colors whitespace-nowrap ${
                        examMode
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-sky-50 border-sky-300 text-sky-900'
                      }`}
                    >
                      {examMode ? 'Mode Ujian' : 'Mode Latihan'}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {TRAP_LEVELS.map((lv, i) => {
                      const done = completedTags.includes(lv.id);
                      return (
                        <button
                          key={lv.id}
                          type="button"
                          onClick={() => selectTrapLevel(i)}
                          className={`px-2.5 py-2 rounded-lg text-[11px] font-extrabold border text-center cursor-pointer whitespace-nowrap transition-colors ${
                            trapIdx === i
                              ? 'bg-[#081236] border-[#081236] text-white'
                              : done
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#1554B8]'
                          }`}
                        >
                          {lv.label} ({lv.targetArea} m²)
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                  <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 flex flex-col justify-between gap-3">
                    <p className="text-xs font-extrabold text-[#0B1741] text-center lg:text-left">
                      Pratinjau Blueprint Panggung — {curTrap.label}
                    </p>
                    <svg
                      viewBox="0 0 360 220"
                      className="w-full max-w-md mx-auto bg-[#081236] rounded-xl border border-[#162766] p-2"
                    >
                      {(() => {
                        const scale = Math.min(
                          260 / Math.max(trapTop, trapBottom),
                          130 / trapHeight,
                          13
                        );
                        const topW = trapTop * scale;
                        const botW = trapBottom * scale;
                        const h = trapHeight * scale;
                        const cx = 180;
                        const baseY = 182;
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
                            <text
                              x={cx}
                              y={topY - 8}
                              textAnchor="middle"
                              fill="#BAE6FD"
                              fontSize="11"
                              fontWeight="bold"
                            >
                              Atas (a) = {trapTop} m
                            </text>
                            <text
                              x={cx}
                              y={baseY + 18}
                              textAnchor="middle"
                              fill="#BAE6FD"
                              fontSize="11"
                              fontWeight="bold"
                            >
                              Bawah (b) = {trapBottom} m
                            </text>
                            <text
                              x={cx + 8}
                              y={(topY + baseY) / 2 + 4}
                              fill="#FBBF24"
                              fontSize="11"
                              fontWeight="bold"
                            >
                              t = {trapHeight} m
                            </text>
                          </g>
                        );
                      })()}
                    </svg>
                    <div className="w-full flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-[#0B1741] text-center">
                      <span>L = ½ × (a + b) × t</span>
                      <span className="font-extrabold text-[#1554B8]">
                        {examMode && !trapMsg
                          ? `Target: ${curTrap.targetArea} m²`
                          : `Luas = ${trapArea} m² (Target: ${curTrap.targetArea} m²)`}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 flex flex-col justify-between gap-4 text-xs">
                    <div className="space-y-4">
                      <div className="text-center lg:text-left">
                        <h2 className="text-base font-extrabold text-[#0B1741]">
                          Rancang Panggung {curTrap.targetArea} m²
                        </h2>
                        <p className="text-slate-600 mt-0.5 leading-relaxed">
                          {curTrap.ruleText}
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
                            onChange={(e) => {
                              setTrapTop(Number(e.target.value));
                              setTrapMsg(null);
                            }}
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
                            onChange={(e) => {
                              setTrapBottom(Number(e.target.value));
                              setTrapMsg(null);
                            }}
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
                            max={12}
                            value={trapHeight}
                            onChange={(e) => {
                              setTrapHeight(Number(e.target.value));
                              setTrapMsg(null);
                            }}
                            className="w-full accent-amber-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          const areaOk = trapArea === curTrap.targetArea;
                          const ruleOk = curTrap.validateRule(trapTop, trapBottom, trapHeight);
                          if (areaOk && ruleOk) {
                            playSfx('success');
                            markDone(curTrap.id, 30);
                            setTrapMsg({
                              ok: true,
                              text: `Disetujui! Luas tepat ${trapArea} m² dan memenuhi seluruh syarat desain.`,
                            });
                          } else if (!areaOk) {
                            playSfx('error');
                            setTrapMsg({
                              ok: false,
                              text: `Luas saat ini ${trapArea} m², belum mencapai target ${curTrap.targetArea} m².`,
                            });
                          } else {
                            playSfx('error');
                            setTrapMsg({
                              ok: false,
                              text: `Luas sudah ${trapArea} m², tetapi syarat belum terpenuhi: ${curTrap.ruleText}`,
                            });
                          }
                        }}
                        className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold cursor-pointer"
                      >
                        Ajukan Desain Panggung
                      </button>

                      <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setTrapHint((h) => !h)}
                          className="text-[#1554B8] hover:underline font-bold cursor-pointer"
                        >
                          {trapHint ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk?'}
                        </button>
                        {trapMsg?.ok && trapIdx < TRAP_LEVELS.length - 1 && (
                          <button
                            type="button"
                            onClick={() => selectTrapLevel(trapIdx + 1)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#081236] text-white font-extrabold cursor-pointer whitespace-nowrap"
                          >
                            <span>Level Berikutnya</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {trapHint && (
                        <p className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-semibold leading-relaxed text-center lg:text-left">
                          {curTrap.hint}
                        </p>
                      )}

                      {trapMsg && (
                        <div
                          className={`p-3 rounded-xl border font-semibold leading-relaxed text-center lg:text-left ${
                            trapMsg.ok
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                              : 'bg-rose-50 border-rose-300 text-rose-900'
                          }`}
                        >
                          {trapMsg.text}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* MISI 2: PYTHAGORAS */}
            {archMission === 'pythagoras' && (
              <div className="space-y-3.5">
                <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-2xs space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                      Pilih Level
                    </span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                    {PYTH_LEVELS.map((lv, i) => {
                      const done = completedTags.includes(lv.id);
                      return (
                        <button
                          key={lv.id}
                          type="button"
                          onClick={() => selectPythLevel(i)}
                          className={`px-2.5 py-2 rounded-lg text-[11px] font-extrabold border text-center cursor-pointer whitespace-nowrap transition-colors ${
                            pythIdx === i
                              ? 'bg-[#081236] border-[#081236] text-white'
                              : done
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#1554B8]'
                          }`}
                        >
                          {lv.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                  <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 flex flex-col justify-between gap-3">
                    <p className="text-xs font-extrabold text-[#0B1741] text-center lg:text-left">
                      {curPyth.label} — {curPyth.context} (Teorema Pythagoras)
                    </p>
                    <svg
                      viewBox="0 0 360 220"
                      className="w-full max-w-md mx-auto bg-[#081236] rounded-xl border border-[#162766]"
                    >
                      {(() => {
                        const scale = Math.min(130 / curPyth.a, 210 / curPyth.b, 28);
                        const originX = 70;
                        const groundY = 185;
                        const topY = groundY - curPyth.a * scale;
                        const anchorX = originX + curPyth.b * scale;
                        const cableStroke = pythMsg
                          ? pythMsg.ok
                            ? '#34D399'
                            : '#F43F5E'
                          : '#FBBF24';
                        return (
                          <g>
                            <line
                              x1="20"
                              y1={groundY}
                              x2="340"
                              y2={groundY}
                              stroke="#475569"
                              strokeWidth="3"
                            />
                            <polyline
                              points={`${originX + 12},${groundY} ${originX + 12},${groundY - 12} ${originX},${groundY - 12}`}
                              fill="none"
                              stroke="#94A3B8"
                              strokeWidth="1.5"
                            />
                            <rect
                              x={originX - 8}
                              y={topY}
                              width="16"
                              height={curPyth.a * scale}
                              fill="#38BDF8"
                              rx="2"
                            />
                            <line
                              x1={originX}
                              y1={topY}
                              x2={anchorX}
                              y2={groundY}
                              stroke={cableStroke}
                              strokeWidth="4"
                              strokeDasharray={pythMsg ? undefined : '6 5'}
                            />
                            <circle cx={anchorX} cy={groundY} r="5" fill="#FBBF24" />
                            <text
                              x={originX - 14}
                              y={(topY + groundY) / 2}
                              textAnchor="end"
                              fill="#BAE6FD"
                              fontSize="11"
                              fontWeight="bold"
                            >
                              a = {curPyth.a} m
                            </text>
                            <text
                              x={(originX + anchorX) / 2}
                              y={groundY + 18}
                              textAnchor="middle"
                              fill="#BAE6FD"
                              fontSize="11"
                              fontWeight="bold"
                            >
                              b = {curPyth.b} m
                            </text>
                            <text
                              x={(originX + anchorX) / 2 + 12}
                              y={(topY + groundY) / 2 - 8}
                              fill={cableStroke}
                              fontSize="12"
                              fontWeight="bold"
                            >
                              c = {cableGuess.trim() ? `${cableGuess} m` : '?'}
                            </text>
                          </g>
                        );
                      })()}
                    </svg>
                    <p className="text-xs text-slate-600 text-center font-bold bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
                      Rumus: c² = a² + b² (tripel Pythagoras bilangan bulat)
                    </p>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const val = Number(cableGuess.trim());
                      if (!cableGuess.trim() || !Number.isFinite(val)) {
                        playSfx('error');
                        setPythMsg({
                          ok: false,
                          text: 'Masukkan angka panjang kabel terlebih dahulu.',
                        });
                        return;
                      }
                      if (val === curPyth.c) {
                        playSfx('success');
                        markDone(curPyth.id, 30);
                        setPythMsg({
                          ok: true,
                          text: `Kokoh! √(${curPyth.a}² + ${curPyth.b}²) = √${
                            curPyth.a * curPyth.a + curPyth.b * curPyth.b
                          } = ${curPyth.c} m.`,
                        });
                      } else {
                        playSfx('error');
                        setPythMsg({
                          ok: false,
                          text: `Kabel ${val} m terlalu ${
                            val < curPyth.c ? 'pendek (putus!)' : 'kendur (tidak kencang!)'
                          }. Hitung √(${curPyth.a}² + ${curPyth.b}²).`,
                        });
                      }
                    }}
                    className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 flex flex-col justify-between gap-4 text-xs"
                  >
                    <div className="space-y-4">
                      <h2 className="text-base font-extrabold text-[#0B1741] text-center lg:text-left">
                        Pasang Kabel Penyangga
                      </h2>

                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 font-bold text-[#0B1741] text-center lg:text-left">
                        <p>Tinggi tiang (a) = {curPyth.a} m</p>
                        <p>Jarak jangkar di tanah (b) = {curPyth.b} m</p>
                      </div>

                      <div>
                        <label className="block font-bold mb-1.5 text-[#0B1741] text-center lg:text-left">
                          Panjang kabel miring (c) dalam meter:
                        </label>
                        <input
                          type="number"
                          inputMode="numeric"
                          value={cableGuess}
                          onChange={(e) => {
                            setCableGuess(e.target.value);
                            setPythMsg(null);
                          }}
                          placeholder="Ketik jawaban..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-[#0B1741] font-mono text-base text-center lg:text-left focus:outline-none focus:border-[#1554B8]"
                        />
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold cursor-pointer"
                      >
                        Uji Kekuatan Kabel
                      </button>

                      {pythMsg && (
                        <div
                          className={`p-3 rounded-xl border font-semibold leading-relaxed text-center lg:text-left ${
                            pythMsg.ok
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                              : 'bg-rose-50 border-rose-300 text-rose-900'
                          }`}
                        >
                          {pythMsg.text}
                        </div>
                      )}

                      {pythMsg?.ok && pythIdx < PYTH_LEVELS.length - 1 && (
                        <button
                          type="button"
                          onClick={() => selectPythLevel(pythIdx + 1)}
                          className="w-full py-2 rounded-xl bg-[#081236] text-white font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <span>Level Berikutnya</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* MISI 3: VOLUME BALOK */}
            {archMission === 'balok' && (
              <div className="space-y-3.5">
                <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-2xs space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                      Pilih Level
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        setExamMode((v) => !v);
                      }}
                      className={`px-3 py-1 rounded-lg text-[11px] font-extrabold border cursor-pointer transition-colors whitespace-nowrap ${
                        examMode
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-sky-50 border-sky-300 text-sky-900'
                      }`}
                    >
                      {examMode ? 'Mode Ujian' : 'Mode Latihan'}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {BALOK_LEVELS.map((lv, i) => {
                      const done = completedTags.includes(lv.id);
                      return (
                        <button
                          key={lv.id}
                          type="button"
                          onClick={() => selectBalokLevel(i)}
                          className={`px-2.5 py-2 rounded-lg text-[11px] font-extrabold border text-center cursor-pointer whitespace-nowrap transition-colors ${
                            balokIdx === i
                              ? 'bg-[#081236] border-[#081236] text-white'
                              : done
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#1554B8]'
                          }`}
                        >
                          {lv.label} ({lv.targetVolume} m³)
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                  <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 flex flex-col justify-between gap-3">
                    <p className="text-xs font-extrabold text-[#0B1741] text-center lg:text-left">
                      Visualisasi Tangki Air Balok 3D — {curBalok.label}
                    </p>
                    <svg
                      viewBox="0 0 360 220"
                      className="w-full max-w-md mx-auto bg-[#081236] rounded-xl border border-[#162766]"
                    >
                      {(() => {
                        const w = boxP * 11;
                        const h = boxT * 11;
                        const dx = boxL * 7;
                        const dy = boxL * 4;
                        const x = 95;
                        const y = 185 - h;
                        return (
                          <g>
                            <rect
                              x={x}
                              y={y}
                              width={w}
                              height={h}
                              fill="rgba(21,84,184,0.55)"
                              stroke="#38BDF8"
                              strokeWidth="2.5"
                            />
                            <polygon
                              points={`${x},${y} ${x + dx},${y - dy} ${x + w + dx},${y - dy} ${x + w},${y}`}
                              fill="rgba(56,189,248,0.38)"
                              stroke="#38BDF8"
                              strokeWidth="2.5"
                            />
                            <polygon
                              points={`${x + w},${y} ${x + w + dx},${y - dy} ${x + w + dx},${y + h - dy} ${x + w},${y + h}`}
                              fill="rgba(15,23,42,0.55)"
                              stroke="#38BDF8"
                              strokeWidth="2.5"
                            />
                            <text
                              x={x + w / 2}
                              y={y + h + 18}
                              textAnchor="middle"
                              fill="#BAE6FD"
                              fontSize="11"
                              fontWeight="bold"
                            >
                              p = {boxP} m
                            </text>
                            <text
                              x={x - 10}
                              y={y + h / 2 + 4}
                              textAnchor="end"
                              fill="#FBBF24"
                              fontSize="11"
                              fontWeight="bold"
                            >
                              t = {boxT} m
                            </text>
                            <text
                              x={x + w + dx / 2 + 8}
                              y={y + h - dy / 2 + 12}
                              fill="#7DD3FC"
                              fontSize="11"
                              fontWeight="bold"
                            >
                              l = {boxL} m
                            </text>
                          </g>
                        );
                      })()}
                    </svg>
                    <div className="w-full flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-[#0B1741] text-center">
                      <span>V = p × l × t</span>
                      <span className="font-extrabold text-[#1554B8]">
                        {examMode && !boxMsg
                          ? `Target: ${curBalok.targetVolume} m³`
                          : `Volume = ${boxVolume} m³ (Target: ${curBalok.targetVolume} m³)`}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 flex flex-col justify-between gap-4 text-xs">
                    <div className="space-y-4">
                      <div className="text-center lg:text-left">
                        <h2 className="text-base font-extrabold text-[#0B1741]">
                          Tangki Kapasitas {curBalok.targetVolume} m³
                        </h2>
                        <p className="text-slate-600 mt-0.5 leading-relaxed">
                          {curBalok.ruleText}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between font-bold mb-1">
                            <span>Panjang (p)</span>
                            <span className="text-[#1554B8]">{boxP} m</span>
                          </div>
                          <input
                            type="range"
                            min={2}
                            max={12}
                            value={boxP}
                            onChange={(e) => {
                              setBoxP(Number(e.target.value));
                              setBoxMsg(null);
                            }}
                            className="w-full accent-[#1554B8]"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between font-bold mb-1">
                            <span>Lebar (l)</span>
                            <span className="text-[#1554B8]">{boxL} m</span>
                          </div>
                          <input
                            type="range"
                            min={2}
                            max={10}
                            value={boxL}
                            onChange={(e) => {
                              setBoxL(Number(e.target.value));
                              setBoxMsg(null);
                            }}
                            className="w-full accent-[#1554B8]"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between font-bold mb-1">
                            <span>Tinggi (t)</span>
                            <span className="text-amber-600">{boxT} m</span>
                          </div>
                          <input
                            type="range"
                            min={2}
                            max={10}
                            value={boxT}
                            onChange={(e) => {
                              setBoxT(Number(e.target.value));
                              setBoxMsg(null);
                            }}
                            className="w-full accent-amber-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          const volOk = boxVolume === curBalok.targetVolume;
                          const ruleOk = curBalok.validateRule(boxP, boxL, boxT);
                          if (volOk && ruleOk) {
                            playSfx('success');
                            markDone(curBalok.id, 30);
                            setBoxMsg({
                              ok: true,
                              text: `Sempurna! Volume tepat ${boxVolume} m³ dan memenuhi semua syarat teknis.`,
                            });
                          } else if (!volOk) {
                            playSfx('error');
                            setBoxMsg({
                              ok: false,
                              text: `Volume saat ini ${boxVolume} m³, belum mencapai target ${curBalok.targetVolume} m³.`,
                            });
                          } else {
                            playSfx('error');
                            setBoxMsg({
                              ok: false,
                              text: `Volume sudah ${boxVolume} m³, tetapi syarat belum terpenuhi: ${curBalok.ruleText}`,
                            });
                          }
                        }}
                        className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold cursor-pointer"
                      >
                        Verifikasi Volume Tangki
                      </button>

                      <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setBoxHint((h) => !h)}
                          className="text-[#1554B8] hover:underline font-bold cursor-pointer"
                        >
                          {boxHint ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk?'}
                        </button>
                        {boxMsg?.ok && balokIdx < BALOK_LEVELS.length - 1 && (
                          <button
                            type="button"
                            onClick={() => selectBalokLevel(balokIdx + 1)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#081236] text-white font-extrabold cursor-pointer whitespace-nowrap"
                          >
                            <span>Level Berikutnya</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {boxHint && (
                        <p className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-semibold leading-relaxed text-center lg:text-left">
                          {curBalok.hint}
                        </p>
                      )}

                      {boxMsg && (
                        <div
                          className={`p-3 rounded-xl border font-semibold leading-relaxed text-center lg:text-left ${
                            boxMsg.ok
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                              : 'bg-rose-50 border-rose-300 text-rose-900'
                          }`}
                        >
                          {boxMsg.text}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =====================================================
            TAB 2: GAME LABIRIN ALJABAR
        ===================================================== */}
        {activeTab === 'aljabar' && (
          <div className="space-y-3.5">
            {/* Sub-materi Aljabar: Grid 2 Kolom Rata */}
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  setAlgebraSub('brankas');
                }}
                className={`px-2.5 sm:px-3.5 py-2 rounded-xl text-[11px] sm:text-xs font-extrabold border text-center leading-tight cursor-pointer transition-all ${
                  algebraSub === 'brankas'
                    ? 'bg-[#F59E0B] border-amber-400 text-[#0B1741] shadow-2xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Brankas Escape Room ({vaultDoneCount}/{VAULT_PUZZLES.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  setAlgebraSub('timbangan');
                }}
                className={`px-2.5 sm:px-3.5 py-2 rounded-xl text-[11px] sm:text-xs font-extrabold border text-center leading-tight cursor-pointer transition-all ${
                  algebraSub === 'timbangan'
                    ? 'bg-[#F59E0B] border-amber-400 text-[#0B1741] shadow-2xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Timbangan Misteri x ({scaleDoneCount}/{SCALE_LEVELS.length})
              </button>
            </div>

            {algebraSub === 'brankas' ? (
              <div className="space-y-3.5">
                {/* Mode Cerita vs Acak */}
                <div className="grid grid-cols-2 gap-1.5 sm:max-w-md sm:mx-auto">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setVaultMode('cerita');
                      setVaultFeedback(null);
                      setVaultInput('');
                    }}
                    className={`px-3 py-2 rounded-lg text-[11px] font-extrabold border text-center cursor-pointer whitespace-nowrap transition-colors ${
                      vaultMode === 'cerita'
                        ? 'bg-[#081236] border-[#081236] text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-[#1554B8]'
                    }`}
                  >
                    Misi Cerita (10 Pintu)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setVaultMode('acak');
                      setVaultFinished(false);
                      setVaultFeedback(null);
                      setVaultInput('');
                      setRandomPuzzle(generateRandomVaultPuzzle(randomCount));
                    }}
                    className={`px-3 py-2 rounded-lg text-[11px] font-extrabold border text-center cursor-pointer whitespace-nowrap transition-colors ${
                      vaultMode === 'acak'
                        ? 'bg-[#081236] border-[#081236] text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-[#1554B8]'
                    }`}
                  >
                    Brankas Acak (Tanpa Batas)
                  </button>
                </div>

                {vaultMode === 'cerita' && vaultFinished ? (
                  <div className="bg-white rounded-2xl border border-emerald-300 shadow-xs p-6 sm:p-8 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#1DB954] flex items-center justify-center mx-auto">
                      <Trophy className="w-9 h-9" />
                    </div>
                    <h2 className="text-xl font-black text-[#0B1741]">
                      Semua 10 Pintu Brankas Terbuka
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
                      Seluruh rangkaian misi cerita Labirin Aljabar selesai. Lanjutkan ke mode{' '}
                      <strong>Brankas Acak</strong> untuk soal tanpa batas.
                    </p>
                    <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          playSfx('click');
                          setVaultFinished(false);
                          setVaultIdx(0);
                          setVaultInput('');
                          setVaultFeedback(null);
                        }}
                        className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-extrabold text-slate-800 cursor-pointer"
                      >
                        Ulangi dari Pintu 1
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playSfx('click');
                          setVaultFinished(false);
                          setVaultMode('acak');
                          setRandomPuzzle(generateRandomVaultPuzzle(randomCount + 1));
                          setRandomCount((c) => c + 1);
                        }}
                        className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                      >
                        Coba Brankas Acak
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                    {/* Panel Soal — Tinggi Seimbang dengan Keypad */}
                    <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between gap-4">
                      <div className="space-y-3.5">
                        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
                          <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#081236] text-white whitespace-nowrap">
                            {curVault.level}
                          </span>
                          {vaultMode === 'cerita' && (
                            <span className="text-xs font-bold text-slate-500 whitespace-nowrap">
                              Ruang {vaultIdx + 1} / {VAULT_PUZZLES.length}
                            </span>
                          )}
                        </div>

                        <p className="text-sm font-bold text-[#0B1741] leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200 text-center sm:text-left">
                          {curVault.story}
                        </p>

                        {vaultMode === 'cerita' && (
                          <div className="flex flex-wrap items-center justify-center gap-1.5">
                            {VAULT_PUZZLES.map((p, i) => {
                              const solved = completedTags.includes(`vault-${p.id}`);
                              return (
                                <button
                                  key={p.id}
                                  type="button"
                                  onClick={() => {
                                    playSfx('click');
                                    setVaultIdx(i);
                                    setVaultFeedback(null);
                                    setVaultInput('');
                                    setShowVaultHint(false);
                                  }}
                                  className={`w-7.5 h-7.5 rounded-lg text-[11px] font-black border cursor-pointer transition-colors ${
                                    vaultIdx === i
                                      ? 'bg-[#081236] border-[#081236] text-white'
                                      : solved
                                        ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                                        : 'bg-white border-slate-200 text-slate-600 hover:border-[#1554B8]'
                                  }`}
                                >
                                  {i + 1}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2.5">
                        <div className="flex justify-center sm:justify-start">
                          <button
                            type="button"
                            onClick={() => setShowVaultHint((h) => !h)}
                            className="text-xs text-[#1554B8] hover:underline font-bold cursor-pointer"
                          >
                            {showVaultHint ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk?'}
                          </button>
                        </div>

                        {showVaultHint && (
                          <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 p-3 rounded-xl font-semibold leading-relaxed text-center sm:text-left">
                            {curVault.hint}
                          </p>
                        )}

                        {vaultFeedback && (
                          <div
                            className={`p-3 rounded-xl border text-xs font-bold leading-relaxed flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left ${
                              vaultFeedback.ok
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                : 'bg-rose-50 border-rose-300 text-rose-900'
                            }`}
                          >
                            <span>{vaultFeedback.text}</span>
                            {vaultFeedback.ok && (
                              <button
                                type="button"
                                onClick={handleNextVault}
                                className="px-3.5 py-1.5 rounded-lg bg-[#081236] text-white font-extrabold shrink-0 cursor-pointer whitespace-nowrap"
                              >
                                {vaultMode === 'acak'
                                  ? 'Soal Berikutnya →'
                                  : vaultIdx + 1 >= VAULT_PUZZLES.length
                                    ? 'Lihat Hasil Akhir'
                                    : 'Pintu Berikutnya →'}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Visual Brankas + Keypad Ringkas */}
                    <form
                      onSubmit={handleCheckVault}
                      className="lg:col-span-5 bg-[#081236] border border-[#162766] rounded-2xl p-4 sm:p-5 text-white flex flex-col justify-between gap-3 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider uppercase text-sky-300">
                          {vaultFeedback?.ok ? (
                            <Unlock className="w-4 h-4 text-[#1DB954]" />
                          ) : (
                            <Lock className="w-4 h-4 text-amber-400" />
                          )}
                          <span>
                            {vaultFeedback?.ok ? 'Kunci Terbuka' : 'Panel Kunci Digital'}
                          </span>
                        </div>
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            vaultFeedback?.ok ? 'bg-[#1DB954]' : 'bg-amber-400'
                          }`}
                        />
                      </div>

                      <input
                        type="text"
                        inputMode="numeric"
                        value={vaultInput}
                        onChange={(e) => {
                          if (vaultFeedback && !vaultFeedback.ok) setVaultFeedback(null);
                          setVaultInput(e.target.value.replace(/\D/g, '').slice(0, 6));
                        }}
                        placeholder="----"
                        aria-label="Kode brankas"
                        className="w-full h-12 px-4 rounded-xl bg-[#04091D] border border-[#223C94] text-center font-mono text-2xl tracking-[0.35em] text-emerald-300 placeholder:text-slate-600 focus:outline-none focus:border-[#1DB954]"
                      />

                      <div className="grid grid-cols-3 gap-2">
                        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                          <button
                            key={digit}
                            type="button"
                            onClick={() => handleVaultDigit(digit)}
                            className="h-10 rounded-xl bg-[#11225E] hover:bg-[#1D358C] text-white font-mono text-sm font-extrabold transition-colors cursor-pointer"
                          >
                            {digit}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            playSfx('click');
                            if (vaultFeedback && !vaultFeedback.ok) setVaultFeedback(null);
                            setVaultInput('');
                          }}
                          className="h-10 rounded-xl bg-slate-700 hover:bg-slate-600 text-xs font-extrabold cursor-pointer"
                        >
                          C
                        </button>
                        <button
                          type="button"
                          onClick={() => handleVaultDigit('0')}
                          className="h-10 rounded-xl bg-[#11225E] hover:bg-[#1D358C] text-white font-mono text-sm font-extrabold cursor-pointer"
                        >
                          0
                        </button>
                        <button
                          type="button"
                          aria-label="Hapus digit"
                          onClick={() => {
                            playSfx('click');
                            if (vaultFeedback && !vaultFeedback.ok) setVaultFeedback(null);
                            setVaultInput((v) => v.slice(0, -1));
                          }}
                          className="h-10 rounded-xl bg-slate-700 hover:bg-slate-600 flex items-center justify-center cursor-pointer"
                        >
                          <Delete className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        type="submit"
                        disabled={Boolean(vaultFeedback?.ok)}
                        className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        {vaultFeedback?.ok ? (
                          <Unlock className="w-4 h-4" />
                        ) : (
                          <Lock className="w-4 h-4" />
                        )}
                        <span>Buka Brankas</span>
                      </button>
                    </form>
                  </div>
                )}
              </div>
            ) : (
              /* MODE B: TIMBANGAN MISTERI x — Lebar Seragam max-w-4xl */
              <div className="space-y-3.5">
                <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-2xs space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                      Pilih Level
                    </span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                    {SCALE_LEVELS.map((lv, i) => {
                      const done = completedTags.includes(lv.id);
                      return (
                        <button
                          key={lv.id}
                          type="button"
                          onClick={() => selectScaleLevel(i)}
                          className={`px-2.5 py-2 rounded-lg text-[11px] font-extrabold border text-center cursor-pointer whitespace-nowrap transition-colors ${
                            scaleIdx === i
                              ? 'bg-[#081236] border-[#081236] text-white'
                              : done
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#1554B8]'
                          }`}
                        >
                          {lv.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 space-y-4">
                  {/* Kepala Kartu */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
                    <div className="space-y-0.5">
                      <h2 className="text-base font-extrabold text-[#0B1741]">
                        Timbangan Persamaan — Cari Nilai Misteri x
                      </h2>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Nilai <strong>x</strong> dirahasiakan. Terapkan operasi yang sama pada
                        kedua sisi hingga tersisa <strong>x = angka</strong>.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectScaleLevel(scaleIdx)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Level</span>
                    </button>
                  </div>

                  {/* Dua Kelompok Kontrol Sejajar & Ringkas */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="flex flex-col items-center justify-center gap-2 bg-sky-50 px-3 py-2.5 rounded-xl border border-sky-200">
                      <span className="text-[11px] font-extrabold text-sky-950">
                        Operasi Kedua Sisi Sekaligus
                      </span>
                      <div className="flex flex-wrap items-center justify-center gap-1.5">
                        {['+x', '-x', '+1', '-1'].map((tok) => (
                          <button
                            key={tok}
                            type="button"
                            onClick={() => applyToken('both', tok)}
                            className="px-3 py-1 rounded-lg bg-[#081236] hover:bg-[#1554B8] text-white font-mono text-xs font-extrabold cursor-pointer transition-colors"
                          >
                            {tok}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center gap-2 bg-slate-50 px-3 py-2.5 rounded-xl border border-slate-200">
                      <span className="text-[11px] font-extrabold text-slate-600">
                        Seret Token ke Satu Sisi
                      </span>
                      <div className="flex flex-wrap items-center justify-center gap-1.5">
                        {['+x', '-x', '+1', '-1'].map((tok) => (
                          <div
                            key={tok}
                            draggable
                            onDragStart={(e) => e.dataTransfer.setData('text/plain', tok)}
                            className="px-3 py-1 rounded-lg bg-[#1554B8] hover:bg-blue-700 text-white font-mono text-xs font-extrabold cursor-grab active:cursor-grabbing select-none"
                          >
                            {tok}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Visual Timbangan */}
                  <div className="py-4 px-2.5 sm:px-5 rounded-xl bg-[#081236] border border-[#162766] space-y-2.5 text-white overflow-hidden">
                    <div
                      className="grid grid-cols-2 gap-2.5 sm:gap-6 transition-transform duration-300"
                      style={{ transform: `rotate(${tiltDeg}deg)` }}
                    >
                      {/* Piringan Kiri */}
                      <div
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          const tok = e.dataTransfer.getData('text/plain');
                          if (tok) applyToken('left', tok);
                        }}
                        className={`px-2 py-3.5 sm:p-4 rounded-xl border-2 border-dashed text-center flex flex-col items-center justify-center gap-2 transition-colors ${
                          isScaleBalanced
                            ? 'bg-emerald-950/50 border-emerald-400'
                            : 'bg-[#081236] border-sky-400/60'
                        }`}
                      >
                        <p className="text-[10px] sm:text-[11px] font-bold text-sky-300 uppercase tracking-wider">
                          Sisi Kiri
                        </p>
                        <p className="text-lg sm:text-2xl font-mono font-extrabold text-white whitespace-nowrap">
                          {formatAlgebraExpr(leftXCount, leftConst)}
                        </p>
                        <div className="flex flex-wrap justify-center gap-1">
                          {['+x', '-x', '+1', '-1'].map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => applyToken('left', t)}
                              className="px-2 py-0.5 rounded bg-[#11225E] hover:bg-[#1554B8] text-[10px] font-mono font-bold cursor-pointer"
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
                          if (tok) applyToken('right', tok);
                        }}
                        className={`px-2 py-3.5 sm:p-4 rounded-xl border-2 border-dashed text-center flex flex-col items-center justify-center gap-2 transition-colors ${
                          isScaleBalanced
                            ? 'bg-emerald-950/50 border-emerald-400'
                            : 'bg-[#081236] border-amber-400/60'
                        }`}
                      >
                        <p className="text-[10px] sm:text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                          Sisi Kanan
                        </p>
                        <p className="text-lg sm:text-2xl font-mono font-extrabold text-white whitespace-nowrap">
                          {formatAlgebraExpr(rightXCount, rightConst)}
                        </p>
                        <div className="flex flex-wrap justify-center gap-1">
                          {['+x', '-x', '+1', '-1'].map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => applyToken('right', t)}
                              className="px-2 py-0.5 rounded bg-[#11225E] hover:bg-[#1554B8] text-[10px] font-mono font-bold cursor-pointer"
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-1.5 pt-0.5">
                      <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[12px] border-b-slate-400" />
                      <span
                        className={`px-3 py-0.5 rounded-full text-[11px] font-extrabold ${
                          isScaleBalanced
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {isScaleBalanced
                          ? 'Status Neraca: Seimbang'
                          : 'Status Neraca: Berat Sebelah'}
                      </span>
                    </div>
                  </div>

                  {/* Form Verifikasi */}
                  <form
                    onSubmit={handleCheckScale}
                    className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5"
                  >
                    <div className="flex items-center justify-center gap-2 flex-1">
                      <label className="text-xs font-extrabold text-[#0B1741] shrink-0 whitespace-nowrap">
                        Nilai x =
                      </label>
                      <input
                        type="number"
                        inputMode="numeric"
                        value={scaleGuess}
                        onChange={(e) => {
                          setScaleGuess(e.target.value);
                          setScaleMsg(null);
                        }}
                        placeholder="Isi nilai x (atau isolasi x)"
                        className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 font-mono text-sm text-center sm:text-left text-[#0B1741] focus:outline-none focus:border-[#1554B8]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Periksa Jawaban</span>
                    </button>
                  </form>

                  <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setScaleHint((h) => !h)}
                      className="text-[#1554B8] hover:underline font-bold cursor-pointer"
                    >
                      {scaleHint ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk?'}
                    </button>
                    {scaleMsg?.ok && scaleIdx < SCALE_LEVELS.length - 1 && (
                      <button
                        type="button"
                        onClick={() => selectScaleLevel(scaleIdx + 1)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#081236] text-white font-extrabold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                      >
                        <span>Level Berikutnya</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {scaleHint && (
                    <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 p-3 rounded-xl font-semibold text-center sm:text-left">
                      {curScale.hint}
                    </p>
                  )}

                  {scaleMsg && (
                    <div
                      className={`p-3.5 rounded-xl border text-xs font-bold leading-relaxed text-center sm:text-left ${
                        scaleMsg.ok
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : 'bg-rose-50 border-rose-300 text-rose-900'
                      }`}
                    >
                      {scaleMsg.text}
                    </div>
                  )}
                </div>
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