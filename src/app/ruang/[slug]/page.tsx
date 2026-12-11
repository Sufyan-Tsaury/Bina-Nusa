'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Award,
  HelpCircle,
  MapPin,
  Sparkles,
  MousePointerClick,
  X,
} from 'lucide-react';
import {
  LEARNING_ROOMS,
  NUSANTARA_REGIONS,
  NusantaraRegionItem,
  RoomSlug,
} from '@/data/roomsData';
import {
  getProgress,
  completeRoomActivity,
  saveProgress,
  BinaNusaProgress,
} from '@/lib/storage';
import Navbar from '@/components/Navbar';
import RoomSimulatorPanel from '@/components/RoomSimulatorPanel';
import CertificateModal from '@/components/CertificateModal';
import ProfileStatsModal from '@/components/ProfileStatsModal';

interface HotspotPosition {
  id: string;
  top: string;
  left: string;
  label: string;
}

const ROOM_HOTSPOTS: Record<Exclude<RoomSlug, 'literasi-nusantara'>, HotspotPosition[]> = {
  teknologi: [
    { id: 'monitor-coding', top: '43%', left: '25%', label: 'Monitor Coding & AI' },
    { id: 'printer-3d', top: '36%', left: '49%', label: 'Printer 3D Digital' },
  ],
  sains: [
    { id: 'mikroskop-sel', top: '47%', left: '41%', label: 'Mikroskop Biologi Sel' },
    { id: 'papan-atom', top: '34%', left: '68%', label: 'Papan Struktur Atom' },
  ],
  'literasi-digital': [
    { id: 'laptop-keamanan', top: '51%', left: '44%', label: 'Laptop Deteksi Phishing' },
    { id: 'tablet-fakta', top: '49%', left: '54%', label: 'Tablet Cek Fakta & Hoaks' },
  ],
  matematika: [
    { id: 'papan-tulis-aljabar', top: '40%', left: '70%', label: 'Papan Fungsi & Geometri' },
    { id: 'rak-bangun-ruang', top: '47%', left: '21%', label: 'Rak Model Bangun Ruang' },
  ],
};

