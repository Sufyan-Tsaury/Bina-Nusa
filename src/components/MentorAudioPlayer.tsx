'use client';

import { useEffect, useRef } from 'react';
import { isSoundMuted } from '@/lib/soundEngine';

interface MentorAudioPlayerProps {
  audioSrc: string;
  label?: string;
}

export default function MentorAudioPlayer({ audioSrc }: MentorAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }

    const audio = new Audio(audioSrc);
    audio.preload = 'auto';
    audio.muted = isSoundMuted();
    audioRef.current = audio;

    let unlocked = false;
    let pausedByVideo = false;

    const tryPlay = () => {
      if (isSoundMuted() || pausedByVideo) return;
      audio
        .play()
        .then(() => {
          unlocked = true;
        })
        .catch(() => {
          // Menunggu interaksi pertama jika halaman baru di-refresh
        });
    };

    const handleVideoPlay = () => {
      pausedByVideo = true;
      unlocked = true;
      audio.pause();
    };

    const handleFirstInteraction = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('[data-video-player="true"], video')) {
        pausedByVideo = true;
        unlocked = true;
        audio.pause();
      } else if (!unlocked && !pausedByVideo && !isSoundMuted() && audioRef.current === audio) {
        tryPlay();
      }
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    const syncMuteState = () => {
      const muted = isSoundMuted();
      audio.muted = muted;
      if (muted) {
        audio.pause();
      } else if (!pausedByVideo && audio.paused && audio.currentTime === 0) {
        tryPlay();
      }
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { once: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true });
    window.addEventListener('bina-nusa-sound-change', syncMuteState);
    window.addEventListener('bina-nusa-video-play', handleVideoPlay);
    window.addEventListener('storage', syncMuteState);

    const muteWatcher = window.setInterval(syncMuteState, 300);

    tryPlay();

    return () => {
      window.clearInterval(muteWatcher);
      window.removeEventListener('bina-nusa-sound-change', syncMuteState);
      window.removeEventListener('bina-nusa-video-play', handleVideoPlay);
      window.removeEventListener('storage', syncMuteState);
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      audio.pause();
      audio.src = '';
    };
  }, [audioSrc]);

  return null;
}