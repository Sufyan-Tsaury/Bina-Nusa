'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import CoursePathsSection from '@/components/CoursePathsSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import QuickQuizSection from '@/components/QuickQuizSection';
import CtaBannerSection from '@/components/CtaBannerSection';
import ProfileStatsModal from '@/components/ProfileStatsModal';

export default function BinaNusaHomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleSearchSubmit = () => {
    const el = document.getElementById('jalur-belajar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF3F9]">
      <Navbar onOpenProfile={() => setIsProfileOpen(true)} />

      <main className="flex-1">
        <HeroSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
        />

        <CoursePathsSection searchQuery={searchQuery} />

        <HowItWorksSection />

        <QuickQuizSection />

        <CtaBannerSection />
      </main>

      <footer className="bg-[#081236] text-slate-400 py-6 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <img
            src="/logo-bina-nusa.webp"
            alt="Bina Nusa"
            className="h-10 w-auto object-contain"
          />
          <span>© 2026 Bina Nusa • Belajar Interaktif Nusantara</span>
        </div>
      </footer>

      <ProfileStatsModal
        open={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />
    </div>
  );
}
