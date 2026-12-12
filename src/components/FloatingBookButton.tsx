'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { BookOpen } from 'lucide-react';
import { getBookByRoomSlug, getReadChapterIds } from '@/data/booksData';
import BookReaderDrawer from './BookReaderDrawer';

interface FloatingBookButtonProps {
  roomSlug: string;
  initialChapterId?: string;
  label?: string;
}

export default function FloatingBookButton({
  roomSlug,
  initialChapterId,
  label = 'Baca Buku Materi',
}: FloatingBookButtonProps) {
  const [open, setOpen] = useState(false);
  const [readCount, setReadCount] = useState(0);
  const pathname = usePathname();
  const book = getBookByRoomSlug(roomSlug);

  useEffect(() => {
    if (!book) return;
    const syncCount = () => {
      const ids = getReadChapterIds();
      setReadCount(book.chapters.filter((c) => ids.includes(c.id)).length);
    };
    syncCount();
    window.addEventListener('bina-nusa-book-updated', syncCount);
    return () => window.removeEventListener('bina-nusa-book-updated', syncCount);
  }, [book]);

  if (!book) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#081236] hover:bg-[#11225E] text-white border border-sky-400/30 shadow-[0_10px_25px_rgba(8,18,54,0.45)] transition-all cursor-pointer group"
      >
        <span className="w-7 h-7 rounded-full bg-[#1DB954] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
          <BookOpen className="w-4 h-4" />
        </span>
        <div className="text-left">
          <p className="text-xs font-extrabold leading-none">{label}</p>
          <p className="text-[10px] text-sky-200 mt-0.5 leading-none">
            {readCount}/{book.chapters.length} bab dibaca
          </p>
        </div>
      </button>

      <BookReaderDrawer
        isOpen={open}
        onClose={() => setOpen(false)}
        roomSlug={roomSlug}
        initialChapterId={initialChapterId}
        currentPath={pathname}
      />
    </>
  );
}