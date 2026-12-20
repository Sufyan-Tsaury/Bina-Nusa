'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  Globe,
  HelpCircle,
  Lightbulb,
  Lock,
  MapPin,
  RotateCcw,
  ScrollText,
  ShieldCheck,
  Stamp,
} from 'lucide-react';
import { completeRoomActivity, getProgress } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

type MissionType =
  | 'MATCHING'
  | 'PANTUN'
  | 'DETECTIVE'
  | 'CASE_STUDY'
  | 'CURATOR';

interface MatchingItem {
  id: string;
  label: string;
  options: string[];
  correct: string;
}

interface CaseStep {
  title: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface CuratorOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

interface ExpeditionNode {
  id: string;
  storageId: string;
  regionName: string;
  islandLabel: string;
  scopeLabel: string;
  leftPct: number;
  topPct: number;
  imageSrc: string;
  fieldNote: string;
  missionType: MissionType;
  missionBadge: string;
  matchingTask?: {
    prompt: string;
    items: MatchingItem[];
    explanation: string;
  };
  pantunTask?: {
    prompt: string;
    lines: string[];
    initialOrder: number[];
    formattedLines: string[];
    explanation: string;
    heritageBonus: string;
  };
  detectiveTask?: {
    question: string;
    hints: string[];
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  caseTask?: {
    steps: CaseStep[];
    finalSummary: string;
  };
  curatorTask?: {
    prompt: string;
    requiredCount: number;
    options: CuratorOption[];
    explanation: string;
  };
}

const EXPEDITION_NODES: ExpeditionNode[] = [
  {
    id: 'sumatra',
    storageId: 'sumatra',
    regionName: 'Aceh & Sumatra Barat',
    islandLabel: 'Sumatra',
    scopeLabel: 'Bahasa & Sastra',
    leftPct: 14,
    topPct: 44,
    imageSrc: '/images/nusantara/sumatra.webp',
    fieldNote:
      'Wilayah barat Nusantara lekat dengan jalur rempah dan tradisi sastra Melayu. Pantun tradisional disusun dari 4 baris: 2 baris sampiran di awal dan 2 baris isi di akhir dengan rima berselang a-b-a-b.',
    missionType: 'PANTUN',
    missionBadge: 'Susun Pantun Nusantara',
    pantunTask: {
      prompt:
        'Susun 4 baris acak berikut menjadi pantun yang runtut dari sampiran ke isi dengan rima a-b-a-b:',
      lines: [
        'Berlayar perahu ke pulau seberang',
        'Membawa rempah harum mewangi',
        'Warisan leluhur harus dikenang',
        'Jaga bersama setiap hari',
      ],
      initialOrder: [2, 0, 3, 1],
      formattedLines: [
        'Berlayar perahu ke pulau seberang,',
        'Membawa rempah harum mewangi.',
        'Warisan leluhur harus dikenang,',
        'Jaga bersama setiap hari.',
      ],
      explanation:
        'Tepat! Baris 1–2 menjadi sampiran bertema pelayaran jalur rempah dengan akhiran -ang/-i, sedangkan baris 3–4 menjadi isi pesan pelestarian budaya dengan rima yang senada.',
      heritageBonus:
        'Catatan tambahan Sumatra: Rencong dari Aceh, Talempong dari Minangkabau, dan Rumah Gadang beratap bagonjong.',
    },
  },
  {
    id: 'jawa-barat',
    storageId: 'jawa-madura',
    regionName: 'Jawa Barat (Tatar Sunda)',
    islandLabel: 'Jawa',
    scopeLabel: 'Literasi Budaya',
    leftPct: 30,
    topPct: 73,
    imageSrc: '/images/nusantara/jawa-madura.webp',
    fieldNote:
      'Masyarakat Sunda memegang filosofi "Silih Asah, Silih Asih, Silih Asuh" dalam kehidupan bermasyarakat serta dikenal dengan warisan seni musik bambu yang mendunia.',
    missionType: 'MATCHING',
    missionBadge: 'Pencocokan Budaya',
    matchingTask: {
      prompt: 'Cocokkan 3 identitas budaya asli Jawa Barat berikut:',
      items: [
        {
          id: 'weapon',
          label: '1. Senjata Tradisional',
          options: ['Kujang', 'Rencong', 'Mandau'],
          correct: 'Kujang',
        },
        {
          id: 'music',
          label: '2. Alat Musik Tradisional',
          options: ['Angklung', 'Sasando', 'Tifa'],
          correct: 'Angklung',
        },
        {
          id: 'house',
          label: '3. Rumah Adat',
          options: ['Imah Jolopong', 'Rumah Gadang', 'Honai'],
          correct: 'Imah Jolopong',
        },
      ],
      explanation:
        'Tepat! Kujang adalah senjata khas Tatar Sunda, Angklung adalah alat musik bambu Jawa Barat yang diakui UNESCO, dan Imah Jolopong adalah rumah adat Sunda.',
    },
  },
  {
    id: 'kalimantan',
    storageId: 'kalimantan',
    regionName: 'Kalimantan Timur (Kutai)',
    islandLabel: 'Kalimantan',
    scopeLabel: 'Literasi Sejarah',
    leftPct: 43,
    topPct: 32,
    imageSrc: '/images/nusantara/kalimantan.webp',
    fieldNote:
      'Di kawasan Muara Kaman, tepi Sungai Mahakam, ditemukan bukti tertulis paling tua mengenai awal kerajaan Hindu di Nusantara. Buka petunjuk secara bertahap jika diperlukan.',
    missionType: 'DETECTIVE',
    missionBadge: 'Detektif Sejarah',
    detectiveTask: {
      question:
        'Peninggalan bersejarah apakah yang ditemukan di Muara Kaman, Kutai Kartanegara?',
      hints: [
        'Bentuknya berupa 7 tugu batu dari sekitar abad ke-4 sampai ke-5 Masehi.',
        'Tulisan pada permukaannya memakai aksara Pallawa dan bahasa Sanskerta.',
        'Mencatat silsilah Kundungga, Aswawarman, serta persembahan 20.000 ekor sapi dari Raja Mulawarman.',
      ],
      options: [
        'Prasasti Yupa',
        'Prasasti Kedukan Bukit',
        'Prasasti Ciaruteun',
        'Kitab Negarakertagama',
      ],
      correctIndex: 0,
      explanation:
        'Benar! Ketujuh Prasasti Yupa dari Muara Kaman merupakan bukti tertulis tertua Kerajaan Kutai yang kini disimpan di Museum Nasional Indonesia.',
    },
  },
  {
    id: 'toraja',
    storageId: 'toraja',
    regionName: 'Tana Toraja (Sulawesi Selatan)',
    islandLabel: 'Sulawesi',
    scopeLabel: 'Kearifan Lokal',
    leftPct: 62,
    topPct: 44,
    imageSrc: '/images/nusantara/sulawesi.webp',
    fieldNote:
      'Masyarakat Toraja membangun rumah adat Tongkonan beratap melengkung dan menjunjung tinggi solidaritas keluarga besar dalam kehidupan adatnya.',
    missionType: 'CASE_STUDY',
    missionBadge: 'Studi Kasus Adat',
    caseTask: {
      steps: [
        {
          title: 'Langkah 1/2 — Kenali Tradisi',
          prompt:
            'Upacara penghormatan terakhir bagi leluhur di Tana Toraja yang menggerakkan gotong royong seluruh keluarga besar disebut...',
          options: ['Rambu Solo’', 'Ngaben', 'Sekaten', 'Kasada'],
          correctIndex: 0,
          explanation:
            'Tepat! Rambu Solo’ sarat nilai kebersamaan, gotong royong, dan penghormatan kepada keluarga serta leluhur.',
        },
        {
          title: 'Langkah 2/2 — Sikap Peneliti Muda',
          prompt:
            'Saat datang langsung ke lokasi upacara Rambu Solo’ untuk membuat laporan budaya, sikap paling bijak yang harus diambil adalah...',
          options: [
            'Meminta izin pemangku adat sebelum merekam, berpakaian sopan, dan tidak mengganggu prosesi',
            'Maju ke tengah kerumunan tanpa izin agar mendapat sudut kamera terbaik',
            'Meminta panitia adat mempercepat acara agar sesuai jadwal konten pribadi',
            'Mengunggah video sambil merendahkan tradisi setempat sebagai hal kuno',
          ],
          correctIndex: 0,
          explanation:
            'Benar! Kearifan lokal tidak hanya tentang mengetahui nama upacara, tetapi juga menghormati etika dan tata krama masyarakat setempat.',
        },
      ],
      finalSummary:
        'Studi kasus Tana Toraja selesai. Pemahaman tradisi Rambu Solo’ dan etika menghargai komunitas lokal sudah terpenuhi.',
    },
  },
  {
    id: 'bali-nusra',
    storageId: 'bali-nusra',
    regionName: 'Bali & Nusa Tenggara',
    islandLabel: 'Bali & Nusra',
    scopeLabel: 'Naskah Kuno',
    leftPct: 53,
    topPct: 76,
    imageSrc: '/images/nusantara/bali-nusa-tenggara.webp',
    fieldNote:
      'Pohon lontar memiliki peran penting di kawasan ini: di Bali digunakan sebagai media naskah kuno beraksara tangan, sementara di Pulau Rote daun lontar dirangkai menjadi resonator bunyi alat musik.',
    missionType: 'MATCHING',
    missionBadge: 'Arsip Lontar & Budaya',
    matchingTask: {
      prompt: 'Cocokkan 3 warisan tulis, musik, dan arsitektur Bali & NTT berikut:',
      items: [
        {
          id: 'lontarTool',
          label: '1. Pisau Khusus Penulis Naskah Lontar Bali',
          options: ['Pengrupak', 'Pena Bulu', 'Pahat Besi'],
          correct: 'Pengrupak',
        },
        {
          id: 'music',
          label: '2. Alat Musik Petik Berdaun Lontar NTT',
          options: ['Sasando (NTT)', 'Angklung', 'Talempong'],
          correct: 'Sasando (NTT)',
        },
        {
          id: 'house',
          label: '3. Gerbang Arsitektur Tradisional Bali',
          options: ['Gapura Candi Bentar', 'Tongkonan', 'Rumah Lamin'],
          correct: 'Gapura Candi Bentar',
        },
      ],
      explanation:
        'Tepat! Pengrupak digunakan untuk menggores aksara pada lembaran daun lontar Bali, Sasando berasal dari Pulau Rote di NTT, dan Gapura Candi Bentar merupakan ciri khas arsitektur Bali.',
    },
  },
  {
    id: 'papua',
    storageId: 'papua',
    regionName: 'Papua & Kepulauan Maluku',
    islandLabel: 'Papua',
    scopeLabel: 'Digital Nusantara',
    leftPct: 84,
    topPct: 50,
    imageSrc: '/images/nusantara/maluku-papua.webp',
    fieldNote:
      'Kawasan Timur Indonesia kaya akan bahasa daerah, alat musik Tifa, rumah adat Honai, tradisi Bakar Batu, serta hukum adat Sasi berupa larangan panen sementara hasil laut atau hutan demi menjaga keseimbangan alam.',
    missionType: 'CURATOR',
    missionBadge: 'Kurator Digital',
    curatorTask: {
      prompt:
        'Pilih tepat 3 langkah dokumentasi digital yang akurat dan etis untuk memperkenalkan tradisi Sasi dan Bakar Batu:',
      requiredCount: 3,
      options: [
        {
          id: 'sasi-konservasi',
          text: 'Menjelaskan Sasi sebagai kesepakatan adat larangan panen sementara untuk menjaga ekosistem laut dan hutan.',
          isCorrect: true,
        },
        {
          id: 'izin-tetua',
          text: 'Mewawancarai tetua adat setempat dan mencantumkan asal lokasi serta istilah lokal secara akurat.',
          isCorrect: true,
        },
        {
          id: 'klaim-salah',
          text: 'Menyamaratakan Bakar Batu dan Sasi berasal dari satu kampung yang sama agar keterangan ringkas.',
          isCorrect: false,
        },
        {
          id: 'kamus-izin',
          text: 'Mendokumentasikan kosakata bahasa daerah asli beserta maknanya setelah memperoleh izin komunitas.',
          isCorrect: true,
        },
        {
          id: 'area-sakral',
          text: 'Membagikan lokasi dan aturan sakral yang dilarang komunitas demi meningkatkan jumlah penonton.',
          isCorrect: false,
        },
      ],
      explanation:
        'Tepat! Literasi digital Nusantara menuntut akurasi fakta, kejelasan sumber, serta penghormatan terhadap privasi adat setempat.',
    },
  },
];

export default function EkspedisiNusantaraPage() {
  const [activeNodeId, setActiveNodeId] = useState<string>(EXPEDITION_NODES[0].id);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const [matchingPicks, setMatchingPicks] = useState<Record<string, string>>({});
  const [matchingLocked, setMatchingLocked] = useState<string[]>([]);
  const [matchingWrong, setMatchingWrong] = useState<string[]>([]);

  const [pantunSlots, setPantunSlots] = useState<(number | null)[]>([
    null,
    null,
    null,
    null,
  ]);
  const [pantunLocked, setPantunLocked] = useState<number[]>([]);
  const [pantunWrong, setPantunWrong] = useState<number[]>([]);
  const [pantunSolved, setPantunSolved] = useState<boolean>(false);

  const [revealedHints, setRevealedHints] = useState<number[]>([]);
  const [detectiveWrong, setDetectiveWrong] = useState<number[]>([]);
  const [detectiveSolved, setDetectiveSolved] = useState<boolean>(false);

  const [caseStep, setCaseStep] = useState<number>(0);
  const [caseStepDone, setCaseStepDone] = useState<boolean[]>([]);
  const [caseWrong, setCaseWrong] = useState<number[]>([]);

  const [curatorSelected, setCuratorSelected] = useState<string[]>([]);
  const [curatorLocked, setCuratorLocked] = useState<string[]>([]);
  const [curatorWrong, setCuratorWrong] = useState<string[]>([]);

  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  useEffect(() => {
    const sync = () => {
      const progress = getProgress();
      const saved = progress.completedActivities['literasi-nusantara'] || [];
      const validIds = EXPEDITION_NODES.filter((n) =>
        saved.includes(n.storageId)
      ).map((n) => n.id);
      setCompletedIds(validIds);
    };
    sync();
    window.addEventListener('bina-nusa-storage', sync);
    return () => window.removeEventListener('bina-nusa-storage', sync);
  }, []);

  const activeIndex = Math.max(
    0,
    EXPEDITION_NODES.findIndex((n) => n.id === activeNodeId)
  );
  const activeNode = EXPEDITION_NODES[activeIndex];
  const isCurrentDone = completedIds.includes(activeNode.id);

  const resetMissionState = () => {
    setMatchingPicks({});
    setMatchingLocked([]);
    setMatchingWrong([]);
    setPantunSlots([null, null, null, null]);
    setPantunLocked([]);
    setPantunWrong([]);
    setPantunSolved(false);
    setRevealedHints([]);
    setDetectiveWrong([]);
    setDetectiveSolved(false);
    setCaseStep(0);
    setCaseStepDone([]);
    setCaseWrong([]);
    setCuratorSelected([]);
    setCuratorLocked([]);
    setCuratorWrong([]);
    setFeedback(null);
  };

  const selectNode = (nodeId: string) => {
    playSfx('pageFlip');
    setActiveNodeId(nodeId);
    resetMissionState();
  };

  const goToNextNode = () => {
    const nextIdx = (activeIndex + 1) % EXPEDITION_NODES.length;
    selectNode(EXPEDITION_NODES[nextIdx].id);
  };

  const markRegionCompleted = (node: ExpeditionNode) => {
    setCompletedIds((prev) =>
      prev.includes(node.id) ? prev : [...prev, node.id]
    );
    completeRoomActivity('literasi-nusantara', node.storageId);
  };

  const handlePickMatching = (itemId: string, option: string) => {
    if (matchingLocked.includes(itemId)) return;
    playSfx('click');
    setMatchingPicks((prev) => ({ ...prev, [itemId]: option }));
    setMatchingWrong((prev) => prev.filter((id) => id !== itemId));
  };

  const handleSubmitMatching = () => {
    if (!activeNode.matchingTask) return;
    const { items, explanation } = activeNode.matchingTask;
    const hasEmpty = items.some((item) => !matchingPicks[item.id]);
    if (hasEmpty) {
      playSfx('error');
      setFeedback({
        ok: false,
        text: 'Lengkapi seluruh pilihan terlebih dahulu sebelum melakukan verifikasi.',
      });
      return;
    }

    const newlyLocked: string[] = [];
    const wrongIds: string[] = [];
    items.forEach((item) => {
      if (matchingPicks[item.id] === item.correct) {
        newlyLocked.push(item.id);
      } else {
        wrongIds.push(item.id);
      }
    });

    setMatchingLocked(newlyLocked);
    setMatchingWrong(wrongIds);

    if (wrongIds.length === 0) {
      playSfx('success');
      markRegionCompleted(activeNode);
      setFeedback({ ok: true, text: explanation });
    } else {
      playSfx('error');
      setFeedback({
        ok: false,
        text: `${newlyLocked.length}/${items.length} pilihan sudah tepat dan dikunci hijau. Perbaiki bagian yang bertanda merah.`,
      });
    }
  };

  const handleAddPantunLine = (lineIdx: number) => {
    if (pantunSolved) return;
    const emptyIdx = pantunSlots.findIndex((val) => val === null);
    if (emptyIdx === -1) return;
    playSfx('click');
    setPantunSlots((prev) => {
      const next = [...prev];
      next[emptyIdx] = lineIdx;
      return next;
    });
    setPantunWrong((prev) => prev.filter((idx) => idx !== emptyIdx));
  };

  const handleRemovePantunSlot = (slotIdx: number) => {
    if (pantunSolved || pantunLocked.includes(slotIdx)) return;
    if (pantunSlots[slotIdx] === null) return;
    playSfx('click');
    setPantunSlots((prev) => {
      const next = [...prev];
      next[slotIdx] = null;
      return next;
    });
    setPantunWrong((prev) => prev.filter((idx) => idx !== slotIdx));
  };

  const handleSubmitPantun = () => {
    if (!activeNode.pantunTask) return;
    if (pantunSlots.some((val) => val === null)) {
      playSfx('error');
      setFeedback({
        ok: false,
        text: 'Lengkapi seluruh 4 baris pantun terlebih dahulu.',
      });
      return;
    }

    const locked: number[] = [];
    const wrong: number[] = [];
    pantunSlots.forEach((lineIdx, slotIdx) => {
      if (lineIdx === slotIdx) {
        locked.push(slotIdx);
      } else {
        wrong.push(slotIdx);
      }
    });

    setPantunLocked(locked);
    setPantunWrong(wrong);

    if (wrong.length === 0) {
      playSfx('success');
      setPantunSolved(true);
      markRegionCompleted(activeNode);
      setFeedback({ ok: true, text: activeNode.pantunTask.explanation });
    } else {
      playSfx('error');
      setFeedback({
        ok: false,
        text: `${locked.length}/4 baris sudah tepat dan dikunci hijau. Ketuk baris bertanda merah untuk menukar posisinya.`,
      });
    }
  };

  const handleRevealHint = (idx: number) => {
    if (revealedHints.includes(idx) || detectiveSolved) return;
    playSfx('click');
    setRevealedHints((prev) => [...prev, idx]);
  };

  const handleAnswerDetective = (idx: number) => {
    if (!activeNode.detectiveTask || detectiveSolved) return;
    if (idx === activeNode.detectiveTask.correctIndex) {
      playSfx('success');
      setDetectiveSolved(true);
      markRegionCompleted(activeNode);
      setFeedback({ ok: true, text: activeNode.detectiveTask.explanation });
    } else {
      playSfx('error');
      setDetectiveWrong((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
      setFeedback({
        ok: false,
        text: 'Belum tepat. Buka salah satu petunjuk arsip di atas untuk membantu analisis.',
      });
    }
  };

  const handleAnswerCase = (idx: number) => {
    if (!activeNode.caseTask) return;
    const stepData = activeNode.caseTask.steps[caseStep];
    if (caseStepDone[caseStep]) return;

    if (idx === stepData.correctIndex) {
      playSfx('success');
      setCaseStepDone((prev) => {
        const next = [...prev];
        next[caseStep] = true;
        return next;
      });
      setCaseWrong([]);

      if (caseStep === activeNode.caseTask.steps.length - 1) {
        markRegionCompleted(activeNode);
        setFeedback({
          ok: true,
          text: `${stepData.explanation} ${activeNode.caseTask.finalSummary}`,
        });
      } else {
        setFeedback({ ok: true, text: stepData.explanation });
      }
    } else {
      playSfx('error');
      setCaseWrong((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
      setFeedback({
        ok: false,
        text: 'Belum tepat. Pertimbangkan kembali nilai kebersamaan dan etika adat pada catatan peneliti.',
      });
    }
  };

  const handleToggleCurator = (optId: string) => {
    if (curatorLocked.includes(optId)) return;
    playSfx('click');
    setCuratorWrong((prev) => prev.filter((id) => id !== optId));
    setCuratorSelected((prev) => {
      if (prev.includes(optId)) {
        return prev.filter((id) => id !== optId);
      }
      const limit = activeNode.curatorTask?.requiredCount ?? 3;
      if (prev.length >= limit) {
        setFeedback({
          ok: false,
          text: `Maksimal ${limit} kartu dapat dipilih. Lepas salah satu pilihan terlebih dahulu untuk menggantinya.`,
        });
        return prev;
      }
      return [...prev, optId];
    });
  };

  const handleSubmitCurator = () => {
    if (!activeNode.curatorTask) return;
    const { requiredCount, options, explanation } = activeNode.curatorTask;
    if (curatorSelected.length !== requiredCount) {
      playSfx('error');
      setFeedback({
        ok: false,
        text: `Pilih tepat ${requiredCount} tindakan sebelum menerbitkan kurasi.`,
      });
      return;
    }

    const locked: string[] = [];
    const wrong: string[] = [];
    curatorSelected.forEach((id) => {
      const opt = options.find((o) => o.id === id);
      if (opt?.isCorrect) locked.push(id);
      else wrong.push(id);
    });

    setCuratorLocked(locked);
    setCuratorWrong(wrong);

    if (wrong.length === 0 && locked.length === requiredCount) {
      playSfx('success');
      markRegionCompleted(activeNode);
      setFeedback({ ok: true, text: explanation });
    } else {
      playSfx('error');
      setFeedback({
        ok: false,
        text: `${locked.length}/${requiredCount} kartu sudah tepat dan dikunci hijau. Lepas kartu merah lalu ganti dengan pilihan yang lebih etis.`,
      });
    }
  };

  const allCompleted = completedIds.length === EXPEDITION_NODES.length;

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col overflow-x-hidden">
      <header className="sticky top-0 z-30 w-full bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between gap-2 border-b border-[#162766] shrink-0">
        <Link
          href="/ruang/literasi-nusantara"
          onClick={() => playSfx('click')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-extrabold text-white transition-colors shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Ruang Nusantara</span>
          <span className="sm:hidden">Kembali</span>
        </Link>

        <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight min-w-0 flex-1">
          <Compass className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Ekspedisi Nusantara</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-extrabold bg-[#11225E] text-emerald-300 border border-[#223C94] whitespace-nowrap">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>
              {completedIds.length}/{EXPEDITION_NODES.length} Stempel
            </span>
          </span>
          <SoundToggleButton />
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-[#0B1741]">
                Peta Rute Ekspedisi Nusantara
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Setiap pulau mewakili 1 ruang lingkup literasi. Klik pulau pada peta atau stempel paspor di bawah.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                resetMissionState();
              }}
              className="text-[11px] font-bold text-slate-500 hover:text-[#0B1741] inline-flex items-center gap-1 shrink-0 cursor-pointer"
              title="Ulangi jawaban misi pulau aktif"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Ulangi Misi</span>
            </button>
          </div>

          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-sky-200 bg-[#DCEEFF] select-none">
            <svg
              viewBox="0 0 160 100"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="mapGrid"
                  width="16"
                  height="16"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 16 0 L 0 0 0 16"
                    fill="none"
                    stroke="#93C5FD"
                    strokeWidth="0.25"
                    strokeOpacity="0.45"
                  />
                </pattern>
              </defs>
              <rect width="160" height="100" fill="url(#mapGrid)" />

              <g opacity="0.32" transform="translate(142, 16)">
                <circle r="7.5" fill="none" stroke="#0B1741" strokeWidth="0.6" />
                <polygon points="0,-6 1.5,-1 0,0 -1.5,-1" fill="#0B1741" />
                <polygon points="0,6 1.5,1 0,0 -1.5,1" fill="#64748B" />
                <text
                  y="-9"
                  textAnchor="middle"
                  fontSize="4"
                  fontWeight="bold"
                  fill="#0B1741"
                >
                  U
                </text>
              </g>

              {EXPEDITION_NODES.slice(0, -1).map((node, idx) => {
                const next = EXPEDITION_NODES[idx + 1];
                const x1 = node.leftPct * 1.6;
                const y1 = node.topPct;
                const x2 = next.leftPct * 1.6;
                const y2 = next.topPct;
                const segmentDone =
                  completedIds.includes(node.id) &&
                  completedIds.includes(next.id);
                return (
                  <line
                    key={`${node.id}-${next.id}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={segmentDone ? '#10B981' : '#1554B8'}
                    strokeWidth={segmentDone ? '1.3' : '0.9'}
                    strokeDasharray={segmentDone ? 'none' : '2.4 2.2'}
                    strokeOpacity={segmentDone ? '0.95' : '0.6'}
                  />
                );
              })}
            </svg>

            {EXPEDITION_NODES.map((node, idx) => {
              const isSelected = node.id === activeNodeId;
              const isDone = completedIds.includes(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => selectNode(node.id)}
                  style={{ left: `${node.leftPct}%`, top: `${node.topPct}%` }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-0.5 cursor-pointer transition-transform duration-200 focus:outline-none ${
                    isSelected ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                  }`}
                >
                  <div
                    className={`relative w-12 h-10 sm:w-20 sm:h-14 rounded-xl p-1 border-2 shadow-sm transition-all flex items-center justify-center ${
                      isSelected
                        ? 'bg-[#081236] border-amber-400 shadow-lg ring-2 ring-amber-300/60'
                        : isDone
                        ? 'bg-emerald-50 border-emerald-500'
                        : 'bg-white/95 border-[#1554B8]/40 group-hover:border-[#1554B8]'
                    }`}
                  >
                    <img
                      src={node.imageSrc}
                      alt={node.islandLabel}
                      draggable={false}
                      className="w-full h-full object-contain"
                    />
                    <span
                      className={`absolute -top-2 -left-2 w-4 h-4 sm:w-5 sm:h-5 rounded-full text-[9px] sm:text-[10px] font-black flex items-center justify-center border ${
                        isDone
                          ? 'bg-emerald-600 text-white border-white'
                          : isSelected
                          ? 'bg-amber-400 text-[#081236] border-[#081236]'
                          : 'bg-[#081236] text-white border-white'
                      }`}
                    >
                      {isDone ? (
                        <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                      ) : (
                        idx + 1
                      )}
                    </span>
                  </div>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[9px] sm:text-[10px] font-extrabold whitespace-nowrap shadow-xs ${
                      isSelected
                        ? 'bg-[#081236] text-amber-300'
                        : isDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white/95 text-[#0B1741] border border-slate-200'
                    }`}
                  >
                    {node.islandLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B1741] inline-flex items-center gap-1.5">
                <Stamp className="w-3.5 h-3.5 text-[#1554B8]" />
                <span>Paspor Stempel Nusantara</span>
              </p>
              <span className="text-[11px] font-bold text-slate-600">
                {completedIds.length}/{EXPEDITION_NODES.length} terkumpul
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {EXPEDITION_NODES.map((node, idx) => {
                const isSelected = node.id === activeNodeId;
                const isDone = completedIds.includes(node.id);
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => selectNode(node.id)}
                    className={`p-2 rounded-lg border text-left transition-all cursor-pointer flex items-center gap-2 ${
                      isSelected
                        ? 'bg-[#081236] border-[#081236] text-white'
                        : isDone
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-[#1554B8]'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-md text-[10px] font-black flex items-center justify-center shrink-0 ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : isSelected
                          ? 'bg-amber-400 text-[#081236]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        idx + 1
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold truncate">
                        {node.islandLabel}
                      </p>
                      <p
                        className={`text-[9px] truncate ${
                          isSelected
                            ? 'text-sky-200'
                            : isDone
                            ? 'text-emerald-700'
                            : 'text-slate-500'
                        }`}
                      >
                        {node.scopeLabel}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {allCompleted && (
            <div className="rounded-xl bg-emerald-50 border-2 border-emerald-400 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-xs font-black text-emerald-900 uppercase tracking-wide inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>Paspor Nusantara Lengkap</span>
                </p>
                <p className="text-xs text-emerald-800">
                  Keenam ruang lingkup telah selesai dijelajahi.
                </p>
              </div>
              <Link
                href="/ruang/literasi-nusantara/materi"
                onClick={() => playSfx('click')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Buka Materi Lengkap</span>
              </Link>
            </div>
          )}
        </section>

        <section className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                  <MissionIcon type={activeNode.missionType} />
                  <span>{activeNode.missionBadge}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-900">
                  <MapPin className="w-2.5 h-2.5" />
                  {activeNode.scopeLabel}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#0B1741]">
                {activeNode.regionName}
              </h2>
              {isCurrentDone && (
                <p className="text-[11px] font-bold text-emerald-700 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Stempel wilayah ini sudah tersimpan dan tetap dapat diulang.</span>
                </p>
              )}
            </div>
            <div className="w-14 h-14 rounded-xl bg-[#EBF3FF] border border-sky-200 p-1.5 shrink-0 flex items-center justify-center">
              <img
                src={activeNode.imageSrc}
                alt={activeNode.regionName}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed flex items-start gap-2.5">
            <BookOpen className="w-4 h-4 text-[#1554B8] shrink-0 mt-0.5" />
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#1554B8] mb-0.5">
                Arsip Peneliti
              </p>
              <p>{activeNode.fieldNote}</p>
            </div>
          </div>

          {activeNode.missionType === 'MATCHING' && activeNode.matchingTask && (
            <div className="space-y-3 text-xs">
              <p className="font-bold text-[#0B1741]">
                {activeNode.matchingTask.prompt}
              </p>
              {activeNode.matchingTask.items.map((item) => {
                const isLocked = matchingLocked.includes(item.id);
                const isWrong = matchingWrong.includes(item.id);
                return (
                  <div key={item.id} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        className={`font-bold ${
                          isLocked
                            ? 'text-emerald-700'
                            : isWrong
                            ? 'text-rose-700'
                            : 'text-[#1554B8]'
                        }`}
                      >
                        {item.label}
                      </label>
                      {isLocked && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-700">
                          <Lock className="w-3 h-3" /> Terkunci Benar
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {item.options.map((opt) => {
                        const selected = matchingPicks[item.id] === opt;
                        let style =
                          'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200';
                        if (isLocked && selected) {
                          style =
                            'bg-emerald-600 border-emerald-600 text-white cursor-default';
                        } else if (isLocked) {
                          style =
                            'bg-slate-50 border-slate-200 text-slate-400 cursor-default';
                        } else if (isWrong && selected) {
                          style = 'bg-rose-600 border-rose-600 text-white';
                        } else if (selected) {
                          style = 'bg-[#081236] border-[#081236] text-white';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={isLocked}
                            onClick={() => handlePickMatching(item.id, opt)}
                            className={`py-2 px-2 rounded-lg font-bold border transition-colors cursor-pointer ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={handleSubmitMatching}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold transition-colors cursor-pointer"
              >
                Verifikasi Hasil Penelitian
              </button>
            </div>
          )}

          {activeNode.missionType === 'PANTUN' && activeNode.pantunTask && (
            <div className="space-y-3 text-xs">
              <p className="font-bold text-[#0B1741]">
                {activeNode.pantunTask.prompt}
              </p>

              <div className="space-y-1.5">
                {[0, 1, 2, 3].map((slotIdx) => {
                  const placedLineIdx = pantunSlots[slotIdx];
                  const isLocked = pantunLocked.includes(slotIdx);
                  const isWrong = pantunWrong.includes(slotIdx);
                  const roleLabel = slotIdx < 2 ? 'Sampiran' : 'Isi';
                  let slotStyle =
                    'bg-slate-50 border-dashed border-slate-300 text-slate-400';
                  if (placedLineIdx !== null) {
                    if (isLocked) {
                      slotStyle =
                        'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                    } else if (isWrong) {
                      slotStyle =
                        'bg-rose-50 border-rose-500 text-rose-900 font-bold';
                    } else {
                      slotStyle =
                        'bg-sky-50 border-[#1554B8] text-[#0B1741] font-bold hover:bg-sky-100';
                    }
                  }
                  return (
                    <button
                      key={slotIdx}
                      type="button"
                      onClick={() => handleRemovePantunSlot(slotIdx)}
                      disabled={placedLineIdx === null || isLocked}
                      className={`w-full px-3 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors ${
                        placedLineIdx !== null && !isLocked
                          ? 'cursor-pointer'
                          : 'cursor-default'
                      } ${slotStyle}`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="px-1.5 py-0.5 rounded bg-white/80 border border-slate-200 text-[9px] font-black uppercase text-slate-600 shrink-0">
                          {slotIdx + 1} · {roleLabel}
                        </span>
                        <span className="truncate">
                          {placedLineIdx !== null
                            ? pantunSolved
                              ? activeNode.pantunTask?.formattedLines[
                                  placedLineIdx
                                ]
                              : activeNode.pantunTask?.lines[placedLineIdx]
                            : 'Ketuk potongan baris di bawah'}
                        </span>
                      </span>
                      {isLocked && (
                        <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {!pantunSolved && (
                <div className="space-y-1.5 pt-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                    Potongan Baris Tersedia
                  </p>
                  <div className="space-y-1.5">
                    {activeNode.pantunTask.initialOrder
                      .filter((idx) => !pantunSlots.includes(idx))
                      .map((lineIdx) => (
                        <button
                          key={lineIdx}
                          type="button"
                          onClick={() => handleAddPantunLine(lineIdx)}
                          className="w-full text-left px-3 py-2 rounded-xl bg-white border border-slate-300 hover:border-[#081236] hover:bg-slate-50 font-semibold text-[#0B1741] transition-colors cursor-pointer"
                        >
                          {activeNode.pantunTask?.lines[lineIdx]}
                        </button>
                      ))}
                  </div>
                </div>
              )}

              {!pantunSolved ? (
                <button
                  type="button"
                  onClick={handleSubmitPantun}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold transition-colors cursor-pointer"
                >
                  Periksa Susunan Pantun
                </button>
              ) : (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-[11px] font-semibold">
                  {activeNode.pantunTask.heritageBonus}
                </div>
              )}
            </div>
          )}

          {activeNode.missionType === 'DETECTIVE' && activeNode.detectiveTask && (
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <p className="font-bold text-[#0B1741]">Petunjuk Investigasi</p>
                <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 font-extrabold text-[10px]">
                  {revealedHints.length}/{activeNode.detectiveTask.hints.length}{' '}
                  petunjuk dibuka
                </span>
              </div>

              <div className="space-y-1.5">
                {activeNode.detectiveTask.hints.map((hint, idx) => {
                  const open = revealedHints.includes(idx);
                  return open ? (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-2"
                    >
                      <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>Petunjuk {idx + 1}:</strong> {hint}
                      </span>
                    </div>
                  ) : (
                    <button
                      key={idx}
                      type="button"
                      disabled={detectiveSolved}
                      onClick={() => handleRevealHint(idx)}
                      className="w-full p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-bold flex items-center justify-between transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-default"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-slate-500" />
                        <span>Buka Petunjuk {idx + 1}</span>
                      </span>
                      <span className="text-[10px] font-bold text-slate-500">
                        Ketuk
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="font-bold text-[#0B1741] pt-1">
                {activeNode.detectiveTask.question}
              </p>

              <div className="space-y-2">
                {activeNode.detectiveTask.options.map((opt, idx) => {
                  const isCorrect =
                    idx === activeNode.detectiveTask?.correctIndex;
                  const isWrong = detectiveWrong.includes(idx);
                  let style =
                    'bg-slate-50 border-slate-200 text-[#0B1741] hover:border-[#1554B8]';
                  if (detectiveSolved && isCorrect) {
                    style = 'bg-emerald-600 border-emerald-600 text-white';
                  } else if (isWrong) {
                    style =
                      'bg-rose-50 border-rose-300 text-rose-800 line-through opacity-80';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={detectiveSolved || isWrong}
                      onClick={() => handleAnswerDetective(idx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border font-bold transition-colors cursor-pointer disabled:cursor-default ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeNode.missionType === 'CASE_STUDY' && activeNode.caseTask && (
            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-1.5">
                {activeNode.caseTask.steps.map((s, idx) => (
                  <span
                    key={s.title}
                    className={`flex-1 py-1 text-center rounded-lg text-[10px] font-extrabold border ${
                      caseStepDone[idx]
                        ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                        : idx === caseStep
                        ? 'bg-[#081236] border-[#081236] text-white'
                        : 'bg-slate-100 border-slate-200 text-slate-500'
                    }`}
                  >
                    Langkah {idx + 1}
                  </span>
                ))}
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-extrabold text-[#1554B8]">
                  {activeNode.caseTask.steps[caseStep].title}
                </p>
                <p className="font-bold text-[#0B1741] leading-relaxed">
                  {activeNode.caseTask.steps[caseStep].prompt}
                </p>

                <div className="space-y-2">
                  {activeNode.caseTask.steps[caseStep].options.map((opt, idx) => {
                    const stepCompleted = Boolean(caseStepDone[caseStep]);
                    const isCorrect =
                      idx === activeNode.caseTask?.steps[caseStep].correctIndex;
                    const isWrong = caseWrong.includes(idx);
                    let style =
                      'bg-slate-50 border-slate-200 text-[#0B1741] hover:border-[#1554B8]';
                    if (stepCompleted && isCorrect) {
                      style = 'bg-emerald-600 border-emerald-600 text-white';
                    } else if (isWrong) {
                      style = 'bg-rose-50 border-rose-300 text-rose-800';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={stepCompleted}
                        onClick={() => handleAnswerCase(idx)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border font-bold leading-snug transition-colors cursor-pointer disabled:cursor-default ${style}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {caseStepDone[0] &&
                caseStep === 0 &&
                activeNode.caseTask.steps.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setCaseStep(1);
                      setCaseWrong([]);
                      setFeedback(null);
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#081236] hover:bg-[#11225E] text-white font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Lanjut ke Langkah 2</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
            </div>
          )}

          {activeNode.missionType === 'CURATOR' && activeNode.curatorTask && (
            <div className="space-y-3 text-xs">
              <div className="flex items-start justify-between gap-2">
                <p className="font-bold text-[#0B1741] leading-relaxed">
                  {activeNode.curatorTask.prompt}
                </p>
                <span className="shrink-0 px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 font-extrabold text-[10px]">
                  {curatorSelected.length}/{activeNode.curatorTask.requiredCount}
                </span>
              </div>

              <div className="space-y-2">
                {activeNode.curatorTask.options.map((opt) => {
                  const selected = curatorSelected.includes(opt.id);
                  const locked = curatorLocked.includes(opt.id);
                  const wrong = curatorWrong.includes(opt.id);
                  let style =
                    'bg-slate-50 border-slate-200 text-slate-800 hover:border-[#1554B8]';
                  if (locked) {
                    style =
                      'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold cursor-default';
                  } else if (wrong) {
                    style = 'bg-rose-50 border-rose-500 text-rose-900 font-bold';
                  } else if (selected) {
                    style =
                      'bg-sky-50 border-[#081236] text-[#0B1741] font-bold';
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={locked}
                      onClick={() => handleToggleCurator(opt.id)}
                      className={`w-full text-left p-3 rounded-xl border leading-snug flex items-start gap-2.5 transition-colors cursor-pointer ${style}`}
                    >
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 border ${
                          locked
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : wrong
                            ? 'bg-rose-600 border-rose-600 text-white'
                            : selected
                            ? 'bg-[#081236] border-[#081236] text-white'
                            : 'bg-white border-slate-300'
                        }`}
                      >
                        {(selected || locked) && <Check className="w-3 h-3" />}
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleSubmitCurator}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold transition-colors cursor-pointer"
              >
                Terbitkan Kurasi Digital
              </button>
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

          {isCurrentDone && (
            <button
              type="button"
              onClick={goToNextNode}
              className="w-full py-2.5 rounded-xl bg-[#081236] hover:bg-[#11225E] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>
                Lanjut ke{' '}
                {
                  EXPEDITION_NODES[(activeIndex + 1) % EXPEDITION_NODES.length]
                    .islandLabel
                }
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </section>
      </main>
    </div>
  );
}

function MissionIcon({ type }: { type: MissionType }) {
  switch (type) {
    case 'PANTUN':
      return <ScrollText className="w-3 h-3" />;
    case 'DETECTIVE':
      return <HelpCircle className="w-3 h-3" />;
    case 'CASE_STUDY':
      return <BookOpen className="w-3 h-3" />;
    case 'CURATOR':
      return <Globe className="w-3 h-3" />;
    default:
      return <MapPin className="w-3 h-3" />;
  }
}