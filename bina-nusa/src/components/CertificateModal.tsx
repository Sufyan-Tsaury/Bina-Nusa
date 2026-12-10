'use client';

import React from 'react';
import { X, Printer, Award, CheckCircle2 } from 'lucide-react';

interface CertificateModalProps {
  open: boolean;
  onClose: () => void;
  studentName: string;
  courseTitle: string;
  category: string;
  completionDate?: string;
}

export default function CertificateModal({
  open,
  onClose,
  studentName,
  courseTitle,
  category,
  completionDate,
}: CertificateModalProps) {
  if (!open) return null;

  const formattedDate =
    completionDate ||
    new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071135]/75 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
        <div className="px-6 py-4 bg-[#081236] text-white flex items-center justify-between print:hidden">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-sm">Sertifikat Kelulusan Bina Nusa</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Sertifikat"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-10 bg-gradient-to-br from-[#F8FAFC] via-white to-[#EEF5FF]">
          <div className="border-4 border-double border-[#1554B8]/40 rounded-2xl p-6 sm:p-10 text-center relative bg-white shadow-xs">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[#1554B8] text-[10px] font-extrabold uppercase tracking-[0.15em]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#1DB954]" />
              <span>Sertifikat Kelulusan Resmi</span>
            </div>

            <img
              src="/icon-notext.webp"
              alt="Logo Bina Nusa"
              className="w-16 h-16 mx-auto mt-4 object-contain"
            />

            <h2 className="mt-2 font-black text-2xl sm:text-3xl tracking-wider text-[#081236] uppercase">
              BINA NUSA
            </h2>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 mt-1">
              Belajar Interaktif Nusantara • Kategori {category}
            </p>

            <p className="mt-6 text-xs text-slate-500">Diberikan dengan bangga kepada:</p>

            <p className="mt-2 font-extrabold text-2xl sm:text-3xl text-[#1554B8] border-b-2 border-slate-200 pb-2 inline-block px-6">
              {studentName || 'Pelajar Nusantara'}
            </p>

            <p className="mt-5 text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Telah berhasil menyelesaikan seluruh materi interaktif, simulasi praktik, dan evaluasi kuis pada jalur pembelajaran:
            </p>

            <h3 className="mt-2 font-extrabold text-lg sm:text-xl text-[#081236]">
              &ldquo;{courseTitle}&rdquo;
            </h3>

            <div className="mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <div className="text-center sm:text-left">
                <p className="font-semibold text-slate-700">Tanggal Terbit</p>
                <p>{formattedDate}</p>
              </div>
              <div className="text-center sm:text-right">
                <p className="font-bold text-[#081236]">Platform Edukasi Bina Nusa</p>
                <p className="text-[11px] text-[#1DB954] font-semibold">Terverifikasi Digital</p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end space-x-3 print:hidden">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-5 py-2 rounded-full bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold inline-flex items-center space-x-2 shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / Simpan PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
