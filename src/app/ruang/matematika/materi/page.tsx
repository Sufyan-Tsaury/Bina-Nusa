'use client';

import React, { useState, useEffect, useMemo, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Award,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lightbulb,
  Gamepad2,
  RotateCcw,
  Eye,
  EyeOff,
  Compass,
  Calculator,
  ChevronLeft,
  Search,
} from 'lucide-react';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';
import MentorAudioPlayer from '@/components/MentorAudioPlayer';

type ModuleId = 'aljabar' | 'geometri';

interface ChapterItem {
  num: number;
  title: string;
  summary: string;
  keywords: string;
}

interface McqQuestion {
  id: string;
  question: string;
  options: { key: string; label: string }[];
  answer: string;
  explanation: string;
}

interface EssayQuestion {
  id: string;
  question: string;
  answer: string;
  steps: string;
}

interface ProgressState {
  completedModules: ModuleId[];
  answers: Record<string, string>;
  readBabs: string[];
}

const STORAGE_KEY = 'bina-nusa-math-materi-v1';

const ALJABAR_CHAPTERS: ChapterItem[] = [
  {
    num: 1,
    title: 'Mengenal Unsur dan Anatomi Bentuk Aljabar',
    summary:
      'Memahami variabel, koefisien, konstanta, pangkat, suku sejenis, serta klasifikasi bentuk aljabar.',
    keywords: 'anatomi variabel koefisien konstanta eksponen pangkat suku sejenis monomial binomial trinomial',
  },
  {
    num: 2,
    title: 'Operasi Hitung, Sifat, dan Identitas Istimewa',
    summary:
      'Penjumlahan, pengurangan, sifat distributif, perkalian FOIL, kuadrat jumlah/selisih, dan eksponen dasar.',
    keywords: 'operasi hitung distributif foil kuadrat jumlah selisih identitas istimewa eksponen',
  },
  {
    num: 3,
    title: 'Pemfaktoran Bentuk Aljabar',
    summary:
      'Mengubah penjumlahan atau pengurangan menjadi bentuk perkalian faktor lewat FPB, selisih kuadrat, dan trinomial.',
    keywords: 'pemfaktoran fpb selisih dua kuadrat trinomial faktor persekutuan',
  },
  {
    num: 4,
    title: 'Persamaan & Pertidaksamaan Linear Satu Variabel',
    summary:
      'Menyelesaikan PLSV dan PtLSV memakai prinsip timbangan seimbang dan aturan pembalikan tanda negatif.',
    keywords: 'plsv ptlsv persamaan pertidaksamaan linear satu variabel balik tanda',
  },
  {
    num: 5,
    title: 'Sistem Persamaan Linear Dua Variabel (SPLDV)',
    summary:
      'Menentukan solusi dua persamaan linear dengan metode grafik, substitusi, eliminasi, dan campuran.',
    keywords: 'spldv grafik substitusi eliminasi campuran koperasi soal cerita',
  },
  {
    num: 6,
    title: 'Persamaan dan Fungsi Kuadrat',
    summary:
      'Rumus ABC, diskriminan, sifat akar, rumus Vieta, sumbu simetri, serta titik puncak parabola.',
    keywords: 'kuadrat parabola rumus abc diskriminan vieta sumbu simetri titik puncak akar',
  },
  {
    num: 7,
    title: 'Miskonsepsi & Kesalahan Umum Aljabar',
    summary:
      'Empat jebakan klasik tanda negatif, kuadrat jumlah, suku tak sejenis, dan pertidaksamaan yang sering bikin salah.',
    keywords: 'miskonsepsi kesalahan jebakan tanda negatif salah hitung tips',
  },
  {
    num: 8,
    title: 'Evaluasi Pemahaman & Latihan Soal Aljabar',
    summary:
      'Lima soal pilihan ganda dan dua soal uraian kontekstual untuk menguji penguasaan Modul Aljabar.',
    keywords: 'evaluasi kuis latihan soal pilihan ganda uraian xp',
  },
];

const GEOMETRI_CHAPTERS: ChapterItem[] = [
  {
    num: 1,
    title: 'Dasar Titik, Garis, dan Hubungan Sudut',
    summary:
      'Jenis sudut, sudut berpenyiku/berpelurus/bertolak belakang, serta pola sudut garis sejajar dan transversal.',
    keywords: 'titik garis sudut lancip tumpul siku berpelurus berpenyiku sehadap transversal',
  },
  {
    num: 2,
    title: 'Bangun Datar (Segitiga dan Segi Empat)',
    summary:
      'Rumus luas, keliling, sifat khas tujuh bangun datar utama, serta contoh perhitungan bangun gabungan.',
    keywords: 'persegi panjang segitiga jajar genjang belah ketupat layang trapesium luas keliling',
  },
  {
    num: 3,
    title: 'Teorema Pythagoras dan Tripel Pythagoras',
    summary:
      'Bukti visual sisi miring segitiga siku-siku, uji jenis segitiga, dan hafalan cepat Tripel Pythagoras.',
    keywords: 'pythagoras hipotenusa siku tripel tangga akar',
  },
  {
    num: 4,
    title: 'Lingkaran dan Unsur-Unsurnya',
    summary:
      'Jari-jari, diameter, busur, tali busur, juring, tembereng, apotema, dan hubungan sudut pusat–keliling.',
    keywords: 'lingkaran pi diameter jari-jari busur juring tembereng apotema sudut pusat keliling',
  },
  {
    num: 5,
    title: 'Bangun Ruang Sisi Datar & Sisi Lengkung',
    summary:
      'Volume dan luas permukaan kubus, balok, prisma, limas, tabung, kerucut, dan bola beserta studi kasus.',
    keywords: 'kubus balok prisma limas tabung kerucut bola volume luas permukaan liter',
  },
  {
    num: 6,
    title: 'Kesebangunan dan Transformasi Geometri',
    summary:
      'Perbedaan kongruen dan sebangun serta aturan translasi, refleksi, rotasi, dan dilatasi di bidang Kartesius.',
    keywords: 'kesebangunan kongruen transformasi translasi refleksi rotasi dilatasi kartesius',
  },
  {
    num: 7,
    title: 'Tips Menghafal & Kesalahan Umum Geometri',
    summary:
      'Checklist satuan akhir, pembedaan diameter–jari-jari, tinggi tegak lurus, dan tabung tutup/tanpa tutup.',
    keywords: 'tips checklist kesalahan satuan diameter tinggi tabung',
  },
  {
    num: 8,
    title: 'Evaluasi Pemahaman & Latihan Soal Geometri',
    summary:
      'Lima soal pilihan ganda dan dua soal uraian kontekstual untuk menguji penguasaan Modul Geometri.',
    keywords: 'evaluasi kuis latihan soal pilihan ganda uraian xp',
  },
];

// =========================================================
// DATA EVALUASI — MODUL 1: ALJABAR
// =========================================================
const ALJABAR_MCQ: McqQuestion[] = [
  {
    id: 'alg-pg-1',
    question:
      'Koefisien variabel x dan nilai konstanta pada bentuk aljabar 4x² − 7x + 9 berturut-turut adalah:',
    options: [
      { key: 'A', label: '4 dan 9' },
      { key: 'B', label: '7 dan 9' },
      { key: 'C', label: '−7 dan 9' },
      { key: 'D', label: '−7 dan −9' },
    ],
    answer: 'C',
    explanation:
      'Tanda negatif melekat pada suku −7x sehingga koefisien x = −7; konstanta tanpa variabel adalah 9.',
  },
  {
    id: 'alg-pg-2',
    question: 'Bentuk sederhana dari −3(2x − 5) + 4x adalah:',
    options: [
      { key: 'A', label: '−2x − 15' },
      { key: 'B', label: '−2x + 15' },
      { key: 'C', label: '−10x + 15' },
      { key: 'D', label: '2x + 15' },
    ],
    answer: 'B',
    explanation: '−3(2x) + (−3)(−5) + 4x = −6x + 15 + 4x = −2x + 15.',
  },
  {
    id: 'alg-pg-3',
    question: 'Himpunan penyelesaian dari pertidaksamaan 5 − 3x > 11 adalah:',
    options: [
      { key: 'A', label: 'x > −2' },
      { key: 'B', label: 'x < −2' },
      { key: 'C', label: 'x > 2' },
      { key: 'D', label: 'x < 2' },
    ],
    answer: 'B',
    explanation:
      '−3x > 11 − 5 → −3x > 6. Bagi kedua ruas dengan −3 (balik tanda!) → x < −2.',
  },
  {
    id: 'alg-pg-4',
    question: 'Diketahui SPLDV: 2x + y = 11 dan x − y = 1. Nilai dari x + y adalah:',
    options: [
      { key: 'A', label: '5' },
      { key: 'B', label: '6' },
      { key: 'C', label: '7' },
      { key: 'D', label: '8' },
    ],
    answer: 'C',
    explanation:
      'Jumlahkan kedua persamaan: 3x = 12 → x = 4. Substitusi ke x − y = 1 → y = 3. Maka x + y = 4 + 3 = 7.',
  },
  {
    id: 'alg-pg-5',
    question:
      'Nilai diskriminan dari persamaan kuadrat 2x² − 4x + 2 = 0 adalah 0. Artinya persamaan tersebut memiliki:',
    options: [
      { key: 'A', label: 'Dua akar nyata berbeda' },
      { key: 'B', label: 'Satu akar nyata kembar' },
      { key: 'C', label: 'Tidak ada akar nyata' },
      { key: 'D', label: 'Tiga akar berbeda' },
    ],
    answer: 'B',
    explanation:
      'D = (−4)² − 4(2)(2) = 16 − 16 = 0 → kurva menyinggung sumbu X di satu titik (x = 1).',
  },
];

const ALJABAR_ESSAY: EssayQuestion[] = [
  {
    id: 'alg-ur-1',
    question:
      'Jumlah dua bilangan asli adalah 21, sedangkan selisih kedua bilangan tersebut adalah 5. Modelkan ke dalam SPLDV dan tentukan kedua bilangan itu!',
    answer: '13 dan 8',
    steps:
      'Model: x + y = 21 dan x − y = 5. Dijumlahkan: 2x = 26 → x = 13, lalu y = 21 − 13 = 8.',
  },
  {
    id: 'alg-ur-2',
    question:
      'Sebuah persegi panjang memiliki panjang (x + 5) cm dan lebar (x − 2) cm. Jika kelilingnya 34 cm, tentukan nilai x serta luas persegi panjang tersebut!',
    answer: 'x = 7 dan Luas = 60 cm²',
    steps:
      'K = 2((x + 5) + (x − 2)) = 34 → 2x + 3 = 17 → 2x = 14 → x = 7. Panjang = 12 cm, lebar = 5 cm, sehingga Luas = 12 × 5 = 60 cm².',
  },
];

// =========================================================
// DATA EVALUASI — MODUL 2: GEOMETRI
// =========================================================
const GEOMETRI_MCQ: McqQuestion[] = [
  {
    id: 'geo-pg-1',
    question: 'Besar sudut pelurus (suplemen) dari sudut sebesar 65° adalah:',
    options: [
      { key: 'A', label: '25°' },
      { key: 'B', label: '115°' },
      { key: 'C', label: '125°' },
      { key: 'D', label: '295°' },
    ],
    answer: 'B',
    explanation: 'Sudut berpelurus berjumlah 180°, maka 180° − 65° = 115°.',
  },
  {
    id: 'geo-pg-2',
    question:
      'Luas sebuah trapesium yang memiliki panjang sisi sejajar 10 cm dan 16 cm serta tinggi 8 cm adalah:',
    options: [
      { key: 'A', label: '104 cm²' },
      { key: 'B', label: '128 cm²' },
      { key: 'C', label: '208 cm²' },
      { key: 'D', label: '64 cm²' },
    ],
    answer: 'A',
    explanation: 'L = ½ × (10 + 16) × 8 = ½ × 26 × 8 = 104 cm².',
  },
  {
    id: 'geo-pg-3',
    question:
      'Panjang sisi miring segitiga siku-siku dengan panjang kedua sisi siku-siku 5 cm dan 12 cm adalah:',
    options: [
      { key: 'A', label: '11 cm' },
      { key: 'B', label: '13 cm' },
      { key: 'C', label: '15 cm' },
      { key: 'D', label: '17 cm' },
    ],
    answer: 'B',
    explanation: 'c = √(5² + 12²) = √(25 + 144) = √169 = 13 cm (Tripel 5-12-13).',
  },
  {
    id: 'geo-pg-4',
    question:
      'Diketahui sudut pusat AOB pada sebuah lingkaran sebesar 120°. Jika sudut keliling ACB menghadap busur AB yang sama, besar ∠ACB adalah:',
    options: [
      { key: 'A', label: '40°' },
      { key: 'B', label: '60°' },
      { key: 'C', label: '120°' },
      { key: 'D', label: '240°' },
    ],
    answer: 'B',
    explanation: 'Sudut keliling = ½ × sudut pusat = ½ × 120° = 60°.',
  },
  {
    id: 'geo-pg-5',
    question:
      'Sebuah kubus memiliki panjang rusuk 6 cm. Volume dan luas permukaan kubus tersebut berturut-turut adalah:',
    options: [
      { key: 'A', label: '36 cm³ dan 216 cm²' },
      { key: 'B', label: '216 cm³ dan 216 cm²' },
      { key: 'C', label: '216 cm³ dan 144 cm²' },
      { key: 'D', label: '128 cm³ dan 216 cm²' },
    ],
    answer: 'B',
    explanation: 'V = 6³ = 216 cm³ dan LP = 6 × 6² = 216 cm².',
  },
];

const GEOMETRI_ESSAY: EssayQuestion[] = [
  {
    id: 'geo-ur-1',
    question:
      'Sebuah roda sepeda memiliki diameter 56 cm. Jika roda berputar sebanyak 100 kali penuh, berapa meter jarak yang ditempuh sepeda tersebut? (Gunakan π = 22/7)',
    answer: '176 meter',
    steps:
      'K = πd = (22/7) × 56 = 176 cm. Jarak = 176 cm × 100 = 17.600 cm = 176 meter.',
  },
  {
    id: 'geo-ur-2',
    question:
      'Sebuah bangun berbentuk kerucut memiliki jari-jari alas 7 cm dan tinggi 24 cm. Tentukan: (a) panjang garis pelukis s, (b) luas selimut kerucut, dan (c) volume kerucut!',
    answer: 's = 25 cm; L_selimut = 550 cm²; V = 1.232 cm³',
    steps:
      '(a) s = √(7² + 24²) = √625 = 25 cm. (b) L_selimut = πrs = (22/7) × 7 × 25 = 550 cm². (c) V = ⅓ × (22/7) × 49 × 24 = 1.232 cm³.',
  },
];

