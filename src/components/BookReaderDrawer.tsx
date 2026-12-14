'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  X,
  BookOpen,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import {
  getBookByRoomSlug,
  getReadChapterIds,
  markChapterAsRead,
} from '@/data/booksData';
import MentorAudioPlayer from '@/components/MentorAudioPlayer';
import { playSfx } from '@/lib/soundEngine';
import { completeRoomActivity } from '@/lib/storage';
import BookArticleImage from './BookArticleImage';

interface BookReaderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  roomSlug: string;
  initialChapterId?: string;
  currentPath?: string;
}

const NARRATED_ROOM_SLUGS = new Set([
  'teknologi',
  'sains',
  'matematika',
  'literasi-digital',
  'literasi-nusantara',
]);

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-100 border border-slate-200/90 font-mono text-[12px] sm:text-[13px] font-semibold text-[#0B1741]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function BookReaderDrawer({
  isOpen,
  onClose,
  roomSlug,
  initialChapterId,
  currentPath,
}: BookReaderDrawerProps) {
  const book = getBookByRoomSlug(roomSlug);
  const [activeChapterId, setActiveChapterId] = useState<string>('');
  const [readIds, setReadIds] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const articleRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setReadIds(getReadChapterIds());
  }, [isOpen]);

  useEffect(() => {
    if (!book || book.chapters.length === 0) return;
    if (initialChapterId && book.chapters.some((c) => c.id === initialChapterId)) {
      setActiveChapterId(initialChapterId);
    } else if (!activeChapterId) {
      setActiveChapterId(book.chapters[0].id);
    }
  }, [book, initialChapterId, activeChapterId]);

  useEffect(() => {
    setSelectedOption(null);
    setCopiedIndex(null);
    if (articleRef.current) {
      articleRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeChapterId]);

  const effectiveChapterId =
    activeChapterId ||
    (book && initialChapterId && book.chapters.some((c) => c.id === initialChapterId)
      ? initialChapterId
      : book?.chapters[0]?.id ?? '');

  const activeChapter =
    book?.chapters.find((c) => c.id === effectiveChapterId) ?? book?.chapters[0];

  if (!isOpen || !book || !activeChapter) return null;

  const isChapterRead = readIds.includes(activeChapter.id);
  const completedCount = book.chapters.filter((c) => readIds.includes(c.id)).length;
  const hasNarration = NARRATED_ROOM_SLUGS.has(roomSlug);

  const handleCloseDrawer = () => {
    playSfx('click');
    onClose();
  };

  const handleCopyCode = async (snippet: string, idx: number) => {
    playSfx('click');
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 1800);
    } catch {
      // Abaikan jika izin clipboard dibatasi peramban
    }
  };

  const handleCompleteChapter = (silent = false) => {
    if (!silent) {
      playSfx('success');
    }
    const updated = markChapterAsRead(activeChapter.id);
    completeRoomActivity(roomSlug, activeChapter.id, activeChapter.xpReward);
    setReadIds(updated);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={book.bookTitle}
    >
      {/* Pemutar Narasi Otomatis untuk 5 Bidang Materi */}
      {hasNarration && activeChapter?.id && (
        <MentorAudioPlayer audioSrc={`/audio/materi/${activeChapter.id}.mp3`} />
      )}

      {/* Area klik luar untuk menutup */}
      <div className="flex-1" onClick={handleCloseDrawer} />

      {/* Panel Artikel */}
      <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col overflow-hidden border-l border-slate-200">
        {/* Kepala Panel */}
        <div className="bg-[#081236] text-white px-5 py-4 flex items-start justify-between gap-4 shrink-0">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <BookOpen className="w-4 h-4" />
              <span>{book.roomTitle}</span>
              <span className="text-slate-400">•</span>
              <span className="text-sky-200">
                {completedCount}/{book.chapters.length} Bab Selesai
              </span>
            </div>
            <h2 className="mt-1 text-lg sm:text-xl font-extrabold tracking-tight text-white">
              {book.bookTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Tutup Buku"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigasi Tab Bab */}
        <div className="bg-slate-50 border-b border-slate-200 px-4 py-2.5 flex items-center gap-2 overflow-x-auto shrink-0">
          {book.chapters.map((chap) => {
            const active = chap.id === activeChapter.id;
            const done = readIds.includes(chap.id);
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => {
                  if (chap.id !== activeChapter.id) {
                    playSfx('pageFlip');
                    setActiveChapterId(chap.id);
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-[#081236] text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1DB954] shrink-0" />
                ) : (
                  <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-700 text-[10px] flex items-center justify-center shrink-0">
                    {chap.number}
                  </span>
                )}
                <span>Bab {chap.number}</span>
              </button>
            );
          })}
        </div>

        {/* Isi Artikel */}
        <article
          ref={articleRef}
          className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 text-slate-800"
        >
          {/* Tajuk Bab */}
          <div className="border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-semibold">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900">
                Bab {activeChapter.number}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {activeChapter.readMinutes} menit baca
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <Sparkles className="w-3.5 h-3.5" />+{activeChapter.xpReward} XP
              </span>
            </div>

            <h3 className="mt-2.5 text-2xl font-black text-slate-900 tracking-tight leading-snug">
              {activeChapter.title}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {activeChapter.subtitle}
            </p>
          </div>

          {/* Blok Konten Artikel */}
          <div className="mt-5 space-y-4">
            {activeChapter.blocks.map((block, index) => {
              if (block.type === 'heading') {
                return (
                  <h4
                    key={index}
                    className="pt-3 text-base sm:text-lg font-extrabold text-slate-900"
                  >
                    {block.text}
                  </h4>
                );
              }

              if (block.type === 'paragraph') {
                return (
                  <p
                    key={index}
                    className="text-sm sm:text-[15px] text-slate-700 leading-7"
                  >
                    {renderFormattedText(block.text)}
                  </p>
                );
              }

              if (block.type === 'image') {
                return (
                  <BookArticleImage
                    key={index}
                    src={block.src}
                    alt={block.alt}
                    caption={block.caption}
                    visualGuide={block.visualGuide}
                  />
                );
              }

              if (block.type === 'callout') {
                return (
                  <div
                    key={index}
                    className="my-5 rounded-2xl bg-sky-50/90 border border-sky-200 p-4 sm:p-5"
                  >
                    <p className="text-xs sm:text-sm font-extrabold text-sky-950 uppercase tracking-wide">
                      {block.title}
                    </p>
                    <ul className="mt-2.5 space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {block.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-600 mt-2 shrink-0" />
                          <span>{renderFormattedText(pt)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }

              if (block.type === 'code') {
                return (
                  <div
                    key={index}
                    className="my-5 rounded-2xl overflow-hidden border border-slate-800 bg-[#0B1224] text-slate-100 shadow-sm"
                  >
                    <div className="px-4 py-2 bg-[#131D38] border-b border-slate-800 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-emerald-400">
                          {block.filename}
                        </span>
                        <span className="text-slate-400 uppercase text-[10px]">
                          {block.language}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(block.snippet, index)}
                        className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer"
                      >
                        {copiedIndex === index ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 text-xs sm:text-[13px] font-mono leading-relaxed overflow-x-auto text-sky-100">
                      <code>{block.snippet}</code>
                    </pre>
                    <div className="px-4 py-2.5 bg-[#0F1830] border-t border-slate-800/80 text-xs text-slate-300 leading-relaxed">
                      {block.explanation}
                    </div>
                  </div>
                );
              }

              return null;
            })}
          </div>

          {/* Kuis Kilat Akhir Bab */}
          <div className="mt-8 rounded-2xl border-2 border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#081236]">
              <HelpCircle className="w-4 h-4 text-[#1DB954]" />
              <span>Cek Pemahaman Bab {activeChapter.number}</span>
            </div>
            <p className="mt-2 text-sm font-bold text-slate-900 leading-snug">
              {activeChapter.quiz.question}
            </p>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeChapter.quiz.options.map((opt, idx) => {
                const chosen = selectedOption === idx;
                const isCorrect = idx === activeChapter.quiz.correctIndex;
                let style =
                  'bg-white border-slate-200 text-slate-800 hover:border-slate-400';

                if (selectedOption !== null) {
                  if (isCorrect) {
                    style =
                      'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                  } else if (chosen) {
                    style = 'bg-rose-50 border-rose-400 text-rose-900';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedOption(idx);
                      if (idx === activeChapter.quiz.correctIndex) {
                        handleCompleteChapter(false);
                      } else {
                        playSfx('error');
                      }
                    }}
                    className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-mono transition-all cursor-pointer ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <p className="mt-3 text-xs sm:text-sm text-slate-700 bg-white p-3 rounded-xl border border-slate-200 leading-relaxed">
                {activeChapter.quiz.explanation}
              </p>
            )}
          </div>
        </article>

        {/* Kaki Panel Aksi */}
        <div className="bg-white border-t border-slate-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleCompleteChapter(false)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isChapterRead
                ? 'bg-emerald-100 text-emerald-900'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-[#1DB954]" />
            <span>{isChapterRead ? 'Bab Selesai Dibaca' : 'Tandai Sudah Dibaca'}</span>
          </button>

          {currentPath === activeChapter.labRoute ? (
            <button
              type="button"
              onClick={() => {
                handleCompleteChapter(true);
                handleCloseDrawer();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <span>Lanjut Praktik Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <Link
              href={activeChapter.labRoute}
              onClick={() => {
                handleCompleteChapter(true);
                handleCloseDrawer();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold shadow-sm transition-all"
            >
              <span>{activeChapter.labLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}