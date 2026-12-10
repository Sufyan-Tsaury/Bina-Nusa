'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { setUserName } from '@/lib/storage';
import { BookOpenCheck } from 'lucide-react';

export default function CtaBannerSection() {
  const [nameInput, setNameInput] = useState('');
  const router = useRouter();

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      setUserName(nameInput.trim());
    }
    router.push('/modul/dasar-ai-pemula');
  };

  return (
    <section className="bg-gradient-to-b from-[#0A64C4] to-[#117BE0] text-white pt-14 sm:pt-16 pb-10 text-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Mulai belajar hari ini
        </h2>
        <p className="text-xs sm:text-sm text-sky-100 mt-1.5">
          Gratis, praktis, dan tanpa pendaftaran rumit. Masukkan namamu untuk sertifikat kelulusan.
        </p>

        <form
          onSubmit={handleStart}
          className="mt-6 flex items-center bg-white rounded-full p-1.5 max-w-md mx-auto shadow-lg"
        >
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Ketik namamu di sini..."
            className="flex-1 bg-transparent px-4 py-1.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            className="px-5 py-2 rounded-full bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold transition-colors shrink-0"
          >
            Mulai
          </button>
        </form>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center space-x-3 px-5 py-3 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-xs">
            <BookOpenCheck className="w-6 h-6 text-amber-300" />
            <div className="text-left">
              <p className="text-xs font-bold text-white">Siap Belajar Mandiri & Interaktif</p>
              <p className="text-[11px] text-sky-100/85">
                6 Jalur Belajar • Kuis Instan • Lencana & Sertifikat Digital
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
