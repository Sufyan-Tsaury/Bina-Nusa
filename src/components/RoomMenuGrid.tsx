'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { LEARNING_ROOMS } from '@/data/roomsData';
import { getProgress, BinaNusaProgress } from '@/lib/storage';

interface RoomMenuGridProps {
  searchQuery: string;
}

export default function RoomMenuGrid({ searchQuery }: RoomMenuGridProps) {
  const [progress, setProgress] = useState<BinaNusaProgress | null>(null);

  useEffect(() => {
    const sync = () => setProgress(getProgress());
    sync();
    window.addEventListener('bina-nusa-storage', sync);
    return () => window.removeEventListener('bina-nusa-storage', sync);
  }, []);

  const filteredRooms = LEARNING_ROOMS.filter((room) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      room.shortTitle.toLowerCase().includes(q) ||
      room.title.toLowerCase().includes(q) ||
      room.tagline.toLowerCase().includes(q)
    );
  });

  return (
    <section id="jalur-belajar" className="py-14 sm:py-20 bg-[#EEF3F9]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1741] tracking-tight">
            Ruang Belajar & Eksplorasi Visual
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
            Klik salah satu ikon ruang belajar di bawah untuk masuk ke laboratorium visual dan simulasi interaktif.
          </p>
        </div>

        {/* Kartu Putih Besar dengan Grid Ikon 3D (Mengikuti Tata Letak Referensi) */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_8px_30px_rgba(11,23,65,0.06)] p-6 sm:p-10">
          {filteredRooms.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm font-bold text-[#0B1741]">Ruang belajar tidak ditemukan</p>
              <p className="text-xs text-slate-500 mt-1">
                Coba kata kunci lain seperti Teknologi, Sains, Literasi Digital, Matematika, atau Literasi Nusantara.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
              {filteredRooms.map((room) => {
                const doneCount = progress?.completedActivities[room.slug]?.length || 0;
                const totalTarget = room.slug === 'literasi-nusantara' ? 6 : room.components.length;

                return (
                  <Link
                    key={room.slug}
                    href={`/ruang/${room.slug}`}
                    className="group flex flex-col items-center text-center p-4 rounded-2xl hover:bg-[#F4F8FD] border border-transparent hover:border-sky-100 transition-all duration-200 hover:-translate-y-1"
                  >
                    <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                      <img
                        src={room.menuIconSrc}
                        alt={room.shortTitle}
                        className="w-full h-full object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>

                    <h3 className="mt-3 font-bold text-sm text-[#0B1741] group-hover:text-[#1554B8] transition-colors leading-snug">
                      {room.shortTitle}
                    </h3>

                    <span className="mt-1 text-[11px] font-medium text-slate-400">
                      {doneCount > 0
                        ? `${doneCount}/${totalTarget} selesai`
                        : room.levelLabel}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
