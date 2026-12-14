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
  ArrowRight,
  Lightbulb,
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

  const nextChapter = useMemo(() => {
    if (!activeChapter) return null;
    const currentIdx = filteredChapters.findIndex((c) => c.id === activeChapter.id);
    if (currentIdx === -1 || currentIdx >= filteredChapters.length - 1) return null;
    return filteredChapters[currentIdx + 1];
  }, [filteredChapters, activeChapter]);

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

  const handleSwitchCodingTrack = (nextTrack: CodingTrack, jumpToContent = false) => {
    playSfx('tab');
    setCodingTrack(nextTrack);
    setSearchQuery('');
    const first = CODING_MATERI_LIST.find((m) => m.track === nextTrack);
    if (first) setSelectedChapterId(first.id);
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

  const handleMarkRead = (chapterId: string) => {
    playSfx('success');
    const updated = completeRoomActivity('teknologi', `materi-${chapterId}`, 20);
    setCompletedIds(updated.completedActivities['teknologi'] || []);
  };

  const isChapterDone = activeChapter
    ? completedIds.includes(`materi-${activeChapter.id}`)
    : false;

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Header Atas */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between border-b border-[#162766] shrink-0">
        <button
          type="button"
          onClick={() => {
            playSfx('click');
            router.replace('/ruang/teknologi');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ruang Teknologi</span>
        </button>

        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold tracking-tight">
          <BookOpen className="w-4 h-4 text-[#1DB954]" />
          <span>Buku Materi Teknologi</span>
        </div>

        <div className="flex items-center gap-2">
          <SoundToggleButton />
          <button
            type="button"
            onClick={() => {
              playSfx('enterRoom');
              router.replace(
                subjectTab === 'coding' ? '/ruang/teknologi/coding' : '/ruang/teknologi/tkj'
              );
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1DB954] hover:bg-[#189e47] text-white text-[11px] font-extrabold transition-colors cursor-pointer"
          >
            <span>{subjectTab === 'coding' ? 'Lab Coding' : 'Lab TKJ'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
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
                        Sudah Dibaca (+20 XP)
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
                <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleMarkRead(activeChapter.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                      isChapterDone
                        ? 'bg-emerald-100 text-emerald-900'
                        : 'bg-slate-100 hover:bg-slate-200 text-[#0B1741]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1DB954]" />
                    <span>
                      {isChapterDone ? 'Bab Selesai Dibaca' : 'Tandai Sudah Dibaca (+20 XP)'}
                    </span>
                  </button>

                  {nextChapter ? (
                    <button
                      type="button"
                      onClick={() => handleSelectChapter(nextChapter.id)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#114496] text-white text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      <span>Lanjut Bab Selanjutnya</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : subjectTab === 'coding' && codingTrack === 'html' ? (
                    <button
                      type="button"
                      onClick={() => handleSwitchCodingTrack('css', true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#114496] text-white text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      <span>Lanjut Modul CSS3</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : subjectTab === 'coding' && codingTrack === 'css' ? (
                    <button
                      type="button"
                      onClick={() => handleSwitchCodingTrack('js', true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#114496] text-white text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      <span>Lanjut Modul JavaScript</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('enterRoom');
                        router.replace(
                          subjectTab === 'coding'
                            ? '/ruang/teknologi/coding'
                            : '/ruang/teknologi/tkj'
                        );
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#114496] text-white text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      <span>
                        {subjectTab === 'coding'
                          ? 'Praktik di Lab Coding'
                          : 'Praktik di Lab TKJ'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </>
            )}
          </article>
        </div>
      </main>
    </div>
  );
}