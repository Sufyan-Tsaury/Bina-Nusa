'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Puzzle,
  Globe,
  Trash2,
} from 'lucide-react';
import { completeRoomActivity, getProgress } from '@/lib/storage';

type LangTab = 'html' | 'css' | 'js';

interface PuzzlePiece {
  id: string;
  code: string;
  lang: LangTab;
}

const ALL_PIECES: Record<LangTab, PuzzlePiece[]> = {
  html: [
    { id: 'h1', code: '<header>', lang: 'html' },
    { id: 'h2', code: '<h1>Bina Nusa</h1>', lang: 'html' },
    { id: 'h3', code: '<p>Belajar Interaktif</p>', lang: 'html' },
    { id: 'h4', code: '<button id="btn">Sapa Nusantara</button>', lang: 'html' },
    { id: 'h5', code: '</header>', lang: 'html' },
  ],
  css: [
    { id: 'c1', code: 'header {', lang: 'css' },
    { id: 'c2', code: 'background: #0B1741;', lang: 'css' },
    { id: 'c3', code: 'color: white;', lang: 'css' },
    { id: 'c4', code: '}', lang: 'css' },
    { id: 'c5', code: 'button { background: #1DB954; }', lang: 'css' },
  ],
  js: [
    { id: 'j1', code: "const btn = document.getElementById('btn');", lang: 'js' },
    { id: 'j2', code: "btn.addEventListener('click', () => {", lang: 'js' },
    { id: 'j3', code: "alert('Halo Pelajar Nusantara!');", lang: 'js' },
    { id: 'j4', code: '});', lang: 'js' },
  ],
};

// Susunan acak awal agar pengguna menyusunnya dari bank potongan
const INITIAL_SHUFFLED: Record<LangTab, PuzzlePiece[]> = {
  html: [
    ALL_PIECES.html[3],
    ALL_PIECES.html[0],
    ALL_PIECES.html[4],
    ALL_PIECES.html[1],
    ALL_PIECES.html[2],
  ],
  css: [
    ALL_PIECES.css[2],
    ALL_PIECES.css[4],
    ALL_PIECES.css[0],
    ALL_PIECES.css[3],
    ALL_PIECES.css[1],
  ],
  js: [
    ALL_PIECES.js[2],
    ALL_PIECES.js[0],
    ALL_PIECES.js[3],
    ALL_PIECES.js[1],
  ],
};

interface ValidationFeedback {
  type: 'error' | 'success';
  title: string;
  message: string;
}

export default function CodingPuzzleBuilderPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<LangTab>('html');

  const [assembled, setAssembled] = useState<Record<LangTab, PuzzlePiece[]>>({
    html: [],
    css: [],
    js: [],
  });

  const [bank, setBank] = useState<Record<LangTab, PuzzlePiece[]>>(INITIAL_SHUFFLED);

  const [appliedState, setAppliedState] = useState({
    htmlReady: false,
    cssReady: false,
    jsReady: false,
  });

  const [feedback, setFeedback] = useState<Record<LangTab, ValidationFeedback | null>>({
    html: null,
    css: null,
    js: null,
  });

  const [previewToast, setPreviewToast] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  useEffect(() => {
    const progress = getProgress();
    if (progress.completedActivities.teknologi?.includes('monitor-python')) {
      setIsCompleted(true);
    }
  }, []);

  const handleSelectPiece = (piece: PuzzlePiece) => {
    setBank((prev) => ({
      ...prev,
      [piece.lang]: prev[piece.lang].filter((p) => p.id !== piece.id),
    }));
    setAssembled((prev) => ({
      ...prev,
      [piece.lang]: [...prev[piece.lang], piece],
    }));
    setFeedback((prev) => ({ ...prev, [piece.lang]: null }));
  };

  const handleRemovePiece = (piece: PuzzlePiece) => {
    setAssembled((prev) => ({
      ...prev,
      [piece.lang]: prev[piece.lang].filter((p) => p.id !== piece.id),
    }));
    setBank((prev) => ({
      ...prev,
      [piece.lang]: [...prev[piece.lang], piece],
    }));
    setFeedback((prev) => ({ ...prev, [piece.lang]: null }));
  };

  const handleResetTab = (lang: LangTab) => {
    setAssembled((prev) => ({ ...prev, [lang]: [] }));
    setBank((prev) => ({ ...prev, [lang]: INITIAL_SHUFFLED[lang] }));
    setFeedback((prev) => ({ ...prev, [lang]: null }));
    setAppliedState((prev) => ({
      ...prev,
      ...(lang === 'html' ? { htmlReady: false } : {}),
      ...(lang === 'css' ? { cssReady: false } : {}),
      ...(lang === 'js' ? { jsReady: false } : {}),
    }));
  };

  // Drag & drop tukar posisi di dalam area susunan
  const handleDropReorder = (targetIdx: number) => {
    if (draggedIndex === null || draggedIndex === targetIdx) return;
    setAssembled((prev) => {
      const list = [...prev[activeTab]];
      const [moved] = list.splice(draggedIndex, 1);
      list.splice(targetIdx, 0, moved);
      return { ...prev, [activeTab]: list };
    });
    setDraggedIndex(null);
    setFeedback((prev) => ({ ...prev, [activeTab]: null }));
  };

  const validateCurrentTab = () => {
    const ids = assembled[activeTab].map((p) => p.id);

    if (activeTab === 'html') {
      if (ids.length === 0) {
        setFeedback((prev) => ({
          ...prev,
          html: {
            type: 'error',
            title: 'Susunan HTML Masih Kosong',
            message: 'Pilih kepingan tag HTML dari bank potongan di bawah untuk menyusun kerangka halaman.',
          },
        }));
        return;
      }
      if (ids[0] !== 'h1') {
        setFeedback((prev) => ({
          ...prev,
          html: {
            type: 'error',
            title: 'Kaidah HTML: Tag Pembuka Utama Hilang',
            message: 'Elemen bagian atas halaman harus diawali dengan tag pembuka <header> terlebih dahulu.',
          },
        }));
        return;
      }
      if (ids[ids.length - 1] !== 'h5') {
        setFeedback((prev) => ({
          ...prev,
          html: {
            type: 'error',
            title: 'Kaidah HTML: Tag Penutup Belum Tepat',
            message: 'Setiap tag pembuka <header> wajib ditutup dengan </header> di bagian paling akhir elemen.',
          },
        }));
        return;
      }
      if (ids.join(',') !== 'h1,h2,h3,h4,h5') {
        setFeedback((prev) => ({
          ...prev,
          html: {
            type: 'error',
            title: 'Urutan Hierarki Elemen Belum Rapi',
            message: 'Susun dari atas ke bawah: judul utama (<h1>), paragraf deskripsi (<p>), lalu tombol (<button>).',
          },
        }));
        return;
      }

      setAppliedState((prev) => ({ ...prev, htmlReady: true }));
      setFeedback((prev) => ({
        ...prev,
        html: {
          type: 'success',
          title: 'Struktur HTML Valid!',
          message: 'Kerangka beranda sudah tampil di kotak atas. Lanjut ke tab CSS untuk memberi warna!',
        },
      }));
      return;
    }

    if (activeTab === 'css') {
      if (!appliedState.htmlReady) {
        setFeedback((prev) => ({
          ...prev,
          css: {
            type: 'error',
            title: 'Kerangka HTML Belum Terpasang',
            message: 'Selesaikan susunan di tab HTML terlebih dahulu agar CSS memiliki elemen yang bisa diatur gayanya.',
          },
        }));
        return;
      }
      if (ids.length === 0) {
        setFeedback((prev) => ({
          ...prev,
          css: {
            type: 'error',
            title: 'Susunan CSS Masih Kosong',
            message: 'Susun selektor dan properti warna CSS dari bank potongan di bawah.',
          },
        }));
        return;
      }
      if (ids[0] !== 'c1') {
        setFeedback((prev) => ({
          ...prev,
          css: {
            type: 'error',
            title: 'Kaidah CSS: Selektor Pembuka Diperlukan',
            message: 'Aturan CSS harus diawali nama selektor dan kurung kurawal buka: header {',
          },
        }));
        return;
      }
      const closeBraceIdx = ids.indexOf('c4');
      const bgIdx = ids.indexOf('c2');
      const colorIdx = ids.indexOf('c3');
      if (
        closeBraceIdx === -1 ||
        bgIdx === -1 ||
        colorIdx === -1 ||
        bgIdx > closeBraceIdx ||
        colorIdx > closeBraceIdx
      ) {
        setFeedback((prev) => ({
          ...prev,
          css: {
            type: 'error',
            title: 'Kaidah CSS: Properti di Luar Kurung Kurawal',
            message: 'Properti background dan color harus berada di dalam blok header { ... } sebelum tanda tutup }.',
          },
        }));
        return;
      }
      if (ids.length !== 5 || ids[4] !== 'c5') {
        setFeedback((prev) => ({
          ...prev,
          css: {
            type: 'error',
            title: 'Gaya Tombol Belum Terpasang',
            message: 'Tambahkan aturan button { background: #1DB954; } setelah blok header selesai ditutup }.',
          },
        }));
        return;
      }

      setAppliedState((prev) => ({ ...prev, cssReady: true }));
      setFeedback((prev) => ({
        ...prev,
        css: {
          type: 'success',
          title: 'Gaya CSS Valid!',
          message: 'Tampilan beranda berubah menjadi tema Bina Nusa! Lanjut ke tab JS untuk mengaktifkan tombol.',
        },
      }));
      return;
    }

    if (activeTab === 'js') {
      if (!appliedState.htmlReady) {
        setFeedback((prev) => ({
          ...prev,
          js: {
            type: 'error',
            title: 'Elemen Tombol HTML Belum Ada',
            message: 'Susun dan jalankan tab HTML dulu supaya tombol dengan id="btn" tersedia di halaman.',
          },
        }));
        return;
      }
      if (ids.length === 0) {
        setFeedback((prev) => ({
          ...prev,
          js: {
            type: 'error',
            title: 'Susunan JavaScript Masih Kosong',
            message: 'Susun blok logika klik tombol dari bank potongan di bawah.',
          },
        }));
        return;
      }
      if (ids[0] !== 'j1') {
        setFeedback((prev) => ({
          ...prev,
          js: {
            type: 'error',
            title: 'Kaidah JS: Ambil Referensi Elemen Dulu',
            message: "Program harus mencari tombol di halaman memakai document.getElementById('btn') di baris pertama.",
          },
        }));
        return;
      }
      if (ids.join(',') !== 'j1,j2,j3,j4') {
        setFeedback((prev) => ({
          ...prev,
          js: {
            type: 'error',
            title: 'Kaidah JS: Urutan Fungsi Event Listener Keliru',
            message: "Buka addEventListener('click', () => { lalu letakkan alert(...) di dalamnya, dan tutup dengan });",
          },
        }));
        return;
      }

      setAppliedState((prev) => ({ ...prev, jsReady: true }));
      setFeedback((prev) => ({
        ...prev,
        js: {
          type: 'success',
          title: 'Logika JavaScript Aktif!',
          message: 'Sekarang coba klik tombol hijau "Sapa Nusantara" di kotak hasil tampilan atas!',
        },
      }));
    }
  };

  const handlePreviewButtonClick = () => {
    if (!appliedState.jsReady) {
      setPreviewToast('Tombol belum memiliki aksi JavaScript. Susun & jalankan tab JS terlebih dahulu!');
      setTimeout(() => setPreviewToast(null), 3000);
      return;
    }

    setPreviewToast('Halo Pelajar Nusantara! Selamat belajar pemrograman web.');
    if (!isCompleted) {
      completeRoomActivity('teknologi', 'monitor-python', 30);
      setIsCompleted(true);
    }
  };

  const currentFeedback = feedback[activeTab];

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Bilah Atas Ringkas */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white px-3 sm:px-6 h-13 flex items-center justify-between border-b border-[#162766] shrink-0">
        <button
          type="button"
          onClick={() => router.push('/ruang/teknologi')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-200 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Lab</span>
        </button>

        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight">
          <Puzzle className="w-4 h-4 text-[#1DB954]" />
          <span>Web Puzzle Studio</span>
        </div>

        <span
          className={`px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-extrabold ${
            isCompleted
              ? 'bg-[#1DB954] text-white'
              : 'bg-[#11225E] text-sky-200 border border-[#223C94]'
          }`}
        >
          {isCompleted ? 'Selesai +30 XP' : 'Misi: Beranda'}
        </span>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-3 sm:p-5 flex flex-col gap-3.5 sm:gap-4">
        {/* BAGIAN ATAS: KOTAK HASIL TAMPILAN (LIVE PREVIEW) */}
        <section className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden shrink-0">
          {/* Bar Browser Mini */}
          <div className="bg-slate-100 px-3 py-2 border-b border-slate-200 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="flex-1 max-w-xs mx-auto px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] sm:text-[11px] text-slate-500 flex items-center justify-center gap-1 truncate">
              <Globe className="w-3 h-3 text-[#1554B8] shrink-0" />
              <span className="truncate">Hasil Tampilan Langsung</span>
            </div>
            <span className="text-[10px] font-bold text-slate-400 hidden sm:inline">
              Live Preview
            </span>
          </div>

          {/* Kanvas Render Hasil Kodingan */}
          <div className="relative min-h-36 sm:min-h-44 p-4 sm:p-6 flex items-center justify-center bg-slate-50/60">
            {!appliedState.htmlReady ? (
              <div className="text-center max-w-xs space-y-1">
                <p className="text-xs sm:text-sm font-bold text-slate-500">
                  Layar Halaman Masih Kosong
                </p>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Susun kepingan puzzle pada tab <strong>HTML</strong>, <strong>CSS</strong>, dan{' '}
                  <strong>JS</strong> di bawah, lalu tekan <strong>Jalankan</strong>.
                </p>
              </div>
            ) : (
              <div
                className={`w-full max-w-md rounded-xl p-5 sm:p-6 transition-all duration-300 ${
                  appliedState.cssReady
                    ? 'bg-[#0B1741] text-white text-center shadow-lg border border-[#223C94]'
                    : 'bg-white text-slate-900 text-left border border-slate-300 font-serif'
                }`}
              >
                <h1
                  className={
                    appliedState.cssReady
                      ? 'text-lg sm:text-2xl font-extrabold tracking-tight'
                      : 'text-xl font-bold'
                  }
                >
                  Bina Nusa
                </h1>
                <p
                  className={
                    appliedState.cssReady
                      ? 'mt-1 text-xs sm:text-sm text-sky-200'
                      : 'mt-1 text-xs text-slate-700'
                  }
                >
                  Belajar Interaktif
                </p>
                <button
                  type="button"
                  onClick={handlePreviewButtonClick}
                  className={
                    appliedState.cssReady
                      ? 'mt-4 px-5 py-2 rounded-full bg-[#1DB954] hover:bg-[#189e47] active:scale-95 text-white text-xs font-extrabold shadow-md transition-all cursor-pointer'
                      : 'mt-3 px-2.5 py-1 bg-slate-200 border border-slate-400 text-black text-xs cursor-pointer'
                  }
                >
                  Sapa Nusantara
                </button>
              </div>
            )}

            {/* Pop-up Alert Hasil Eksekusi JavaScript */}
            {previewToast && (
              <div className="absolute inset-x-3 bottom-3 sm:inset-x-auto sm:max-w-sm mx-auto rounded-xl bg-[#081236] text-white px-3.5 py-2.5 shadow-xl border border-emerald-400/50 flex items-center justify-between gap-2 text-xs">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{previewToast}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewToast(null)}
                  className="text-[10px] font-bold text-sky-300 shrink-0"
                >
                  OK
                </button>
              </div>
            )}
          </div>
        </section>

        {/* BAGIAN BAWAH: TAB PEMILIH BAHASA & AREA PUZZLE RESPONSIF MOBILE */}
        <section className="flex-1 rounded-2xl bg-white border border-slate-200 shadow-sm p-3 sm:p-5 flex flex-col gap-3">
          {/* Tombol Tab HTML / CSS / JS Sejajar Rapi Anti-Tumpuk di HP */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 p-1 rounded-xl bg-slate-100">
            {(
              [
                { key: 'html', label: '1. HTML', done: appliedState.htmlReady },
                { key: 'css', label: '2. CSS', done: appliedState.cssReady },
                { key: 'js', label: '3. JS', done: appliedState.jsReady },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-2 px-2 rounded-lg text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-[#081236] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1741]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.done && <CheckCircle2 className="w-3.5 h-3.5 text-[#1DB954] shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Keterangan Tugas Singkat per Tab */}
          <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-600">
            <span>
              {activeTab === 'html' && 'Susun struktur judul, deskripsi, dan tombol beranda.'}
              {activeTab === 'css' && 'Susun warna latar biru tua dan gaya tombol hijau.'}
              {activeTab === 'js' && 'Susun perintah agar tombol memunculkan pesan sapaan.'}
            </span>
            <button
              type="button"
              onClick={() => handleResetTab(activeTab)}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-rose-600 shrink-0"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Papan Susunan Puzzle (Tempat Kepingan Ditempel) */}
          <div className="min-h-32 rounded-xl bg-[#0B1741] p-3 sm:p-4 border-2 border-dashed border-[#223C94] flex flex-col gap-2">
            {assembled[activeTab].length === 0 ? (
              <div className="my-auto text-center py-4 text-xs text-sky-200/70">
                Ketuk potongan kode di bawah untuk menyusun puzzle {activeTab.toUpperCase()} di sini
              </div>
            ) : (
              assembled[activeTab].map((piece, idx) => (
                <div
                  key={piece.id}
                  draggable
                  onDragStart={() => setDraggedIndex(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDropReorder(idx)}
                  onClick={() => handleRemovePiece(piece)}
                  title="Ketuk untuk melepas atau seret untuk menukar urutan"
                  className="group relative flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#1554B8] hover:bg-[#1963d6] text-white font-mono text-[11px] sm:text-xs shadow-sm border border-sky-300/30 cursor-pointer select-none transition-transform active:scale-[0.99]"
                >
                  {/* Lekukan Puzzle Kiri */}
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="w-5 h-5 rounded bg-[#081236]/50 text-[10px] font-sans font-extrabold flex items-center justify-center text-sky-200 shrink-0">
                      {idx + 1}
                    </span>
                    <code className="break-all leading-snug">{piece.code}</code>
                  </span>
                  <Trash2 className="w-3.5 h-3.5 text-sky-200/70 group-hover:text-rose-300 shrink-0" />
                </div>
              ))
            )}
          </div>

          {/* Notifikasi Validasi Kaidah Sintaks */}
          {currentFeedback && (
            <div
              className={`rounded-xl p-3 border text-xs flex items-start gap-2.5 ${
                currentFeedback.type === 'error'
                  ? 'bg-rose-50 border-rose-200 text-rose-900'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900'
              }`}
            >
              {currentFeedback.type === 'error' ? (
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-extrabold">{currentFeedback.title}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed">{currentFeedback.message}</p>
              </div>
            </div>
          )}

          {/* Bank Kepingan Puzzle (Potongan Acak Siap Ketuk) */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
              Bank Potongan Kode ({bank[activeTab].length} tersisa):
            </p>
            <div className="flex flex-wrap gap-2">
              {bank[activeTab].map((piece) => (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => handleSelectPiece(piece)}
                  className="px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 active:scale-95 text-[#0B1741] border-2 border-sky-200 hover:border-[#1554B8] font-mono text-[11px] sm:text-xs font-semibold text-left break-all shadow-2xs transition-all cursor-pointer"
                >
                  + {piece.code}
                </button>
              ))}
            </div>
          </div>

          {/* Tombol Eksekusi & Cek Susunan */}
          <div className="pt-2 mt-auto flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={validateCurrentTab}
              className="w-full sm:w-auto sm:ml-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1DB954] hover:bg-[#189e47] text-white text-xs sm:text-sm font-extrabold shadow-md transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Jalankan & Cek {activeTab.toUpperCase()}</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}