// =========================================================
// KOMPONEN DIAGRAM SVG — MODUL 1: ALJABAR
// =========================================================
function AnatomiAljabarSvg() {
  return (
    <figure className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-2">
      <svg
        viewBox="0 0 460 192"
        className="w-full max-w-xl mx-auto rounded-xl bg-white border border-slate-200"
        role="img"
        aria-label="Anatomi bentuk aljabar 3x² + 5y − 7"
      >
        <defs>
          <marker id="arrBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,1 L10,5 L0,9 z" fill="#4F46E5" />
          </marker>
          <marker id="arrTeal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,1 L10,5 L0,9 z" fill="#0D9488" />
          </marker>
          <marker id="arrAmber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,1 L10,5 L0,9 z" fill="#D97706" />
          </marker>
          <marker id="arrRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,1 L10,5 L0,9 z" fill="#DC2626" />
          </marker>
        </defs>

        <text x="230" y="20" textAnchor="middle" fill="#0B1741" fontSize="11" fontWeight="800" letterSpacing="0.5">
          ANATOMI BENTUK ALJABAR
        </text>

        <rect x="44" y="34" width="60" height="19" rx="5" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.2" />
        <text x="74" y="47" textAnchor="middle" fill="#4338CA" fontSize="9.5" fontWeight="700">Koefisien</text>
        <line x1="80" y1="53" x2="104" y2="79" stroke="#4F46E5" strokeWidth="1.5" markerEnd="url(#arrBlue)" />

        <rect x="114" y="34" width="56" height="19" rx="5" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1.2" />
        <text x="142" y="47" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="700">Variabel</text>
        <line x1="142" y1="53" x2="145" y2="83" stroke="#0D9488" strokeWidth="1.5" markerEnd="url(#arrTeal)" />

        <rect x="180" y="34" width="58" height="19" rx="5" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
        <text x="209" y="47" textAnchor="middle" fill="#B45309" fontSize="9.5" fontWeight="700">Eksponen</text>
        <line x1="196" y1="53" x2="177" y2="70" stroke="#D97706" strokeWidth="1.5" markerEnd="url(#arrAmber)" />

        <rect x="246" y="34" width="58" height="19" rx="5" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.2" />
        <text x="275" y="47" textAnchor="middle" fill="#4338CA" fontSize="9.5" fontWeight="700">Koefisien</text>
        <line x1="268" y1="53" x2="253" y2="79" stroke="#4F46E5" strokeWidth="1.5" markerEnd="url(#arrBlue)" />

        <rect x="312" y="34" width="54" height="19" rx="5" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1.2" />
        <text x="339" y="47" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="700">Variabel</text>
        <line x1="322" y1="53" x2="294" y2="83" stroke="#0D9488" strokeWidth="1.5" markerEnd="url(#arrTeal)" />

        <rect x="374" y="34" width="60" height="19" rx="5" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
        <text x="404" y="47" textAnchor="middle" fill="#B91C1C" fontSize="9.5" fontWeight="700">Konstanta</text>
        <line x1="395" y1="53" x2="369" y2="79" stroke="#DC2626" strokeWidth="1.5" markerEnd="url(#arrRed)" />

        <text x="114" y="114" textAnchor="middle" fill="#4F46E5" fontSize="36" fontWeight="800">3</text>
        <text x="148" y="114" textAnchor="middle" fill="#0D9488" fontSize="36" fontWeight="800">x</text>
        <text x="169" y="90" textAnchor="middle" fill="#D97706" fontSize="22" fontWeight="800">2</text>

        <text x="208" y="112" textAnchor="middle" fill="#475569" fontSize="30" fontWeight="700">+</text>

        <text x="248" y="114" textAnchor="middle" fill="#4F46E5" fontSize="36" fontWeight="800">5</text>
        <text x="283" y="114" textAnchor="middle" fill="#0D9488" fontSize="36" fontWeight="800">y</text>

        <text x="323" y="112" textAnchor="middle" fill="#475569" fontSize="30" fontWeight="700">−</text>

        <text x="362" y="114" textAnchor="middle" fill="#DC2626" fontSize="36" fontWeight="800">7</text>

        <path d="M92,126 L92,135 L178,135 L178,126" fill="none" stroke="#334155" strokeWidth="2" />
        <text x="135" y="151" textAnchor="middle" fill="#0B1741" fontSize="10.5" fontWeight="700">Suku 1 (3x²)</text>

        <path d="M228,126 L228,135 L302,135 L302,126" fill="none" stroke="#334155" strokeWidth="2" />
        <text x="265" y="151" textAnchor="middle" fill="#0B1741" fontSize="10.5" fontWeight="700">Suku 2 (5y)</text>

        <path d="M342,126 L342,135 L380,135 L380,126" fill="none" stroke="#DC2626" strokeWidth="2" />
        <text x="361" y="151" textAnchor="middle" fill="#B91C1C" fontSize="10.5" fontWeight="700">Suku 3 (−7)</text>

        <text x="230" y="176" textAnchor="middle" fill="#475569" fontSize="9.5" fontStyle="italic">
          Total 3 suku (trinomial): 3x², 5y, dan −7 | Tanda ‘−’ melekat pada konstanta (−7).
        </text>
      </svg>
      <figcaption className="text-[11px] text-slate-600 text-center font-medium">
        Gambar 1. Anatomi bentuk aljabar pada ekspresi 3x² + 5y − 7.
      </figcaption>
    </figure>
  );
}

