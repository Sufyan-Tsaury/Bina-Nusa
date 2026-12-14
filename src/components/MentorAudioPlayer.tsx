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

    const tryPlay = () => {
      if (isSoundMuted()) return;
      audio
        .play()
        .then(() => {
          unlocked = true;
        })
        .catch(() => {
          // Menunggu interaksi pertama jika halaman baru di-refresh
        });
    };

    const handleFirstInteraction = () => {
      if (!unlocked && !isSoundMuted() && audioRef.current === audio) {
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
      } else if (audio.paused && audio.currentTime === 0) {
        tryPlay();
      }
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { once: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true });
    window.addEventListener('bina-nusa-sound-change', syncMuteState);
    window.addEventListener('storage', syncMuteState);

    // Pastikan sinkron dengan tombol Mute global meski nama event berbeda
    const muteWatcher = window.setInterval(syncMuteState, 300);

    tryPlay();

    return () => {
      window.clearInterval(muteWatcher);
      window.removeEventListener('bina-nusa-sound-change', syncMuteState);
      window.removeEventListener('storage', syncMuteState);
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      audio.pause();
      audio.src = '';
    };
  }, [audioSrc]);

  return null;
}