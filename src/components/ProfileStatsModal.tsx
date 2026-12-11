'use client';

import React, { useState, useEffect } from 'react';
import { X, Award, Trophy, Flame, CheckCircle2, User } from 'lucide-react';
import { getProgress, setUserName, BinaNusaProgress } from '@/lib/storage';
import { LEARNING_ROOMS } from '@/data/roomsData';

interface ProfileStatsModalProps {
  open: boolean;
  onClose: () => void;
}

const BADGE_LIST = [
  {
    id: 'perintis-nusantara',
    title: 'Perintis Nusantara',
    desc: 'Memulai eksplorasi ruang belajar interaktif Bina Nusa',
    minXp: 0,
  },
  {
    id: 'penjelajah-lab',
    title: 'Penjelajah Laboratorium',
    desc: 'Mengumpulkan minimal 120 XP dari praktikum visual',
    minXp: 120,
  },
  {
    id: 'duta-literasi',
    title: 'Duta Literasi Nusantara',
    desc: 'Mengumpulkan minimal 250 XP dan menuntaskan ruang belajar',
    minXp: 250,
  },
];

export default function ProfileStatsModal({ open, onClose }: ProfileStatsModalProps) {
  const [progress, setProgress] = useState<BinaNusaProgress | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!open) return;
    const current = getProgress();
    setProgress(current);
    setNameInput(current.userName);
    setSavedNotice(false);
  }, [open]);

  if (!open || !progress) return null;

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = setUserName(nameInput);
    setProgress(updated);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const completedRoomsCount = LEARNING_ROOMS.filter((r) => {
    const target = r.slug === 'literasi-nusantara' ? 6 : r.components.length;
    const done = progress.completedActivities[r.slug]?.length || 0;
    return done >= target;
  }).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071135]/75">
      <div className="w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 max-h-[90dvh] flex flex-col">
        <div className="px-6 py-5 bg-[#0B1741] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#15286B] border border-[#243E96] flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-extrabold text-base">Profil & Pencapaian Belajar</h2>
              <p className="text-[11px] text-sky-200">Progres tersimpan otomatis di perangkat ini</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Profil"
            className="w-8 h-8 rounded-full bg-[#15286B] hover:bg-[#1D368C] border border-[#243E96] flex items-center justify-center text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3.5 rounded-2xl bg-[#F2F7FF] border border-[#D8E6FF]">
              <Trophy className="w-4 h-4 text-[#1554B8] mx-auto mb-1" />
              <p className="font-extrabold text-lg text-[#081236]">{progress.xp}</p>
              <p className="text-[10px] font-semibold text-slate-500">Total XP</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F0FDF4] border border-[#DCFCE7]">
              <CheckCircle2 className="w-4 h-4 text-[#1DB954] mx-auto mb-1" />
              <p className="font-extrabold text-lg text-[#081236]">
                {completedRoomsCount}/{LEARNING_ROOMS.length}
              </p>
              <p className="text-[10px] font-semibold text-slate-500">Ruang Tuntas</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#FEF3C7]">
              <Flame className="w-4 h-4 text-amber-500 mx-auto mb-1" />
              <p className="font-extrabold text-lg text-[#081236]">{progress.streakDays} Hari</p>
              <p className="text-[10px] font-semibold text-slate-500">Streak Belajar</p>
            </div>
          </div>

          <form onSubmit={handleSaveName} className="space-y-2">
            <label className="block text-xs font-bold text-[#081236]">
              Nama Lengkap (Untuk Tercetak di Sertifikat)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Masukkan namamu..."
                className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:border-[#1554B8] focus:outline-none text-slate-800 font-semibold"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#1554B8] hover:bg-[#104294] text-white text-xs font-bold shrink-0"
              >
                Simpan
              </button>
            </div>
            {savedNotice && (
              <p className="text-[11px] font-semibold text-[#1DB954]">
                Nama berhasil disimpan untuk sertifikat kelulusan!
              </p>
            )}
          </form>

          <div>
            <h3 className="text-xs font-bold text-[#081236] uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Koleksi Lencana Nusantara</span>
            </h3>
            <div className="space-y-2.5">
              {BADGE_LIST.map((badge) => {
                const isUnlocked = progress.xp >= badge.minXp;
                return (
                  <div
                    key={badge.id}
                    className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                      isUnlocked
                        ? 'bg-white border-emerald-200 shadow-2xs'
                        : 'bg-slate-50 border-slate-200 opacity-60'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-[#081236]">{badge.title}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{badge.desc}</p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                        isUnlocked
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {isUnlocked ? 'Terbuka' : `${badge.minXp} XP`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}