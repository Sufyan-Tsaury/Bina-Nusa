'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Award, User, Menu, X } from 'lucide-react';
import { getProgress, BinaNusaProgress } from '@/lib/storage';

interface NavbarProps {
  onOpenProfile?: () => void;
}

const NAV_ITEMS = [
  { label: 'Beranda', id: 'beranda' },
  { label: 'Ruang Belajar', id: 'jalur-belajar' },
  { label: 'Cara Belajar', id: 'cara-belajar' },
  { label: 'Coba Kuis', id: 'coba-kuis' },
];

export default function Navbar({ onOpenProfile }: NavbarProps) {
  const [progress, setProgress] = useState<BinaNusaProgress | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const sync = () => setProgress(getProgress());
    sync();
    window.addEventListener('bina-nusa-storage', sync);
    return () => window.removeEventListener('bina-nusa-storage', sync);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMobileMenuOpen(false);
    if (pathname === '/') {
      const el = document.getElementById(targetId);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', `/#${targetId}`);
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#081236] border-b border-[#162766] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          href="/#beranda"
          onClick={(e) => handleNavClick(e, 'beranda')}
          className="flex items-center group"
        >
          <img
            src="/logo-bina-nusa.webp"
            alt="Bina Nusa"
            className="h-10 sm:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </Link>

        <nav className="hidden md:flex items-center space-x-7 text-xs font-semibold text-slate-200">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-3">
          {progress && (
            <button
              type="button"
              onClick={onOpenProfile}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#11225E] hover:bg-[#162B75] border border-[#223C94] text-xs font-bold text-white transition-colors"
            >
              <span className="text-amber-300">{progress.xp} XP</span>
              <span className="text-slate-500">•</span>
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <Award className="w-3.5 h-3.5" />
                <span>{progress.unlockedBadges.length}</span>
              </span>
            </button>
          )}

          {onOpenProfile && (
            <button
              type="button"
              onClick={onOpenProfile}
              aria-label="Profil & Sertifikat"
              title="Profil & Sertifikat"
              className="w-10 h-10 rounded-full bg-[#1DB954] hover:bg-[#189e47] text-white flex items-center justify-center shadow-[0_4px_12px_rgba(29,185,84,0.35)] transition-all"
            >
              <User className="w-4 h-4 stroke-[2.4]" />
            </button>
          )}
        </div>

        <div className="flex md:hidden items-center space-x-2">
          {progress && (
            <span className="px-3 py-1 rounded-full bg-[#11225E] border border-[#223C94] text-[11px] font-bold text-amber-300">
              {progress.xp} XP
            </span>
          )}
          {onOpenProfile && (
            <button
              type="button"
              onClick={onOpenProfile}
              aria-label="Profil & Sertifikat"
              className="w-9 h-9 rounded-full bg-[#1DB954] text-white flex items-center justify-center"
            >
              <User className="w-4 h-4 stroke-[2.4]" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu Navigasi"
            className="p-2 rounded-lg text-slate-200 hover:bg-[#11225E]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#081236] border-t border-[#162766] px-4 py-4 space-y-3">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="block text-xs font-semibold text-slate-200 py-1.5"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}