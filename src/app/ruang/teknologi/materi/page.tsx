'use client';

import React, { useMemo, useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  BookOpen,
  Code2,
  Network,
  Search,
  Copy,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  PlayCircle,
  X,
} from 'lucide-react';
import {
  CODING_MATERI_LIST,
  TKJ_MATERI_LIST,
  CodingTrack,
  MateriChapterItem,
} from '@/data/teknologiMateriData';
import { getProgress, completeRoomActivity } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';
import MentorAudioPlayer from '@/components/MentorAudioPlayer';

type MainSubjectTab = 'coding' | 'tkj';

interface TeknologiVideoMeta {
  src: string;
  title: string;
  subtitle: string;
  durationLabel: string;
}

const TEKNOLOGI_VIDEOS: Record<MainSubjectTab, TeknologiVideoMeta> = {
  coding: {
    src: '/videos/teknologi/web-dev.mp4',
    title: 'Motion 2D: Cara Kerja HTML, CSS & JavaScript',
    subtitle:
      'Visualisasi 3 pilar web modern: struktur tag HTML5, tampilan & tata letak CSS3, hingga logika interaktif JavaScript.',
    durationLabel: '01:25',
  },
  tkj: {
    src: '/videos/teknologi/tkj.mp4',
    title: 'Motion 2D: Topologi, Crimping UTP, MikroTik & Subnetting',
    subtitle:
      'Ringkasan visual 4 topologi jaringan, urutan 8 warna T568B, konfigurasi dasar Router MikroTik, dan subnetting IPv4 /26.',
    durationLabel: '01:41',
  },
};

function VideoExplainerCard({ video }: { video: TeknologiVideoMeta }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openVideoModal = () => {
    playSfx('click');
    window.dispatchEvent(new Event('bina-nusa-video-play'));
    setIsModalOpen(true);
  };

  const closeVideoModal = () => {
    playSfx('click');
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);

  return (
    <>
      {/* Kartu Pemicu Ringkas di Dalam Halaman Materi */}
      <button
        type="button"
        data-video-player="true"
        onClick={openVideoModal}
        className="w-full rounded-2xl bg-[#081236] hover:bg-[#0D1C52] text-white border border-[#162766] p-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 text-left transition-colors shadow-xs cursor-pointer group"
      >
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <span className="w-11 h-11 rounded-xl bg-[#1DB954] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
            <PlayCircle className="w-6 h-6" />
          </span>
          <div className="min-w-0 space-y-0.5">
            <p className="text-[10px] font-black uppercase tracking-wider text-[#4ADE80]">
              Video Motion 2D • {video.durationLabel}
            </p>
            <p className="text-sm sm:text-[15px] font-extrabold text-white leading-snug">
              {video.title}
            </p>
            <p className="text-xs text-slate-300 line-clamp-2 sm:line-clamp-1">
              {video.subtitle}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1DB954] group-hover:bg-[#18A349] text-white text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors">
          <PlayCircle className="w-4 h-4" />
          <span>Tonton Video</span>
        </span>
      </button>

      {/* Pop-Up Modal Video: Full Layar di HP, Besar di Tengah di Desktop */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          data-video-player="true"
          onClick={closeVideoModal}
          className="fixed inset-0 z-50 bg-black/90 sm:bg-black/85 sm:backdrop-blur-sm flex items-center justify-center sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-dvh sm:h-[90dvh] sm:max-h-[880px] sm:w-auto sm:aspect-[9/16] bg-[#04091D] sm:rounded-2xl overflow-hidden sm:border-2 sm:border-[#1DB954]/60 shadow-2xl flex items-center justify-center"
          >
            <button
              type="button"
              onClick={closeVideoModal}
              aria-label="Tutup video"
              title="Tutup video (Esc)"
              className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-rose-600 text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <video
              key={video.src}
              src={video.src}
              controls
              autoPlay
              playsInline
              onPlay={() => window.dispatchEvent(new Event('bina-nusa-video-play'))}
              className="w-full h-full object-contain sm:object-cover bg-black"
            >
              Browser Anda tidak mendukung pemutar video HTML5.
            </video>
          </div>
        </div>
      )}
    </>
  );
}

