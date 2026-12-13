'use client';

import React from 'react';
import Link from 'next/link';
import { LEARNING_ROOMS } from '@/data/roomsData';

export default function RoomMenuGrid() {
  return (
    <section id="jalur-belajar" className="scroll-mt-16 py-14 sm:py-20 bg-[#EEF3F9]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1741] tracking-tight">
            Ruang Belajar &amp; Eksplorasi Visual
          </h2>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_8px_30px_rgba(11,23,65,0.06)] p-6 sm:p-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
            {LEARNING_ROOMS.map((room) => (
              <Link
                key={room.slug}
                href={`/ruang/${room.slug}`}
                className="group flex flex-col items-center justify-center text-center py-2 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                  <img
                    src={room.menuIconSrc}
                    alt={room.shortTitle}
                    draggable={false}
                    className="w-full h-full object-contain pointer-events-none select-none group-hover:scale-105 transition-transform duration-200"
                  />
                </div>

                <h3 className="mt-3 font-bold text-sm text-[#0B1741] group-hover:text-[#1554B8] transition-colors leading-snug">
                  {room.shortTitle}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}