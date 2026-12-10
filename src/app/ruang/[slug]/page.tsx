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
} from 'lucide-react';
import {
  LEARNING_ROOMS,
  NUSANTARA_REGIONS,
  NusantaraRegionItem,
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

export default function LearningRoomPage() {
  const params = useParams();
  const router = useRouter();
  const slug = typeof params?.slug === 'string' ? params.slug : '';

  const room = LEARNING_ROOMS.find((r) => r.slug === slug);

  const [progress, setProgress] = useState<BinaNusaProgress | null>(null);
  const [selectedComponentId, setSelectedComponentId] = useState<string>('');
  const [selectedRegion, setSelectedRegion] = useState<NusantaraRegionItem>(
    NUSANTARA_REGIONS[0]
  );
  const [regionQuizChoice, setRegionQuizChoice] = useState<number | null>(null);
  const [roomQuizChoice, setRoomQuizChoice] = useState<number | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    const sync = () => setProgress(getProgress());
    sync();
    window.addEventListener('bina-nusa-storage', sync);
    return () => window.removeEventListener('bina-nusa-storage', sync);
  }, []);

  useEffect(() => {
    if (room && room.components.length > 0 && !selectedComponentId) {
      setSelectedComponentId(room.components[0].id);
    }
  }, [room, selectedComponentId]);

  if (!room) {
    return (
      <div className="min-h-screen bg-[#EEF3F9] flex flex-col items-center justify-center p-4 text-center">
        <p className="text-lg font-extrabold text-[#081236]">Ruang belajar tidak ditemukan</p>
        <Link
          href="/"
          className="mt-4 px-5 py-2.5 rounded-full bg-[#1554B8] text-white text-xs font-bold"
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
    room.components.find((c) => c.id === selectedComponentId) || room.components[0];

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
    <div className="min-h-screen bg-[#EEF3F9] pb-16">
      <Navbar onOpenProfile={() => setIsProfileOpen(true)} />

      {/* Header Ruangan */}
      <div className="bg-gradient-to-b from-[#081236] to-[#112A6E] text-white pt-7 pb-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-sky-200 hover:text-white mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Daftar Ruang Belajar</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img
                src={room.menuIconSrc}
                alt={room.shortTitle}
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0"
              />
              <div>
                <span className="px-3 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold uppercase tracking-wider">
                  {room.levelLabel}
                </span>
                <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {room.title}
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-sky-100/85 max-w-xl">
                  {room.tagline}
                </p>
              </div>
            </div>

            {/* Kartu Progres Ruangan */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 min-w-[230px] shrink-0">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Eksplorasi Ruangan</span>
                <span>
                  {completedCount}/{totalTarget}
                </span>
              </div>
              <div className="mt-2 w-full h-2 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#1DB954] transition-all duration-300"
                  style={{
                    width: `${Math.min(100, Math.round((completedCount / totalTarget) * 100))}%`,
                  }}
                />
              </div>

              {isRoomFinished ? (
                <button
                  type="button"
                  onClick={() => setShowCertificate(true)}
                  className="mt-3 w-full py-2 rounded-full bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold flex items-center justify-center space-x-1.5"
                >
                  <Award className="w-4 h-4" />
                  <span>Cetak Sertifikat</span>
                </button>
              ) : (
                <p className="mt-2 text-[11px] text-sky-200/85">
                  Selesaikan semua perangkat/wilayah untuk membuka sertifikat.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Area Visual Ruangan & Komponen Interaktif */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 space-y-6">
        {/* Banner Visual Ruangan */}
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs">
          <div className="relative h-52 sm:h-72 w-full bg-[#081236] overflow-hidden">
            <img
              src={room.roomBgSrc}
              alt={room.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081236]/80 via-transparent to-transparent flex items-end p-5">
              <p className="text-xs sm:text-sm text-white font-medium max-w-2xl">
                {room.description}
              </p>
            </div>
          </div>

          {/* Pilihan Komponen di Dalam Ruangan (Untuk Teknologi, Sains, Literasi Digital, Matematika) */}
          {room.slug !== 'literasi-nusantara' && (
            <div className="p-5 sm:p-6 bg-[#F8FAFC] border-t border-slate-200/70">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                1. Pilih Perangkat di Dalam Ruangan:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {room.components.map((comp) => {
                  const isSelected = comp.id === activeComponent?.id;
                  const isDone = completedIds.includes(comp.id);
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => setSelectedComponentId(comp.id)}
                      className={`p-3.5 rounded-2xl border text-left flex items-center gap-3.5 transition-all ${
                        isSelected
                          ? 'bg-white border-[#1554B8] shadow-sm ring-2 ring-[#1554B8]/15'
                          : 'bg-white/70 border-slate-200 hover:bg-white'
                      }`}
                    >
                      <img
                        src={comp.imageSrc}
                        alt={comp.name}
                        className="w-14 h-14 object-contain shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-bold text-xs sm:text-sm text-[#0B1741] truncate">
                            {comp.name}
                          </p>
                          {isDone && (
                            <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0" />
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">
                          {comp.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Eksplorasi 6 Gugus Pulau (Khusus Ruang Literasi Nusantara) */}
          {room.slug === 'literasi-nusantara' && (
            <div className="p-5 sm:p-6 bg-[#F8FAFC] border-t border-slate-200/70">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C2410C]" />
                <span>Pilih Gugus Wilayah Kepulauan Nusantara (6 Wilayah):</span>
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {NUSANTARA_REGIONS.map((reg) => {
                  const isSelected = reg.id === selectedRegion.id;
                  const isDone = completedIds.includes(reg.id);
                  return (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => {
                        setSelectedRegion(reg);
                        setRegionQuizChoice(null);
                      }}
                      className={`p-3 rounded-2xl border text-center flex flex-col items-center transition-all ${
                        isSelected
                          ? 'bg-white border-[#C2410C] shadow-sm ring-2 ring-[#C2410C]/15'
                          : 'bg-white/70 border-slate-200 hover:bg-white'
                      }`}
                    >
                      <img
                        src={reg.imageSrc}
                        alt={reg.name}
                        className="w-16 h-16 object-contain"
                      />
                      <span className="mt-2 text-[11px] font-bold text-[#0B1741] leading-tight line-clamp-2">
                        {reg.name}
                      </span>
                      {isDone && (
                        <span className="mt-1 text-[10px] font-bold text-[#1DB954]">
                          Tuntas ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Panel Praktikum Visual Aktif */}
        {room.slug !== 'literasi-nusantara' && activeComponent && (
          <RoomSimulatorPanel
            component={activeComponent}
            isCompleted={completedIds.includes(activeComponent.id)}
            onComplete={() => handleCompleteActivity(activeComponent.id)}
          />
        )}

        {/* Kartu Wawasan & Tantangan Wilayah Nusantara */}
        {room.slug === 'literasi-nusantara' && selectedRegion && (
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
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

            {/* Tantangan Literasi Wilayah */}
            <div className="pt-2">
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
        )}

        {/* Evaluasi Akhir Ruangan */}
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B1741]">
            <HelpCircle className="w-4 h-4 text-[#1554B8]" />
            <span>Evaluasi Pemahaman {room.shortTitle} (+50 XP)</span>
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
