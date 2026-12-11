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
    if (prefersReduced) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId: number | null = null;
    let isAnimating = false;
    const ease = 0.085;

    // Variabel khusus pelacakan geseran jari di HP
    let lastTouchY = 0;
    let touchVelocity = 0;
    let lastTouchTime = 0;
    let isTouching = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const update = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.4 && !isTouching) {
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

    // 1. Scroll roda mouse / touchpad laptop
    const onWheel = (e: WheelEvent) => {
      if (paused || e.ctrlKey) return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('[data-lenis-prevent], .overflow-y-auto')) return;

      e.preventDefault();

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + e.deltaY));
      startAnimation();
    };

    // 2. Sentuhan jari di HP (Touch Inertia Smooth Scroll)
    const onTouchStart = (e: TouchEvent) => {
      if (paused || e.touches.length !== 1) return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('[data-lenis-prevent], .overflow-y-auto')) return;

      isTouching = true;
      lastTouchY = e.touches[0].clientY;
      lastTouchTime = performance.now();
      touchVelocity = 0;

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isTouching || paused || e.touches.length !== 1) return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('[data-lenis-prevent], .overflow-y-auto')) return;

      const now = performance.now();
      const clientY = e.touches[0].clientY;
      const deltaY = lastTouchY - clientY;
      const dt = Math.max(1, now - lastTouchTime);

      touchVelocity = deltaY / dt;
      lastTouchY = clientY;
      lastTouchTime = now;

      e.preventDefault();
      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + deltaY * 1.15));
      startAnimation();
    };

    const onTouchEnd = () => {
      if (!isTouching) return;
      isTouching = false;

      // Tambahkan dorongan momentum lembut setelah jari dilepas
      const momentum = touchVelocity * 260;
      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + momentum));
      startAnimation();
    };

    const onNativeScroll = () => {
      if (!isAnimating && !isTouching) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    // 3. Klik menu navigasi (berjalan mulus di HP maupun laptop)
    registerSmoothScrollTarget((newTargetY: number) => {
      if (!isAnimating) {
        currentY = window.scrollY;
      }
      targetY = Math.max(0, Math.min(getMaxScroll(), newTargetY));
      startAnimation();
    });

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('scroll', onNativeScroll, { passive: true });

    return () => {
      registerSmoothScrollTarget(null);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('scroll', onNativeScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [paused]);

  return <>{children}</>;
}