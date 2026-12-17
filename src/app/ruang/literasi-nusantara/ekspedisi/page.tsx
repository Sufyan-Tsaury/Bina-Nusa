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
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col overflow-x-hidden">
      {/* Header Solid Konsisten Sains & Teknologi */}
      <header className="sticky top-0 z-30 w-full bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between gap-2 border-b border-[#162766] shrink-0">
        <Link
          href="/ruang/literasi-nusantara"
          onClick={() => playSfx('click')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-extrabold text-white transition-colors shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ruang Nusantara</span>
        </Link>

        <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight min-w-0 flex-1">
          <Compass className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Ekspedisi Nusantara</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-extrabold bg-[#11225E] text-emerald-300 border border-[#223C94]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>
              {completedIds.length}/{EXPEDITION_NODES.length} Wilayah
            </span>
          </span>
          <SoundToggleButton />
          <span className="px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-extrabold whitespace-nowrap bg-[#11225E] text-amber-300 border border-[#223C94] inline-flex items-center gap-1">
            <Award className="w-3.5 h-3.5" />
            <span>{score}</span>
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* KIRI: Peta Pulau WebP Interaktif Indonesia */}
        <section className="lg:col-span-7 bg-white rounded-xl border border-slate-300 shadow-xs p-4 sm:p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-[#0B1741]">
                Peta Ekspedisi Kepulauan Indonesia
              </h2>
              <p className="text-xs text-slate-600">
                Klik gambar pulau di bawah untuk meneliti budaya dan menyelesaikan misi lokal.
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
                className="text-[11px] font-bold text-slate-500 hover:text-[#0B1741] inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>

          {/* Grid Tombol Gambar Pulau .webp */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-[#EBF3FF] p-3.5 rounded-xl border border-sky-200/80">
            {EXPEDITION_NODES.map((node) => {
              const isSelected = node.id === activeNodeId;
              const isDone = completedIds.includes(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => selectNode(node.id)}
                  className={`group relative rounded-xl p-2.5 border text-left transition-all cursor-pointer flex flex-col items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-[#081236] text-white border-[#081236] shadow-md scale-[1.02]'
                      : isDone
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-300 hover:bg-emerald-100/70'
                      : 'bg-white text-[#0B1741] border-slate-200 hover:border-[#1554B8] hover:shadow-xs'
                  }`}
                >
                  <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-[#D9ECFF] flex items-center justify-center p-1.5">
                    <img
                      src={node.imageSrc}
                      alt={node.islandLabel}
                      draggable={false}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                  <div className="w-full flex items-center justify-between gap-1">
                    <span className="text-xs font-extrabold truncate">{node.islandLabel}</span>
                    {isDone ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    ) : (
                      <MapPin
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-amber-400' : 'text-[#1554B8]'
                        }`}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* KANAN: Panel Misi Lokal Peneliti */}
        <section className="lg:col-span-5 bg-white rounded-xl border border-slate-300 shadow-xs p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                <Sparkles className="w-3 h-3" />
                <span>{activeNode.missionType === 'MATCHING' ? 'Misi Pencocokan Budaya' : 'Teka-Teki Sejarah & Adat'}</span>
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-[#0B1741] mt-1.5">
                {activeNode.regionName}
              </h2>
            </div>
            <img
              src={activeNode.imageSrc}
              alt={activeNode.regionName}
              className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
            />
          </div>

          {/* Catatan Peneliti */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed flex items-start gap-2.5">
            <BookOpen className="w-4 h-4 text-[#1554B8] shrink-0 mt-0.5" />
            <p>{activeNode.fieldNote}</p>
          </div>

          {/* Mekanik 1: Pencocokan Senjata, Alat Musik, Rumah Adat */}
          {activeNode.missionType === 'MATCHING' && activeNode.matchingTask && (
            <div className="space-y-3 text-xs">
              <p className="font-bold text-[#0B1741]">{activeNode.matchingTask.prompt}</p>

              <div className="space-y-1.5">
                <label className="block font-bold text-[#1554B8]">1. Senjata Tradisional</label>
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
                          ? 'bg-[#081236] border-[#081236] text-white'
                          : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block font-bold text-[#1554B8]">2. Alat Musik Tradisional</label>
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
                          ? 'bg-[#081236] border-[#081236] text-white'
                          : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block font-bold text-[#1554B8]">3. Rumah / Arsitektur Adat</label>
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
                          ? 'bg-[#081236] border-[#081236] text-white'
                          : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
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
              <p className="font-bold text-[#0B1741] leading-relaxed">{activeNode.riddleTask.question}</p>
              <div className="space-y-2">
                {activeNode.riddleTask.options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSubmitRiddle(idx)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border font-bold transition-colors ${
                      pickRiddle === idx
                        ? idx === activeNode.riddleTask?.correctIndex
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-rose-600 border-rose-600 text-white'
                        : 'bg-slate-50 border-slate-200 text-[#0B1741] hover:border-[#1554B8]'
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
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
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