export default function FullScreenInteractiveRoomPage() {
  const params = useParams();
  const router = useRouter();
  const slug = typeof params?.slug === 'string' ? params.slug : '';

  const room = LEARNING_ROOMS.find((r) => r.slug === slug);

  const [progress, setProgress] = useState<BinaNusaProgress | null>(null);
  const [activeComponentId, setActiveComponentId] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<NusantaraRegionItem | null>(null);
  const [regionQuizChoice, setRegionQuizChoice] = useState<number | null>(null);
  const [showRoomQuiz, setShowRoomQuiz] = useState(false);
  const [roomQuizChoice, setRoomQuizChoice] = useState<number | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    const sync = () => setProgress(getProgress());
    sync();
    window.addEventListener('bina-nusa-storage', sync);
    return () => window.removeEventListener('bina-nusa-storage', sync);
  }, []);

  if (!room) {
    return (
      <div className="min-h-screen bg-[#081236] flex flex-col items-center justify-center p-4 text-center text-white">
        <p className="text-lg font-extrabold">Ruang belajar tidak ditemukan</p>
        <Link
          href="/"
          className="mt-4 px-5 py-2.5 rounded-full bg-[#1DB954] text-white text-xs font-bold"
        >
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  const completedIds = progress?.completedActivities[room.slug] || [];
  const totalTarget =
    room.slug === 'literasi-nusantara'
      ? NUSANTARA_REGIONS.length
      : room.components.length;
  const completedCount = completedIds.length;
  const isRoomFinished = completedCount >= totalTarget;

  const activeComponent =
    room.components.find((c) => c.id === activeComponentId) || null;

  const handleCompleteActivity = (activityId: string) => {
    const updated = completeRoomActivity(room.slug, activityId, 30);
    setProgress(updated);
  };

  const handleRoomQuiz = (idx: number) => {
    setRoomQuizChoice(idx);
    if (idx === room.quiz.correctIndex && progress) {
      const updated: BinaNusaProgress = {
        ...progress,
        xp: progress.xp + 50,
        quizScores: { ...progress.quizScores, [room.slug]: 100 },
      };
      saveProgress(updated);
      setProgress(updated);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#081236]">
      <Navbar onOpenProfile={() => setIsProfileOpen(true)} />

      {/* Kanvas Ruangan 3D Layar Penuh */}
      <main className="relative flex-1 w-full min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#071135] via-[#0D215E] to-[#133687]">
        {/* Bilah HUD Atas Mengambang */}
        <div className="absolute top-4 inset-x-4 z-20 max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 pointer-events-none">
          <div className="flex items-center gap-2.5 pointer-events-auto">
            <button
              type="button"
              onClick={() => router.push('/')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#081236]/85 hover:bg-[#081236] backdrop-blur-md border border-white/15 text-xs font-bold text-white shadow-lg transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-sky-300" />
              <span>Beranda</span>
            </button>

            <div className="hidden sm:flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#081236]/85 backdrop-blur-md border border-white/15 text-white shadow-lg">
              <img
                src={room.menuIconSrc}
                alt={room.shortTitle}
                className="w-6 h-6 object-contain"
              />
              <div>
                <h1 className="text-xs font-extrabold leading-tight">{room.title}</h1>
                <p className="text-[10px] text-sky-200/80">{room.levelLabel}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            <div className="px-3.5 py-2 rounded-full bg-[#081236]/85 backdrop-blur-md border border-white/15 text-xs font-bold text-white shadow-lg flex items-center gap-2">
              <span className="text-sky-200">Progres:</span>
              <span className="text-emerald-400">
                {completedCount}/{totalTarget}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowRoomQuiz(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1554B8] hover:bg-[#12469c] text-white text-xs font-bold shadow-lg transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Kuis Ruangan</span>
            </button>

            {isRoomFinished && (
              <button
                type="button"
                onClick={() => setShowCertificate(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold shadow-lg transition-colors"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Sertifikat</span>
              </button>
            )}
          </div>
        </div>

        {/* Kontainer Gambar Isometrik 3D + Titik Interaktif Langsung */}
        <div className="relative w-full max-w-4xl aspect-square max-h-[82vh] flex items-center justify-center p-2 sm:p-6 select-none">
          <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-[0_25px_70px_rgba(3,8,28,0.65)] border border-white/15 bg-white">
            <img
              src={room.roomBgSrc}
              alt={room.title}
              className="w-full h-full object-contain"
            />

            {/* Hotspot Interaktif untuk Teknologi, Sains, Literasi Digital, Matematika */}
            {room.slug !== 'literasi-nusantara' &&
              ROOM_HOTSPOTS[room.slug].map((spot) => {
                const isDone = completedIds.includes(spot.id);
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveComponentId(spot.id)}
                    style={{ top: spot.top, left: spot.left }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center focus:outline-none"
                  >
                    <span className="relative flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center">
                      <span
                        className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 ${
                          isDone ? 'bg-emerald-400' : 'bg-[#1554B8]'
                        }`}
                      />
                      <span
                        className={`relative inline-flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-full border-2 border-white shadow-lg text-white transition-transform duration-200 group-hover:scale-110 ${
                          isDone ? 'bg-[#1DB954]' : 'bg-[#1554B8]'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <MousePointerClick className="w-4 h-4" />
                        )}
                      </span>
                    </span>

                    <span className="mt-1 px-2.5 py-1 rounded-full bg-[#081236]/90 text-white text-[10px] sm:text-[11px] font-bold whitespace-nowrap shadow-md border border-white/15 group-hover:bg-[#1554B8] transition-colors">
                      {spot.label}
                    </span>
                  </button>
                );
              })}

            {/* Hotspot 6 Gugus Kepulauan di Atas Meja Peta (Khusus Literasi Nusantara) */}
            {room.slug === 'literasi-nusantara' &&
              [
                { id: 'sumatra', top: '53%', left: '27%', label: 'Sumatra' },
                { id: 'jawa-madura', top: '58%', left: '43%', label: 'Jawa & Madura' },
                { id: 'kalimantan', top: '48%', left: '43%', label: 'Kalimantan' },
                { id: 'sulawesi', top: '49%', left: '53%', label: 'Sulawesi' },
                { id: 'bali-nusa-tenggara', top: '57%', left: '56%', label: 'Bali & Nusra' },
                { id: 'maluku-papua', top: '49%', left: '70%', label: 'Maluku & Papua' },
              ].map((spot) => {
                const isDone = completedIds.includes(spot.id);
                const regObj = NUSANTARA_REGIONS.find((r) => r.id === spot.id);
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => {
                      if (regObj) {
                        setSelectedRegion(regObj);
                        setRegionQuizChoice(null);
                      }
                    }}
                    style={{ top: spot.top, left: spot.left }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center focus:outline-none"
                  >
                    <span className="relative flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center">
                      <span
                        className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-65 ${
                          isDone ? 'bg-emerald-400' : 'bg-amber-400'
                        }`}
                      />
                      <span
                        className={`relative inline-flex items-center justify-center h-6 w-6 sm:h-7 sm:w-7 rounded-full border-2 border-white shadow-md text-white transition-transform group-hover:scale-110 ${
                          isDone ? 'bg-[#1DB954]' : 'bg-[#C2410C]'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5" />
                      </span>
                    </span>
                    <span className="mt-0.5 px-2 py-0.5 rounded-full bg-[#081236]/90 text-white text-[9px] sm:text-[10px] font-bold whitespace-nowrap shadow">
                      {spot.label}
                    </span>
                  </button>
                );
              })}
          </div>
        </div>

        {/* Petunjuk Singkat di Bawah Layar */}
        <div className="absolute bottom-4 inset-x-4 z-20 flex justify-center pointer-events-none">
          <div className="px-4 py-2 rounded-full bg-[#081236]/85 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs text-sky-100 font-medium shadow-lg text-center">
            Klik langsung ikon interaktif di dalam ruangan untuk memulai praktikum visual
          </div>
        </div>
      </main>

      {/* Modal Simulator Komponen Saat Objek di Ruangan Diklik */}
      {activeComponent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#071135]/75 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-3xl my-auto">
            <button
              type="button"
              onClick={() => setActiveComponentId(null)}
              aria-label="Tutup Simulasi"
              className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-[#081236] hover:bg-rose-600 text-white border border-white/20 flex items-center justify-center shadow-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <RoomSimulatorPanel
              component={activeComponent}
              isCompleted={completedIds.includes(activeComponent.id)}
              onComplete={() => handleCompleteActivity(activeComponent.id)}
            />
          </div>
        </div>
      )}

      {/* Modal Wawasan Gugus Kepulauan Nusantara */}
      {selectedRegion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#071135]/75 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-2xl space-y-4 my-auto">
            <button
              type="button"
              onClick={() => setSelectedRegion(null)}
              aria-label="Tutup Wilayah"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-slate-100">
              <img
                src={selectedRegion.imageSrc}
                alt={selectedRegion.name}
                className="w-24 h-24 object-contain shrink-0"
              />
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#C2410C]">
                  {selectedRegion.provinces}
                </span>
                <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-[#0B1741]">
                  {selectedRegion.name}
                </h2>
                <p className="text-xs font-semibold text-slate-600 mt-0.5">
                  {selectedRegion.heritageTitle}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-100">
                <p className="font-extrabold text-orange-900">Kearifan Lokal & Sejarah</p>
                <p className="mt-1 text-slate-700 leading-relaxed">
                  {selectedRegion.localWisdom}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100">
                <p className="font-extrabold text-[#0B1741]">Aksara & Ragam Bahasa</p>
                <p className="mt-1 text-slate-700 leading-relaxed">
                  {selectedRegion.scriptOrLanguage}
                </p>
              </div>
            </div>

            <div className="pt-1">
              <p className="text-xs font-extrabold text-[#0B1741] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Tantangan Wilayah (+30 XP): {selectedRegion.quizQuestion}</span>
              </p>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedRegion.quizOptions.map((opt, idx) => {
                  const answered = regionQuizChoice !== null;
                  let style = 'border-slate-200 hover:border-[#C2410C] text-slate-700';
                  if (answered) {
                    if (idx === selectedRegion.correctIndex) {
                      style = 'border-[#1DB954] bg-emerald-50 text-emerald-900 font-bold';
                    } else if (idx === regionQuizChoice) {
                      style = 'border-rose-400 bg-rose-50 text-rose-900';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setRegionQuizChoice(idx);
                        if (idx === selectedRegion.correctIndex) {
                          handleCompleteActivity(selectedRegion.id);
                        }
                      }}
                      className={`p-3 rounded-xl border text-left text-xs transition-all ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {regionQuizChoice !== null && (
                <p className="mt-3 p-3 rounded-xl bg-slate-100 text-xs text-slate-700">
                  {selectedRegion.explanation}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Evaluasi Pemahaman Ruangan */}
      {showRoomQuiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#071135]/75 backdrop-blur-xs">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowRoomQuiz(false)}
              aria-label="Tutup Kuis"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1554B8]">
              <HelpCircle className="w-4 h-4" />
              <span>Evaluasi {room.shortTitle} (+50 XP)</span>
            </div>

            <h3 className="mt-3 font-bold text-sm sm:text-base text-[#0B1741]">
              {room.quiz.question}
            </h3>

            <div className="mt-4 space-y-2">
              {room.quiz.options.map((opt, idx) => {
                const answered = roomQuizChoice !== null;
                let btnStyle = 'border-slate-200 text-slate-700 hover:border-[#1554B8]';
                if (answered) {
                  if (idx === room.quiz.correctIndex) {
                    btnStyle = 'border-[#1DB954] bg-emerald-50 text-emerald-900 font-bold';
                  } else if (idx === roomQuizChoice) {
                    btnStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={answered}
                    onClick={() => handleRoomQuiz(idx)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-xs transition-all ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {roomQuizChoice !== null && (
              <p className="mt-3 p-3 rounded-xl bg-sky-50 text-sky-900 text-xs leading-relaxed">
                {room.quiz.explanation}
              </p>
            )}
          </div>
        </div>
      )}

      <CertificateModal
        open={showCertificate}
        onClose={() => setShowCertificate(false)}
        studentName={progress?.userName || 'Pelajar Nusantara'}
        roomTitle={room.title}
      />

      <ProfileStatsModal
        open={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />
    </div>
  );
}
