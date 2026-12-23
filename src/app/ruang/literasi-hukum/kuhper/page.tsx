'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Gavel,
  BookOpen,
  Award,
  CheckCircle2,
  XCircle,
  ChevronRight,
  RotateCcw,
  Trophy,
  Scale,
  Search,
  MessageSquare,
} from 'lucide-react';
import { completeRoomActivity } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';
import CourtroomStage, { CourtPhase, CourtSpeaker } from '@/components/CourtroomStage';

interface CivilEvidenceItem {
  id: string;
  title: string;
  detail: string;
  isValid: boolean;
  elementTag: string;
}

interface KuhperCase {
  id: string;
  title: string;
  category: string;
  scenario: string;
  evidences: CivilEvidenceItem[];
  plaintiffStatement: string;
  defendantStatement: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  reference: string;
}

const STORAGE_KEY = 'bina-nusa-hukum-kuhper-v1';

const KUHPER_CASES: KuhperCase[] = [
  {
    id: 'kuhper-1',
    title: 'Kasus 1: Ingkar Janji Pesanan Seragam',
    category: 'Hukum Perikatan • Wanprestasi',
    scenario:
      'Panitia acara sekolah telah membayar uang muka kepada konveksi sesuai kontrak tertulis agar 100 seragam selesai tanggal 10. Namun hingga hari acara, seragam tidak dikirim tanpa alasan sah.',
    evidences: [
      {
        id: 'c1-1',
        title: 'Surat Kontrak Kerja Sama',
        detail: 'Ditandatangani kedua pihak dengan tenggat pengiriman jelas pada tanggal 10.',
        isValid: true,
        elementTag: 'Perjanjian Sah',
      },
      {
        id: 'c1-2',
        title: 'Kuitansi Pembayaran DP 50%',
        detail: 'Bukti panitia telah memenuhi kewajiban pembayaran uang muka tepat waktu.',
        isValid: true,
        elementTag: 'Bukti Prestasi Penggugat',
      },
      {
        id: 'c1-3',
        title: 'Brosur Warna Kain',
        detail: 'Katalog warna promosi yang tidak memuat kesepakatan tenggat waktu.',
        isValid: false,
        elementTag: 'Tidak Relevan',
      },
    ],
    plaintiffStatement:
      'Yang Mulia, kami sudah membayar DP sesuai kontrak tertulis, tetapi pihak konveksi gagal menyerahkan barang hingga tenggat lewat.',
    defendantStatement:
      'Kami mengakui keterlambatan produksi, Yang Mulia. Kami sempat mendahulukan pesanan lain yang nilainya lebih besar.',
    question: 'Dalam Hukum Perdata (KUHPerdata), pelanggaran perjanjian seperti ini disebut?',
    options: [
      'Wanprestasi (ingkar janji terhadap isi kontrak)',
      'Tindak pidana pencurian dengan pemberatan',
      'Pelanggaran lalu lintas jalan raya',
      'Sengketa batas wilayah negara',
    ],
    correctIndex: 0,
    explanation:
      'Wanprestasi terjadi ketika salah satu pihak tidak melaksanakan kewajiban yang telah disepakati dalam perjanjian yang sah, sehingga wajib mengganti kerugian atau memenuhi prestasi.',
    reference: 'Prinsip Wanprestasi & Ganti Rugi dalam KUHPerdata (Pasal 1243)',
  },
  {
    id: 'kuhper-2',
    title: 'Kasus 2: Kerusakan Pagar Akibat Kelalaian',
    category: 'Perbuatan Melawan Hukum (PMH)',
    scenario:
      'Saat memundurkan mobil dengan ceroboh sambil bermain ponsel, Andi menabrak pagar rumah tetangganya hingga roboh dan menimbulkan kerugian biaya perbaikan.',
    evidences: [
      {
        id: 'c2-1',
        title: 'Foto Kerusakan & Nota Bengkel Las',
        detail: 'Rincian kerusakan pagar dan estimasi biaya perbaikan sebesar Rp2.500.000.',
        isValid: true,
        elementTag: 'Bukti Kerugian Nyata',
      },
      {
        id: 'c2-2',
        title: 'Kesaksian Tetangga Sekitar',
        detail: 'Menyaksikan mobil tergugat menabrak pagar karena lalai tidak melihat spion.',
        isValid: true,
        elementTag: 'Unsur Kelalaian',
      },
      {
        id: 'c2-3',
        title: 'Struk Belanja Bulanan',
        detail: 'Nota belanja rumah tangga yang tidak berhubungan dengan kejadian.',
        isValid: false,
        elementTag: 'Tidak Relevan',
      },
    ],
    plaintiffStatement:
      'Akibat kelalaian tergugat saat berkendara, pagar rumah saya rusak berat. Saya menuntut penggantian biaya perbaikan yang wajar.',
    defendantStatement:
      'Saya memang tidak sengaja menabraknya, Yang Mulia. Karena tidak ada niat jahat, apakah saya tetap harus mengganti rugi?',
    question: 'Bagaimana prinsip KUHPerdata memandang kerugian akibat kelalaian tersebut?',
    options: [
      'Tergugat dibebaskan karena tidak ada surat perjanjian sebelumnya',
      'Termasuk Perbuatan Melawan Hukum (PMH), pihak yang lalai tetap wajib mengganti kerugian',
      'Tetangga yang harus memperbaiki pagarnya sendiri',
      'Masuk kategori sengketa hak cipta',
    ],
    correctIndex: 1,
    explanation:
      'Setiap perbuatan melawan hukum (termasuk kelalaian/kurang hati-hati) yang menimbulkan kerugian bagi orang lain mewajibkan pelaku mengganti kerugian tersebut.',
    reference: 'Prinsip Perbuatan Melawan Hukum dalam KUHPerdata (Pasal 1365)',
  },
  {
    id: 'kuhper-3',
    title: 'Kasus 3: Sengketa Sewa-Menyewa Kos',
    category: 'Hukum Perjanjian • Sewa-Menyewa',
    scenario:
      'Nadia menyewa kamar kos selama 1 tahun penuh dan sudah membayar lunas. Baru berjalan 4 bulan, pemilik kos tiba-tiba mengusirnya sepihak tanpa alasan pelanggaran dan menolak mengembalikan sisa uang sewa.',
    evidences: [
      {
        id: 'c3-1',
        title: 'Perjanjian Sewa 12 Bulan',
        detail: 'Dokumen tertulis menyepakati masa huni 1 tahun penuh dan aturan tata tertib.',
        isValid: true,
        elementTag: 'Hak Masa Sewa',
      },
      {
        id: 'c3-2',
        title: 'Bukti Transfer Lunas 1 Tahun',
        detail: 'Rekening koran membuktikan pembayaran lunas telah diterima pemilik kos.',
        isValid: true,
        elementTag: 'Kewajiban Penyewa Lunas',
      },
      {
        id: 'c3-3',
        title: 'Foto Menu Makanan Kantin',
        detail: 'Foto makanan di sekitar kos yang tidak berkaitan dengan kontrak sewa.',
        isValid: false,
        elementTag: 'Tidak Relevan',
      },
    ],
    plaintiffStatement:
      'Saya sudah melunasi sewa 1 tahun dan mematuhi aturan kos, tetapi pemilik menghentikan sewa sepihak tanpa mengembalikan sisa 8 bulan.',
    defendantStatement:
      'Kamar tersebut ingin saya sewakan ke kerabat saya dengan harga lebih tinggi, Yang Mulia.',
    question: 'Putusan perdata yang adil sesuai asas pacta sunt servanda adalah?',
    options: [
      'Pemilik kos berhak mengusir kapan saja tanpa mengembalikan uang',
      'Perjanjian mengikat kedua pihak; pemilik wajib menghormati masa sewa atau mengembalikan sisa hak penyewa',
      'Penyewa harus membayar denda tambahan',
      'Kontrak otomatis batal jika ada penawar yang lebih mahal',
    ],
    correctIndex: 1,
    explanation:
      'Asas pacta sunt servanda (Pasal 1338 KUHPerdata) menegaskan bahwa perjanjian yang dibuat secara sah berlaku sebagai undang-undang bagi pihak yang membuatnya dan tidak boleh dibatalkan sepihak.',
    reference: 'Asas Pacta Sunt Servanda dalam KUHPerdata (Pasal 1338)',
  },
  {
    id: 'kuhper-4',
    title: 'Kasus 4: Syarat Sah Perjanjian Jual Beli',
    category: 'Syarat Sahnya Perjanjian',
    scenario:
      'Seorang anak berusia 13 tahun menandatangani perjanjian jual beli sepeda motor milik orang tuanya tanpa sepengetahuan maupun persetujuan orang tua/walinya.',
    evidences: [
      {
        id: 'c4-1',
        title: 'Akta Kelahiran / Kartu Pelajar',
        detail: 'Membuktikan penandatangan masih berusia 13 tahun (belum cakap hukum penuh).',
        isValid: true,
        elementTag: 'Unsur Kecakapan',
      },
      {
        id: 'c4-2',
        title: 'Surat Pernyataan Orang Tua',
        detail: 'Orang tua/wali tidak pernah memberikan izin atas penjualan kendaraan tersebut.',
        isValid: true,
        elementTag: 'Tanpa Persetujuan Wali',
      },
      {
        id: 'c4-3',
        title: 'Warna Cat Sepeda Motor',
        detail: 'Informasi warna kendaraan tidak menentukan sah tidaknya kecakapan pihak.',
        isValid: false,
        elementTag: 'Tidak Relevan',
      },
    ],
    plaintiffStatement:
      'Sebagai orang tua/wali, kami memohon pembatalan perjanjian karena anak kami masih di bawah umur dan belum cakap melakukan perbuatan hukum sendiri.',
    defendantStatement:
      'Tetapi anak tersebut sudah menandatangani kuitansi jual beli di hadapan saya, Yang Mulia.',
    question: 'Menurut Pasal 1320 KUHPerdata, status perjanjian tersebut adalah?',
    options: [
      'Dapat dimintakan pembatalan karena tidak memenuhi syarat subjektif (kecakapan hukum)',
      'Tetap sah mutlak dan tidak dapat dibatalkan oleh siapa pun',
      'Otomatis berubah menjadi perkara pidana',
      'Hanya sah jika dilakukan pada hari kerja',
    ],
    correctIndex: 0,
    explanation:
      'Pasal 1320 KUHPerdata menetapkan 4 syarat sah perjanjian: sepakat, cakap, hal tertentu, dan sebab halal. Tidak terpenuhinya syarat kecakapan membuat perjanjian dapat dibatalkan oleh wali.',
    reference: 'Syarat Sah Perjanjian dalam KUHPerdata (Pasal 1320)',
  },
  {
    id: 'kuhper-5',
    title: 'Kasus 5: Sengketa Utang-Piutang Usaha',
    category: 'Hukum Perikatan • Utang-Piutang',
    scenario:
      'Rina meminjamkan modal usaha Rp5.000.000 kepada rekan kerjanya dengan surat perjanjian tertulis jatuh tempo 6 bulan. Setelah jatuh tempo dan diberi somasi, pinjaman belum juga dibayar.',
    evidences: [
      {
        id: 'c5-1',
        title: 'Surat Perjanjian Pinjaman Bermeterai',
        detail: 'Mencantumkan nominal Rp5.000.000, tanda tangan kedua pihak, dan tanggal jatuh tempo.',
        isValid: true,
        elementTag: 'Bukti Perikatan Utang',
      },
      {
        id: 'c5-2',
        title: 'Surat Peringatan (Somasi)',
        detail: 'Teguran tertulis yang dikirim penggugat setelah tanggal jatuh tempo terlewati.',
        isValid: true,
        elementTag: 'Bukti Lalai Membayar',
      },
      {
        id: 'c5-3',
        title: 'Foto Reuni Sekolah',
        detail: 'Foto pertemanan lama yang tidak menunjukkan rincian kewajiban pembayaran.',
        isValid: false,
        elementTag: 'Tidak Relevan',
      },
    ],
    plaintiffStatement:
      'Kami sudah menempuh musyawarah dan mengirim somasi resmi, tetapi tergugat belum melunasi pinjaman sesuai perjanjian tertulis.',
    defendantStatement:
      'Usaha saya sedang sepi, Yang Mulia. Saya mengakui utang tersebut dan bersedia menyicil sesuai kesepakatan.',
    question: 'Jalur penyelesaian hukum yang tepat untuk perkara utang-piutang murni ini adalah?',
    options: [
      'Penyelesaian perdata (mediasi atau gugatan wanprestasi ke Pengadilan Negeri)',
      'Langsung menahan keluarga tergugat secara sepihak',
      'Menyita barang milik tetangga tergugat tanpa putusan pengadilan',
      'Menghapus hak pilih tergugat dalam pemilu',
    ],
    correctIndex: 0,
    explanation:
      'Utang-piutang yang didasari perjanjian sah merupakan ranah Hukum Perdata. Penyelesaiannya dilakukan melalui musyawarah, mediasi, atau gugatan perdata secara sah—bukan main hakim sendiri.',
    reference: 'Penyelesaian Sengketa Perdata & Mediasi dalam KUHPerdata',
  },
];