function SpldvGraphSvg() {
  const left = 40;
  const top = 28;
  const w = 300;
  const h = 190;
  const toX = (x: number) => left + ((x + 1) / 8) * w;
  const toY = (y: number) => top + ((7 - y) / 10) * h;

  return (
    <figure className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-2">
      <svg
        viewBox="0 0 380 264"
        className="w-full max-w-lg mx-auto rounded-xl bg-white border border-slate-200"
        role="img"
        aria-label="Grafik penyelesaian SPLDV x + y = 6 dan x - y = 2 di titik (4, 2)"
      >
        <text x="190" y="18" textAnchor="middle" fill="#0B1741" fontSize="11" fontWeight="800">
          Grafik SPLDV: x + y = 6 dan x − y = 2
        </text>

        {[-1, 0, 1, 2, 3, 4, 5, 6, 7].map((gx) => (
          <g key={`gx-${gx}`}>
            <line x1={toX(gx)} y1={top} x2={toX(gx)} y2={top + h} stroke="#E2E8F0" strokeDasharray="3 3" strokeWidth="1" />
            <text x={toX(gx)} y={toY(0) + 14} textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="600">
              {gx}
            </text>
          </g>
        ))}
        {[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map((gy) => (
          <g key={`gy-${gy}`}>
            <line x1={left} y1={toY(gy)} x2={left + w} y2={toY(gy)} stroke="#E2E8F0" strokeDasharray="3 3" strokeWidth="1" />
            {gy !== 0 && (
              <text x={toX(0) - 6} y={toY(gy) + 3} textAnchor="end" fill="#475569" fontSize="8.5" fontWeight="600">
                {gy}
              </text>
            )}
          </g>
        ))}

        <line x1={left} y1={toY(0)} x2={left + w} y2={toY(0)} stroke="#0B1741" strokeWidth="1.6" />
        <line x1={toX(0)} y1={top} x2={toX(0)} y2={top + h} stroke="#0B1741" strokeWidth="1.6" />

        <line x1={toX(-1)} y1={toY(7)} x2={toX(7)} y2={toY(-1)} stroke="#4F46E5" strokeWidth="3" />
        <line x1={toX(-1)} y1={toY(-3)} x2={toX(7)} y2={toY(5)} stroke="#0D9488" strokeWidth="3" />

        <line x1={toX(0)} y1={toY(2)} x2={toX(4)} y2={toY(2)} stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.5" />
        <line x1={toX(4)} y1={toY(0)} x2={toX(4)} y2={toY(2)} stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.5" />

        <circle cx={toX(0)} cy={toY(6)} r="4" fill="#4F46E5" />
        <text x={toX(0) + 7} y={toY(6) + 3} fill="#312E81" fontSize="9" fontWeight="700">(0, 6)</text>

        <circle cx={toX(6)} cy={toY(0)} r="4" fill="#4F46E5" />
        <text x={toX(6)} y={toY(0) - 8} textAnchor="middle" fill="#312E81" fontSize="9" fontWeight="700">(6, 0)</text>

        <circle cx={toX(0)} cy={toY(-2)} r="4" fill="#0D9488" />
        <text x={toX(0) + 7} y={toY(-2) + 3} fill="#115E59" fontSize="9" fontWeight="700">(0, −2)</text>

        <circle cx={toX(2)} cy={toY(0)} r="4" fill="#0D9488" />
        <text x={toX(2)} y={toY(0) + 15} textAnchor="middle" fill="#115E59" fontSize="9" fontWeight="700">(2, 0)</text>

        <circle cx={toX(4)} cy={toY(2)} r="5.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.8" />
        <rect x={toX(4) + 10} y={toY(2) - 44} width="100" height="30" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
        <text x={toX(4) + 16} y={toY(2) - 31} fill="#991B1B" fontSize="8.5" fontWeight="800">Titik Potong (Solusi)</text>
        <text x={toX(4) + 16} y={toY(2) - 20} fill="#DC2626" fontSize="9" fontWeight="800">(x, y) = (4, 2)</text>

        <line x1="65" y1="242" x2="88" y2="242" stroke="#4F46E5" strokeWidth="3" />
        <text x="93" y="245" fill="#0B1741" fontSize="9" fontWeight="700">x + y = 6</text>
        <line x1="175" y1="242" x2="198" y2="242" stroke="#0D9488" strokeWidth="3" />
        <text x="203" y="245" fill="#0B1741" fontSize="9" fontWeight="700">x − y = 2</text>
        <text x="290" y="245" fill="#475569" fontSize="9" fontWeight="700">Sumbu X &amp; Y</text>
      </svg>
      <figcaption className="text-[11px] text-slate-600 text-center font-medium">
        Gambar 2. Penyelesaian visual SPLDV x + y = 6 dan x − y = 2 berpotongan tepat di (4, 2).
      </figcaption>
    </figure>
  );
}

function QuadraticGraphSvg() {
  const left = 42;
  const top = 30;
  const w = 296;
  const h = 196;
  const toX = (x: number) => left + ((x + 2.5) / 7) * w;
  const toY = (y: number) => top + ((6 - y) / 11) * h;

  const pts: string[] = [];
  for (let i = 0; i <= 62; i++) {
    const x = -2.1 + i * 0.1;
    const y = x * x - 2 * x - 3;
    pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
  }

  return (
    <figure className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-2">
      <svg
        viewBox="0 0 380 260"
        className="w-full max-w-lg mx-auto rounded-xl bg-white border border-slate-200"
        role="img"
        aria-label="Grafik fungsi kuadrat f(x) = x² − 2x − 3"
      >
        <text x="190" y="18" textAnchor="middle" fill="#0B1741" fontSize="11" fontWeight="800">
          f(x) = x² − 2x − 3 (D = 16 &gt; 0, 2 Akar Nyata)
        </text>

        {[-2, -1, 0, 1, 2, 3, 4].map((gx) => (
          <g key={`qx-${gx}`}>
            <line x1={toX(gx)} y1={top} x2={toX(gx)} y2={top + h} stroke="#E2E8F0" strokeDasharray="3 3" strokeWidth="1" />
            <text x={toX(gx)} y={toY(0) + 14} textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="600">
              {gx}
            </text>
          </g>
        ))}
        {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((gy) => (
          <g key={`qy-${gy}`}>
            <line x1={left} y1={toY(gy)} x2={left + w} y2={toY(gy)} stroke="#E2E8F0" strokeDasharray="3 3" strokeWidth="1" />
            {gy !== 0 && gy % 2 === 0 && (
              <text x={toX(0) - 6} y={toY(gy) + 3} textAnchor="end" fill="#475569" fontSize="8.5" fontWeight="600">
                {gy}
              </text>
            )}
          </g>
        ))}

        <line x1={left} y1={toY(0)} x2={left + w} y2={toY(0)} stroke="#0B1741" strokeWidth="1.5" />
        <line x1={toX(0)} y1={top} x2={toX(0)} y2={top + h} stroke="#0B1741" strokeWidth="1.5" />

        <line x1={toX(1)} y1={top} x2={toX(1)} y2={top + h} stroke="#D97706" strokeDasharray="5 4" strokeWidth="2" />

        <polyline points={pts.join(' ')} fill="none" stroke="#4F46E5" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />

        <circle cx={toX(-1)} cy={toY(0)} r="4.5" fill="#0D9488" stroke="#fff" strokeWidth="1.5" />
        <rect x={toX(-1) - 48} y={toY(0) - 44} width="64" height="27" rx="5" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1" />
        <text x={toX(-1) - 16} y={toY(0) - 32} textAnchor="middle" fill="#0F766E" fontSize="8.2" fontWeight="800">Akar x₁ = −1</text>
        <text x={toX(-1) - 16} y={toY(0) - 22} textAnchor="middle" fill="#115E59" fontSize="8">(−1, 0)</text>

        <circle cx={toX(3)} cy={toY(0)} r="4.5" fill="#0D9488" stroke="#fff" strokeWidth="1.5" />
        <rect x={toX(3) - 14} y={toY(0) - 44} width="62" height="27" rx="5" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1" />
        <text x={toX(3) + 17} y={toY(0) - 32} textAnchor="middle" fill="#0F766E" fontSize="8.2" fontWeight="800">Akar x₂ = 3</text>
        <text x={toX(3) + 17} y={toY(0) - 22} textAnchor="middle" fill="#115E59" fontSize="8">(3, 0)</text>

        <circle cx={toX(0)} cy={toY(-3)} r="4" fill="#475569" stroke="#fff" strokeWidth="1.5" />
        <text x={toX(0) - 8} y={toY(-3) + 4} textAnchor="end" fill="#334155" fontSize="8.2" fontWeight="700">(0, −3)</text>

        <circle cx={toX(1)} cy={toY(-4)} r="5" fill="#DC2626" stroke="#fff" strokeWidth="1.6" />
        <rect x={toX(1) + 14} y={toY(-4) - 8} width="106" height="20" rx="5" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1" />
        <text x={toX(1) + 67} y={toY(-4) + 5} textAnchor="middle" fill="#991B1B" fontSize="8.2" fontWeight="800">Puncak Min (1, −4)</text>

        <line x1="62" y1="244" x2="86" y2="244" stroke="#4F46E5" strokeWidth="3" />
        <text x="91" y="247" fill="#0B1741" fontSize="9" fontWeight="700">Kurva f(x) = x² − 2x − 3</text>
        <line x1="218" y1="244" x2="242" y2="244" stroke="#D97706" strokeDasharray="4 3" strokeWidth="2" />
        <text x="247" y="247" fill="#92400E" fontSize="9" fontWeight="700">Sumbu Simetri x = 1</text>
      </svg>
      <figcaption className="text-[11px] text-slate-600 text-center font-medium">
        Gambar 3. Grafik fungsi kuadrat f(x) = x² − 2x − 3 dengan akar (−1, 0) &amp; (3, 0) serta titik puncak minimum (1, −4).
      </figcaption>
    </figure>
  );
}

// =========================================================
// KOMPONEN DIAGRAM SVG — MODUL 2: GEOMETRI
// =========================================================
function AngleWedges({ cx, cy, nums }: { cx: number; cy: number; nums: [string, string, string, string] }) {
  const r = 27;
  const dx = 14.3;
  const dy = 22.9;
  return (
    <g>
      <path d={`M${cx},${cy} L${cx - r},${cy} A${r},${r} 0 0 1 ${cx + dx},${cy - dy} Z`} fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
      <path d={`M${cx},${cy} L${cx + dx},${cy - dy} A${r},${r} 0 0 1 ${cx + r},${cy} Z`} fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.2" />
      <path d={`M${cx},${cy} L${cx - dx},${cy + dy} A${r},${r} 0 0 1 ${cx - r},${cy} Z`} fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.2" />
      <path d={`M${cx},${cy} L${cx + r},${cy} A${r},${r} 0 0 1 ${cx - dx},${cy + dy} Z`} fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />

      <text x={cx - 12} y={cy - 11} textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">{nums[0]}</text>
      <text x={cx + 18} y={cy - 5} textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="800">{nums[1]}</text>
      <text x={cx - 18} y={cy + 12} textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="800">{nums[2]}</text>
      <text x={cx + 12} y={cy + 18} textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">{nums[3]}</text>
    </g>
  );
}

function TransversalSvg() {
  return (
    <figure className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-7">
          <svg
            viewBox="0 0 320 236"
            className="w-full max-w-sm mx-auto rounded-xl bg-white border border-slate-200"
            role="img"
            aria-label="Dua garis sejajar k dan l dipotong garis transversal t"
          >
            <text x="160" y="18" textAnchor="middle" fill="#0B1741" fontSize="10.5" fontWeight="800">
              DUA GARIS SEJAJAR (k ∥ l) &amp; TRANSVERSAL t
            </text>

            <AngleWedges cx={175} cy={80} nums={['1', '2', '3', '4']} />
            <AngleWedges cx={115} cy={176} nums={['5', '6', '7', '8']} />

            <line x1="36" y1="80" x2="278" y2="80" stroke="#081236" strokeWidth="3" />
            <polygon points="242,75 253,80 242,85" fill="#0D9488" />
            <text x="24" y="84" textAnchor="middle" fill="#081236" fontSize="13" fontWeight="800">k</text>
            <text x="294" y="84" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="800">(k∥l)</text>

            <line x1="36" y1="176" x2="278" y2="176" stroke="#081236" strokeWidth="3" />
            <polygon points="242,171 253,176 242,181" fill="#0D9488" />
            <text x="24" y="180" textAnchor="middle" fill="#081236" fontSize="13" fontWeight="800">l</text>

            <line x1="82" y1="229" x2="208" y2="27" stroke="#4F46E5" strokeWidth="3" />
            <text x="215" y="34" fill="#4F46E5" fontSize="13" fontWeight="800">t</text>
          </svg>
        </div>

        <div className="md:col-span-5 bg-white border border-slate-200 rounded-xl p-3.5 space-y-2.5 text-xs">
          <p className="font-extrabold text-[#0B1741] text-center md:text-left uppercase tracking-wider text-[11px]">
            Kunci Warna Sudut
          </p>
          <div className="flex items-start gap-2">
            <span className="w-4 h-4 rounded bg-amber-100 border border-amber-500 shrink-0 mt-0.5" />
            <p className="text-amber-900 font-bold leading-snug">
              ∠1 = ∠4 = ∠5 = ∠8 <span className="block font-normal text-slate-600">Sudut Tumpul</span>
            </p>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-4 h-4 rounded bg-teal-100 border border-teal-500 shrink-0 mt-0.5" />
            <p className="text-teal-900 font-bold leading-snug">
              ∠2 = ∠3 = ∠6 = ∠7 <span className="block font-normal text-slate-600">Sudut Lancip</span>
            </p>
          </div>
          <div className="pt-2 border-t border-slate-200 space-y-1 text-[11px] text-slate-700">
            <p><strong>Kuning + Toska = 180°</strong> (Berpelurus / Sepihak)</p>
            <p><strong>Sehadap:</strong> ∠1 = ∠5, ∠2 = ∠6</p>
            <p><strong>Dalam Berseberangan:</strong> ∠3 = ∠6, ∠4 = ∠5</p>
            <p><strong>Dalam Sepihak:</strong> ∠3 + ∠5 = 180°</p>
          </div>
        </div>
      </div>
      <figcaption className="text-[11px] text-slate-600 text-center font-medium">
        Gambar 1. Hubungan warna sudut pada dua garis sejajar (k ∥ l) dipotong garis transversal t.
      </figcaption>
    </figure>
  );
}

function Shapes2DGrid() {
  const shapes = [
    {
      name: 'Persegi',
      formula: 'L = s²  |  K = 4s',
      svg: (
        <svg viewBox="0 0 110 82" className="w-full h-20">
          <rect x="28" y="14" width="54" height="54" fill="#EEF2FF" stroke="#312E81" strokeWidth="2.5" />
          <text x="55" y="45" textAnchor="middle" fill="#312E81" fontSize="11" fontWeight="800">s × s</text>
          <text x="55" y="79" textAnchor="middle" fill="#312E81" fontSize="9.5" fontWeight="700">s</text>
          <text x="90" y="44" fill="#312E81" fontSize="9.5" fontWeight="700">s</text>
        </svg>
      ),
    },
    {
      name: 'Persegi Panjang',
      formula: 'L = p × l  |  K = 2(p + l)',
      svg: (
        <svg viewBox="0 0 110 82" className="w-full h-20">
          <rect x="16" y="19" width="76" height="44" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2.5" />
          <text x="54" y="44" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="800">p × l</text>
          <text x="54" y="76" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="700">p</text>
          <text x="100" y="44" fill="#0F766E" fontSize="9.5" fontWeight="700">l</text>
        </svg>
      ),
    },
    {
      name: 'Segitiga',
      formula: 'L = ½ × a × t',
      svg: (
        <svg viewBox="0 0 110 82" className="w-full h-20">
          <polygon points="55,14 14,66 96,66" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
          <line x1="55" y1="14" x2="55" y2="66" stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.8" />
          <polyline points="55,58 63,58 63,66" fill="none" stroke="#DC2626" strokeWidth="1.4" />
          <text x="46" y="46" fill="#DC2626" fontSize="9.5" fontWeight="800">t</text>
          <text x="55" y="78" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="700">a (alas)</text>
        </svg>
      ),
    },
    {
      name: 'Jajar Genjang',
      formula: 'L = a × t',
      svg: (
        <svg viewBox="0 0 110 82" className="w-full h-20">
          <polygon points="30,18 96,18 80,64 14,64" fill="#FCE7F3" stroke="#9D174D" strokeWidth="2.5" />
          <line x1="30" y1="18" x2="30" y2="64" stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.8" />
          <text x="23" y="44" fill="#DC2626" fontSize="9.5" fontWeight="800">t</text>
          <text x="47" y="77" textAnchor="middle" fill="#831843" fontSize="9.5" fontWeight="700">a (alas)</text>
        </svg>
      ),
    },
    {
      name: 'Belah Ketupat',
      formula: 'L = ½ × d₁ × d₂',
      svg: (
        <svg viewBox="0 0 110 82" className="w-full h-20">
          <polygon points="55,10 92,41 55,72 18,41" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2.5" />
          <line x1="18" y1="41" x2="92" y2="41" stroke="#0369A1" strokeDasharray="3 3" strokeWidth="1.6" />
          <line x1="55" y1="10" x2="55" y2="72" stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.6" />
          <text x="36" y="36" fill="#0369A1" fontSize="8.8" fontWeight="800">d₁</text>
          <text x="61" y="29" fill="#DC2626" fontSize="8.8" fontWeight="800">d₂</text>
        </svg>
      ),
    },
    {
      name: 'Trapesium',
      formula: 'L = ½ × (a + b) × t',
      svg: (
        <svg viewBox="0 0 110 82" className="w-full h-20">
          <polygon points="32,18 78,18 94,64 16,64" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.5" />
          <line x1="32" y1="18" x2="32" y2="64" stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.8" />
          <text x="55" y="13" textAnchor="middle" fill="#166534" fontSize="9" fontWeight="700">a</text>
          <text x="55" y="77" textAnchor="middle" fill="#166534" fontSize="9" fontWeight="700">b</text>
          <text x="25" y="45" fill="#DC2626" fontSize="9.5" fontWeight="800">t</text>
        </svg>
      ),
    },
  ];

  return (
    <figure className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-2.5">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {shapes.map((s) => (
          <div
            key={s.name}
            className="bg-white border border-slate-200 rounded-xl p-2.5 flex flex-col items-center text-center gap-1"
          >
            <p className="text-[11px] font-extrabold text-[#0B1741]">{s.name}</p>
            {s.svg}
            <p className="text-[10px] font-bold text-slate-600">{s.formula}</p>
          </div>
        ))}
      </div>
      <figcaption className="text-[11px] text-slate-600 text-center font-medium">
        Gambar 2. Enam bangun datar utama beserta simbol dimensi dan rumus luas.
      </figcaption>
    </figure>
  );
}

function PythagorasProofSvg() {
  const cLines1 = [1, 2, 3, 4].map((i) => ({
    x1: 150 + i * 12,
    y1: 115 - i * 16,
    x2: 230 + i * 12,
    y2: 175 - i * 16,
  }));
  const cLines2 = [1, 2, 3, 4].map((i) => ({
    x1: 150 + i * 16,
    y1: 115 + i * 12,
    x2: 210 + i * 16,
    y2: 35 + i * 12,
  }));

  return (
    <figure className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-2">
      <svg
        viewBox="60 15 260 262"
        className="w-full max-w-sm mx-auto rounded-xl bg-white border border-slate-200"
        role="img"
        aria-label="Bukti visual Teorema Pythagoras 3² + 4² = 5²"
      >
        <text x="190" y="29" textAnchor="middle" fill="#0B1741" fontSize="9.5" fontWeight="800">
          a² + b² = c² (9 + 16 = 25)
        </text>

        <rect x="90" y="115" width="60" height="60" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
        {[1, 2].map((i) => (
          <g key={`ag-${i}`}>
            <line x1={90 + i * 20} y1="115" x2={90 + i * 20} y2="175" stroke="#5EEAD4" strokeWidth="1" />
            <line x1="90" y1={115 + i * 20} x2="150" y2={115 + i * 20} stroke="#5EEAD4" strokeWidth="1" />
          </g>
        ))}
        <text x="120" y="142" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="800">a² = 3²</text>
        <text x="120" y="155" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="800">= 9</text>

        <rect x="150" y="175" width="80" height="80" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2" />
        {[1, 2, 3].map((i) => (
          <g key={`bg-${i}`}>
            <line x1={150 + i * 20} y1="175" x2={150 + i * 20} y2="255" stroke="#A5B4FC" strokeWidth="1" />
            <line x1="150" y1={175 + i * 20} x2="230" y2={175 + i * 20} stroke="#A5B4FC" strokeWidth="1" />
          </g>
        ))}
        <text x="190" y="212" textAnchor="middle" fill="#3730A3" fontSize="9.5" fontWeight="800">b² = 4²</text>
        <text x="190" y="225" textAnchor="middle" fill="#3730A3" fontSize="9.5" fontWeight="800">= 16</text>

        <polygon points="150,115 230,175 290,95 210,35" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        {cLines1.map((l, idx) => (
          <line key={`c1-${idx}`} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="#FCA5A5" strokeWidth="1" />
        ))}
        {cLines2.map((l, idx) => (
          <line key={`c2-${idx}`} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="#FCA5A5" strokeWidth="1" />
        ))}
        <text x="220" y="102" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="800">c² = 5²</text>
        <text x="220" y="115" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="800">= 25</text>

        <polygon points="150,115 150,175 230,175" fill="#FEF9C3" stroke="#081236" strokeWidth="2.5" />
        <polyline points="150,165 160,165 160,175" fill="none" stroke="#081236" strokeWidth="1.5" />
        <text x="163" y="149" fill="#0B1741" fontSize="9" fontWeight="800">a = 3</text>
        <text x="190" y="168" textAnchor="middle" fill="#0B1741" fontSize="9" fontWeight="800">b = 4</text>
        <text x="198" y="140" fill="#991B1B" fontSize="9" fontWeight="800">c = 5</text>
      </svg>
      <figcaption className="text-[11px] text-slate-600 text-center font-medium">
        Gambar 3. Bukti visual Teorema Pythagoras: luas persegi sisi a (9) + sisi b (16) = sisi miring c (25).
      </figcaption>
    </figure>
  );
}

