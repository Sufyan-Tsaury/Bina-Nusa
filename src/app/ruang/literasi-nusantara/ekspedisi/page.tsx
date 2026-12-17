'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Compass,
  MapPin,
  CheckCircle2,
  Award,
  Sparkles,
  BookOpen,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { completeRoomActivity } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

interface ExpeditionNode {
  id: string;
  regionName: string;
  islandLabel: string;
  top: string;
  left: string;
  imageSrc: string;
  fieldNote: string;
  missionType: 'MATCHING' | 'RIDDLE';
  // Matching challenge (Senjata, Alat Musik, Rumah Adat)
  matchingTask?: {
    prompt: string;
    weaponOptions: string[];
    correctWeapon: string;
    musicOptions: string[];
    correctMusic: string;
    houseOptions: string[];
    correctHouse: string;
    explanation: string;
  };
  // Riddle / History & Custom challenge
  riddleTask?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

const EXPEDITION_NODES: ExpeditionNode[] = [
  {
    id: 'jawa-barat',
    regionName: 'Jawa Barat (Tatar Sunda)',
    islandLabel: 'Jawa',
    top: '68%',
    left: '31%',
    imageSrc: '/images/nusantara/jawa-madura.webp',
    fieldNote:
      'Masyarakat Sunda dikenal dengan filosofi "Silih Asah, Silih Asih, Silih Asuh" serta warisan musik bambu yang diakui UNESCO.',
    missionType: 'MATCHING',
    matchingTask: {
      prompt: 'Cocokkan 3 identitas budaya asli Jawa Barat berikut dengan tepat:',
      weaponOptions: ['Kujang', 'Rencong', 'Mandau'],
      correctWeapon: 'Kujang',
      musicOptions: ['Angklung', 'Sasando', 'Tifa'],
      correctMusic: 'Angklung',
      houseOptions: ['Imah Jolopong', 'Rumah Gadang', 'Honai'],
      correctHouse: 'Imah Jolopong',
      explanation:
        'Tepat! Kujang adalah senjata khas Pajajaran/Sunda, Angklung adalah alat musik bambu Jawa Barat, dan Imah Jolopong adalah rumah adat Sunda.',
    },
  },
  {
    id: 'sumatra',
    regionName: 'Aceh & Sumatra Barat',
    islandLabel: 'Sumatra',
    top: '44%',
    left: '17%',
    imageSrc: '/images/nusantara/sumatra.webp',
    fieldNote:
      'Wilayah barat Nusantara merupakan jalur rempah bersejarah dengan tradisi sastra Melayu dan arsitektur atap bergonjong.',
    missionType: 'MATCHING',
    matchingTask: {
      prompt: 'Cocokkan warisan budaya dari wilayah Sumatra berikut:',
      weaponOptions: ['Rencong', 'Keris', 'Badik'],
      correctWeapon: 'Rencong',
      musicOptions: ['Talempong', 'Gamelan', 'Kolintang'],
      correctMusic: 'Talempong',
      houseOptions: ['Rumah Gadang', 'Tongkonan', 'Joglo'],
      correctHouse: 'Rumah Gadang',
      explanation:
        'Benar! Rencong adalah senjata tradisional Aceh, Talempong merupakan alat musik pukul Minangkabau, dan Rumah Gadang terkenal dengan atap bagonjong.',
    },
  },
  {
    id: 'kalimantan',
    regionName: 'Kalimantan Timur (Kutai & Dayak)',
    islandLabel: 'Kalimantan',
    top: '42%',
    left: '44%',
    imageSrc: '/images/nusantara/kalimantan.webp',
    fieldNote:
      'Di tepi Sungai Mahakam berdiri Kerajaan Kutai Martadipura, kerajaan tertua di Indonesia yang meninggalkan Prasasti Yupa.',
    missionType: 'RIDDLE',
    riddleTask: {
      question:
        'Teka-teki Sejarah: Peneliti menemukan 7 tugu batu bertulis aksara Pallawa dan bahasa Sanskerta dari abad ke-4 Masehi di Kalimantan Timur. Apa nama peninggalan tersebut?',
      options: ['Prasasti Yupa', 'Prasasti Kedukan Bukit', 'Prasasti Ciaruteun', 'Kitab Negarakertagama'],
      correctIndex: 0,
      explanation:
        'Tepat! Prasasti Yupa peninggalan Raja Mulawarman di Kutai adalah bukti tertulis tertua dimulainya zaman sejarah di Indonesia.',
    },
  },
  {
    id: 'toraja',
    regionName: 'Tana Toraja (Sulawesi Selatan)',
    islandLabel: 'Sulawesi',
    top: '48%',
    left: '58%',
    imageSrc: '/images/nusantara/sulawesi.webp',
    fieldNote:
      'Masyarakat Toraja memiliki ikatan kekerabatan kuat dengan rumah adat Tongkonan beratap melengkung seperti perahu.',
    missionType: 'RIDDLE',
    riddleTask: {
      question:
        'Teka-teki Adat Istiadat: Upacara penghormatan terakhir bagi leluhur di Tana Toraja yang melibatkan seluruh keluarga besar dan gotong royong adat disebut...',
      options: ['Rambu Solo’', 'Ngaben', 'Sekaten', 'Kasada'],
      correctIndex: 0,
      explanation:
        'Benar! Rambu Solo’ adalah upacara pemakaman adat Toraja yang sarat nilai penghormatan keluarga dan solidaritas sosial.',
    },
  },
  {
    id: 'bali-nusra',
    regionName: 'Bali & Nusa Tenggara',
    islandLabel: 'Bali & Nusra',
    top: '72%',
    left: '49%',
    imageSrc: '/images/nusantara/bali-nusa-tenggara.webp',
    fieldNote:
      'Kearifan lokal Tri Hita Karana di Bali melahirkan sistem pengairan sawah terpadu yang diakui sebagai Warisan Budaya Dunia UNESCO.',
    missionType: 'MATCHING',
    matchingTask: {
      prompt: 'Cocokkan ciri khas budaya Bali & Nusa Tenggara Timur (NTT):',
      weaponOptions: ['Keris Bali', 'Mandau', 'Parang Salawaku'],
      correctWeapon: 'Keris Bali',
      musicOptions: ['Sasando (NTT)', 'Angklung', 'Talempong'],
      correctMusic: 'Sasando (NTT)',
      houseOptions: ['Gapura Candi Bentar', 'Tongkonan', 'Rumah Lamin'],
      correctHouse: 'Gapura Candi Bentar',
      explanation:
        'Mantap! Sasando adalah alat musik petik dari daun lontar khas Rote (NTT), sedangkan arsitektur Bali identik dengan Gapura Candi Bentar.',
    },
  },
  {
    id: 'papua',
    regionName: 'Papua & Kepulauan Maluku',
    islandLabel: 'Papua',
    top: '51%',
    left: '82%',
    imageSrc: '/images/nusantara/maluku-papua.webp',
    fieldNote:
      'Papua menyimpan kekayaan lebih dari 400 bahasa daerah, alat musik Tifa, rumah adat Honai, dan tradisi konservasi Sasi.',
    missionType: 'RIDDLE',
    riddleTask: {
      question:
        'Teka-teki Adat & Sejarah: Tradisi masyarakat pegunungan tengah Papua untuk memasak bersama di dalam lubang tanah berisi batu panas sebagai simbol persaudaraan disebut...',
      options: ['Tradisi Bakar Batu (Barapen)', 'Tradisi Subak', 'Tradisi Lompat Batu', 'Tradisi Tabuik'],
      correctIndex: 0,
      explanation:
        'Tepat! Bakar Batu (Barapen) adalah tradisi sakral masyarakat Papua untuk merayakan syukur, perdamaian, dan kebersamaan suku.',
    },
  },
];

export default function EkspedisiNusantaraPage() {
  const [activeNodeId, setActiveNodeId] = useState<string>('jawa-barat');
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [score, setScore] = useState<number>(0);

  // State Matching
  const [pickWeapon, setPickWeapon] = useState<string>('');
  const [pickMusic, setPickMusic] = useState<string>('');
  const [pickHouse, setPickHouse] = useState<string>('');

  // State Riddle
  const [pickRiddle, setPickRiddle] = useState<number | null>(null);

  // Feedback
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const activeNode = EXPEDITION_NODES.find((n) => n.id === activeNodeId) || EXPEDITION_NODES[0];

  const selectNode = (nodeId: string) => {
    playSfx('click');
    setActiveNodeId(nodeId);
    setPickWeapon('');
    setPickMusic('');
    setPickHouse('');
    setPickRiddle(null);
    setFeedback(null);
  };

  const markRegionCompleted = (nodeId: string) => {
    if (!completedIds.includes(nodeId)) {
      setCompletedIds((prev) => [...prev, nodeId]);
      setScore((s) => s + 30);
    }
    completeRoomActivity('literasi-nusantara', nodeId === 'jawa-barat' ? 'jawa-madura' : nodeId);
  };

  const handleSubmitMatching = () => {
    if (!activeNode.matchingTask) return;
    const t = activeNode.matchingTask;
    if (!pickWeapon || !pickMusic || !pickHouse) {
      setFeedback({ ok: false, text: 'Lengkapi pilihan Senjata, Alat Musik, dan Rumah Adat terlebih dahulu!' });
      return;
    }

    const isAllCorrect =
      pickWeapon === t.correctWeapon &&
      pickMusic === t.correctMusic &&
      pickHouse === t.correctHouse;

    if (isAllCorrect) {
      playSfx('success');
      markRegionCompleted(activeNode.id);
      setFeedback({ ok: true, text: t.explanation });
    } else {
      playSfx('error');
      const wrongParts: string[] = [];
      if (pickWeapon !== t.correctWeapon) wrongParts.push('Senjata');
      if (pickMusic !== t.correctMusic) wrongParts.push('Alat Musik');
      if (pickHouse !== t.correctHouse) wrongParts.push('Rumah Adat');
      setFeedback({
        ok: false,
        text: `Masih kurang tepat pada bagian: ${wrongParts.join(', ')}. Coba periksa kembali catatan peneliti!`,
      });
    }
  };

  const handleSubmitRiddle = (idx: number) => {
    if (!activeNode.riddleTask) return;
    setPickRiddle(idx);
    if (idx === activeNode.riddleTask.correctIndex) {
      playSfx('success');
      markRegionCompleted(activeNode.id);
      setFeedback({ ok: true, text: activeNode.riddleTask.explanation });
    } else {
      playSfx('error');
      setFeedback({
        ok: false,
        text: 'Belum tepat! Baca kembali petunjuk catatan lapangan peneliti di atas dan coba lagi.',
      });
    }
  };

  return (
    <div className="min-h-dvh bg-[#081236] text-white flex flex-col">
      {/* Header Top Bar */}
      <header className="sticky top-0 z-30 bg-[#0B1741]/95 backdrop-blur-md border-b border-[#223C94] px-3 sm:px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/ruang/literasi-nusantara"
              onClick={() => playSfx('click')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#11225E] hover:bg-[#1554B8] text-xs font-bold border border-[#223C94] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Ruangan</span>
            </Link>
            <div>
              <h1 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>Ekspedisi Nusantara</span>
              </h1>
              <p className="text-[11px] text-sky-300 hidden sm:block">
                Peta Interaktif Penjelajah Budaya: Klik wilayah di peta untuk membuka Misi Lokal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>
                {completedIds.length} / {EXPEDITION_NODES.length} Wilayah
              </span>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-extrabold inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              <span>{score} Poin</span>
            </div>
            <SoundToggleButton variant="header" />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* KIRI: Peta Interaktif Indonesia */}
        <section className="lg:col-span-7 bg-[#0B1741] rounded-2xl border border-[#223C94] p-4 sm:p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-white">
                Peta Ekspedisi Kepulauan Indonesia
              </h2>
              <p className="text-xs text-slate-300">
                Klik pin wilayah untuk meneliti budaya dan menyelesaikan misi lokal.
              </p>
            </div>
            {completedIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  setCompletedIds([]);
                  setScore(0);
                  setFeedback(null);
                }}
                className="text-[11px] font-bold text-slate-300 hover:text-white inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>

          {/* Kanvas Peta Kepulauan SVG + Pin Interaktif */}
          <div className="relative w-full aspect-[16/10] rounded-2xl bg-gradient-to-b from-[#0A2558] to-[#071A3F] border border-[#223C94] overflow-hidden select-none">
            {/* Latar Grid Koordinat Peta */}
            <svg
              viewBox="0 0 800 480"
              className="w-full h-full opacity-90"
              aria-hidden="true"
            >
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="800" height="480" fill="url(#grid)" />

              {/* Siluet Kepulauan Indonesia yang rapi */}
              {/* Sumatra */}
              <path
                d="M75,130 L135,175 L185,250 L165,275 L110,215 L55,155 Z"
                fill="#1E6B52"
                stroke="#34D399"
                strokeWidth="2"
              />
              {/* Jawa */}
              <path
                d="M190,305 L315,318 L322,340 L195,330 Z"
                fill="#1E6B52"
                stroke="#34D399"
                strokeWidth="2"
              />
              {/* Bali & Nusra */}
              <path
                d="M340,326 L465,335 L460,352 L338,342 Z"
                fill="#1E6B52"
                stroke="#34D399"
                strokeWidth="2"
              />
              {/* Kalimantan */}
              <path
                d="M280,145 L370,130 L395,195 L360,255 L285,245 L268,185 Z"
                fill="#1E6B52"
                stroke="#34D399"
                strokeWidth="2"
              />
              {/* Sulawesi */}
              <path
                d="M445,155 L505,145 L495,195 L515,245 L475,260 L455,215 L435,235 L425,190 Z"
                fill="#1E6B52"
                stroke="#34D399"
                strokeWidth="2"
              />
              {/* Maluku */}
              <path
                d="M555,175 L585,170 L595,220 L565,235 Z"
                fill="#1E6B52"
                stroke="#34D399"
                strokeWidth="2"
              />
              {/* Papua */}
              <path
                d="M615,180 L710,195 L745,265 L695,295 L635,250 L600,220 Z"
                fill="#1E6B52"
                stroke="#34D399"
                strokeWidth="2"
              />
            </svg>

            {/* Pin Lokasi Ekspedisi */}
            {EXPEDITION_NODES.map((node) => {
              const isSelected = node.id === activeNodeId;
              const isDone = completedIds.includes(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => selectNode(node.id)}
                  style={{ top: node.top, left: node.left }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center cursor-pointer focus:outline-none"
                >
                  <span className="relative flex items-center justify-center">
                    {isSelected && (
                      <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-amber-400 opacity-75" />
                    )}
                    <span
                      className={`relative w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 ${
                        isDone
                          ? 'bg-emerald-500 text-white'
                          : isSelected
                          ? 'bg-amber-500 text-[#081236]'
                          : 'bg-[#1554B8] text-white'
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                    </span>
                  </span>
                  <span
                    className={`mt-1 px-2 py-0.5 rounded text-[10px] font-extrabold whitespace-nowrap shadow border ${
                      isSelected
                        ? 'bg-amber-400 text-[#081236] border-amber-200'
                        : 'bg-[#081236]/90 text-white border-[#223C94]'
                    }`}
                  >
                    {node.islandLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Daftar Quick-Pick Wilayah */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {EXPEDITION_NODES.map((node) => {
              const isSelected = node.id === activeNodeId;
              const isDone = completedIds.includes(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => selectNode(node.id)}
                  className={`px-3 py-2 rounded-xl text-left text-xs font-bold border transition-all flex items-center justify-between gap-1 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1554B8] border-sky-300 text-white'
                      : isDone
                      ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                      : 'bg-[#11225E] border-[#223C94] text-slate-300 hover:text-white'
                  }`}
                >
                  <span className="truncate">{node.islandLabel}</span>
                  {isDone && <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-400" />}
                </button>
              );
            })}
          </div>
        </section>

        {/* KANAN: Panel Misi Lokal Peneliti */}
        <section className="lg:col-span-5 bg-[#0B1741] rounded-2xl border border-[#223C94] p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[#162766] pb-3">
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30">
                <Sparkles className="w-3 h-3" />
                <span>{activeNode.missionType === 'MATCHING' ? 'Misi Pencocokan Budaya' : 'Teka-Teki Sejarah & Adat'}</span>
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-white mt-1.5">
                {activeNode.regionName}
              </h2>
            </div>
            <img
              src={activeNode.imageSrc}
              alt={activeNode.regionName}
              className="w-14 h-14 rounded-xl object-cover border border-[#223C94] shrink-0"
            />
          </div>

          {/* Catatan Peneliti */}
          <div className="p-3.5 rounded-xl bg-[#081236] border border-[#162766] text-xs text-sky-100 leading-relaxed flex items-start gap-2.5">
            <BookOpen className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            <p>{activeNode.fieldNote}</p>
          </div>

          {/* Mekanik 1: Pencocokan Senjata, Alat Musik, Rumah Adat */}
          {activeNode.missionType === 'MATCHING' && activeNode.matchingTask && (
            <div className="space-y-3 text-xs">
              <p className="font-bold text-slate-200">{activeNode.matchingTask.prompt}</p>

              <div className="space-y-1.5">
                <label className="block font-bold text-sky-300">1. Senjata Tradisional</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {activeNode.matchingTask.weaponOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        setPickWeapon(opt);
                      }}
                      className={`py-2 px-2 rounded-lg font-bold border transition-colors ${
                        pickWeapon === opt
                          ? 'bg-[#1554B8] border-sky-300 text-white'
                          : 'bg-[#11225E] border-[#223C94] text-slate-300 hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block font-bold text-sky-300">2. Alat Musik Tradisional</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {activeNode.matchingTask.musicOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        setPickMusic(opt);
                      }}
                      className={`py-2 px-2 rounded-lg font-bold border transition-colors ${
                        pickMusic === opt
                          ? 'bg-[#1554B8] border-sky-300 text-white'
                          : 'bg-[#11225E] border-[#223C94] text-slate-300 hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block font-bold text-sky-300">3. Rumah / Arsitektur Adat</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {activeNode.matchingTask.houseOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        setPickHouse(opt);
                      }}
                      className={`py-2 px-2 rounded-lg font-bold border transition-colors ${
                        pickHouse === opt
                          ? 'bg-[#1554B8] border-sky-300 text-white'
                          : 'bg-[#11225E] border-[#223C94] text-slate-300 hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleSubmitMatching}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold transition-colors"
              >
                Verifikasi Hasil Penelitian
              </button>
            </div>
          )}

          {/* Mekanik 2: Teka-Teki Sejarah / Adat Istiadat */}
          {activeNode.missionType === 'RIDDLE' && activeNode.riddleTask && (
            <div className="space-y-3 text-xs">
              <p className="font-bold text-slate-100 leading-relaxed">{activeNode.riddleTask.question}</p>
              <div className="space-y-2">
                {activeNode.riddleTask.options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSubmitRiddle(idx)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border font-bold transition-colors ${
                      pickRiddle === idx
                        ? idx === activeNode.riddleTask?.correctIndex
                          ? 'bg-emerald-600 border-emerald-300 text-white'
                          : 'bg-rose-600 border-rose-300 text-white'
                        : 'bg-[#11225E] border-[#223C94] text-slate-200 hover:border-sky-400'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {feedback && (
            <div
              className={`p-3.5 rounded-xl border text-xs font-semibold leading-relaxed ${
                feedback.ok
                  ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                  : 'bg-rose-950/70 border-rose-500/50 text-rose-200'
              }`}
            >
              {feedback.text}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
