'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, Menu, X } from 'lucide-react';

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-15 flex items-center justify-between">
        <Link
          href="/#beranda"
          onClick={(e) => handleNavClick(e, 'beranda')}
          className="flex items-center group"
        >
          <img
            src="/logo-bina-nusa.webp"
            alt="Bina Nusa"
            className="h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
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

        <div className="hidden md:flex items-center">
          {onOpenProfile && (
            <button
              type="button"
              onClick={onOpenProfile}
              aria-label="Profil & Sertifikat"
              title="Profil & Sertifikat"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#1DB954] hover:bg-[#189e47] text-white flex items-center justify-center shadow-[0_4px_12px_rgba(29,185,84,0.35)] transition-all cursor-pointer"
            >
              <User className="w-4 h-4 stroke-[2.4]" />
            </button>
          )}
        </div>

        <div className="flex md:hidden items-center space-x-2">
          {onOpenProfile && (
            <button
              type="button"
              onClick={onOpenProfile}
              aria-label="Profil & Sertifikat"
              className="w-8 h-8 rounded-full bg-[#1DB954] text-white flex items-center justify-center"
            >
              <User className="w-4 h-4 stroke-[2.4]" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu Navigasi"
            className="p-1.5 rounded-lg text-slate-200 hover:bg-[#11225E]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#081236] border-t border-[#162766] px-4 py-3 space-y-2.5">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="block text-xs font-semibold text-slate-200 py-1"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}