function CircleElementsSvg() {
  return (
    <figure className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-6">
          <svg
            viewBox="0 0 280 264"
            className="w-full max-w-xs mx-auto rounded-xl bg-white border border-slate-200"
            role="img"
            aria-label="Unsur-unsur lingkaran"
          >
            <path d="M140,134 L164.6,42.2 A95,95 0 0 1 230.4,104.6 Z" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
            <text x="184" y="96" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="800">Juring</text>
            <path d="M164.6,42.2 A95,95 0 0 1 230.4,104.6" fill="none" stroke="#0F766E" strokeWidth="4.5" />
            <text x="218" y="61" fill="#0F766E" fontSize="10" fontWeight="800">Busur</text>

            <path d="M218.8,187 A95,95 0 0 1 61.2,187 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <text x="140" y="210" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="800">Tembereng</text>

            <circle cx="140" cy="134" r="95" fill="none" stroke="#081236" strokeWidth="2.8" />

            <line x1="45" y1="134" x2="235" y2="134" stroke="#4F46E5" strokeWidth="2.5" />
            <text x="90" y="126" textAnchor="middle" fill="#312E81" fontSize="9.5" fontWeight="800">Diameter (d)</text>
            <text x="190" y="149" textAnchor="middle" fill="#312E81" fontSize="9.5" fontWeight="800">Jari-jari (r)</text>

            <line x1="61.2" y1="187" x2="218.8" y2="187" stroke="#B45309" strokeWidth="2.5" />
            <text x="180" y="179" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="800">Tali Busur</text>

            <line x1="140" y1="134" x2="140" y2="187" stroke="#DC2626" strokeDasharray="4 3" strokeWidth="2" />
            <polyline points="140,179 148,179 148,187" fill="none" stroke="#DC2626" strokeWidth="1.4" />
            <text x="134" y="164" textAnchor="end" fill="#DC2626" fontSize="9.5" fontWeight="800">Apotema</text>

            <circle cx="140" cy="134" r="4.5" fill="#081236" />
            <text x="148" y="125" fill="#081236" fontSize="11" fontWeight="800">O</text>
          </svg>
        </div>

        <div className="md:col-span-6 bg-white border border-slate-200 rounded-xl p-3.5 text-xs space-y-1.5">
          <p className="font-extrabold text-[#0B1741] uppercase tracking-wider text-[11px] text-center md:text-left mb-2">
            Daftar Unsur Lingkaran
          </p>
          {[
            ['Titik Pusat (O)', 'Tepat di tengah lingkaran.'],
            ['Jari-jari (r)', 'Jarak dari pusat ke tepi lingkaran.'],
            ['Diameter (d)', 'Tali busur terpanjang (d = 2 × r).'],
            ['Busur', 'Garis lengkung pada tepi lingkaran.'],
            ['Tali Busur', 'Ruas garis penghubung 2 titik tepi.'],
            ['Juring', 'Daerah diapit 2 jari-jari & 1 busur.'],
            ['Tembereng', 'Daerah diapit tali busur & busur.'],
            ['Apotema', 'Garis tegak lurus pusat ke tali busur.'],
          ].map(([term, desc]) => (
            <p key={term} className="leading-snug text-slate-700">
              <strong className="text-[#0F766E]">{term}:</strong> {desc}
            </p>
          ))}
        </div>
      </div>
      <figcaption className="text-[11px] text-slate-600 text-center font-medium">
        Gambar 4. Unsur-unsur penting pada sebuah lingkaran.
      </figcaption>
    </figure>
  );
}

function Shapes3DGrid() {
  const solids = [
    {
      name: 'Kubus',
      formula: 'V = s³ | LP = 6s²',
      svg: (
        <svg viewBox="0 0 110 86" className="w-full h-[88px]">
          <rect x="22" y="28" width="46" height="46" fill="#E0E7FF" stroke="#312E81" strokeWidth="2" />
          <polygon points="22,28 40,14 86,14 68,28" fill="#EEF2FF" stroke="#312E81" strokeWidth="2" />
          <polygon points="68,28 86,14 86,60 68,74" fill="#C7D2FE" stroke="#312E81" strokeWidth="2" />
          <line x1="22" y1="74" x2="40" y2="60" stroke="#312E81" strokeDasharray="3 2" strokeWidth="1.2" />
          <line x1="40" y1="14" x2="40" y2="60" stroke="#312E81" strokeDasharray="3 2" strokeWidth="1.2" />
          <line x1="40" y1="60" x2="86" y2="60" stroke="#312E81" strokeDasharray="3 2" strokeWidth="1.2" />
          <text x="45" y="84" textAnchor="middle" fill="#312E81" fontSize="9.5" fontWeight="800">s</text>
        </svg>
      ),
    },
    {
      name: 'Balok',
      formula: 'V = p × l × t',
      svg: (
        <svg viewBox="0 0 110 86" className="w-full h-[88px]">
          <rect x="16" y="34" width="56" height="36" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" />
          <polygon points="16,34 36,20 92,20 72,34" fill="#F0FDFA" stroke="#0F766E" strokeWidth="2" />
          <polygon points="72,34 92,20 92,56 72,70" fill="#99F6E4" stroke="#0F766E" strokeWidth="2" />
          <line x1="16" y1="70" x2="36" y2="56" stroke="#0F766E" strokeDasharray="3 2" strokeWidth="1.2" />
          <line x1="36" y1="20" x2="36" y2="56" stroke="#0F766E" strokeDasharray="3 2" strokeWidth="1.2" />
          <line x1="36" y1="56" x2="92" y2="56" stroke="#0F766E" strokeDasharray="3 2" strokeWidth="1.2" />
          <text x="44" y="82" textAnchor="middle" fill="#0F766E" fontSize="9" fontWeight="800">p</text>
          <text x="86" y="70" fill="#0F766E" fontSize="9" fontWeight="800">l</text>
          <text x="9" y="55" fill="#0F766E" fontSize="9" fontWeight="800">t</text>
        </svg>
      ),
    },
    {
      name: 'Limas Segi Empat',
      formula: 'V = ⅓ × L_alas × t',
      svg: (
        <svg viewBox="0 0 110 86" className="w-full h-[88px]">
          <polygon points="55,14 20,70 72,70" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
          <polygon points="55,14 72,70 90,54" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <line x1="20" y1="70" x2="38" y2="54" stroke="#B45309" strokeDasharray="3 2" strokeWidth="1.2" />
          <line x1="38" y1="54" x2="90" y2="54" stroke="#B45309" strokeDasharray="3 2" strokeWidth="1.2" />
          <line x1="55" y1="14" x2="55" y2="62" stroke="#DC2626" strokeDasharray="2 2" strokeWidth="1.6" />
          <text x="61" y="54" fill="#DC2626" fontSize="9" fontWeight="800">t</text>
        </svg>
      ),
    },
    {
      name: 'Tabung',
      formula: 'V = πr²t',
      svg: (
        <svg viewBox="0 0 110 86" className="w-full h-[88px]">
          <path d="M28,22 L28,66 A27,9 0 0 0 82,66 L82,22 Z" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
          <ellipse cx="55" cy="22" rx="27" ry="9" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2" />
          <path d="M28,66 A27,9 0 0 1 82,66" fill="none" stroke="#0369A1" strokeDasharray="3 2" strokeWidth="1.2" />
          <line x1="55" y1="22" x2="82" y2="22" stroke="#DC2626" strokeWidth="1.8" />
          <circle cx="55" cy="22" r="2.2" fill="#DC2626" />
          <text x="68" y="34" fill="#DC2626" fontSize="9" fontWeight="800">r</text>
          <text x="90" y="48" fill="#0369A1" fontSize="9" fontWeight="800">t</text>
        </svg>
      ),
    },
    {
      name: 'Kerucut',
      formula: 'V = ⅓πr²t',
      svg: (
        <svg viewBox="0 0 110 86" className="w-full h-[88px]">
          <path d="M55,12 L26,66 A29,10 0 0 0 84,66 Z" fill="#FCE7F3" stroke="#9D174D" strokeWidth="2" />
          <path d="M26,66 A29,10 0 0 1 84,66" fill="none" stroke="#9D174D" strokeDasharray="3 2" strokeWidth="1.2" />
          <line x1="55" y1="12" x2="55" y2="66" stroke="#DC2626" strokeDasharray="3 2" strokeWidth="1.6" />
          <line x1="55" y1="66" x2="84" y2="66" stroke="#DC2626" strokeWidth="1.6" />
          <text x="48" y="46" textAnchor="end" fill="#DC2626" fontSize="9" fontWeight="800">t</text>
          <text x="69" y="63" fill="#DC2626" fontSize="9" fontWeight="800">r</text>
          <text x="76" y="39" fill="#9D174D" fontSize="9" fontWeight="800">s</text>
        </svg>
      ),
    },
    {
      name: 'Bola',
      formula: 'V = (4/3)πr³ | LP = 4πr²',
      svg: (
        <svg viewBox="0 0 110 86" className="w-full h-[88px]">
          <circle cx="55" cy="43" r="29" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.2" />
          <path d="M26,43 A29,9 0 0 0 84,43" fill="none" stroke="#15803D" strokeWidth="1.6" />
          <path d="M26,43 A29,9 0 0 1 84,43" fill="none" stroke="#15803D" strokeDasharray="3 2" strokeWidth="1.2" />
          <line x1="55" y1="43" x2="84" y2="43" stroke="#DC2626" strokeWidth="1.8" />
          <circle cx="55" cy="43" r="2.2" fill="#DC2626" />
          <text x="69" y="38" fill="#DC2626" fontSize="9" fontWeight="800">r</text>
        </svg>
      ),
    },
  ];

  return (
    <figure className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-2.5">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {solids.map((s) => (
          <div
            key={s.name}
            className="bg-white border border-slate-200 rounded-xl p-2.5 flex flex-col items-center text-center gap-1"
          >
            <p className="text-[11px] font-extrabold text-[#0B1741]">{s.name}</p>
            {s.svg}
            <p className="text-[10px] font-bold text-slate-600">{s.formula}</p>
          </div>
        ))}
      </div>
      <figcaption className="text-[11px] text-slate-600 text-center font-medium">
        Gambar 5. Ilustrasi enam bangun ruang utama sisi datar dan sisi lengkung.
      </figcaption>
    </figure>
  );
}