export default function TeknologiMateriPage() {
  const router = useRouter();
  const articleRef = useRef<HTMLElement | null>(null);

  const [subjectTab, setSubjectTab] = useState<MainSubjectTab>('coding');
  const [codingTrack, setCodingTrack] = useState<CodingTrack>('html');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('html-01');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    const syncProgress = () => {
      const prog = getProgress();
      setCompletedIds(prog.completedActivities['teknologi'] || []);
    };
    syncProgress();
    window.addEventListener('bina-nusa-storage', syncProgress);
    return () => window.removeEventListener('bina-nusa-storage', syncProgress);
  }, []);

  const filteredChapters = useMemo<MateriChapterItem[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (subjectTab === 'coding') {
      const byTrack = CODING_MATERI_LIST.filter((item) => item.track === codingTrack);
      if (!q) return byTrack;
      return byTrack.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.paragraphs.some((p) => p.toLowerCase().includes(q))
      );
    }

    if (!q) return TKJ_MATERI_LIST;
    return TKJ_MATERI_LIST.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.paragraphs.some((p) => p.toLowerCase().includes(q))
    );
  }, [subjectTab, codingTrack, searchQuery]);

  const activeChapter = useMemo(() => {
    return (
      filteredChapters.find((c) => c.id === selectedChapterId) ??
      filteredChapters[0] ??
      null
    );
  }, [filteredChapters, selectedChapterId]);

  const currentIdx = activeChapter
    ? filteredChapters.findIndex((c) => c.id === activeChapter.id)
    : -1;
  const prevChapter = currentIdx > 0 ? filteredChapters[currentIdx - 1] : null;
  const nextChapter =
    currentIdx >= 0 && currentIdx < filteredChapters.length - 1
      ? filteredChapters[currentIdx + 1]
      : null;

  const isUnfiltered = !searchQuery.trim();
  const prevTrack: CodingTrack | null =
    subjectTab === 'coding' && isUnfiltered
      ? codingTrack === 'js'
        ? 'css'
        : codingTrack === 'css'
          ? 'html'
          : null
      : null;
  const nextTrack: CodingTrack | null =
    subjectTab === 'coding' && isUnfiltered
      ? codingTrack === 'html'
        ? 'css'
        : codingTrack === 'css'
          ? 'js'
          : null
      : null;

  const hasPrevTarget = Boolean(prevChapter || prevTrack);
  const hasNextTarget = Boolean(nextChapter || nextTrack);
  const activeChapterId = activeChapter?.id ?? '';

  useEffect(() => {
    if (!activeChapterId || !isUnfiltered || hasNextTarget) return;
    const actKey = `materi-${activeChapterId}`;
    const current = getProgress().completedActivities['teknologi'] || [];
    if (!current.includes(actKey)) {
      const updated = completeRoomActivity('teknologi', actKey);
      setCompletedIds(updated.completedActivities['teknologi'] || []);
    }
  }, [activeChapterId, isUnfiltered, hasNextTarget]);

  const scrollToArticle = () => {
    requestAnimationFrame(() => {
      articleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleSelectChapter = (chapterId: string) => {
    playSfx('tab');
    setSelectedChapterId(chapterId);
    scrollToArticle();
  };

  const handleSwitchSubject = (nextSubject: MainSubjectTab) => {
    playSfx('tab');
    setSubjectTab(nextSubject);
    setSearchQuery('');
    if (nextSubject === 'coding') {
      const firstInTrack = CODING_MATERI_LIST.find((m) => m.track === codingTrack);
      if (firstInTrack) setSelectedChapterId(firstInTrack.id);
    } else {
      setSelectedChapterId(TKJ_MATERI_LIST[0].id);
    }
  };

  const handleSwitchCodingTrack = (
    nextTrackItem: CodingTrack,
    jumpToContent = false,
    edge: 'first' | 'last' = 'first'
  ) => {
    playSfx('tab');
    setCodingTrack(nextTrackItem);
    setSearchQuery('');
    const list = CODING_MATERI_LIST.filter((m) => m.track === nextTrackItem);
    const target = edge === 'last' ? list[list.length - 1] : list[0];
    if (target) setSelectedChapterId(target.id);
    if (jumpToContent) {
      scrollToArticle();
    }
  };

  const handleCopyCode = async (code: string, key: string) => {
    try {
      await navigator.clipboard.writeText(code);
      playSfx('click');
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Abaikan jika akses clipboard dibatasi
    }
  };

  const markChapterRead = (chapterId: string) => {
    const actKey = `materi-${chapterId}`;
    const current = getProgress().completedActivities['teknologi'] || [];
    if (current.includes(actKey)) return;
    const updated = completeRoomActivity('teknologi', actKey);
    setCompletedIds(updated.completedActivities['teknologi'] || []);
  };

  const handlePrev = () => {
    if (prevChapter) {
      handleSelectChapter(prevChapter.id);
    } else if (prevTrack) {
      handleSwitchCodingTrack(prevTrack, true, 'last');
    }
  };

  const handleNext = () => {
    if (!activeChapter || !hasNextTarget) return;
    markChapterRead(activeChapter.id);
    if (nextChapter) {
      handleSelectChapter(nextChapter.id);
    } else if (nextTrack) {
      handleSwitchCodingTrack(nextTrack, true, 'first');
    }
  };

  const isChapterDone = activeChapter
    ? completedIds.includes(`materi-${activeChapter.id}`)
    : false;

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Header Atas */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between gap-2 border-b border-[#162766] shrink-0">
        <button
          type="button"
          onClick={() => {
            playSfx('click');
            router.replace('/ruang/teknologi');
          }}
          aria-label="Kembali ke Ruang Teknologi"
          title="Kembali ke Ruang Teknologi"
          className="w-9 h-9 rounded-lg bg-red-600 hover:bg-red-700 text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold tracking-tight min-w-0">
          <BookOpen className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Buku Materi Teknologi</span>
        </div>

        <div className="flex items-center shrink-0">
          <SoundToggleButton />
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto p-3 sm:p-5 space-y-4">
        {/* Pemilih Bidang Utama: Materi Coding vs Materi TKJ */}
        <section className="rounded-2xl bg-white border border-slate-200 p-3.5 sm:p-4 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 border border-slate-200 sm:w-auto">
            <button
              type="button"
              onClick={() => handleSwitchSubject('coding')}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                subjectTab === 'coding'
                  ? 'bg-[#081236] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#0B1741]'
              }`}
            >
              <Code2 className="w-4 h-4 text-[#1DB954]" />
              <span>Materi Coding (Web)</span>
            </button>

            <button
              type="button"
              onClick={() => handleSwitchSubject('tkj')}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                subjectTab === 'tkj'
                  ? 'bg-[#081236] text-white shadow-xs'
                  : 'text-slate-700 hover:text-[#0B1741]'
              }`}
            >
              <Network className="w-4 h-4 text-sky-400" />
              <span>Materi TKJ</span>
            </button>
          </div>

          {/* Sub-Tab Modul Coding (HTML / CSS / JavaScript) */}
          {subjectTab === 'coding' && (
            <div className="grid grid-cols-3 p-1 rounded-xl bg-sky-50 border border-sky-200">
              {(
                [
                  { key: 'html', label: 'HTML5 (17 Bab)' },
                  { key: 'css', label: 'CSS3 (17 Bab)' },
                  { key: 'js', label: 'JavaScript (17 Bab)' },
                ] as { key: CodingTrack; label: string }[]
              ).map((item) => {
                const active = codingTrack === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleSwitchCodingTrack(item.key, false)}
                    className={`px-3 py-2 rounded-lg text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-[#1554B8] text-white shadow-2xs'
                        : 'text-slate-700 hover:text-[#0B1741]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Tata Letak Dua Kolom: Daftar Bab di Kiri + Konten Bacaan Lengkap di Kanan */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Daftar Bab */}
          <aside className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-3.5 shadow-2xs space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  subjectTab === 'coding'
                    ? 'Cari topik HTML, CSS, atau JS...'
                    : 'Cari topik jaringan TKJ...'
                }
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-[#1554B8]"
              />
            </div>

            <div className="max-h-[420px] lg:max-h-[620px] overflow-y-auto space-y-1 pr-0.5">
              {filteredChapters.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500">
                  Topik tidak ditemukan. Coba kata kunci lain.
                </p>
              ) : (
                filteredChapters.map((chap) => {
                  const isSelected = activeChapter?.id === chap.id;
                  const done = completedIds.includes(`materi-${chap.id}`);
                  return (
                    <button
                      key={chap.id}
                      type="button"
                      onClick={() => handleSelectChapter(chap.id)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-xs transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#081236] text-white font-bold shadow-2xs'
                          : 'text-slate-700 hover:bg-slate-100 font-semibold'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold shrink-0 ${
                            isSelected
                              ? 'bg-[#1554B8] text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {chap.number}
                        </span>
                        <span className="truncate">{chap.title}</span>
                      </span>
                      {done && (
                        <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0" />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          {/* Konten Bab Terpilih */}
          <article
            ref={articleRef}
            className="lg:col-span-8 scroll-mt-[72px] rounded-2xl bg-white border border-slate-200 p-5 sm:p-7 shadow-2xs space-y-5"
          >
            {!activeChapter ? (
              <p className="text-sm text-slate-500">Pilih bab materi di samping untuk mulai membaca.</p>
            ) : (
              <>
                <div className="border-b border-slate-200 pb-4">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900">
                      {subjectTab === 'coding'
                        ? `Modul ${codingTrack.toUpperCase()} • Bab ${activeChapter.number}`
                        : `Modul TKJ • Bab ${activeChapter.number}`}
                    </span>
                    {isChapterDone && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        Sudah Dibaca
                      </span>
                    )}
                  </div>

                  <h1 className="mt-2.5 text-xl sm:text-2xl font-black text-[#0B1741] leading-snug">
                    {activeChapter.title}
                  </h1>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {activeChapter.summary}
                  </p>
                </div>

                {/* Pemutar Audio Penjelasan Mentor */}
                <MentorAudioPlayer
                  audioSrc={`/audio/materi/${activeChapter.id}.mp3`}
                  label={`Audio Mentor • Bab ${activeChapter.number}`}
                />

                {/* Video Motion 2D Pendukung Materi */}
                <VideoExplainerCard video={TEKNOLOGI_VIDEOS[subjectTab]} />

                {/* Paragraf Penjelasan */}
                <div className="space-y-3 text-sm text-slate-700 leading-7">
                  {activeChapter.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Poin Ringkasan */}
                {activeChapter.bullets && activeChapter.bullets.length > 0 && (
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B1741]">
                      Poin Penting Materi
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {activeChapter.bullets.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1554B8] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tabel Referensi */}
                {activeChapter.tableHeaders && activeChapter.tableRows && (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full border-collapse text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#081236] text-white">
                          {activeChapter.tableHeaders.map((th, idx) => (
                            <th key={idx} className="px-3.5 py-2.5 font-extrabold">
                              {th}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {activeChapter.tableRows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="border-t border-slate-200 even:bg-slate-50"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3.5 py-2.5 align-top ${
                                  cIdx === 0
                                    ? 'font-mono font-bold text-[#0B1741] whitespace-nowrap'
                                    : 'text-slate-700'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Contoh Kode / Perintah CLI */}
                {activeChapter.codeBlocks &&
                  activeChapter.codeBlocks.map((block, bIdx) => {
                    const copyId = `${activeChapter.id}-${bIdx}`;
                    return (
                      <div
                        key={bIdx}
                        className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B1224] text-slate-100"
                      >
                        <div className="px-4 py-2 bg-[#131D38] border-b border-slate-800 flex items-center justify-between text-xs">
                          <span className="font-mono font-bold text-emerald-400">
                            {block.filename}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyCode(block.code, copyId)}
                            className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer"
                          >
                            {copiedKey === copyId ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400">Tersalin</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Salin Kode</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="p-4 text-xs sm:text-[13px] font-mono leading-relaxed overflow-x-auto text-sky-100">
                          <code>{block.code}</code>
                        </pre>
                      </div>
                    );
                  })}

                {/* Catatan Praktik */}
                {activeChapter.tip && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950">
                    <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{activeChapter.tip}</p>
                  </div>
                )}

                {/* Aksi Bawah Bab */}
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={!hasPrevTarget}
                    onClick={handlePrev}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-extrabold text-slate-700 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
                  >
                    <ChevronLeft className="w-4 h-4 shrink-0" />
                    <span>Sebelumnya</span>
                  </button>

                  <button
                    type="button"
                    disabled={!hasNextTarget}
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-5 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#114496] text-white text-xs font-extrabold disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
                  >
                    <span>Selanjutnya</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </>
            )}
          </article>
        </div>
      </main>
    </div>
  );
}