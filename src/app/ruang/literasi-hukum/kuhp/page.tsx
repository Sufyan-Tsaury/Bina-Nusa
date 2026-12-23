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

interface EvidenceItem {
  id: string;
  title: string;
  detail: string;
  isValid: boolean;
  elementTag: string;
}

interface KuhpCase {
  id: string;
  title: string;
  category: string;
  scenario: string;
  evidences: EvidenceItem[];
  prosecutorStatement: string;
  defendantStatement: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  reference: string;
}

const STORAGE_KEY = 'bina-nusa-hukum-kuhp-v1';

const KUHP_CASES: KuhpCase[] = [
  {
    id: 'kuhp-1',
    title: 'Kasus 1: Pencurian Sepeda di Sekolah',
    category: 'Tindak Pidana terhadap Harta Benda',
    scenario:
      'Raka diam-diam mengambil sepeda milik temannya dari area parkir sekolah tanpa izin, dengan niat untuk menjual dan memiliki hasilnya secara pribadi.',
    evidences: [
      {
        id: 'e1-1',
        title: 'Rekaman CCTV Parkiran',
        detail: 'Memperlihatkan Raka memotong kunci dan membawa sepeda milik Dimas keluar gerbang.',
        isValid: true,
        elementTag: 'Unsur Mengambil Barang',
      },
      {
        id: 'e1-2',
        title: 'Chat Tawaran Jual Sepeda',
        detail: 'Pesan Raka ke pembeli berisi niat menjual sepeda tersebut demi uang pribadi.',
        isValid: true,
        elementTag: 'Unsur Melawan Hukum',
      },
      {
        id: 'e1-3',
        title: 'Jadwal Piket Kelas',
        detail: 'Daftar piket kebersihan kelas hari Senin yang tidak berkaitan dengan kejadian.',
        isValid: false,
        elementTag: 'Tidak Relevan',
      },
    ],
    prosecutorStatement:
      'Yang Mulia, CCTV dan bukti chat membuktikan terdakwa mengambil barang milik orang lain tanpa izin dengan niat dimiliki secara melawan hukum.',
    defendantStatement:
      'Saya memang membawa sepedanya tanpa izin, Yang Mulia. Awalnya saya pikir tidak akan ketahuan jika langsung dijual.',
    question: 'Berdasarkan prinsip Hukum Pidana (KUHP), perbuatan Raka dikategorikan sebagai?',
    options: [
      'Wanprestasi (ingkar janji perdata)',
      'Tindak pidana pencurian',
      'Sengketa waris keluarga',
      'Pelanggaran kontrak sewa-menyewa',
    ],
    correctIndex: 1,
    explanation:
      'Mengambil barang yang seluruhnya atau sebagian milik orang lain dengan maksud untuk dimiliki secara melawan hukum termasuk tindak pidana pencurian.',
    reference: 'Prinsip Tindak Pidana Pencurian dalam KUHP',
  },
  {
    id: 'kuhp-2',
    title: 'Kasus 2: Penipuan Jual Beli Daring',
    category: 'Tindak Pidana Penipuan',
    scenario:
      'Seseorang memasang foto ponsel murah palsu di media sosial dan menggunakan nama toko fiktif agar pembeli mentransfer uang. Setelah uang diterima, penjual langsung memblokir akun pembeli dan tidak mengirim barang.',
    evidences: [
      {
        id: 'e2-1',
        title: 'Bukti Transfer & Akun Fiktif',
        detail: 'Penjual memakai nama toko palsu dan rekening penampung tanpa alamat usaha nyata.',
        isValid: true,
        elementTag: 'Unsur Tipu Muslihat',
      },
      {
        id: 'e2-2',
        title: 'Tangkapan Layar Pemblokiran',
        detail: 'Begitu dana masuk, akun korban langsung diblokir tanpa ada pengiriman resi.',
        isValid: true,
        elementTag: 'Unsur Menguntungkan Diri',
      },
      {
        id: 'e2-3',
        title: 'Struk Parkir Minimarket',
        detail: 'Karcis parkir biasa yang tidak berhubungan dengan transaksi daring.',
        isValid: false,
        elementTag: 'Tidak Relevan',
      },
    ],
    prosecutorStatement:
      'Terdakwa sengaja merangkai kebohongan dan nama toko palsu agar korban tergerak mentransfer uang, lalu langsung memutus komunikasi.',
    defendantStatement:
      'Saya hanya memasang foto dari internet karena butuh uang cepat, Yang Mulia. Barang itu sebenarnya memang tidak saya miliki.',
    question: 'Mengapa kasus ini masuk ranah KUHP (pidana) dan bukan sekadar salah paham biasa?',
    options: [
      'Karena ada tipu muslihat dan rangkaian kebohongan untuk menguntungkan diri sendiri secara melawan hukum',
      'Karena barang yang dijual berharga di bawah harga pasar',
      'Karena pembeli tidak membaca deskripsi produk dengan teliti',
      'Karena transaksi dilakukan pada hari libur nasional',
    ],
    correctIndex: 0,
    explanation:
      'Tindak pidana penipuan terjadi ketika seseorang menggunakan nama palsu, tipu muslihat, atau rangkaian kebohongan untuk menggerakkan orang lain menyerahkan sesuatu (seperti uang atau barang).',
    reference: 'Prinsip Tindak Pidana Penipuan dalam KUHP',
  },
  {
    id: 'kuhp-3',
    title: 'Kasus 3: Penganiayaan Ringan',
    category: 'Tindak Pidana terhadap Tubuh',
    scenario:
      'Karena emosi saat kalah bermain futsal, Dito sengaja mendorong dan memukul bahu lawan dengan keras hingga mengalami luka memar yang memerlukan perawatan.',
    evidences: [
      {
        id: 'e3-1',
        title: 'Hasil Visum et Repertum',
        detail: 'Surat dokter menyatakan terdapat luka memar akibat benturan benda tumpul pada bahu korban.',
        isValid: true,
        elementTag: 'Unsur Luka / Rasa Sakit',
      },
      {
        id: 'e3-2',
        title: 'Keterangan 2 Saksi Lapangan',
        detail: 'Saksi melihat terdakwa sengaja memukul korban setelah peluit pertandingan berakhir.',
        isValid: true,
        elementTag: 'Unsur Kesengajaan',
      },
      {
        id: 'e3-3',
        title: 'Skor Pertandingan Futsal',
        detail: 'Catatan papan skor akhir 3–2 tidak membenarkan tindakan kekerasan fisik.',
        isValid: false,
        elementTag: 'Tidak Relevan',
      },
    ],
    prosecutorStatement:
      'Hasil visum dokter dan kesaksian rekan tim membuktikan adanya kekerasan fisik yang dilakukan dengan sengaja hingga menimbulkan luka.',
    defendantStatement:
      'Saya terpancing emosi karena tim kami kalah tipis, Yang Mulia. Saya menyesal telah memukul bahu korban.',
    question: 'Langkah penyelesaian hukum yang paling tepat untuk kasus ini adalah?',
    options: [
      'Gugatan cerai ke Pengadilan Agama',
      'Pelaporan dugaan tindak pidana penganiayaan kepada pihak berwenang',
      'Membatalkan perjanjian sewa lapangan saja tanpa tanggung jawab',
      'Mendaftarkan hak cipta atas gerakan olahraga tersebut',
    ],
    correctIndex: 1,
    explanation:
      'Perbuatan sengaja menyebabkan rasa sakit atau luka pada orang lain termasuk tindak pidana penganiayaan yang dapat diproses sesuai hukum pidana.',
    reference: 'Prinsip Tindak Pidana Penganiayaan dalam KUHP',
  },
  {
    id: 'kuhp-4',
    title: 'Kasus 4: Perusakan Fasilitas Umum',
    category: 'Ketertiban Umum & Perusakan Barang',
    scenario:
      'Sekelompok orang sengaja memecahkan kaca halte bus dan mencoret-coret fasilitas umum menggunakan cat semprot hingga tidak dapat digunakan sebagaimana mestinya.',
    evidences: [
      {
        id: 'e4-1',
        title: 'Foto Kaca Halte Pecah',
        detail: 'Kerusakan fisik berat pada panel kaca dan bangku halte milik pemerintah daerah.',
        isValid: true,
        elementTag: 'Unsur Merusak Barang',
      },
      {
        id: 'e4-2',
        title: 'Kaleng Cat Semprot & Video',
        detail: 'Barang bukti cat semprot yang ditemukan di tas pelaku saat diamankan petugas.',
        isValid: true,
        elementTag: 'Unsur Sengaja & Melawan Hukum',
      },
      {
        id: 'e4-3',
        title: 'Jadwal Kedatangan Bus',
        detail: 'Daftar rute bus kota yang tidak terkait dengan unsur perbuatan pelaku.',
        isValid: false,
        elementTag: 'Tidak Relevan',
      },
    ],
    prosecutorStatement:
      'Terdakwa dengan sengaja merusak fasilitas publik yang dibiayai masyarakat sehingga halte tidak lagi aman dan layak digunakan.',
    defendantStatement:
      'Kami melakukannya hanya untuk iseng dan konten media sosial, Yang Mulia. Kami tidak mengira dampaknya sebesar ini.',
    question: 'Apa unsur utama yang membuat tindakan tersebut dapat dijerat pidana?',
    options: [
      'Dilakukan secara berkelompok pada malam hari',
      'Dilakukan dengan sengaja merusak atau menghancurkan barang milik umum/orang lain secara melawan hukum',
      'Tidak memiliki kartu pelajar atau kartu identitas',
      'Tidak meminta izin kepada ketua kelas',
    ],
    correctIndex: 1,
    explanation:
      'Sengaja dan melawan hukum menghancurkan, merusakkan, atau membuat tidak dapat dipakai suatu barang yang seluruhnya atau sebagian milik orang lain (termasuk fasilitas umum) adalah tindak pidana perusakan.',
    reference: 'Prinsip Tindak Pidana Perusakan Barang dalam KUHP',
  },
  {
    id: 'kuhp-5',
    title: 'Kasus 5: Menuduh Tanpa Bukti di Ruang Publik',
    category: 'Kehormatan & Nama Baik',
    scenario:
      'Bima menyebarkan selebaran dan unggahan terbuka yang menuduh tetangganya melakukan penggelapan uang kas, padahal tidak ada bukti sama sekali dan tujuannya agar diketahui umum.',
    evidences: [
      {
        id: 'e5-1',
        title: 'Salinan Selebaran & Postingan',
        detail: 'Unggahan publik yang menyebut nama lengkap korban disertai tuduhan penggelapan.',
        isValid: true,
        elementTag: 'Unsur Diketahui Umum',
      },
      {
        id: 'e5-2',
        title: 'Laporan Audit Kas Bersih',
        detail: 'Catatan bendahara warga membuktikan tidak ada selisih atau penggelapan dana.',
        isValid: true,
        elementTag: 'Unsur Tuduhan Tanpa Bukti',
      },
      {
        id: 'e5-3',
        title: 'Merek Kertas Selebaran',
        detail: 'Jenis kertas yang dipakai mencetak tidak menentukan unsur pidana pencemaran.',
        isValid: false,
        elementTag: 'Tidak Relevan',
      },
    ],
    prosecutorStatement:
      'Terdakwa menyerang kehormatan korban di ruang publik dengan tuduhan palsu yang terbukti bertentangan dengan laporan kas warga.',
    defendantStatement:
      'Saya hanya mendengar gosip dari luar dan langsung menyebarkannya tanpa mengecek kebenarannya dulu, Yang Mulia.',
    question: 'Perbuatan Bima berpotensi melanggar hukum pidana karena?',
    options: [
      'Termasuk pencemaran nama baik / fitnah yang menyerang kehormatan seseorang di muka umum',
      'Menggunakan kertas bekas untuk selebaran',
      'Tidak menyertakan nomor telepon pada unggahan',
      'Termasuk sengketa batas tanah antar tetangga',
    ],
    correctIndex: 0,
    explanation:
      'Menyerang kehormatan atau nama baik seseorang dengan menuduhkan suatu hal agar diketahui umum (terlebih jika tuduhan tidak benar) dapat dikategorikan sebagai tindak pidana pencemaran atau fitnah.',
    reference: 'Prinsip Tindak Pidana terhadap Kehormatan dalam KUHP',
  },
];

