'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Award, Sparkles, Menu, X } from 'lucide-react';
import { getProgress, BinaNusaProgress } from '@/lib/storage';

interface NavbarProps {
  onOpenProfile?: () => void;
}

export default function Navbar({ onOpenProfile }: NavbarProps) {
  const [progress, setProgress] = useState<BinaNusaProgress | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sync = () => setProgress(getProgress());
    sync();
    window.addEventListener('bina-nusa-storage', sync);
    return () => window.removeEventListener('bina-nusa-storage', sync);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#081236]/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2.5 group">
          <img
            src="/logo-bina-nusa.webp"
            alt="Bina Nusa"
            className="h-10 sm:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </Link>

        <nav className="hidden md:flex items-center space-x-7 text-xs font-medium text-slate-200">
          <Link href="/#jalur-belajar" className="hover:text-white transition-colors">
            Ruang Belajar
          </Link>
          <Link href="/#cara-belajar" className="hover:text-white transition-colors">
            Cara Belajar
          </Link>
          <Link href="/#coba-kuis" className="hover:text-white transition-colors">
            Coba Kuis
          </Link>
        </nav>

        <div className="hidden md:flex items-center space-x-3">
          {progress && (
            <button
              type="button"
              onClick={onOpenProfile}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-sky-200 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{progress.xp} XP</span>
              <span className="text-white/40">•</span>
              <Award className="w-3.5 h-3.5 text-emerald-300" />
              <span>{progress.unlockedBadges.length}</span>
            </button>
          )}

          {onOpenProfile && (
            <button
              type="button"
              onClick={onOpenProfile}
              className="px-5 py-2 rounded-full bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold shadow-[0_4px_14px_rgba(29,185,84,0.35)] transition-all"
            >
              Profil & Sertifikat
            </button>
          )}
        </div>

        <div className="flex md:hidden items-center space-x-2">
          {progress && (
            <span className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-bold text-amber-300 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{progress.xp} XP</span>
            </span>
          )}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu Navigasi"
            className="p-2 rounded-lg text-slate-200 hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#081236] border-t border-white/10 px-4 py-4 space-y-3">
          <Link
            href="/#jalur-belajar"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-xs font-semibold text-slate-200 py-1.5"
          >
            Ruang Belajar
          </Link>
          <Link
            href="/#cara-belajar"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-xs font-semibold text-slate-200 py-1.5"
          >
            Cara Belajar
          </Link>
          <Link
            href="/#coba-kuis"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-xs font-semibold text-slate-200 py-1.5"
          >
            Coba Kuis
          </Link>
          {onOpenProfile && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProfile();
              }}
              className="w-full py-2.5 rounded-full bg-[#1DB954] text-white text-xs font-bold"
            >
              Profil & Sertifikat
            </button>
          )}
        </div>
      )}
    </header>
  );
}
