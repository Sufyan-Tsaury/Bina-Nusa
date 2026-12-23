'use client';

import React from 'react';

export type CourtPhase = 'evidence' | 'dialogue' | 'verdict';
export type CourtSpeaker = 'judge' | 'left' | 'right';

interface CourtroomStageProps {
  mode: 'pidana' | 'perdata';
  phase: CourtPhase;
  activeSpeaker: CourtSpeaker;
  dialogueText: string;
  leftRoleLabel: string;
  rightRoleLabel: string;
  evidenceFoundCount: number;
  evidenceTotalCount: number;
  isGavelSlamming: boolean;
  verdictResult: 'correct' | 'wrong' | null;
}

export default function CourtroomStage({
  mode,
  phase,
  activeSpeaker,
  dialogueText,
  leftRoleLabel,
  rightRoleLabel,
  evidenceFoundCount,
  evidenceTotalCount,
  isGavelSlamming,
  verdictResult,
}: CourtroomStageProps) {
  // Neraca miring mengikuti bukti yang ditemukan atau hasil vonis
  const balanceRatio =
    evidenceTotalCount > 0 ? evidenceFoundCount / evidenceTotalCount : 0;
  const scaleTilt =
    verdictResult === 'correct'
      ? 0
      : verdictResult === 'wrong'
      ? 12
      : phase === 'evidence'
      ? -10 + balanceRatio * 10
      : activeSpeaker === 'left'
      ? -7
      : activeSpeaker === 'right'
      ? 7
      : 0;

  const accentColor = mode === 'pidana' ? '#E11D48' : '#1554B8';
  const stageBadge =
    mode === 'pidana'
      ? 'SIDANG PIDANA • KUHP'
      : 'SIDANG PERDATA • KUHPERDATA';

  return (
    <div className="relative w-full rounded-xl bg-[#081236] border border-[#162766] overflow-hidden select-none">
      {/* Animasi Keyframes Khusus Ruang Sidang */}
      <style jsx>{`
        @keyframes gavelStrike {
          0% {
            transform: rotate(-38deg);
          }
          28% {
            transform: rotate(12deg);
          }
          50% {
            transform: rotate(-32deg);
          }
          78% {
            transform: rotate(12deg);
          }
          100% {
            transform: rotate(-10deg);
          }
        }
        @keyframes impactPulse {
          0% {
            transform: scale(0.4);
            opacity: 0.9;
          }
          100% {
            transform: scale(2.2);
            opacity: 0;
          }
        }
        @keyframes stampPop {
          0% {
            transform: scale(2.1) rotate(-14deg);
            opacity: 0;
          }
          65% {
            transform: scale(0.95) rotate(-8deg);
            opacity: 1;
          }
          100% {
            transform: scale(1) rotate(-8deg);
            opacity: 1;
          }
        }
        .animate-gavel-strike {
          transform-origin: 248px 104px;
          animation: gavelStrike 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-impact-pulse {
          transform-origin: 222px 116px;
          animation: impactPulse 0.55s ease-out infinite;
        }
        .animate-stamp-pop {
          animation: stampPop 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* Top Status Strip */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#0B1741] border-b border-[#162766] text-[10px] sm:text-xs font-extrabold">
        <span className="text-sky-300 tracking-wide">{stageBadge}</span>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-[#11225E] text-amber-300 border border-[#223C94]">
            Bukti Sah: {evidenceFoundCount}/{evidenceTotalCount}
          </span>
          <span
            className="px-2 py-0.5 rounded text-white uppercase"
            style={{ backgroundColor: accentColor }}
          >
            {phase === 'evidence'
              ? 'Tahap 1: Bukti'
              : phase === 'dialogue'
              ? 'Tahap 2: Sidang'
              : 'Tahap 3: Vonis'}
          </span>
        </div>
      </div>

      {/* Kanvas SVG Ruang Sidang */}
      <div className="relative px-3 pt-3 pb-2">
        <svg
          viewBox="0 0 460 195"
          className="w-full max-w-2xl mx-auto h-auto block"
          role="img"
          aria-label="Visualisasi Ruang Sidang Interaktif"
        >
          {/* Latar Dinding Panel Kayu & Pilar */}
          <rect x="0" y="0" width="460" height="195" fill="#081236" rx="10" />
          <rect x="20" y="14" width="420" height="118" fill="#0D1C4D" rx="8" stroke="#1E357A" strokeWidth="1.5" />
          <line x1="20" y1="132" x2="440" y2="132" stroke="#223C94" strokeWidth="2" />

          {/* Neraca Keadilan Berayun di Tengah Atas */}
          <g transform="translate(230, 32)">
            <line x1="0" y1="-10" x2="0" y2="18" stroke="#FBBF24" strokeWidth="2.5" />
            <circle cx="0" cy="-10" r="3.5" fill="#FBBF24" />
            <g
              style={{
                transform: `rotate(${scaleTilt}deg)`,
                transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <line x1="-26" y1="0" x2="26" y2="0" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="-24" y1="0" x2="-28" y2="12" stroke="#FDE68A" strokeWidth="1.2" />
              <line x1="-24" y1="0" x2="-20" y2="12" stroke="#FDE68A" strokeWidth="1.2" />
              <path d="M-31,12 Q-24,18 -17,12 Z" fill="#F59E0B" />
              <line x1="24" y1="0" x2="20" y2="12" stroke="#FDE68A" strokeWidth="1.2" />
              <line x1="24" y1="0" x2="28" y2="12" stroke="#FDE68A" strokeWidth="1.2" />
              <path d="M17,12 Q24,18 31,12 Z" fill="#F59E0B" />
            </g>
          </g>

          {/* Hakim di Tengah */}
          <g
            style={{
              opacity: activeSpeaker === 'judge' || phase === 'verdict' ? 1 : 0.72,
              transition: 'opacity 250ms ease',
            }}
          >
            {/* Kepala & Toga Hakim */}
            <circle cx="230" cy="70" r="14" fill="#FCD5B5" />
            <path d="M216,66 Q230,52 244,66 Z" fill="#1E293B" />
            <path d="M204,108 Q206,85 230,85 Q254,85 256,108 Z" fill="#111827" stroke="#334155" strokeWidth="1.5" />
            <polygon points="224,86 236,86 230,97" fill="#FFFFFF" />
            {/* Meja Hakim */}
            <rect x="172" y="106" width="116" height="28" rx="4" fill="#78350F" stroke="#B45309" strokeWidth="2" />
            <rect x="180" y="112" width="100" height="16" rx="2" fill="#92400E" />
            <text x="230" y="123" textAnchor="middle" fill="#FDE68A" fontSize="8" fontWeight="800">
              MAJELIS HAKIM
            </text>
          </g>

          {/* Landasan & Palu Hakim Beranimasi */}
          <rect x="212" y="112" width="20" height="5" rx="2" fill="#D97706" />
          {isGavelSlamming && (
            <circle
              cx="222"
              cy="114"
              r="10"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="2.5"
              className="animate-impact-pulse"
            />
          )}
          <g className={isGavelSlamming ? 'animate-gavel-strike' : ''}>
            <line x1="224" y1="106" x2="250" y2="96" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
            <rect x="216" y="99" width="14" height="9" rx="2" fill="#B45309" stroke="#FDE68A" strokeWidth="1" transform="rotate(-22 223 103)" />
          </g>

          {/* Karakter Kiri (Jaksa / Penggugat) */}
          <g
            style={{
              transform: activeSpeaker === 'left' ? 'translateY(-3px)' : 'translateY(0)',
              opacity: activeSpeaker === 'left' ? 1 : 0.65,
              transition: 'all 250ms ease',
            }}
          >
            <circle cx="88" cy="112" r="13" fill="#FCD5B5" />
            <path d="M75,108 Q88,96 101,108 Z" fill="#0F172A" />
            <path
              d="M64,152 Q66,127 88,127 Q110,127 112,152 Z"
              fill={mode === 'pidana' ? '#991B1B' : '#1D4ED8'}
            />
            <rect x="44" y="148" width="88" height="28" rx="5" fill="#1E293B" stroke={activeSpeaker === 'left' ? '#38BDF8' : '#334155'} strokeWidth="2" />
            <text x="88" y="165" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontWeight="800">
              {leftRoleLabel.toUpperCase()}
            </text>
          </g>

          {/* Karakter Kanan (Terdakwa / Tergugat) */}
          <g
            style={{
              transform: activeSpeaker === 'right' ? 'translateY(-3px)' : 'translateY(0)',
              opacity: activeSpeaker === 'right' ? 1 : 0.65,
              transition: 'all 250ms ease',
            }}
          >
            <circle cx="372" cy="112" r="13" fill="#FCD5B5" />
            <path d="M359,108 Q372,96 385,108 Z" fill="#334155" />
            <path d="M348,152 Q350,127 372,127 Q394,127 396,152 Z" fill="#475569" />
            <rect x="328" y="148" width="88" height="28" rx="5" fill="#1E293B" stroke={activeSpeaker === 'right' ? '#FBBF24' : '#334155'} strokeWidth="2" />
            <text x="372" y="165" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontWeight="800">
              {rightRoleLabel.toUpperCase()}
            </text>
          </g>
        </svg>

        {/* Stempel Putusan Animasi */}
        {verdictResult && (
          <div
            className={`animate-stamp-pop absolute top-5 right-5 px-3 py-1.5 rounded-lg border-2 font-black text-xs sm:text-sm tracking-wider shadow-lg ${
              verdictResult === 'correct'
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                : 'bg-rose-500/20 border-rose-400 text-rose-300'
            }`}
          >
            {verdictResult === 'correct' ? 'VONIS TEPAT!' : 'BANDING / KOREKSI'}
          </div>
        )}
      </div>

      {/* Kotak Dialog Persidangan */}
      <div className="mx-3 mb-3 p-3 rounded-lg bg-[#0F1E4E] border border-[#223C94] text-xs text-slate-100 leading-relaxed">
        <span className="inline-block font-extrabold text-amber-300 mr-1.5">
          {activeSpeaker === 'judge'
            ? '⚖️ Hakim:'
            : activeSpeaker === 'left'
            ? `🎙️ ${leftRoleLabel}:`
            : `💬 ${rightRoleLabel}:`}
        </span>
        <span>{dialogueText}</span>
      </div>
    </div>
  );
}