export default function KuhpSimulationPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<CourtPhase>('evidence');
  const [checkedEvidenceIds, setCheckedEvidenceIds] = useState<string[]>([]);
  const [evidenceNotice, setEvidenceNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [dialogueTurn, setDialogueTurn] = useState<'prosecutor' | 'defendant'>('prosecutor');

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
      // Abaikan jika localStorage tidak tersedia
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

  const currentCase = KUHP_CASES[currentIndex];
  const validEvidences = currentCase.evidences.filter((e) => e.isValid);
  const foundValidCount = validEvidences.filter((e) => checkedEvidenceIds.includes(e.id)).length;
  const allValidEvidenceFound = foundValidCount === validEvidences.length;

  const resetCaseUI = (nextIdx: number) => {
    setCurrentIndex(nextIdx);
    setPhase('evidence');
    setCheckedEvidenceIds([]);
    setEvidenceNotice(null);
    setDialogueTurn('prosecutor');
    setSelectedChoice(null);
    setIsGavelSlamming(false);
    setVerdictResult(null);
    setIsFinished(false);
  };

  const handleInspectEvidence = (ev: EvidenceItem) => {
    if (checkedEvidenceIds.includes(ev.id)) return;
    setCheckedEvidenceIds((prev) => [...prev, ev.id]);
    if (ev.isValid) {
      playSfx('stamp');
      setEvidenceNotice({
        ok: true,
        text: `BUKTI SAH DITERIMA (${ev.elementTag}): ${ev.detail}`,
      });
    } else {
      playSfx('error');
      setEvidenceNotice({
        ok: false,
        text: `Bukti Ditolak: "${ev.title}" tidak relevan untuk membuktikan unsur tindak pidana.`,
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
            completeRoomActivity('literasi-hukum', 'kuhp');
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
    if (currentIndex + 1 < KUHP_CASES.length) {
      resetCaseUI(currentIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  // Tentukan pembicara & dialog di Panggung Ruang Sidang
  let activeSpeaker: CourtSpeaker = 'judge';
  let stageDialogue = currentCase.scenario;

  if (phase === 'evidence') {
    activeSpeaker = 'judge';
    stageDialogue = allValidEvidenceFound
      ? 'Seluruh alat bukti sah telah diverifikasi! Silakan lanjut ke tahap pembacaan dakwaan dan pembelaan.'
      : `Sidang dibuka untuk ${currentCase.title}. Periksa dan verifikasi 2 barang bukti sah di bawah ini.`;
  } else if (phase === 'dialogue') {
    activeSpeaker = dialogueTurn === 'prosecutor' ? 'left' : 'right';
    stageDialogue =
      dialogueTurn === 'prosecutor'
        ? currentCase.prosecutorStatement
        : currentCase.defendantStatement;
  } else {
    activeSpeaker = 'judge';
    stageDialogue =
      verdictResult === 'correct'
        ? 'Tok! Tok! Vonis sah dan sesuai prinsip KUHP. Keadilan telah ditegakkan!'
        : verdictResult === 'wrong'
        ? 'Putusan belum tepat. Periksa kembali unsur tindak pidana dan ketok ulang palu vonis.'
        : 'Berdasarkan fakta persidangan dan alat bukti, pilih putusan yang tepat lalu ketok palu hakim!';
  }

  const progressPct = Math.round((solvedIds.length / KUHP_CASES.length) * 100);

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
          <Gavel className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Sidang Kasus KUHP (Pidana)</span>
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
                Kasus Selesai: {solvedIds.length}/{KUHP_CASES.length}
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
            {KUHP_CASES.map((c, idx) => {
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
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
              <Trophy className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-extrabold text-[#0B1741]">
              Seluruh Sidang Kasus KUHP Selesai!
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
              Kamu telah memimpin persidangan pidana, memverifikasi barang bukti, dan menjatuhkan vonis sesuai prinsip KUHP dengan total <strong>{score} poin</strong>.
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
                href="/ruang/literasi-hukum/kuhper"
                onClick={() => playSfx('enterRoom')}
                className="px-4 py-2 rounded-xl bg-[#1554B8] hover:bg-blue-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
              >
                <span>Lanjut ke Sidang KUHPerdata</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        ) : (
          <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-5 space-y-4">
            {/* Judul Kasus & Stepper 3 Tahap */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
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
                  { id: 'verdict', label: '3. Vonis' },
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

            {/* PANGGUNG VISUAL RUANG SIDANG BERANIMASI */}
            <CourtroomStage
              mode="pidana"
              phase={phase}
              activeSpeaker={activeSpeaker}
              dialogueText={stageDialogue}
              leftRoleLabel="Jaksa"
              rightRoleLabel="Terdakwa"
              evidenceFoundCount={foundValidCount}
              evidenceTotalCount={validEvidences.length}
              isGavelSlamming={isGavelSlamming}
              verdictResult={verdictResult}
            />

            {/* Ringkasan Kronologi Kasus */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
              <span className="font-extrabold text-[#0B1741]">Kronologi Perkara: </span>
              {currentCase.scenario}
            </div>

            {/* ===========================================
                TAHAP 1: PEMERIKSAAN BARANG BUKTI
            =========================================== */}
            {phase === 'evidence' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#0B1741] flex items-center gap-1.5">
                    <Search className="w-4 h-4 text-[#1554B8]" />
                    <span>Klik kartu untuk memeriksa &amp; menyaring 2 Barang Bukti Sah:</span>
                  </h3>
                </div>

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
                      setDialogueTurn('prosecutor');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#081236] hover:bg-[#1554B8] disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Lanjut ke Dialog Sidang</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* ===========================================
                TAHAP 2: DIALOG PERSIDANGAN
            =========================================== */}
            {phase === 'dialogue' && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#0B1741]">
                  <MessageSquare className="w-4 h-4 text-[#1554B8]" />
                  <span>Dengarkan dakwaan Jaksa dan keterangan Terdakwa di ruang sidang:</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('tab');
                      setDialogueTurn('prosecutor');
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                      dialogueTurn === 'prosecutor'
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    1. Dakwaan Jaksa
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
                    2. Keterangan Terdakwa
                  </button>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      if (dialogueTurn === 'prosecutor') {
                        setDialogueTurn('defendant');
                      } else {
                        setPhase('verdict');
                      }
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#1554B8] hover:bg-blue-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
                  >
                    <span>
                      {dialogueTurn === 'prosecutor'
                        ? 'Dengar Keterangan Terdakwa'
                        : 'Masuk Tahap Ketok Palu Vonis'}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* ===========================================
                TAHAP 3: KETOK PALU VONIS
            =========================================== */}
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
                          ? 'Vonis Tepat! (+25 Poin)'
                          : 'Vonis Belum Tepat — Coba tinjau kembali unsur pidananya.'}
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
                    <span>{isGavelSlamming ? 'Mengetok Palu...' : 'Ketok Palu Vonis'}</span>
                  </button>

                  {verdictResult === 'correct' && (
                    <button
                      type="button"
                      onClick={handleNextCase}
                      className="px-4 py-2.5 rounded-xl bg-[#081236] hover:bg-[#1554B8] text-white text-xs font-extrabold inline-flex items-center gap-1.5"
                    >
                      <span>
                        {currentIndex + 1 < KUHP_CASES.length ? 'Kasus Berikutnya' : 'Lihat Ringkasan Sidang'}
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