export default function KuhperSimulationPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<CourtPhase>('evidence');
  const [checkedEvidenceIds, setCheckedEvidenceIds] = useState<string[]>([]);
  const [evidenceNotice, setEvidenceNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [dialogueTurn, setDialogueTurn] = useState<'plaintiff' | 'defendant'>('plaintiff');

  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [isGavelSlamming, setIsGavelSlamming] = useState(false);
  const [verdictResult, setVerdictResult] = useState<'correct' | 'wrong' | null>(null);

  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { score?: number; solvedIds?: string[] };
        if (typeof parsed.score === 'number') setScore(parsed.score);
        if (Array.isArray(parsed.solvedIds)) setSolvedIds(parsed.solvedIds);
      }
    } catch {
      // Abaikan
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ score, solvedIds }));
    } catch {
      // Abaikan
    }
  }, [score, solvedIds, hydrated]);

  const currentCase = KUHPER_CASES[currentIndex];
  const validEvidences = currentCase.evidences.filter((e) => e.isValid);
  const foundValidCount = validEvidences.filter((e) => checkedEvidenceIds.includes(e.id)).length;
  const allValidEvidenceFound = foundValidCount === validEvidences.length;

  const resetCaseUI = (nextIdx: number) => {
    setCurrentIndex(nextIdx);
    setPhase('evidence');
    setCheckedEvidenceIds([]);
    setEvidenceNotice(null);
    setDialogueTurn('plaintiff');
    setSelectedChoice(null);
    setIsGavelSlamming(false);
    setVerdictResult(null);
    setIsFinished(false);
  };

  const handleInspectEvidence = (ev: CivilEvidenceItem) => {
    if (checkedEvidenceIds.includes(ev.id)) return;
    setCheckedEvidenceIds((prev) => [...prev, ev.id]);
    if (ev.isValid) {
      playSfx('stamp');
      setEvidenceNotice({
        ok: true,
        text: `BUKTI PERDATA SAH (${ev.elementTag}): ${ev.detail}`,
      });
    } else {
      playSfx('error');
      setEvidenceNotice({
        ok: false,
        text: `Dokumen Ditolak: "${ev.title}" tidak relevan sebagai alat bukti sengketa perdata.`,
      });
    }
  };

  const handleKnockGavel = () => {
    if (selectedChoice === null || isGavelSlamming) return;
    setIsGavelSlamming(true);
    playSfx('gavel');

    setTimeout(() => {
      setIsGavelSlamming(false);
      const isCorrect = selectedChoice === currentCase.correctIndex;
      if (isCorrect) {
        playSfx('success');
        setVerdictResult('correct');
        if (!solvedIds.includes(currentCase.id)) {
          const nextSolved = [...solvedIds, currentCase.id];
          setSolvedIds(nextSolved);
          setScore((prev) => prev + 25);
          if (nextSolved.length >= 2) {
            completeRoomActivity('literasi-hukum', 'kuhper');
          }
        }
      } else {
        playSfx('error');
        setVerdictResult('wrong');
      }
    }, 650);
  };

  const handleNextCase = () => {
    playSfx('click');
    if (currentIndex + 1 < KUHPER_CASES.length) {
      resetCaseUI(currentIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  let activeSpeaker: CourtSpeaker = 'judge';
  let stageDialogue = currentCase.scenario;

  if (phase === 'evidence') {
    activeSpeaker = 'judge';
    stageDialogue = allValidEvidenceFound
      ? 'Seluruh bukti dokumen perdata telah diverifikasi! Silakan lanjut mendengarkan gugatan dan jawaban para pihak.'
      : `Sidang perdata dibuka untuk ${currentCase.title}. Verifikasi 2 alat bukti dokumen yang sah di bawah ini.`;
  } else if (phase === 'dialogue') {
    activeSpeaker = dialogueTurn === 'plaintiff' ? 'left' : 'right';
    stageDialogue =
      dialogueTurn === 'plaintiff'
        ? currentCase.plaintiffStatement
        : currentCase.defendantStatement;
  } else {
    activeSpeaker = 'judge';
    stageDialogue =
      verdictResult === 'correct'
        ? 'Tok! Tok! Putusan perdata sah dan mencerminkan asas keadilan KUHPerdata!'
        : verdictResult === 'wrong'
        ? 'Putusan belum tepat. Tinjau kembali asas perjanjian/ganti rugi dan ketok ulang palu.'
        : 'Berdasarkan dokumen bukti dan keterangan para pihak, pilih putusan perdata yang adil lalu ketok palu!';
  }

  const progressPct = Math.round((solvedIds.length / KUHPER_CASES.length) * 100);

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col overflow-x-hidden">
      {/* Header Solid Konsisten Bina Nusa */}
      <header className="sticky top-0 z-30 w-full bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between gap-2 border-b border-[#162766] shrink-0">
        <Link
          href="/ruang/literasi-hukum"
          onClick={() => playSfx('click')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-extrabold text-white transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Ruang Hukum</span>
        </Link>

        <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight min-w-0 flex-1">
          <Scale className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Sidang Kasus KUHPerdata</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <Link
            href="/ruang/literasi-hukum/materi"
            onClick={() => playSfx('click')}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#11225E] hover:bg-[#1554B8] border border-[#223C94] text-xs font-bold text-slate-200 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Materi</span>
          </Link>
          <SoundToggleButton />
          <span className="px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-extrabold bg-[#11225E] text-amber-300 border border-[#223C94] inline-flex items-center gap-1">
            <Award className="w-3.5 h-3.5" />
            <span>{score}</span>
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-3 sm:p-5 flex flex-col gap-3.5">
        {/* Progress Bar & Pemilih 5 Kasus */}
        <div className="rounded-xl bg-white border border-slate-300 p-3.5 shadow-2xs space-y-2.5">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#0B1741]">
            <span className="inline-flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-[#1554B8]" />
              <span>
                Perkara Selesai: {solvedIds.length}/{KUHPER_CASES.length}
              </span>
            </span>
            <span className="text-[#1554B8]">{progressPct}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-[#1554B8] rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="grid grid-cols-5 gap-1.5 pt-1">
            {KUHPER_CASES.map((c, idx) => {
              const isActive = idx === currentIndex && !isFinished;
              const isSolved = solvedIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    playSfx('tab');
                    resetCaseUI(idx);
                  }}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-extrabold border transition-all cursor-pointer flex items-center justify-center gap-1 ${
                    isActive
                      ? 'bg-[#081236] text-white border-[#081236]'
                      : isSolved
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-slate-100/80 text-slate-600 border-slate-200 hover:bg-slate-200/70'
                  }`}
                >
                  <span>Kasus {idx + 1}</span>
                  {isSolved && <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {isFinished ? (
          <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-6 sm:p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-sky-100 text-[#1554B8] flex items-center justify-center mx-auto">
              <Trophy className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-extrabold text-[#0B1741]">
              Seluruh Sidang Perdata Selesai!
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
              Kamu telah memeriksa dokumen bukti perdata, mendengarkan para pihak, dan menjatuhkan putusan adil dengan total <strong>{score} poin</strong>.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  resetCaseUI(0);
                }}
                className="px-4 py-2 rounded-xl bg-[#081236] hover:bg-[#11225E] text-white text-xs font-extrabold inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulangi Simulasi</span>
              </button>
              <Link
                href="/ruang/literasi-hukum/kuhp"
                onClick={() => playSfx('enterRoom')}
                className="px-4 py-2 rounded-xl bg-[#1554B8] hover:bg-blue-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
              >
                <span>Kembali ke Sidang KUHP</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        ) : (
          <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-50 text-[#1554B8] border border-sky-200">
                  {currentCase.category}
                </span>
                <h2 className="text-base sm:text-lg font-extrabold text-[#0B1741] mt-1">
                  {currentCase.title}
                </h2>
              </div>

              <div className="flex items-center gap-1 text-[11px] font-extrabold">
                {[
                  { id: 'evidence', label: '1. Bukti' },
                  { id: 'dialogue', label: '2. Sidang' },
                  { id: 'verdict', label: '3. Putusan' },
                ].map((step) => (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => {
                      playSfx('tab');
                      setPhase(step.id as CourtPhase);
                    }}
                    className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                      phase === step.id
                        ? 'bg-[#081236] text-white border-[#081236]'
                        : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    {step.label}
                  </button>
                ))}
              </div>
            </div>

            {/* PANGGUNG VISUAL RUANG SIDANG PERDATA BERANIMASI */}
            <CourtroomStage
              mode="perdata"
              phase={phase}
              activeSpeaker={activeSpeaker}
              dialogueText={stageDialogue}
              leftRoleLabel="Penggugat"
              rightRoleLabel="Tergugat"
              evidenceFoundCount={foundValidCount}
              evidenceTotalCount={validEvidences.length}
              isGavelSlamming={isGavelSlamming}
              verdictResult={verdictResult}
            />

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
              <span className="font-extrabold text-[#0B1741]">Duduk Perkara: </span>
              {currentCase.scenario}
            </div>

            {/* TAHAP 1: PEMERIKSAAN DOKUMEN PERDATA */}
            {phase === 'evidence' && (
              <div className="space-y-3">
                <h3 className="text-xs sm:text-sm font-extrabold text-[#0B1741] flex items-center gap-1.5">
                  <Search className="w-4 h-4 text-[#1554B8]" />
                  <span>Klik kartu untuk memeriksa &amp; menyaring 2 Dokumen Bukti Sah:</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {currentCase.evidences.map((ev) => {
                    const isChecked = checkedEvidenceIds.includes(ev.id);
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => handleInspectEvidence(ev)}
                        className={`relative text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                          isChecked
                            ? ev.isValid
                              ? 'bg-emerald-50 border-emerald-300'
                              : 'bg-rose-50 border-rose-200 opacity-75'
                            : 'bg-white border-slate-200 hover:border-[#1554B8] hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-extrabold text-[#0B1741]">{ev.title}</span>
                          {isChecked &&
                            (ev.isValid ? (
                              <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-emerald-600 text-white">
                                SAH
                              </span>
                            ) : (
                              <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-rose-600 text-white">
                                TOLAK
                              </span>
                            ))}
                        </div>
                        <p className="text-[11px] text-slate-600 leading-relaxed">{ev.detail}</p>
                      </button>
                    );
                  })}
                </div>

                {evidenceNotice && (
                  <div
                    className={`p-3 rounded-xl border text-xs font-bold ${
                      evidenceNotice.ok
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                    }`}
                  >
                    {evidenceNotice.text}
                  </div>
                )}

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    disabled={!allValidEvidenceFound}
                    onClick={() => {
                      playSfx('click');
                      setPhase('dialogue');
                      setDialogueTurn('plaintiff');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#081236] hover:bg-[#1554B8] disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Lanjut ke Dialog Sidang</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* TAHAP 2: DIALOG PENGGUGAT VS TERGUGAT */}
            {phase === 'dialogue' && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#0B1741]">
                  <MessageSquare className="w-4 h-4 text-[#1554B8]" />
                  <span>Dengarkan gugatan Penggugat dan jawaban Tergugat:</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('tab');
                      setDialogueTurn('plaintiff');
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                      dialogueTurn === 'plaintiff'
                        ? 'bg-[#1554B8] text-white border-[#1554B8]'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    1. Gugatan Penggugat
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('tab');
                      setDialogueTurn('defendant');
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                      dialogueTurn === 'defendant'
                        ? 'bg-amber-500 text-[#081236] border-amber-400'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    2. Jawaban Tergugat
                  </button>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      if (dialogueTurn === 'plaintiff') {
                        setDialogueTurn('defendant');
                      } else {
                        setPhase('verdict');
                      }
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#1554B8] hover:bg-blue-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
                  >
                    <span>
                      {dialogueTurn === 'plaintiff'
                        ? 'Dengar Jawaban Tergugat'
                        : 'Masuk Tahap Putusan Hakim'}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* TAHAP 3: KETOK PALU PUTUSAN PERDATA */}
            {phase === 'verdict' && (
              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-extrabold text-[#0B1741]">
                  {currentCase.question}
                </p>

                <div className="space-y-2">
                  {currentCase.options.map((opt, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isSelected = selectedChoice === idx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          playSfx('click');
                          setSelectedChoice(idx);
                          setVerdictResult(null);
                        }}
                        className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-3 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#EBF3FF] border-[#1554B8] text-[#0B1741] shadow-2xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 ${
                            isSelected ? 'bg-[#081236] text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {letter}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {verdictResult && (
                  <div
                    className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                      verdictResult === 'correct'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                    }`}
                  >
                    <p className="font-extrabold flex items-center gap-1.5">
                      {verdictResult === 'correct' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600" />
                      )}
                      <span>
                        {verdictResult === 'correct'
                          ? 'Putusan Tepat! (+25 Poin)'
                          : 'Putusan Belum Tepat — Periksa kembali prinsip hukum perdatanya.'}
                      </span>
                    </p>
                    <p className="leading-relaxed font-medium">{currentCase.explanation}</p>
                    <p className="text-[11px] font-bold opacity-80">Dasar: {currentCase.reference}</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    disabled={selectedChoice === null || isGavelSlamming}
                    onClick={handleKnockGavel}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-200 disabled:text-slate-400 text-[#081236] text-xs sm:text-sm font-black inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                  >
                    <Gavel className="w-4 h-4" />
                    <span>{isGavelSlamming ? 'Mengetok Palu...' : 'Ketok Palu Putusan'}</span>
                  </button>

                  {verdictResult === 'correct' && (
                    <button
                      type="button"
                      onClick={handleNextCase}
                      className="px-4 py-2.5 rounded-xl bg-[#081236] hover:bg-[#1554B8] text-white text-xs font-extrabold inline-flex items-center gap-1.5"
                    >
                      <span>
                        {currentIndex + 1 < KUHPER_CASES.length ? 'Perkara Berikutnya' : 'Lihat Ringkasan Sidang'}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
