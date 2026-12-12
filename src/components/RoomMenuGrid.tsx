'use client';

import React from 'react';
import Link from 'next/link';
import { LEARNING_ROOMS } from '@/data/roomsData';

export default function RoomMenuGrid() {
  return (
    <section
      id="ruang-belajar"
      className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#081236] tracking-tight">
          Ruang Belajar &amp; Eksplorasi Visual
        </h2>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-6 sm:p-10">
        <div className="flex items-center justify-between gap-6 sm:gap-8 overflow-x-auto pb-1">
          {LEARNING_ROOMS.map((room) => (
            <Link
              key={room.slug}
              href={`/ruang/${room.slug}`}
              className="group flex flex-col items-center text-center min-w-[110px] sm:min-w-[130px] shrink-0 focus:outline-none"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-1.5">
                <img
                  src={room.iconSrc}
                  alt={room.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="mt-3 text-xs sm:text-sm font-extrabold text-[#081236] group-hover:text-[#1554B8] transition-colors">
                {room.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}