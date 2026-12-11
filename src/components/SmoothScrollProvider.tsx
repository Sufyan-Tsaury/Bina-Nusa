'use client';

import React, { useEffect } from 'react';
import { registerSmoothScrollTarget } from '@/lib/smoothScroll';

interface SmoothScrollProviderProps {
  children: React.ReactNode;
  paused?: boolean;
}

export default function SmoothScrollProvider({
  children,
  paused = false,
}: SmoothScrollProviderProps) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    if (prefersReduced || isCoarsePointer) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId: number | null = null;
    let isAnimating = false;
    const ease = 0.085; // Semakin kecil semakin licin/lembut (0.07 - 0.1)

    const update = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.4) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        isAnimating = false;
        return;
      }

      currentY += diff * ease;
      window.scrollTo(0, currentY);
      rafId = window.requestAnimationFrame(update);
    };

    const startAnimation = () => {
      if (!isAnimating) {
        isAnimating = true;
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (paused || e.ctrlKey) return;

      // Abaikan jika user sedang menggulir elemen yang memiliki overflow tersendiri
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('[data-lenis-prevent], .overflow-y-auto')) return;

      e.preventDefault();

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetY = Math.max(0, Math.min(maxScroll, targetY + e.deltaY));
      startAnimation();
    };

    const onNativeScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    registerSmoothScrollTarget((newTargetY: number) => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (!isAnimating) {
        currentY = window.scrollY;
      }
      targetY = Math.max(0, Math.min(maxScroll, newTargetY));
      startAnimation();
    });

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onNativeScroll, { passive: true });

    return () => {
      registerSmoothScrollTarget(null);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onNativeScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [paused]);

  return <>{children}</>;
}