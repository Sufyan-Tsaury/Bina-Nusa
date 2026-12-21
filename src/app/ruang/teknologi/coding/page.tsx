'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Play,
  RotateCcw,
  AlertCircle,
  Code2,
  Globe,
  Trash2,
  Terminal,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  FolderOpen,
  FileCode2,
} from 'lucide-react';
import { completeRoomActivity } from '@/lib/storage';
import {
  CodingStageKey,
  HTML_LESSONS,
  CSS_LESSONS,
  JS_LESSONS,
  shufflePiecesDeterministic,
} from '@/data/codingCurriculum';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

interface PieceItem {
  uid: string;
  code: string;
}

interface ValidationNotice {
  type: 'error' | 'success';
  title: string;
  message: string;
}

interface VsCodeProjectFile {
  id: 'vscode-html' | 'vscode-css' | 'vscode-js';
  filename: 'index.html' | 'style.css' | 'script.js';
  langBadge: 'HTML' | 'CSS' | 'JS';
  badgeColor: string;
  title: string;
  summary: string;
  exampleCode: string;
  pieces: string[];
  successNote: string;
}

const STAGE_TABS: { key: CodingStageKey; label: string }[] = [
  { key: 'html', label: '1. HTML' },
  { key: 'css', label: '2. CSS' },
  { key: 'js', label: '3. JavaScript' },
  { key: 'project', label: '4. Mini Project' },
];

