'use client';

export type SoundEffectName =
  | 'click'
  | 'tab'
  | 'pageFlip'
  | 'enterRoom'
  | 'cablePlug'
  | 'cableUnplug'
  | 'success'
  | 'error'
  | 'gavel'
  | 'stamp';

const SOUND_STORAGE_KEY = 'bina_nusa_sound_muted';
export const SOUND_EVENT_NAME = 'bina-nusa-sound-change';

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtxClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!AudioCtxClass) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtxClass();
  }

  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {
      // Browser memblokir audio sebelum ada interaksi pengguna
    });
  }

  return sharedAudioCtx;
}

export function isSoundMuted(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(SOUND_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setSoundMuted(muted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, muted ? '1' : '0');
    if (muted && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    window.dispatchEvent(new CustomEvent(SOUND_EVENT_NAME, { detail: { muted } }));
  } catch {
    // Abaikan jika storage tidak tersedia
  }
}

export function toggleSoundMuted(): boolean {
  const next = !isSoundMuted();
  setSoundMuted(next);
  if (!next) {
    playSfx('click');
  }
  return next;
}

function playTone(
  ctx: AudioContext,
  opts: {
    type?: OscillatorType;
    startFreq: number;
    endFreq?: number;
    startTime: number;
    duration: number;
    volume?: number;
  }
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = opts.type ?? 'sine';
  osc.frequency.setValueAtTime(opts.startFreq, opts.startTime);
  if (opts.endFreq && opts.endFreq !== opts.startFreq) {
    osc.frequency.exponentialRampToValueAtTime(
      opts.endFreq,
      opts.startTime + opts.duration
    );
  }

  const peak = opts.volume ?? 0.08;
  gain.gain.setValueAtTime(0.0001, opts.startTime);
  gain.gain.exponentialRampToValueAtTime(peak, opts.startTime + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, opts.startTime + opts.duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(opts.startTime);
  osc.stop(opts.startTime + opts.duration + 0.02);
}

export function playSfx(effect: SoundEffectName): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  switch (effect) {
    case 'click':
      // Klik tombol lembut & responsif
      playTone(ctx, {
        type: 'sine',
        startFreq: 520,
        endFreq: 340,
        startTime: now,
        duration: 0.055,
        volume: 0.07,
      });
      break;

    case 'tab':
      // Pindah tab / pindah bab materi
      playTone(ctx, {
        type: 'triangle',
        startFreq: 420,
        endFreq: 560,
        startTime: now,
        duration: 0.07,
        volume: 0.06,
      });
      break;

    case 'pageFlip':
      // Bunyi lembut saat membalik halaman buku materi
      playTone(ctx, {
        type: 'sine',
        startFreq: 340,
        endFreq: 590,
        startTime: now,
        duration: 0.095,
        volume: 0.065,
      });
      break;

    case 'enterRoom':
      // Efek hangat saat masuk ruangan atau membuka objek 3D
      playTone(ctx, {
        type: 'sine',
        startFreq: 330,
        endFreq: 440,
        startTime: now,
        duration: 0.16,
        volume: 0.06,
      });
      playTone(ctx, {
        type: 'sine',
        startFreq: 493.88,
        endFreq: 659.25,
        startTime: now + 0.08,
        duration: 0.24,
        volume: 0.07,
      });
      break;

    case 'cablePlug':
      // Bunyi "cetek" mekanis saat mencolok konektor RJ-45 / komponen
      playTone(ctx, {
        type: 'triangle',
        startFreq: 260,
        endFreq: 680,
        startTime: now,
        duration: 0.045,
        volume: 0.09,
      });
      playTone(ctx, {
        type: 'sine',
        startFreq: 880,
        endFreq: 960,
        startTime: now + 0.04,
        duration: 0.06,
        volume: 0.06,
      });
      break;

    case 'cableUnplug':
      // Bunyi melepas kabel dari port
      playTone(ctx, {
        type: 'triangle',
        startFreq: 480,
        endFreq: 210,
        startTime: now,
        duration: 0.08,
        volume: 0.07,
      });
      break;

    case 'success':
      // Akor mayor cerah saat ping Reply / misi selesai / bab ditandai selesai
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        playTone(ctx, {
          type: 'sine',
          startFreq: freq,
          startTime: now + idx * 0.075,
          duration: 0.22,
          volume: 0.075,
        });
      });
      break;

    case 'error':
      // Bunyi peringatan lembut saat salah kabel atau ping gagal
      playTone(ctx, {
        type: 'triangle',
        startFreq: 230,
        endFreq: 175,
        startTime: now,
        duration: 0.11,
        volume: 0.08,
      });
      playTone(ctx, {
        type: 'triangle',
        startFreq: 185,
        endFreq: 145,
        startTime: now + 0.1,
        duration: 0.14,
        volume: 0.08,
      });
      break;

    case 'gavel':
      // 2x ketokan palu kayu hakim (kombinasi klik kayu + resonansi meja)
      [0, 0.24].forEach((offset) => {
        playTone(ctx, {
          type: 'triangle',
          startFreq: 210,
          endFreq: 75,
          startTime: now + offset,
          duration: 0.11,
          volume: 0.18,
        });
        playTone(ctx, {
          type: 'square',
          startFreq: 520,
          endFreq: 140,
          startTime: now + offset,
          duration: 0.035,
          volume: 0.07,
        });
      });
      break;

    case 'stamp':
      // Bunyi stempel "BUKTI SAH" di meja persidangan
      playTone(ctx, {
        type: 'triangle',
        startFreq: 320,
        endFreq: 110,
        startTime: now,
        duration: 0.09,
        volume: 0.14,
      });
      break;
  }
}