// =========================================================
// KOMPONEN EVALUASI INTERAKTIF (BAB 8)
// =========================================================
function EvaluationSection({
  mcq,
  essays,
  answers,
  onSelectAnswer,
  onResetQuiz,
  isModuleCompleted,
  onCompleteModule,
  onBackPrev,
  simHref,
  simLabel,
}: {
  mcq: McqQuestion[];
  essays: EssayQuestion[];
  answers: Record<string, string>;
  onSelectAnswer: (qId: string, optionKey: string, isCorrect: boolean) => void;
  onResetQuiz: (ids: string[]) => void;
  isModuleCompleted: boolean;
  onCompleteModule: () => void;
  onBackPrev: () => void;
  simHref: string;
  simLabel: string;
}) {
  const [openEssays, setOpenEssays] = useState<Record<string, boolean>>({});
  const correctCount = mcq.filter((q) => answers[q.id] === q.answer).length;
  const answeredCount = mcq.filter((q) => Boolean(answers[q.id])).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-600">
          Skor pilihan ganda:{' '}
          <strong className="text-[#0B1741]">
            {correctCount}/{mcq.length}
          </strong>{' '}
          ({answeredCount} terjawab)
        </p>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => onResetQuiz(mcq.map((q) => q.id))}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Ulangi Kuis</span>
          </button>
        )}
      </div>

      <div className="space-y-4">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#1554B8]">
          A. Soal Pilihan Ganda
        </p>
        {mcq.map((q, idx) => {
          const picked = answers[q.id];
          const isCorrect = picked === q.answer;
          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 space-y-3"
            >
              <p className="text-xs sm:text-sm font-bold text-[#0B1741] leading-relaxed">
                {idx + 1}. {q.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt) => {
                  const chosen = picked === opt.key;
                  const showRight = Boolean(picked) && opt.key === q.answer;
                  const showWrong = chosen && !isCorrect;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => onSelectAnswer(q.id, opt.key, opt.key === q.answer)}
                      className={`text-left px-3 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                        showRight
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                          : showWrong
                            ? 'bg-rose-50 border-rose-400 text-rose-900'
                            : 'bg-white border-slate-200 text-slate-800 hover:border-[#1554B8]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md text-[11px] font-black flex items-center justify-center shrink-0 ${
                          showRight
                            ? 'bg-emerald-600 text-white'
                            : showWrong
                              ? 'bg-rose-600 text-white'
                              : 'bg-slate-100 text-[#0B1741]'
                        }`}
                      >
                        {opt.key}
                      </span>
                      <span className="flex-1">{opt.label}</span>
                      {showRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                      {showWrong && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
              {picked && (
                <div
                  className={`p-3 rounded-lg border text-xs font-semibold leading-relaxed ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <strong>{isCorrect ? 'Benar!' : `Jawaban benar: ${q.answer}.`}</strong>{' '}
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="space-y-3 pt-2 border-t border-slate-200">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#1554B8]">
          B. Soal Uraian Kontekstual
        </p>
        {essays.map((eq, idx) => {
          const isOpen = Boolean(openEssays[eq.id]);
          return (
            <div key={eq.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 space-y-2.5">
              <p className="text-xs sm:text-sm font-bold text-[#0B1741] leading-relaxed">
                {idx + 1}. {eq.question}
              </p>
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  setOpenEssays((prev) => ({ ...prev, [eq.id]: !prev[eq.id] }));
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-[#1554B8] text-[11px] font-extrabold text-[#1554B8] cursor-pointer"
              >
                {isOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{isOpen ? 'Sembunyikan Pembahasan' : 'Lihat Kunci & Pembahasan'}</span>
              </button>
              {isOpen && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1 leading-relaxed">
                  <p className="font-extrabold">Jawaban: {eq.answer}</p>
                  <p>{eq.steps}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Aksi Bawah Bab 8 */}
      <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBackPrev}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-extrabold text-slate-700 cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span>Sebelumnya</span>
          </button>

          <button
            type="button"
            onClick={onCompleteModule}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
              isModuleCompleted
                ? 'bg-emerald-100 text-emerald-900'
                : 'bg-slate-100 hover:bg-slate-200 text-[#0B1741]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0" />
            <span>
              {isModuleCompleted
                ? 'Modul Selesai (+60 XP)'
                : 'Tandai Modul Selesai (+60 XP)'}
            </span>
          </button>
        </div>

        <Link
          href={simHref}
          onClick={() => playSfx('enterRoom')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#114496] text-white text-xs font-extrabold transition-colors"
        >
          <Gamepad2 className="w-4 h-4 shrink-0" />
          <span>{simLabel}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </Link>
      </div>
    </div>
  );
}

// =========================================================
// KOMPONEN UTAMA HALAMAN
// =========================================================
function MatematikaMateriContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const articleRef = useRef<HTMLElement | null>(null);

  const initialMod: ModuleId = searchParams?.get('modul') === 'geometri' ? 'geometri' : 'aljabar';
  const rawBab = Number(searchParams?.get('bab'));
  const initialBab = Number.isInteger(rawBab) && rawBab >= 1 && rawBab <= 8 ? rawBab : 1;

  const [activeModule, setActiveModule] = useState<ModuleId>(initialMod);
  const [babByModule, setBabByModule] = useState<Record<ModuleId, number>>({
    aljabar: initialMod === 'aljabar' ? initialBab : 1,
    geometri: initialMod === 'geometri' ? initialBab : 1,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [hydrated, setHydrated] = useState(false);
  const [progress, setProgress] = useState<ProgressState>({
    completedModules: [],
    answers: {},
    readBabs: [],
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ProgressState>;
        setProgress({
          completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
          answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
          readBabs: Array.isArray(parsed.readBabs) ? parsed.readBabs : [],
        });
      }
    } catch {
      // Abaikan jika penyimpanan lokal tidak tersedia
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Abaikan kegagalan simpan
    }
  }, [hydrated, progress]);

  const allChapters = activeModule === 'aljabar' ? ALJABAR_CHAPTERS : GEOMETRI_CHAPTERS;

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allChapters;
    return allChapters.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        `bab ${item.num}`.includes(q)
    );
  }, [allChapters, searchQuery]);

  const selectedBab = babByModule[activeModule];
  const activeChapter = useMemo(() => {
    return (
      filteredChapters.find((c) => c.num === selectedBab) ??
      filteredChapters[0] ??
      null
    );
  }, [filteredChapters, selectedBab]);

  const activeBab = activeChapter?.num ?? selectedBab;
  const activeFilteredIdx = activeChapter
    ? filteredChapters.findIndex((c) => c.num === activeChapter.num)
    : -1;
  const prevChapter = activeFilteredIdx > 0 ? filteredChapters[activeFilteredIdx - 1] : null;
  const nextChapter =
    activeFilteredIdx >= 0 && activeFilteredIdx < filteredChapters.length - 1
      ? filteredChapters[activeFilteredIdx + 1]
      : null;

  const aljabarDone = progress.completedModules.includes('aljabar');
  const geometriDone = progress.completedModules.includes('geometri');
  const totalXp = progress.completedModules.length * 60;
  const isCurrentBabRead = activeChapter
    ? progress.readBabs.includes(`${activeModule}-${activeChapter.num}`)
    : false;

  const scrollToArticle = () => {
    requestAnimationFrame(() => {
      articleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const switchBab = (mod: ModuleId, nextBab: number, markReadBab?: number) => {
    const safeBab = Math.max(1, Math.min(8, nextBab));
    const isSameModule = mod === activeModule;
    playSfx('tab');

    if (markReadBab) {
      const key = `${mod}-${markReadBab}`;
      setProgress((prev) => ({
        ...prev,
        readBabs: prev.readBabs.includes(key) ? prev.readBabs : [...prev.readBabs, key],
      }));
    }

    if (!isSameModule) {
      setSearchQuery('');
    }
    setActiveModule(mod);
    setBabByModule((prev) => ({ ...prev, [mod]: safeBab }));

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('modul', mod);
      url.searchParams.set('bab', String(safeBab));
      window.history.replaceState(null, '', url.toString());
    }

    if (isSameModule) {
      scrollToArticle();
    }
  };

  const handleMarkBabRead = (mod: ModuleId, babNum: number) => {
    playSfx('success');
    const key = `${mod}-${babNum}`;
    setProgress((prev) => ({
      ...prev,
      readBabs: prev.readBabs.includes(key) ? prev.readBabs : [...prev.readBabs, key],
    }));
  };

  const handleSelectAnswer = (qId: string, optionKey: string, isCorrect: boolean) => {
    playSfx(isCorrect ? 'success' : 'error');
    setProgress((prev) => ({
      ...prev,
      answers: { ...prev.answers, [qId]: optionKey },
    }));
  };

  const handleResetQuiz = (ids: string[]) => {
    playSfx('click');
    setProgress((prev) => {
      const nextAns = { ...prev.answers };
      ids.forEach((id) => delete nextAns[id]);
      return { ...prev, answers: nextAns };
    });
  };

  const handleCompleteModule = (mod: ModuleId) => {
    playSfx('success');
    setProgress((prev) => {
      const allKeys = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `${mod}-${n}`);
      const nextRead = Array.from(new Set([...prev.readBabs, ...allKeys]));
      return {
        ...prev,
        readBabs: nextRead,
        completedModules: prev.completedModules.includes(mod)
          ? prev.completedModules
          : [...prev.completedModules, mod],
      };
    });
  };

  const handleResetAll = () => {
    playSfx('click');
    setProgress({ completedModules: [], answers: {}, readBabs: [] });
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan
    }
  };

  const moduleBadgeText = activeModule === 'aljabar' ? 'Modul Aljabar' : 'Modul Geometri';

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Header Atas */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between border-b border-[#162766] shrink-0">
        <button
          type="button"
          onClick={() => {
            playSfx('click');
            router.replace('/ruang/matematika');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Ruang Matematika</span>
          <span className="sm:hidden">Kembali</span>
        </button>

        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold tracking-tight">
          <BookOpen className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span>Buku Materi Matematika</span>
        </div>

        <div className="flex items-center gap-2">
          <SoundToggleButton />
          <button
            type="button"
            onClick={() => {
              playSfx('enterRoom');
              router.replace(
                `/ruang/matematika/simulasi${activeModule === 'aljabar' ? '?tab=aljabar' : ''}`
              );
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1DB954] hover:bg-[#189e47] text-white text-[11px] font-extrabold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Simulasi</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto p-3 sm:p-5 space-y-4">
        {/* Pemilih Bidang Utama: Aljabar vs Geometri + Ringkasan XP */}
        <section className="rounded-2xl bg-white border border-slate-200 p-3.5 sm:p-4 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 border border-slate-200 sm:w-auto">
            <button
              type="button"
              onClick={() => switchBab('aljabar', babByModule.aljabar)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                activeModule === 'aljabar'
                  ? 'bg-[#081236] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#0B1741]'
              }`}
            >
              <Calculator
                className={`w-4 h-4 shrink-0 ${
                  activeModule === 'aljabar' ? 'text-[#1DB954]' : 'text-emerald-600'
                }`}
              />
              <span>Aljabar</span>
            </button>

            <button
              type="button"
              onClick={() => switchBab('geometri', babByModule.geometri)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                activeModule === 'geometri'
                  ? 'bg-[#081236] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#0B1741]'
              }`}
            >
              <Compass
                className={`w-4 h-4 shrink-0 ${
                  activeModule === 'geometri' ? 'text-sky-400' : 'text-sky-600'
                }`}
              />
              <span>Geometri</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-600">
            <span
              className={`px-2.5 py-1.5 rounded-lg border whitespace-nowrap inline-flex items-center gap-1 ${
                aljabarDone
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              {aljabarDone && <CheckCircle2 className="w-3.5 h-3.5 text-[#1DB954]" />}
              <span>Aljabar: {aljabarDone ? '60/60 XP' : '0/60 XP'}</span>
            </span>

            <span
              className={`px-2.5 py-1.5 rounded-lg border whitespace-nowrap inline-flex items-center gap-1 ${
                geometriDone
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              {geometriDone && <CheckCircle2 className="w-3.5 h-3.5 text-[#1DB954]" />}
              <span>Geometri: {geometriDone ? '60/60 XP' : '0/60 XP'}</span>
            </span>

            <span className="px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 inline-flex items-center gap-1 whitespace-nowrap">
              <Award className="w-3.5 h-3.5 text-amber-600" />
              <span>{totalXp}/120 XP</span>
            </span>

            {(progress.completedModules.length > 0 ||
              Object.keys(progress.answers).length > 0 ||
              progress.readBabs.length > 0) && (
              <button
                type="button"
                onClick={handleResetAll}
                className="px-2.5 py-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </section>

        {/* Tata Letak Dua Kolom: Daftar Bab di Kiri + Konten Bacaan di Kanan */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Daftar Bab */}
          <aside className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-3.5 shadow-2xs space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeModule === 'aljabar'
                    ? 'Cari topik aljabar...'
                    : 'Cari topik geometri...'
                }
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-[#1554B8]"
              />
            </div>

            <div className="max-h-[420px] lg:max-h-[620px] overflow-y-auto space-y-1 pr-0.5">
              {filteredChapters.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500">
                  Topik nggak ketemu. Coba kata kunci lain.
                </p>
              ) : (
                filteredChapters.map((chap) => {
                  const isSelected = activeChapter?.num === chap.num;
                  const done = progress.readBabs.includes(`${activeModule}-${chap.num}`);
                  const numLabel = String(chap.num).padStart(2, '0');
                  return (
                    <button
                      key={`${activeModule}-${chap.num}`}
                      type="button"
                      onClick={() => switchBab(activeModule, chap.num)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-xs transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#081236] text-white font-bold shadow-2xs'
                          : 'text-slate-700 hover:bg-slate-100 font-semibold'
                      }`}
                    >
                      <span className="flex items-start gap-2.5 min-w-0">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold shrink-0 mt-0.5 ${
                            isSelected
                              ? 'bg-[#1554B8] text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {numLabel}
                        </span>
                        <span className="leading-snug">{chap.title}</span>
                      </span>
                      {done && (
                        <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0" />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          {/* Konten Bab Terpilih */}
          <article
            ref={articleRef}
            className="lg:col-span-8 scroll-mt-[72px] rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 shadow-2xs space-y-5"
          >
            {!activeChapter ? (
              <p className="text-sm text-slate-500">
                Pilih bab materi di samping buat mulai membaca.
              </p>
            ) : (
              <>
                <div className="border-b border-slate-200 pb-4">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900">
                      {moduleBadgeText} • Bab {String(activeChapter.num).padStart(2, '0')}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 inline-flex items-center gap-1 normal-case">
                      <Clock className="w-3 h-3" />
                      15 menit modul
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 normal-case">
                      +60 XP / modul
                    </span>
                    {isCurrentBabRead && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        Sudah Dibaca
                      </span>
                    )}
                  </div>

                  <h1 className="mt-2.5 text-xl sm:text-2xl font-black text-[#0B1741] leading-snug">
                    {activeChapter.title}
                  </h1>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {activeChapter.summary}
                  </p>
                </div>

                {/* Pemutar Audio Penjelasan Mentor */}
                <MentorAudioPlayer
                  key={`${activeModule}-${activeChapter.num}`}
                  audioSrc={`/audio/materi/matematika-${activeModule}-bab-${activeChapter.num}.mp3`}
                  label={`Audio Mentor • Bab ${String(activeChapter.num).padStart(2, '0')}`}
                />

                {/* =================================================
                    KONTEN MODUL 1: ALJABAR
                ================================================= */}
                {activeModule === 'aljabar' && (
                  <div className="space-y-4">
                    {activeChapter.num === 1 && (
                      <>
                        <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-4 sm:p-5 space-y-2.5">
                          <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                            Tujuan Pembelajaran Modul Aljabar
                          </p>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-950 leading-relaxed">
                            {[
                              'Mengenali unsur bentuk aljabar (variabel, koefisien, konstanta, pangkat, dan suku sejenis).',
                              'Melakukan operasi hitung, perpangkatan dasar, serta pemfaktoran bentuk aljabar secara tepat.',
                              'Menyelesaikan Persamaan & Pertidaksamaan Linear Satu Variabel (PLSV & PtLSV) beserta soal cerita.',
                              'Menentukan solusi Sistem Persamaan Linear Dua Variabel (SPLDV) secara aljabar maupun grafik.',
                              'Menganalisis akar, diskriminan, sumbu simetri, dan titik puncak dari persamaan serta fungsi kuadrat.',
                            ].map((goal) => (
                              <li key={goal} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0 mt-0.5" />
                                <span>{goal}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <p className="text-sm text-slate-700 leading-7">
                          Aljabar adalah cabang matematika yang menggunakan simbol atau huruf (seperti{' '}
                          <strong>x, y, a, b</strong>) untuk mewakili bilangan yang belum diketahui
                          nilainya. Dengan aljabar, kita dapat menyederhanakan masalah kehidupan
                          nyata—seperti menghitung harga barang, merencanakan anggaran, memprediksi jarak
                          tempuh, atau memodelkan keuntungan—ke dalam kalimat matematika yang ringkas dan
                          terstruktur.
                        </p>

                        <AnatomiAljabarSvg />

                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-xs sm:text-sm text-left min-w-[520px]">
                            <thead className="bg-[#081236] text-white">
                              <tr>
                                <th className="px-3.5 py-2.5 font-extrabold">Istilah Unsur</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Pengertian Singkat</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Contoh pada 3x² + 5y − 7</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {[
                                ['Variabel (Peubah)', 'Huruf/simbol yang mewakili bilangan yang belum diketahui atau dapat berubah-ubah nilainya.', 'x dan y'],
                                ['Koefisien', 'Bilangan yang berada tepat di depan dan mengalikan suatu variabel (tanda + / − ikut melekat).', 'Koefisien x² adalah 3; koefisien y adalah 5'],
                                ['Konstanta', 'Bilangan tetap yang berdiri sendiri tanpa diikuti variabel apa pun.', '−7 (tanda negatif ikut melekat!)'],
                                ['Pangkat / Eksponen', 'Bilangan kecil di atas variabel yang menunjukkan berapa kali variabel dikalikan dirinya sendiri.', '2 pada x² (artinya x · x)'],
                                ['Suku', 'Bagian dari bentuk aljabar yang dipisahkan oleh tanda penjumlahan (+) atau pengurangan (−).', 'Terdapat 3 suku: 3x², 5y, dan −7'],
                                ['Suku Sejenis', 'Suku-suku yang memiliki variabel dan pangkat persis sama (koefisiennya boleh berbeda).', '4x² dan −2x² sejenis; 3x dan 3x² TIDAK sejenis'],
                              ].map(([a, b, c]) => (
                                <tr key={a} className="even:bg-slate-50">
                                  <td className="px-3.5 py-2.5 font-extrabold text-[#0B1741] whitespace-nowrap">{a}</td>
                                  <td className="px-3.5 py-2.5 text-slate-700 leading-relaxed">{b}</td>
                                  <td className="px-3.5 py-2.5 font-semibold text-[#1554B8]">{c}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 space-y-2 text-xs sm:text-sm text-sky-950">
                          <p className="font-extrabold text-[#0B1741]">
                            Klasifikasi Bentuk Aljabar Berdasarkan Jumlah Suku
                          </p>
                          <ul className="space-y-1.5 leading-relaxed">
                            <li><strong>Monomial (Suku Satu):</strong> Hanya memiliki satu suku. Contoh: 5x, −8ab, 12.</li>
                            <li><strong>Binomial (Suku Dua):</strong> Terdiri atas dua suku berbeda. Contoh: 2x + 3, a² − b².</li>
                            <li><strong>Trinomial (Suku Tiga):</strong> Terdiri atas tiga suku berbeda. Contoh: 3x² + 5y − 7, x² − 2x − 3.</li>
                            <li><strong>Polinomial (Suku Banyak):</strong> Terdiri atas dua suku atau lebih secara umum (umumnya merujuk ≥ 4 suku).</li>
                          </ul>
                        </div>
                      </>
                    )}

                    {activeChapter.num === 2 && (
                      <>
                        <p className="text-sm text-slate-700 leading-7">
                          Kunci utama operasi aljabar adalah ketelitian terhadap tanda negatif (−) serta
                          memastikan hanya suku-suku sejenis yang dapat dijumlahkan atau dikurangkan.
                        </p>

                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-xs sm:text-sm text-left min-w-[540px]">
                            <thead className="bg-[#081236] text-white">
                              <tr>
                                <th className="px-3.5 py-2.5 font-extrabold">Operasi / Identitas</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Rumus &amp; Pola Utama</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Catatan Penting</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {[
                                ['Penjumlahan & Pengurangan', 'ax + bx = (a + b)x  |  ax − bx = (a − b)x', 'Hanya berlaku untuk suku sejenis! Variabel & pangkat tidak berubah.'],
                                ['Sifat Distributif', 'a(b + c) = ab + ac  |  a(b − c) = ab − ac', 'Kalikan ‘a’ ke SETIAP suku di dalam kurung, termasuk tandanya.'],
                                ['Perkalian Dua Binomial', '(a + b)(c + d) = ac + ad + bc + bd', 'Gunakan urutan FOIL: First, Outer, Inner, Last.'],
                                ['Kuadrat Jumlah', '(a + b)² = a² + 2ab + b²', 'Ingat suku tengah +2ab! Bukan sekadar a² + b².'],
                                ['Kuadrat Selisih', '(a − b)² = a² − 2ab + b²', 'Suku tengah bertanda negatif (−2ab), suku ujung (+b²).'],
                                ['Selisih Dua Kuadrat', '(a + b)(a − b) = a² − b²', 'Suku tengah saling menghilangkan (+ab − ab = 0).'],
                                ['Eksponen Dasar', 'aᵐ · aⁿ = aᵐ⁺ⁿ | aᵐ / aⁿ = aᵐ⁻ⁿ | (aᵐ)ⁿ = aᵐ·ⁿ | a⁰ = 1 (a ≠ 0)', 'Berlaku jika bilangan pokok (basis ‘a’) sama.'],
                              ].map(([a, b, c]) => (
                                <tr key={a} className="even:bg-slate-50">
                                  <td className="px-3.5 py-2.5 font-extrabold text-[#0B1741] whitespace-nowrap">{a}</td>
                                  <td className="px-3.5 py-2.5 font-mono text-xs font-bold text-[#1554B8]">{b}</td>
                                  <td className="px-3.5 py-2.5 text-slate-700 leading-relaxed">{c}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2 text-xs sm:text-sm text-amber-950">
                          <p className="font-extrabold inline-flex items-center gap-1.5 text-amber-900">
                            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>Contoh Soal &amp; Pembahasan — Penyederhanaan dan Perkalian Aljabar</span>
                          </p>
                          <p className="font-bold">
                            Soal: Sederhanakan: (a) (3x² + 5x − 7) + (2x² − 8x + 4), (b) (2x − 3)(x + 4), (c) (2x + 3)².
                          </p>
                          <ul className="space-y-1 leading-relaxed">
                            <li>▸ <strong>(a)</strong> Kelompokkan suku sejenis: (3x² + 2x²) + (5x − 8x) + (−7 + 4) = <strong>5x² − 3x − 3</strong>.</li>
                            <li>▸ <strong>(b)</strong> Metode FOIL: (2x)(x) + (2x)(4) + (−3)(x) + (−3)(4) = 2x² + 8x − 3x − 12 = <strong>2x² + 5x − 12</strong>.</li>
                            <li>▸ <strong>(c)</strong> Identitas (a + b)² dengan a = 2x dan b = 3: (2x)² + 2(2x)(3) + 3² = <strong>4x² + 12x + 9</strong>.</li>
                          </ul>
                          <p className="pt-1 font-extrabold text-amber-900">
                            Jawaban Akhir: (a) 5x² − 3x − 3 | (b) 2x² + 5x − 12 | (c) 4x² + 12x + 9
                          </p>
                        </div>
                      </>
                    )}

                    {activeChapter.num === 3 && (
                      <>
                        <p className="text-sm text-slate-700 leading-7">
                          Pemfaktoran adalah kebalikan dari perkalian/penjabaran: kita mengubah bentuk
                          penjumlahan atau pengurangan menjadi bentuk perkalian faktor-faktornya.
                          Keterampilan ini wajib dikuasai untuk menyederhanakan pecahan aljabar dan mencari
                          akar persamaan kuadrat.
                        </p>

                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-xs sm:text-sm text-left min-w-[540px]">
                            <thead className="bg-[#081236] text-white">
                              <tr>
                                <th className="px-3.5 py-2.5 font-extrabold">Jenis Bentuk</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Pola Pemfaktoran</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Contoh Pengerjaan</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {[
                                ['Faktor Persekutuan (FPB)', 'ab + ac = a(b + c)', '6x² + 9x = 3x(2x + 3)'],
                                ['Selisih Dua Kuadrat', 'a² − b² = (a + b)(a − b)', 'x² − 25 = (x + 5)(x − 5); 4y² − 9 = (2y + 3)(2y − 3)'],
                                ['Trinomial a = 1', 'x² + bx + c = (x + p)(x + q) dengan p + q = b dan p·q = c', 'x² + 7x + 12 → pilih 3 & 4 → (x + 3)(x + 4)'],
                                ['Trinomial a ≠ 1', 'ax² + bx + c: cari p + q = b dan p·q = a·c, lalu kelompokkan', '2x² + 5x − 3 (ac = −6, pilih 6 & −1) → 2x² + 6x − x − 3 = (2x − 1)(x + 3)'],
                              ].map(([a, b, c]) => (
                                <tr key={a} className="even:bg-slate-50">
                                  <td className="px-3.5 py-2.5 font-extrabold text-[#0B1741] whitespace-nowrap">{a}</td>
                                  <td className="px-3.5 py-2.5 text-[#1554B8] font-semibold">{b}</td>
                                  <td className="px-3.5 py-2.5 font-mono text-xs text-slate-800">{c}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </>
                    )}

                    {activeChapter.num === 4 && (
                      <>
                        <p className="text-sm text-slate-700 leading-7">
                          <strong>PLSV</strong> adalah kalimat terbuka yang memuat satu variabel berpangkat
                          satu dan dihubungkan tanda sama dengan (=), bentuk umumnya{' '}
                          <strong>ax + b = c (a ≠ 0)</strong>. Sedangkan <strong>PtLSV</strong> menggunakan
                          tanda ketaksamaan: &lt; (kurang dari), &gt; (lebih dari), ≤ (kurang dari atau sama
                          dengan), atau ≥ (lebih dari atau sama dengan).
                        </p>

                        <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 space-y-2 text-xs sm:text-sm text-amber-950">
                          <p className="font-extrabold inline-flex items-center gap-1.5 text-amber-900">
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                            <span>Aturan Emas Kesetaraan &amp; Tanda Ketaksamaan</span>
                          </p>
                          <ul className="space-y-1.5 leading-relaxed">
                            <li>
                              • <strong>Prinsip Timbangan Seimbang:</strong> Apa pun operasi yang dilakukan
                              di ruas kiri (tambah, kurang, kali, bagi), wajib dilakukan sama persis di ruas
                              kanan agar nilai kebenaran tidak berubah.
                            </li>
                            <li>
                              • <strong>Peringatan Kritis PtLSV:</strong> Apabila kedua ruas pertidaksamaan
                              dikalikan atau dibagi dengan <strong>bilangan negatif</strong>, maka arah tanda
                              ketaksamaan <strong>wajib dibalik</strong> (&lt; menjadi &gt;, ≤ menjadi ≥, dan
                              sebaliknya).
                            </li>
                          </ul>
                        </div>

                        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-2 text-xs sm:text-sm text-emerald-950">
                          <p className="font-extrabold inline-flex items-center gap-1.5 text-emerald-900">
                            <Lightbulb className="w-4 h-4 shrink-0" />
                            <span>Contoh Soal &amp; Pembahasan — Menyelesaikan PLSV dan PtLSV</span>
                          </p>
                          <p className="font-bold">
                            Soal: Tentukan nilai x untuk: (a) 3(x − 2) + 4 = 2x + 5, dan (b) −2x + 6 ≤ 14.
                          </p>
                          <ul className="space-y-1 leading-relaxed">
                            <li>▸ <strong>(a)</strong> Jabarkan kurung: 3x − 6 + 4 = 2x + 5 → 3x − 2 = 2x + 5 → 3x − 2x = 5 + 2 → <strong>x = 7</strong>. (Cek: 3(5) + 4 = 19 dan 2(7) + 5 = 19 ✓)</li>
                            <li>▸ <strong>(b)</strong> Kurangi kedua ruas dengan 6: −2x ≤ 8. Bagi kedua ruas dengan −2 (balik tanda!): <strong>x ≥ −4</strong>. (Cek x = 0: 6 ≤ 14 ✓)</li>
                          </ul>
                          <p className="pt-1 font-extrabold text-emerald-900">
                            Jawaban Akhir: (a) x = 7 | (b) x ≥ −4 (yaitu −4, −3, −2, −1, ...)
                          </p>
                        </div>
                      </>
                    )}

                    {activeChapter.num === 5 && (
                      <>
                        <p className="text-sm text-slate-700 leading-7">
                          SPLDV terdiri atas dua persamaan linear dengan dua variabel berbeda (misalnya{' '}
                          <strong>x</strong> dan <strong>y</strong>) yang harus dipenuhi secara bersamaan.
                          Bentuk umumnya: <strong>a₁x + b₁y = c₁</strong> dan{' '}
                          <strong>a₂x + b₂y = c₂</strong>.
                        </p>

                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-xs sm:text-sm text-left min-w-[520px]">
                            <thead className="bg-[#081236] text-white">
                              <tr>
                                <th className="px-3.5 py-2.5 font-extrabold">Metode</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Langkah Utama</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Kapan Paling Cocok?</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {[
                                ['Grafik', 'Gambar kedua garis pada bidang Kartesius; titik potong keduanya adalah solusi (x, y).', 'Memahami konsep visual atau jika angka kecil & bulat.'],
                                ['Substitusi', 'Ubah satu persamaan menjadi x = ... atau y = ..., lalu masukkan ke persamaan lain.', 'Salah satu variabel sudah berkoefisien 1 atau −1.'],
                                ['Eliminasi', 'Samakan koefisien salah satu variabel, lalu tambah/kurangi untuk menghilangkannya.', 'Koefisien kedua persamaan mudah disamakan.'],
                                ['Campuran', 'Eliminasi satu variabel dahulu, lalu substitusi hasilnya ke salah satu persamaan.', 'Metode paling cepat & populer untuk ujian/soal cerita.'],
                              ].map(([a, b, c]) => (
                                <tr key={a} className="even:bg-slate-50">
                                  <td className="px-3.5 py-2.5 font-extrabold text-[#0B1741] whitespace-nowrap">{a}</td>
                                  <td className="px-3.5 py-2.5 text-slate-700 leading-relaxed">{b}</td>
                                  <td className="px-3.5 py-2.5 text-slate-600">{c}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <SpldvGraphSvg />

                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2 text-xs sm:text-sm text-amber-950">
                          <p className="font-extrabold inline-flex items-center gap-1.5 text-amber-900">
                            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>Contoh Soal &amp; Pembahasan — Studi Kasus Koperasi Sekolah (Metode Campuran)</span>
                          </p>
                          <p className="font-bold">
                            Soal: Di koperasi sekolah, harga 3 buku tulis dan 2 pena adalah Rp19.000. Harga
                            2 buku tulis dan 4 pena adalah Rp18.000. Berapa harga 5 buku tulis dan 3 pena?
                          </p>
                          <ul className="space-y-1 leading-relaxed">
                            <li>▸ Misalkan <strong>b</strong> = harga 1 buku tulis, <strong>p</strong> = harga 1 pena.</li>
                            <li>▸ Model: Pers. (1) 3b + 2p = 19.000 | Pers. (2) 2b + 4p = 18.000.</li>
                            <li>▸ Eliminasi p (Pers. 1 × 2): (6b + 4p = 38.000) − (2b + 4p = 18.000) → 4b = 20.000 → <strong>b = 5.000</strong>.</li>
                            <li>▸ Substitusi ke Pers. (1): 3(5.000) + 2p = 19.000 → 2p = 4.000 → <strong>p = 2.000</strong>.</li>
                            <li>▸ Hitung: 5b + 3p = 5(5.000) + 3(2.000) = 25.000 + 6.000 = <strong>31.000</strong>.</li>
                          </ul>
                          <p className="pt-1 font-extrabold text-amber-900">
                            Jawaban Akhir: Harga 5 buku tulis dan 3 pena adalah Rp31.000.
                          </p>
                        </div>
                      </>
                    )}

                    {activeChapter.num === 6 && (
                      <>
                        <p className="text-sm text-slate-700 leading-7">
                          Persamaan kuadrat memiliki pangkat tertinggi variabel sebesar 2 dengan bentuk umum{' '}
                          <strong>ax² + bx + c = 0 (a ≠ 0)</strong>. Fungsi kuadrat{' '}
                          <strong>f(x) = ax² + bx + c</strong> membentuk kurva mulus simetris bernama
                          parabola: terbuka ke atas (nilai minimum) jika <strong>a &gt; 0</strong>, dan
                          terbuka ke bawah (nilai maksimum) jika <strong>a &lt; 0</strong>.
                        </p>

                        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 space-y-1.5 text-xs sm:text-sm text-sky-950 font-medium">
                          <p className="font-extrabold text-[#0B1741] mb-1">Rumus Kunci Persamaan &amp; Fungsi Kuadrat</p>
                          <p>▪ <strong>Rumus Kuadratik (ABC):</strong> x₁,₂ = (−b ± √(b² − 4ac)) / (2a)</p>
                          <p>▪ <strong>Diskriminan (D):</strong> D = b² − 4ac</p>
                          <p>▪ <strong>Jumlah &amp; Kali Akar (Vieta):</strong> x₁ + x₂ = −b / a &nbsp;|&nbsp; x₁ · x₂ = c / a</p>
                          <p>▪ <strong>Sumbu Simetri &amp; Titik Puncak:</strong> x_p = −b / (2a) &nbsp;|&nbsp; y_p = −D / (4a) = f(x_p)</p>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-xs sm:text-sm text-left min-w-[500px]">
                            <thead className="bg-[#081236] text-white">
                              <tr>
                                <th className="px-3.5 py-2.5 font-extrabold">Diskriminan (D)</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Banyak &amp; Sifat Akar</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Posisi Parabola terhadap Sumbu X</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              <tr className="even:bg-slate-50">
                                <td className="px-3.5 py-2.5 font-extrabold text-emerald-700">D &gt; 0</td>
                                <td className="px-3.5 py-2.5">Memiliki 2 akar nyata (real) yang berbeda.</td>
                                <td className="px-3.5 py-2.5">Memotong sumbu X di dua titik berlainan.</td>
                              </tr>
                              <tr className="even:bg-slate-50">
                                <td className="px-3.5 py-2.5 font-extrabold text-amber-700">D = 0</td>
                                <td className="px-3.5 py-2.5">Memiliki 1 akar nyata kembar (x₁ = x₂).</td>
                                <td className="px-3.5 py-2.5">Menyinggung sumbu X tepat di satu titik (titik puncak).</td>
                              </tr>
                              <tr className="even:bg-slate-50">
                                <td className="px-3.5 py-2.5 font-extrabold text-rose-700">D &lt; 0</td>
                                <td className="px-3.5 py-2.5">Tidak memiliki akar nyata (akar imajiner).</td>
                                <td className="px-3.5 py-2.5">Tidak menyentuh sumbu X (melayang di atas/bawah sumbu X).</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <QuadraticGraphSvg />
                      </>
                    )}

                    {activeChapter.num === 7 && (
                      <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 sm:p-5 space-y-2.5 text-xs sm:text-sm text-rose-950 leading-relaxed">
                        <p className="font-extrabold inline-flex items-center gap-1.5 text-rose-900">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>Waspadai 4 Jebakan Klasik dalam Aljabar</span>
                        </p>
                        <ul className="space-y-2">
                          <li>• <strong>(a + b)² ≠ a² + b²:</strong> Selalu ingat ada suku tengah 2ab! Contoh: (3 + 2)² = 25, bukan 3² + 2² = 13.</li>
                          <li>• <strong>Salah Distribusi Tanda Negatif:</strong> −(2x − 5) = −2x + 5 (bukan −2x − 5). Negatif dikali negatif menghasilkan positif!</li>
                          <li>• <strong>Menggabungkan Suku Tak Sejenis:</strong> 2x + 3y TIDAK boleh disederhanakan menjadi 5xy. Biarkan tetap 2x + 3y.</li>
                          <li>• <strong>Lupa Membalik Tanda PtLSV:</strong> Pada −3x &gt; 12, hasilnya x &lt; −4 (tanda berbalik karena dibagi −3), bukan x &gt; −4.</li>
                        </ul>
                      </div>
                    )}

                    {activeChapter.num === 8 && (
                      <EvaluationSection
                        mcq={ALJABAR_MCQ}
                        essays={ALJABAR_ESSAY}
                        answers={progress.answers}
                        onSelectAnswer={handleSelectAnswer}
                        onResetQuiz={handleResetQuiz}
                        isModuleCompleted={aljabarDone}
                        onCompleteModule={() => handleCompleteModule('aljabar')}
                        onBackPrev={() => switchBab('aljabar', 7)}
                        simHref="/ruang/matematika/simulasi?tab=aljabar"
                        simLabel="Latihan Labirin Aljabar"
                      />
                    )}
                  </div>
                )}

                {/* =================================================
                    KONTEN MODUL 2: GEOMETRI
                ================================================= */}
                {activeModule === 'geometri' && (
                  <div className="space-y-4">
                    {activeChapter.num === 1 && (
                      <>
                        <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-4 sm:p-5 space-y-2.5">
                          <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                            Tujuan Pembelajaran Modul Geometri
                          </p>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-950 leading-relaxed">
                            {[
                              'Mengklasifikasikan jenis sudut dan menghitung hubungan sudut pada garis sejajar & transversal.',
                              'Menghitung keliling dan luas berbagai bangun datar serta bangun gabungan secara akurat.',
                              'Menerapkan Teorema Pythagoras dan mengenali Tripel Pythagoras dalam masalah nyata.',
                              'Memahami unsur lingkaran, panjang busur, luas juring, tembereng, serta hubungan sudut pusat–keliling.',
                              'Menentukan volume dan luas permukaan bangun ruang sisi datar maupun sisi lengkung.',
                            ].map((goal) => (
                              <li key={goal} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0 mt-0.5" />
                                <span>{goal}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <p className="text-sm text-slate-700 leading-7">
                          Geometri mempelajari bentuk, ukuran, posisi relatif gambar, dan sifat ruang. Unsur
                          paling dasar meliputi <strong>titik</strong> (tidak berdimensi),{' '}
                          <strong>garis</strong> (himpunan titik yang memanjang tanpa batas),{' '}
                          <strong>ruas garis</strong> (memiliki titik ujung awal dan akhir), serta{' '}
                          <strong>sudut</strong> (daerah yang dibentuk oleh dua sinar garis dengan satu titik
                          pangkal).
                        </p>

                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-xs sm:text-sm text-left min-w-[500px]">
                            <thead className="bg-[#081236] text-white">
                              <tr>
                                <th className="px-3.5 py-2.5 font-extrabold">Jenis Sudut</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Ukuran Sudut (α)</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Ciri / Contoh Sehari-hari</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {[
                                ['Sudut Lancip', '0° < α < 90°', 'Lebih sempit dari pojok buku (mis. 30°, 45°, 60°).'],
                                ['Sudut Siku-Siku', 'α = 90°', 'Tegak lurus sempurna, seperti sudut meja atau bingkai pintu.'],
                                ['Sudut Tumpul', '90° < α < 180°', 'Lebih lebar dari siku-siku namun belum lurus (mis. 120°).'],
                                ['Sudut Lurus', 'α = 180°', 'Membentuk satu garis lurus mendatar.'],
                                ['Sudut Refleks', '180° < α < 360°', 'Lebih besar dari setengah putaran penuh (mis. 240°).'],
                                ['Sudut Penuh', 'α = 360°', 'Satu putaran penuh kembali ke posisi semula.'],
                              ].map(([a, b, c]) => (
                                <tr key={a} className="even:bg-slate-50">
                                  <td className="px-3.5 py-2.5 font-extrabold text-[#0B1741] whitespace-nowrap">{a}</td>
                                  <td className="px-3.5 py-2.5 font-mono text-xs font-bold text-[#1554B8] whitespace-nowrap">{b}</td>
                                  <td className="px-3.5 py-2.5 text-slate-700">{c}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <p className="text-sm text-slate-700 leading-7">
                          Hubungan dua sudut penting: <strong>Berpenyiku (Komplemen)</strong> berjumlah 90°,{' '}
                          <strong>Berpelurus (Suplemen)</strong> berjumlah 180°, dan{' '}
                          <strong>Bertolak Belakang</strong> selalu sama besar. Ketika dua garis sejajar (k ∥ l)
                          dipotong satu garis transversal (t), terbentuk 8 sudut dengan pola simetris:
                        </p>

                        <TransversalSvg />

                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2 text-xs sm:text-sm text-amber-950">
                          <p className="font-extrabold inline-flex items-center gap-1.5 text-amber-900">
                            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>Contoh Soal &amp; Pembahasan — Sudut pada Garis Sejajar</span>
                          </p>
                          <p className="font-bold">
                            Soal: Pada Gambar 1 di atas, diketahui ∠1 = (3x + 20)° dan ∠5 = (x + 80)°.
                            Tentukan nilai x, besar ∠1, dan besar ∠2!
                          </p>
                          <ul className="space-y-1 leading-relaxed">
                            <li>▸ ∠1 dan ∠5 adalah pasangan sudut <strong>SEHADAP</strong> sehingga sama besar (∠1 = ∠5).</li>
                            <li>▸ 3x + 20 = x + 80 → 3x − x = 80 − 20 → 2x = 60 → <strong>x = 30°</strong>.</li>
                            <li>▸ ∠1 = 3(30) + 20 = <strong>110°</strong> (Cek ∠5 = 30 + 80 = 110° ✓).</li>
                            <li>▸ ∠1 dan ∠2 berpelurus (jumlah 180°), maka ∠2 = 180° − 110° = <strong>70°</strong>.</li>
                          </ul>
                          <p className="pt-1 font-extrabold text-amber-900">
                            Jawaban Akhir: x = 30°, ∠1 = 110°, dan ∠2 = 70°.
                          </p>
                        </div>
                      </>
                    )}

                    {activeChapter.num === 2 && (
                      <>
                        <p className="text-sm text-slate-700 leading-7">
                          Bangun datar adalah bangun dua dimensi yang hanya memiliki panjang dan lebar (atau
                          alas dan tinggi). Jumlah sudut dalam setiap <strong>segitiga</strong> selalu{' '}
                          <strong>180°</strong>, sedangkan jumlah sudut dalam setiap{' '}
                          <strong>segi empat</strong> selalu <strong>360°</strong>.
                        </p>

                        <Shapes2DGrid />

                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-xs sm:text-sm text-left min-w-[540px]">
                            <thead className="bg-[#081236] text-white">
                              <tr>
                                <th className="px-3.5 py-2.5 font-extrabold">Bangun Datar</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Rumus Luas (L)</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Rumus Keliling (K)</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Sifat Khas Utama</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {[
                                ['Persegi', 's² = s × s', '4 × s', '4 sisi sama panjang; 4 sudut 90°.'],
                                ['Persegi Panjang', 'p × l', '2(p + l)', 'Sisi berhadapan sejajar & sama; 4 sudut 90°.'],
                                ['Segitiga', '½ × a × t', 'a + b + c', 'Tinggi (t) wajib tegak lurus terhadap alas (a).'],
                                ['Jajar Genjang', 'a × t', '2(a + sisi miring)', 'Sisi berhadapan sejajar & sama panjang.'],
                                ['Belah Ketupat', '½ × d₁ × d₂', '4 × s', '4 sisi sama panjang; diagonal saling tegak lurus.'],
                                ['Layang-Layang', '½ × d₁ × d₂', '2(s₁ + s₂)', '2 pasang sisi berdampingan sama; diagonal ⊥.'],
                                ['Trapesium', '½ × (a + b) × t', 'Jumlah semua sisi', 'Tepat 1 pasang sisi berhadapan sejajar (a ∥ b).'],
                              ].map(([a, b, c, d]) => (
                                <tr key={a} className="even:bg-slate-50">
                                  <td className="px-3.5 py-2.5 font-extrabold text-[#0B1741] whitespace-nowrap">{a}</td>
                                  <td className="px-3.5 py-2.5 font-bold text-[#1554B8] whitespace-nowrap">{b}</td>
                                  <td className="px-3.5 py-2.5 font-semibold text-slate-800 whitespace-nowrap">{c}</td>
                                  <td className="px-3.5 py-2.5 text-slate-700">{d}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2 text-xs sm:text-sm text-amber-950">
                          <p className="font-extrabold inline-flex items-center gap-1.5 text-amber-900">
                            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>Contoh Soal &amp; Pembahasan — Luas Bangun Gabungan / Daerah Sisa</span>
                          </p>
                          <p className="font-bold">
                            Soal: Sebuah taman berbentuk persegi panjang berukuran 20 m × 12 m. Di tengah
                            taman dibuat kolam ikan berbentuk belah ketupat dengan panjang diagonal 6 m dan
                            4 m. Sisa lahan ditanami rumput. Berapa luas area rumput?
                          </p>
                          <ul className="space-y-1 leading-relaxed">
                            <li>▸ Luas taman: L_taman = 20 m × 12 m = <strong>240 m²</strong>.</li>
                            <li>▸ Luas kolam: L_kolam = ½ × 6 m × 4 m = <strong>12 m²</strong>.</li>
                            <li>▸ Sisa area rumput: 240 m² − 12 m² = <strong>228 m²</strong>.</li>
                          </ul>
                          <p className="pt-1 font-extrabold text-amber-900">
                            Jawaban Akhir: Luas area taman yang ditanami rumput adalah 228 m².
                          </p>
                        </div>
                      </>
                    )}

                    {activeChapter.num === 3 && (
                      <>
                        <p className="text-sm text-slate-700 leading-7">
                          Pada setiap segitiga siku-siku, kuadrat panjang sisi miring (hipotenusa, yaitu sisi
                          terpanjang di depan sudut 90°) sama dengan jumlah kuadrat panjang kedua sisi
                          siku-sikunya: <strong>c² = a² + b²</strong>.
                        </p>

                        <PythagorasProofSvg />

                        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 space-y-1.5 text-xs sm:text-sm text-sky-950 font-medium">
                          <p className="font-extrabold text-[#0B1741] mb-1">
                            Turunan Rumus &amp; Identifikasi Jenis Segitiga (c = sisi terpanjang)
                          </p>
                          <p>▪ <strong>Mencari sisi:</strong> c = √(a² + b²) &nbsp;|&nbsp; a = √(c² − b²) &nbsp;|&nbsp; b = √(c² − a²)</p>
                          <p>▪ <strong>Uji jenis segitiga:</strong> c² = a² + b² (Siku-Siku) &nbsp;|&nbsp; c² &lt; a² + b² (Lancip) &nbsp;|&nbsp; c² &gt; a² + b² (Tumpul)</p>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-xs sm:text-sm text-left min-w-[500px]">
                            <thead className="bg-[#081236] text-white">
                              <tr>
                                <th className="px-3.5 py-2.5 font-extrabold">Tripel Dasar</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Contoh Kelipatannya</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Kegunaan Saat Ujian</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {[
                                ['3, 4, 5', '(6, 8, 10) • (9, 12, 15) • (12, 16, 20)', 'Paling sering muncul di soal segitiga/balok.'],
                                ['5, 12, 13', '(10, 24, 26) • (15, 36, 39)', 'Sangat sering untuk soal tinggi tangga/limas.'],
                                ['7, 24, 25', '(14, 48, 50)', 'Populer untuk kerucut & garis singgung.'],
                                ['8, 15, 17', '(16, 30, 34)', 'Cepat kenali tanpa harus menghitung akar besar.'],
                                ['9, 40, 41', '(18, 80, 82)', 'Hafalan bonus untuk soal tingkat lanjut.'],
                              ].map(([a, b, c]) => (
                                <tr key={a} className="even:bg-slate-50">
                                  <td className="px-3.5 py-2.5 font-mono font-extrabold text-[#1554B8] whitespace-nowrap">{a}</td>
                                  <td className="px-3.5 py-2.5 font-semibold text-slate-800">{b}</td>
                                  <td className="px-3.5 py-2.5 text-slate-600">{c}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2 text-xs sm:text-sm text-amber-950">
                          <p className="font-extrabold inline-flex items-center gap-1.5 text-amber-900">
                            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>Contoh Soal &amp; Pembahasan — Tinggi Dinding yang Dicapai Tangga</span>
                          </p>
                          <p className="font-bold">
                            Soal: Sebuah tangga sepanjang 10 m disandarkan pada dinding tegak lurus. Jika
                            jarak ujung bawah tangga ke dasar dinding adalah 6 m, berapa tinggi dinding yang
                            dicapai ujung atas tangga?
                          </p>
                          <ul className="space-y-1 leading-relaxed">
                            <li>▸ Tangga = sisi miring c = 10 m; jarak datar alas a = 6 m; tinggi dinding = b.</li>
                            <li>▸ b = √(c² − a²) = √(10² − 6²) = √(100 − 36) = √64 = <strong>8 m</strong>.</li>
                            <li>▸ Cek Tripel cepat: kelipatan 2 dari (3, 4, 5) adalah (6, 8, 10) ✓.</li>
                          </ul>
                          <p className="pt-1 font-extrabold text-amber-900">
                            Jawaban Akhir: Tinggi dinding yang dicapai tangga adalah 8 meter.
                          </p>
                        </div>
                      </>
                    )}

                    {activeChapter.num === 4 && (
                      <>
                        <p className="text-sm text-slate-700 leading-7">
                          Lingkaran adalah kumpulan semua titik pada bidang datar yang berjarak sama (
                          <strong>r</strong> = jari-jari) terhadap titik pusat (<strong>O</strong>). Gunakan{' '}
                          <strong>π = 22/7</strong> bila r atau d merupakan kelipatan 7, dan{' '}
                          <strong>π ≈ 3,14</strong> bila bukan kelipatan 7.
                        </p>

                        <CircleElementsSvg />

                        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 space-y-1.5 text-xs sm:text-sm text-sky-950 font-medium">
                          <p className="font-extrabold text-[#0B1741] mb-1">Rumus Kunci Lingkaran</p>
                          <p>▪ <strong>Keliling &amp; Luas Penuh:</strong> K = 2πr = πd &nbsp;|&nbsp; L = πr² (dengan d = 2r)</p>
                          <p>▪ <strong>Panjang Busur (sudut pusat α):</strong> (α / 360°) × 2πr</p>
                          <p>▪ <strong>Luas Juring &amp; Tembereng:</strong> L_juring = (α / 360°) × πr² &nbsp;|&nbsp; L_tembereng = L_juring − L_segitiga</p>
                          <p>▪ <strong>Sudut Pusat &amp; Sudut Keliling:</strong> Sudut Pusat = 2 × Sudut Keliling (menghadap busur yang sama)</p>
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2 text-xs sm:text-sm text-amber-950">
                          <p className="font-extrabold inline-flex items-center gap-1.5 text-amber-900">
                            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>Contoh Soal &amp; Pembahasan — Panjang Busur, Luas Juring, dan Tembereng</span>
                          </p>
                          <p className="font-bold">
                            Soal: Sebuah lingkaran berjari-jari 14 cm memiliki sudut pusat ∠AOB = 90°.
                            Hitung: (a) panjang busur AB, (b) luas juring AOB, dan (c) luas tembereng AB!
                          </p>
                          <ul className="space-y-1 leading-relaxed">
                            <li>▸ K = 2 × (22/7) × 14 = 88 cm &nbsp;|&nbsp; L = (22/7) × 14 × 14 = 616 cm².</li>
                            <li>▸ <strong>(a) Panjang busur AB:</strong> (90° / 360°) × 88 = ¼ × 88 = <strong>22 cm</strong>.</li>
                            <li>▸ <strong>(b) Luas juring AOB:</strong> (90° / 360°) × 616 = ¼ × 616 = <strong>154 cm²</strong>.</li>
                            <li>▸ <strong>(c) Luas tembereng AB:</strong> Segitiga AOB siku-siku → L_Δ = ½ × 14 × 14 = 98 cm². Tembereng = 154 − 98 = <strong>56 cm²</strong>.</li>
                          </ul>
                          <p className="pt-1 font-extrabold text-amber-900">
                            Jawaban Akhir: Busur = 22 cm | Juring = 154 cm² | Tembereng = 56 cm².
                          </p>
                        </div>
                      </>
                    )}

                    {activeChapter.num === 5 && (
                      <>
                        <p className="text-sm text-slate-700 leading-7">
                          Bangun ruang adalah bangun tiga dimensi yang memiliki isi (<strong>volume</strong>)
                          dan <strong>luas permukaan</strong>. Pola cepat: bangun berpenampang rata (Prisma,
                          Kubus, Balok, Tabung) memakai <strong>V = Luas Alas × t</strong>, sedangkan bangun
                          meruncing (Limas, Kerucut) memakai <strong>V = ⅓ × Luas Alas × t</strong>.
                        </p>

                        <Shapes3DGrid />

                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-xs sm:text-sm text-left min-w-[540px]">
                            <thead className="bg-[#081236] text-white">
                              <tr>
                                <th className="px-3.5 py-2.5 font-extrabold">Bangun Ruang</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Volume (V)</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Luas Permukaan (LP)</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Catatan Penting</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {[
                                ['Kubus', 's³', '6s²', 'Diagonal sisi = s√2; diagonal ruang = s√3.'],
                                ['Balok', 'p × l × t', '2(pl + pt + lt)', 'Panjang kerangka kawat = 4(p + l + t).'],
                                ['Prisma Tegak', 'L_alas × t', '2·L_alas + K_alas·t', 'Tutup dan alas kongruen (sama bentuk & ukuran).'],
                                ['Limas', '⅓ × L_alas × t', 'L_alas + Σ L_sisi tegak', 't = tinggi tegak lurus dari puncak ke alas.'],
                                ['Tabung', 'πr²t', '2πr(r + t)', 'Luas selimut tabung saja = 2πrt.'],
                                ['Kerucut', '⅓πr²t', 'πr(r + s)', 'Garis pelukis s = √(r² + t²); selimut = πrs.'],
                                ['Bola', '(4/3)πr³', '4πr²', 'Belahan bola padat: LP = 3πr².'],
                              ].map(([a, b, c, d]) => (
                                <tr key={a} className="even:bg-slate-50">
                                  <td className="px-3.5 py-2.5 font-extrabold text-[#0B1741] whitespace-nowrap">{a}</td>
                                  <td className="px-3.5 py-2.5 font-bold text-[#1554B8] whitespace-nowrap">{b}</td>
                                  <td className="px-3.5 py-2.5 font-semibold text-slate-800 whitespace-nowrap">{c}</td>
                                  <td className="px-3.5 py-2.5 text-slate-700">{d}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2 text-xs sm:text-sm text-amber-950">
                          <p className="font-extrabold inline-flex items-center gap-1.5 text-amber-900">
                            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>Contoh Soal &amp; Pembahasan — Akuarium Balok &amp; Kaleng Tabung</span>
                          </p>
                          <p className="font-bold">
                            Soal: (a) Akuarium balok berukuran 80 cm × 40 cm × 50 cm diisi air hingga ¾
                            bagian. Berapa liter airnya? (b) Hitung volume dan luas permukaan kaleng tabung
                            tertutup berjari-jari 7 cm dan tinggi 20 cm.
                          </p>
                          <ul className="space-y-1 leading-relaxed">
                            <li>▸ <strong>(a)</strong> Volume penuh: 80 × 40 × 50 = 160.000 cm³ = 160 liter (1 liter = 1.000 cm³). Isi ¾ bagian: ¾ × 160 = <strong>120 liter</strong>.</li>
                            <li>▸ <strong>(b)</strong> Volume tabung: (22/7) × 7² × 20 = <strong>3.080 cm³</strong>. LP tabung: 2 × (22/7) × 7 × (7 + 20) = 44 × 27 = <strong>1.188 cm²</strong>.</li>
                          </ul>
                          <p className="pt-1 font-extrabold text-amber-900">
                            Jawaban Akhir: (a) 120 liter | (b) V = 3.080 cm³ dan LP = 1.188 cm².
                          </p>
                        </div>
                      </>
                    )}

                    {activeChapter.num === 6 && (
                      <>
                        <p className="text-sm text-slate-700 leading-7">
                          Dua bangun disebut <strong>kongruen (≅)</strong> jika bentuk dan ukurannya sama
                          persis. Dua bangun disebut <strong>sebangun (∼)</strong> jika bentuknya sama
                          (sudut-sudut bersesuaian sama besar) dan perbandingan sisi-sisi bersesuaian
                          bernilai sama (skala k). Adapun transformasi geometri memindahkan atau mengubah
                          ukuran titik pada bidang Kartesius:
                        </p>

                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-xs sm:text-sm text-left min-w-[520px]">
                            <thead className="bg-[#081236] text-white">
                              <tr>
                                <th className="px-3.5 py-2.5 font-extrabold">Transformasi</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Aturan Pemetaan (x, y)</th>
                                <th className="px-3.5 py-2.5 font-extrabold">Contoh Titik A(2, 3)</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {[
                                ['Translasi T(a, b)', '(x, y) → (x + a, y + b)', 'Geser T(4, −1) → A′(6, 2)'],
                                ['Refleksi Sumbu X | Sumbu Y', '(x, −y) | (−x, y)', 'Sb. X: (2, −3) | Sb. Y: (−2, 3)'],
                                ['Rotasi 90° CCW (pusat O)', '(x, y) → (−y, x)', 'A′(−3, 2)'],
                                ['Dilatasi skala k (pusat O)', '(x, y) → (k·x, k·y)', 'Skala k = 3 → A′(6, 9)'],
                              ].map(([a, b, c]) => (
                                <tr key={a} className="even:bg-slate-50">
                                  <td className="px-3.5 py-2.5 font-extrabold text-[#0B1741] whitespace-nowrap">{a}</td>
                                  <td className="px-3.5 py-2.5 font-mono text-xs font-bold text-[#1554B8]">{b}</td>
                                  <td className="px-3.5 py-2.5 text-slate-700">{c}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </>
                    )}

                    {activeChapter.num === 7 && (
                      <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 sm:p-5 space-y-2.5 text-xs sm:text-sm text-amber-950 leading-relaxed">
                        <p className="font-extrabold inline-flex items-center gap-1.5 text-amber-900">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>Checklist Anti-Salah Saat Mengerjakan Soal Geometri</span>
                        </p>
                        <ul className="space-y-2">
                          <li>• <strong>Cek Satuan Akhir:</strong> Panjang/keliling memakai cm atau m; luas memakai cm² atau m²; volume memakai cm³, m³, atau liter (1 liter = 1 dm³ = 1.000 cm³).</li>
                          <li>• <strong>Jangan Tertukar Diameter &amp; Jari-Jari:</strong> Jika soal menyebut diameter d = 14 cm, segera tulis r = 7 cm sebelum memasukkan ke rumus!</li>
                          <li>• <strong>Gunakan Tinggi Tegak Lurus (t):</strong> Pada segitiga, jajar genjang, trapesium, limas, dan kerucut, JANGAN memakai sisi miring sebagai tinggi.</li>
                          <li>• <strong>Perhatikan Kalimat Soal:</strong> Apakah tabung “tanpa tutup” (LP = πr² + 2πrt) atau “tertutup” (LP = 2πr² + 2πrt)?</li>
                        </ul>
                      </div>
                    )}

                    {activeChapter.num === 8 && (
                      <EvaluationSection
                        mcq={GEOMETRI_MCQ}
                        essays={GEOMETRI_ESSAY}
                        answers={progress.answers}
                        onSelectAnswer={handleSelectAnswer}
                        onResetQuiz={handleResetQuiz}
                        isModuleCompleted={geometriDone}
                        onCompleteModule={() => handleCompleteModule('geometri')}
                        onBackPrev={() => switchBab('geometri', 7)}
                        simHref="/ruang/matematika/simulasi"
                        simLabel="Latihan Arsitek & Geometri"
                      />
                    )}
                  </div>
                )}

                {/* Aksi Bawah Bab 1–7 */}
                {activeChapter.num < 8 && (
                  <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {prevChapter && (
                        <button
                          type="button"
                          onClick={() => switchBab(activeModule, prevChapter.num)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-extrabold text-slate-700 cursor-pointer transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4 shrink-0" />
                          <span>Sebelumnya</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleMarkBabRead(activeModule, activeChapter.num)}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                          isCurrentBabRead
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-slate-100 hover:bg-slate-200 text-[#0B1741]'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0" />
                        <span>
                          {isCurrentBabRead ? 'Bab Selesai Dibaca' : 'Tandai Sudah Dibaca'}
                        </span>
                      </button>
                    </div>

                    {nextChapter && (
                      <button
                        type="button"
                        onClick={() =>
                          switchBab(activeModule, nextChapter.num, activeChapter.num)
                        }
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#114496] text-white text-xs font-extrabold transition-colors cursor-pointer"
                      >
                        <span>Lanjut Bab Selanjutnya</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </article>
        </div>
      </main>
    </div>
  );
}

export default function MatematikaMateriPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh bg-[#081236] flex items-center justify-center text-white text-xs font-bold">
          Memuat Materi Matematika...
        </div>
      }
    >
      <MatematikaMateriContent />
    </Suspense>
  );
}