const VSCODE_PROJECT_FILES: VsCodeProjectFile[] = [
  {
    id: 'vscode-html',
    filename: 'index.html',
    langBadge: 'HTML',
    badgeColor: 'text-orange-400',
    title: 'index.html — Kerangka Halaman Web',
    summary:
      'Susun kerangka dokumen dari <!DOCTYPE html> sampai </html>, lalu tautkan style.css di dalam <head> dan script.js sebelum penutup </body>.',
    exampleCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <h1>Judul Halaman</h1>
  <script src="script.js"></script>
</body>
</html>`,
    pieces: [
      '<!DOCTYPE html>',
      '<html lang="id">',
      '<head><title>Jelajah Nusantara</title><link rel="stylesheet" href="style.css" /></head>',
      '<body>',
      '<nav class="navbar"><strong>Jelajah Nusantara</strong><span>Paket Wisata</span></nav>',
      '<header class="hero"><h1>Wisata Raja Ampat &amp; Bromo</h1><p>Paket perjalanan edukasi bersama pemandu lokal.</p></header>',
      '<section class="form-box"><input id="input-nama" placeholder="Nama Pemesan" /><input id="input-tiket" type="number" value="2" min="1" /><button id="btn-pesan">Hitung &amp; Pesan</button><div id="hasil-pesanan"></div></section>',
      '<script src="script.js"></script></body></html>',
    ],
    successNote:
      'Berkas index.html selesai dirakit. Kerangka halaman sudah tampil di pratinjau—lanjutkan klik style.css untuk mempercantik tampilannya.',
  },
  {
    id: 'vscode-css',
    filename: 'style.css',
    langBadge: 'CSS',
    badgeColor: 'text-sky-400',
    title: 'style.css — Tata Gaya & Warna Halaman',
    summary:
      'Atur tata letak Flexbox pada navbar, latar gradasi pada hero banner, kartu formulir membulat, dan tombol hijau.',
    exampleCode: `.navbar {
  display: flex;
  justify-content: space-between;
  background: #081236;
  color: #fff;
}`,
    pieces: [
      'body { margin: 0; font-family: system-ui, sans-serif; background: #f1f5f9; }',
      '.navbar { display: flex; justify-content: space-between; background: #081236; color: #fff; padding: 14px 18px; }',
      '.hero { background: linear-gradient(135deg, #0b1741, #1554b8); color: #fff; padding: 24px 18px; }',
      '.form-box { background: #fff; margin: 14px; padding: 18px; border-radius: 12px; border: 1px solid #cbd5e1; }',
      'input { padding: 8px 10px; border: 1px solid #94a3b8; border-radius: 8px; margin-right: 6px; }',
      '#btn-pesan { background: #1db954; color: #fff; border: none; padding: 9px 14px; border-radius: 8px; font-weight: bold; cursor: pointer; }',
      '#hasil-pesanan { margin-top: 10px; font-weight: bold; color: #065f46; }',
    ],
    successNote:
      'Gaya style.css aktif. Sekarang buka script.js di Explorer agar tombol hitung pesanan dapat merespons klik.',
  },
  {
    id: 'vscode-js',
    filename: 'script.js',
    langBadge: 'JS',
    badgeColor: 'text-amber-300',
    title: 'script.js — Interaksi & Kalkulasi Harga',
    summary:
      'Tangkap klik pada tombol #btn-pesan, baca nama dan jumlah tiket dari kolom input, lalu tampilkan total biayanya ke layar.',
    exampleCode: `const tombol = document.getElementById("btn-pesan");
tombol.addEventListener("click", () => {
  document.getElementById("hasil-pesanan").textContent = "Terkirim!";
});`,
    pieces: [
      'const tombolPesan = document.getElementById("btn-pesan");',
      'tombolPesan.addEventListener("click", () => {',
      'const nama = document.getElementById("input-nama").value || "Tamu Nusantara";',
      'const jumlah = Number(document.getElementById("input-tiket").value) || 1;',
      'const total = jumlah * 1500000;',
      'document.getElementById("hasil-pesanan").textContent = "Halo " + nama + ", total " + jumlah + " tiket: Rp " + total.toLocaleString("id-ID");',
      '});',
    ],
    successNote:
      'Skrip script.js aktif! Coba ketik nama dan tekan tombol Hitung & Pesan langsung di layar pratinjau atas.',
  },
];

export default function CodingAcademyPage() {
  const router = useRouter();
  const [activeStage, setActiveStage] = useState<CodingStageKey>('html');
  const [isTopicMenuOpen, setIsTopicMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const [selectedLessonIndex, setSelectedLessonIndex] = useState<
    Record<'html' | 'css' | 'js', number>
  >({
    html: 0,
    css: 0,
    js: 0,
  });

  const [selectedProjectFileIdx, setSelectedProjectFileIdx] = useState<number>(0);

  const [assembledMap, setAssembledMap] = useState<Record<string, PieceItem[]>>({});
  const [bankMap, setBankMap] = useState<Record<string, PieceItem[]>>({});
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});
  const [noticeMap, setNoticeMap] = useState<Record<string, ValidationNotice | null>>({});
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsTopicMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const stageLessonsList = useMemo(() => {
    if (activeStage === 'html') return HTML_LESSONS;
    if (activeStage === 'css') return CSS_LESSONS;
    if (activeStage === 'js') return JS_LESSONS;
    return [];
  }, [activeStage]);

  const currentLesson = useMemo(() => {
    if (activeStage === 'html') return HTML_LESSONS[selectedLessonIndex.html];
    if (activeStage === 'css') return CSS_LESSONS[selectedLessonIndex.css];
    if (activeStage === 'js') return JS_LESSONS[selectedLessonIndex.js];
    return null;
  }, [activeStage, selectedLessonIndex]);

  const currentProjectFile = VSCODE_PROJECT_FILES[selectedProjectFileIdx];

  const totalItemsInStage =
    activeStage === 'project' ? VSCODE_PROJECT_FILES.length : stageLessonsList.length;

  const currentItemIndex =
    activeStage === 'project'
      ? selectedProjectFileIdx
      : selectedLessonIndex[activeStage];

  const currentTopicLabel =
    activeStage === 'project'
      ? currentProjectFile.title
      : `${currentLesson!.number}. ${currentLesson!.title}`;

  const activeItemId =
    activeStage === 'project' ? currentProjectFile.id : currentLesson!.id;

  const targetPieces =
    activeStage === 'project'
      ? currentProjectFile.pieces
      : currentLesson!.pieces;

  const getInitialBank = (id: string, rawPieces: string[]): PieceItem[] => {
    const indexed = rawPieces.map((code, idx) => ({ uid: `${id}-p-${idx}`, code }));
    const codes = indexed.map((item) => item.code);
    const shuffledCodes = shufflePiecesDeterministic(codes);
    const used = new Set<string>();
    return shuffledCodes.map((code) => {
      const found = indexed.find((it) => it.code === code && !used.has(it.uid))!;
      used.add(found.uid);
      return found;
    });
  };

  const currentAssembled = assembledMap[activeItemId] ?? [];
  const currentBank =
    bankMap[activeItemId] ?? getInitialBank(activeItemId, targetPieces);
  const isCurrentSolved = Boolean(solvedMap[activeItemId]);
  const currentNotice = noticeMap[activeItemId] ?? null;

  const handleSelectIndex = (idx: number) => {
    playSfx('tab');
    const clamped = Math.max(0, Math.min(totalItemsInStage - 1, idx));
    if (activeStage === 'project') {
      setSelectedProjectFileIdx(clamped);
    } else {
      setSelectedLessonIndex((prev) => ({
        ...prev,
        [activeStage]: clamped,
      }));
    }
    setIsTopicMenuOpen(false);
  };

  const handleSelectPiece = (piece: PieceItem) => {
    playSfx('click');
    const baseBank = bankMap[activeItemId] ?? getInitialBank(activeItemId, targetPieces);
    setBankMap((prev) => ({
      ...prev,
      [activeItemId]: baseBank.filter((p) => p.uid !== piece.uid),
    }));
    setAssembledMap((prev) => ({
      ...prev,
      [activeItemId]: [...(prev[activeItemId] ?? []), piece],
    }));
    setNoticeMap((prev) => ({ ...prev, [activeItemId]: null }));
  };

  const handleRemovePiece = (piece: PieceItem) => {
    playSfx('click');
    const baseBank = bankMap[activeItemId] ?? getInitialBank(activeItemId, targetPieces);
    setAssembledMap((prev) => ({
      ...prev,
      [activeItemId]: (prev[activeItemId] ?? []).filter((p) => p.uid !== piece.uid),
    }));
    setBankMap((prev) => ({
      ...prev,
      [activeItemId]: [...baseBank, piece],
    }));
    setNoticeMap((prev) => ({ ...prev, [activeItemId]: null }));
  };

  const handleResetPuzzle = () => {
    playSfx('click');
    setAssembledMap((prev) => ({ ...prev, [activeItemId]: [] }));
    setBankMap((prev) => ({
      ...prev,
      [activeItemId]: getInitialBank(activeItemId, targetPieces),
    }));
    setSolvedMap((prev) => ({ ...prev, [activeItemId]: false }));
    setNoticeMap((prev) => ({ ...prev, [activeItemId]: null }));
  };

  const handleDropReorder = (targetIdx: number) => {
    if (draggedIdx === null || draggedIdx === targetIdx) return;
    playSfx('click');
    setAssembledMap((prev) => {
      const list = [...(prev[activeItemId] ?? [])];
      const [moved] = list.splice(draggedIdx, 1);
      list.splice(targetIdx, 0, moved);
      return { ...prev, [activeItemId]: list };
    });
    setDraggedIdx(null);
    setNoticeMap((prev) => ({ ...prev, [activeItemId]: null }));
  };

  const handleRunAndCheck = () => {
    if (currentAssembled.length === 0) {
      playSfx('error');
      setNoticeMap((prev) => ({
        ...prev,
        [activeItemId]: {
          type: 'error',
          title: 'Susunan Kode Masih Kosong',
          message: 'Ketuk potongan kode di bawah untuk menyusunnya terlebih dahulu.',
        },
      }));
      return;
    }

    if (currentAssembled.length < targetPieces.length) {
      playSfx('error');
      setNoticeMap((prev) => ({
        ...prev,
        [activeItemId]: {
          type: 'error',
          title: `Kurang ${targetPieces.length - currentAssembled.length} Potongan Kode`,
          message: 'Masukkan semua potongan yang tersisa lalu tekan Jalankan lagi.',
        },
      }));
      return;
    }

    const userSequence = currentAssembled.map((p) => p.code.trim()).join('\n');
    const expectedSequence = targetPieces.map((c) => c.trim()).join('\n');

    if (userSequence !== expectedSequence) {
      playSfx('error');
      const firstWrongIdx = currentAssembled.findIndex(
        (p, idx) => p.code.trim() !== targetPieces[idx].trim()
      );
      setNoticeMap((prev) => ({
        ...prev,
        [activeItemId]: {
          type: 'error',
          title: `Baris ke-${firstWrongIdx + 1} Belum Tepat`,
          message: 'Cocokkan urutan baris dengan contoh sintaks di sebelah kiri, lalu geser posisinya.',
        },
      }));
      return;
    }

    playSfx('success');
    setSolvedMap((prev) => ({ ...prev, [activeItemId]: true }));
    setNoticeMap((prev) => ({
      ...prev,
      [activeItemId]: {
        type: 'success',
        title: 'Berhasil Dijalankan',
        message:
          activeStage === 'project'
            ? currentProjectFile.successNote
            : currentLesson!.successNote,
      },
    }));

    completeRoomActivity('teknologi', 'monitor-python');
  };

  const lessonIframeDoc = useMemo(() => {
    if (!currentLesson || !isCurrentSolved) return '';
    return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<style>
  body {
    margin: 0;
    padding: 14px;
    font-family: system-ui, -apple-system, sans-serif;
    color: #0f172a;
    background: #ffffff;
  }
  ${currentLesson.previewCss ?? ''}
</style>
</head>
<body>
  ${currentLesson.previewHtml ?? ''}
</body>
</html>`;
  }, [currentLesson, isCurrentSolved]);

  const hasProjectHtml = Boolean(solvedMap['vscode-html']);
  const hasProjectCss = Boolean(solvedMap['vscode-css']);
  const hasProjectJs = Boolean(solvedMap['vscode-js']);

  const vsCodeProjectIframeDoc = useMemo(() => {
    if (!hasProjectHtml && !hasProjectCss && !hasProjectJs) {
      return '';
    }

    if (!hasProjectHtml) {
      return `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:18px;font-family:system-ui,sans-serif;color:#334155;background:#f8fafc;font-size:13px;">
  Berkas <strong>${hasProjectCss ? 'style.css' : 'script.js'}</strong> sudah siap. Pilih dan jalankan berkas <strong>index.html</strong> di folder <code>project-web</code> untuk menampilkan halaman webnya.
</body>
</html>`;
    }

    const cssRules = hasProjectCss
      ? `
        body { margin: 0; font-family: system-ui, sans-serif; background: #f1f5f9; color: #0f172a; }
        .navbar { display: flex; justify-content: space-between; align-items: center; background: #081236; color: #fff; padding: 14px 18px; font-size: 13px; }
        .navbar span { color: #93c5fd; font-size: 12px; }
        .hero { background: linear-gradient(135deg, #0b1741, #1554b8); color: #fff; padding: 22px 18px; }
        .hero h1 { margin: 0 0 6px; font-size: 19px; }
        .hero p { margin: 0; font-size: 13px; color: #e0f2fe; }
        .form-box { background: #fff; margin: 14px; padding: 16px; border-radius: 12px; border: 1px solid #cbd5e1; }
        input { padding: 8px 10px; border: 1px solid #94a3b8; border-radius: 8px; margin-right: 6px; margin-bottom: 6px; font-size: 12px; }
        #btn-pesan { background: #1db954; color: #fff; border: none; padding: 9px 14px; border-radius: 8px; font-weight: bold; font-size: 12px; cursor: pointer; }
        #hasil-pesanan { margin-top: 10px; font-weight: bold; color: #065f46; font-size: 12px; }
      `
      : `
        body { margin: 0; padding: 14px; font-family: serif; background: #ffffff; color: #000000; }
        .navbar { margin-bottom: 8px; }
        .hero h1 { font-size: 20px; margin: 8px 0; }
        .form-box { margin-top: 12px; }
        input, button { margin-right: 6px; margin-bottom: 6px; }
      `;

    const jsScript = hasProjectJs
      ? `<script>
           const tombolPesan = document.getElementById("btn-pesan");
           if (tombolPesan) {
             tombolPesan.addEventListener("click", () => {
               const nama = document.getElementById("input-nama").value || "Tamu Nusantara";
               const jumlah = Number(document.getElementById("input-tiket").value) || 1;
               const total = jumlah * 1500000;
               document.getElementById("hasil-pesanan").textContent =
                 "Halo " + nama + ", total " + jumlah + " tiket: Rp " + total.toLocaleString("id-ID");
             });
           }
         </script>`
      : '';

    return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Jelajah Nusantara</title>
  <style>${cssRules}</style>
</head>
<body>
  <nav class="navbar"><strong>Jelajah Nusantara</strong><span>Paket Wisata</span></nav>
  <header class="hero">
    <h1>Wisata Raja Ampat &amp; Bromo</h1>
    <p>Paket perjalanan edukasi bersama pemandu lokal.</p>
  </header>
  <section class="form-box">
    <input id="input-nama" placeholder="Nama Pemesan" />
    <input id="input-tiket" type="number" value="2" min="1" style="width:65px;" />
    <button id="btn-pesan" type="button">Hitung &amp; Pesan</button>
    <div id="hasil-pesanan"></div>
  </section>
  ${jsScript}
</body>
</html>`;
  }, [hasProjectHtml, hasProjectCss, hasProjectJs]);

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Bilah Atas Ringkas */}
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
          <Code2 className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Akademi Web</span>
        </div>

        <div className="flex items-center shrink-0">
          <SoundToggleButton />
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto p-3 sm:p-5 flex flex-col gap-3.5">
        {/* Bilah Navigasi 4 Jalur (+ Pemilih Topik Khusus Tahap 1-3) */}
        <section className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="grid grid-cols-4 p-1 rounded-xl bg-slate-200/90 border border-slate-300/80 shrink-0 sm:w-auto">
            {STAGE_TABS.map((tab) => {
              const active = activeStage === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    playSfx('tab');
                    setActiveStage(tab.key);
                    setIsTopicMenuOpen(false);
                  }}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#081236] text-white shadow-xs'
                      : 'text-slate-700 hover:text-[#0B1741]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeStage !== 'project' && (
            <div ref={dropdownRef} className="relative flex-1 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectIndex(currentItemIndex - 1)}
                disabled={currentItemIndex === 0}
                aria-label="Topik Sebelumnya"
                className="p-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  setIsTopicMenuOpen((prev) => !prev);
                }}
                className="flex-1 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-left transition-colors cursor-pointer"
              >
                <span className="text-xs sm:text-sm font-extrabold text-[#0B1741] truncate">
                  {currentTopicLabel}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                    isTopicMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => handleSelectIndex(currentItemIndex + 1)}
                disabled={currentItemIndex >= totalItemsInStage - 1}
                aria-label="Topik Berikutnya"
                className="p-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {isTopicMenuOpen && (
                <div className="absolute top-full left-0 right-0 mt-1.5 z-40 rounded-2xl bg-white border border-slate-300 shadow-xl p-2 max-h-72 overflow-y-auto">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {stageLessonsList.map((lesson, idx) => {
                      const selected = currentItemIndex === idx;
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => handleSelectIndex(idx)}
                          className={`px-3 py-2 rounded-lg text-left text-xs font-bold transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#1554B8] text-white'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {lesson.number}. {lesson.title}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Tata Letak Utama */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* KOLOM KIRI: EXPLORER VS CODE (untuk Mini Project) ATAU PAHAMI POLA (untuk Materi) */}
          <section className="lg:col-span-5 rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-2xs">
            {activeStage === 'project' ? (
              <div>
                {/* Simulasi Explorer VS Code */}
                <div className="bg-[#0B1224] text-slate-200 p-3.5 border-b border-slate-800">
                  <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-slate-400 pb-2">
                    <span>Explorer</span>
                    <span>3 Berkas</span>
                  </div>

                  <div className="flex items-center gap-1.5 px-2 py-1.5 text-xs font-extrabold text-sky-200">
                    <FolderOpen className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>project-web</span>
                  </div>

                  <div className="mt-1 pl-3 space-y-1">
                    {VSCODE_PROJECT_FILES.map((file, idx) => {
                      const isSelected = selectedProjectFileIdx === idx;
                      const isSolved = Boolean(solvedMap[file.id]);
                      return (
                        <button
                          key={file.id}
                          type="button"
                          onClick={() => {
                            playSfx('tab');
                            setSelectedProjectFileIdx(idx);
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#1554B8] text-white font-bold'
                              : 'text-slate-300 hover:bg-white/10'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <FileCode2
                              className={`w-4 h-4 shrink-0 ${
                                isSelected ? 'text-white' : file.badgeColor
                              }`}
                            />
                            <span className="truncate">{file.filename}</span>
                          </span>

                          {isSolved ? (
                            <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0" />
                          ) : (
                            <span
                              className={`text-[10px] font-sans font-bold px-1.5 py-0.5 rounded ${
                                isSelected
                                  ? 'bg-white/20 text-white'
                                  : 'bg-slate-800 text-slate-400'
                              }`}
                            >
                              {file.langBadge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Panduan Berkas Aktif */}
                <div className="p-4 sm:p-5 space-y-4">
                  <div>
                    <h1 className="text-base sm:text-lg font-black text-[#0B1741] leading-snug">
                      {currentProjectFile.title}
                    </h1>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {currentProjectFile.summary}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      Contoh Sintaks
                    </p>
                    <pre className="p-3.5 rounded-xl bg-[#0B1224] text-sky-100 font-mono text-xs leading-relaxed overflow-x-auto border border-slate-800">
                      <code>{currentProjectFile.exampleCode}</code>
                    </pre>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 sm:p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#081236] text-white text-xs font-black flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Pahami Pola
                  </span>
                </div>

                <div>
                  <h1 className="text-lg sm:text-xl font-black text-[#0B1741] leading-snug">
                    {currentTopicLabel}
                  </h1>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {currentLesson!.summary}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    Contoh Sintaks
                  </p>
                  <pre className="p-3.5 rounded-xl bg-[#0B1224] text-sky-100 font-mono text-xs leading-relaxed overflow-x-auto border border-slate-800">
                    <code>{currentLesson!.exampleCode}</code>
                  </pre>
                </div>
              </div>
            )}
          </section>

          {/* KOLOM KANAN: HASIL DI ATAS & SUSUN KODE DI BAWAH */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* KANAN ATAS: HASIL TAMPILAN / HASIL KONSOL */}
            <section className="rounded-2xl bg-white border border-slate-200/90 shadow-2xs overflow-hidden">
              <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {activeStage === 'js' ? (
                    <Terminal className="w-4 h-4 text-[#1DB954] shrink-0" />
                  ) : (
                    <Globe className="w-4 h-4 text-[#1DB954] shrink-0" />
                  )}
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                    {activeStage === 'js' ? 'Hasil Konsol' : 'Hasil Tampilan'}
                  </span>
                </div>

                {activeStage === 'project' && (
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold">
                    <span
                      className={`px-2 py-0.5 rounded-full ${
                        hasProjectHtml
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      HTML
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full ${
                        hasProjectCss
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      CSS
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full ${
                        hasProjectJs
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      JS
                    </span>
                  </div>
                )}
              </div>

              {activeStage === 'js' ? (
                <div className="min-h-28 bg-[#0B1224] text-emerald-300 font-mono text-xs p-4 space-y-1.5">
                  {!isCurrentSolved ? (
                    <p className="text-slate-400">
                      Menunggu susunan kode dijalankan...
                    </p>
                  ) : (
                    (currentLesson?.consoleOutput ?? []).map((line, idx) => (
                      <div key={idx} className="leading-relaxed">
                        {line}
                      </div>
                    ))
                  )}
                </div>
              ) : activeStage === 'project' ? (
                <div className="bg-slate-50 min-h-48">
                  {!vsCodeProjectIframeDoc ? (
                    <div className="h-48 p-5 flex items-center justify-center text-center text-xs text-slate-500">
                      Pilih berkas di Explorer kiri, susun kodenya di bawah, lalu tekan Jalankan.
                    </div>
                  ) : (
                    <iframe
                      title="Pratinjau Project Web"
                      srcDoc={vsCodeProjectIframeDoc}
                      sandbox="allow-scripts"
                      className="w-full h-64 border-0 bg-white"
                    />
                  )}
                </div>
              ) : (
                <div className="bg-slate-50 min-h-36">
                  {!isCurrentSolved ? (
                    <div className="h-36 p-5 flex items-center justify-center text-center text-xs text-slate-500">
                      Susun potongan kode di bawah lalu tekan Jalankan.
                    </div>
                  ) : (
                    <iframe
                      title="Hasil Tampilan HTML CSS"
                      srcDoc={lessonIframeDoc}
                      sandbox="allow-scripts"
                      className="w-full h-44 border-0 bg-white"
                    />
                  )}
                </div>
              )}
            </section>

            {/* KANAN BAWAH: SUSUN KODE */}
            <section className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-2xs space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {activeStage === 'project' ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0B1224] text-sky-200 font-mono text-xs font-bold">
                      <FileCode2 className="w-3.5 h-3.5 text-[#1DB954]" />
                      <span>{currentProjectFile.filename}</span>
                    </span>
                  ) : (
                    <span className="w-6 h-6 rounded-full bg-[#1554B8] text-white text-xs font-black flex items-center justify-center shrink-0">
                      2
                    </span>
                  )}
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Susun Kode ({currentAssembled.length}/{targetPieces.length})
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleResetPuzzle}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-rose-600 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="min-h-32 rounded-xl bg-[#0B1741] p-3 border border-[#223C94] flex flex-col gap-1.5">
                {currentAssembled.length === 0 ? (
                  <p className="my-auto text-center py-5 text-xs text-slate-300/80">
                    Ketuk kepingan kode di bawah untuk menyusunnya di sini
                  </p>
                ) : (
                  currentAssembled.map((piece, idx) => (
                    <div
                      key={piece.uid}
                      draggable
                      onDragStart={() => setDraggedIdx(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDropReorder(idx)}
                      onClick={() => handleRemovePiece(piece)}
                      className="group flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#1554B8] hover:bg-[#1963d6] text-white font-mono text-xs cursor-pointer select-none transition-transform active:scale-[0.99]"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="w-5 h-5 rounded bg-[#081236] text-[10px] font-sans font-extrabold flex items-center justify-center text-slate-200 shrink-0">
                          {idx + 1}
                        </span>
                        <code className="break-all leading-snug">{piece.code}</code>
                      </span>
                      <Trash2 className="w-3.5 h-3.5 text-slate-200 group-hover:text-rose-300 shrink-0" />
                    </div>
                  ))
                )}
              </div>

              {currentNotice && (
                <div
                  className={`rounded-xl p-3 bg-slate-50 border border-slate-200 border-l-4 text-xs flex items-start gap-2.5 ${
                    currentNotice.type === 'error'
                      ? 'border-l-rose-600'
                      : 'border-l-[#1DB954]'
                  }`}
                >
                  {currentNotice.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p
                      className={`font-extrabold ${
                        currentNotice.type === 'error' ? 'text-rose-700' : 'text-[#0B1741]'
                      }`}
                    >
                      {currentNotice.title}
                    </p>
                    <p className="mt-0.5 text-slate-600 leading-relaxed">
                      {currentNotice.message}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {currentBank.map((piece) => (
                  <button
                    key={piece.uid}
                    type="button"
                    onClick={() => handleSelectPiece(piece)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 active:scale-95 text-[#0B1741] border border-slate-300 font-mono text-xs font-semibold text-left break-all transition-all cursor-pointer"
                  >
                    + {piece.code}
                  </button>
                ))}
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={handleRunAndCheck}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1DB954] hover:bg-[#189e47] text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Jalankan</span>
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}