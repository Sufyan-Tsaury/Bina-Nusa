'use client';

import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import {
  isSoundMuted,
  toggleSoundMuted,
  SOUND_EVENT_NAME,
} from '@/lib/soundEngine';

interface SoundToggleButtonProps {
  variant?: 'header' | 'floating';
  className?: string;
}

export default function SoundToggleButton({
  variant = 'header',
  className = '',
}: SoundToggleButtonProps) {
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const sync = () => setMuted(isSoundMuted());
    sync();
    window.addEventListener(SOUND_EVENT_NAME, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(SOUND_EVENT_NAME, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const handleToggle = () => {
    const nextMuted = toggleSoundMuted();
    setMuted(nextMuted);
  };

  if (variant === 'floating') {
    return (
      <button
        type="button"
        onClick={handleToggle}
        title={muted ? 'Aktifkan Suara' : 'Bisukan Suara'}
        aria-label={muted ? 'Aktifkan Suara' : 'Bisukan Suara'}
        className={`fixed top-3 right-3 z-30 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-extrabold border shadow-md transition-colors cursor-pointer ${
          muted
            ? 'bg-[#0B1741] hover:bg-[#11225E] text-slate-300 border-[#223C94]'
            : 'bg-[#1554B8] hover:bg-[#114496] text-white border-sky-400/50'
        } ${className}`}
      >
        {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        <span className="hidden sm:inline">{muted ? 'Suara Mati' : 'Suara Aktif'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      title={muted ? 'Aktifkan Suara' : 'Bisukan Suara'}
      aria-label={muted ? 'Aktifkan Suara' : 'Bisukan Suara'}
      className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors cursor-pointer ${
        muted
          ? 'bg-[#11225E] text-slate-400 border-[#223C94] hover:text-white'
          : 'bg-[#1554B8] text-white border-sky-400/50 hover:bg-[#1b64d6]'
      }`}
    >
      {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
    </button>
  );
}