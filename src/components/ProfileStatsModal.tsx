'use client';

import React, { useEffect, useState } from 'react';
import {
  X,
  User,
  School,
  GraduationCap,
  MapPin,
  Pencil,
  Check,
  RotateCcw,
} from 'lucide-react';

interface ProfileStatsModalProps {
  open: boolean;
  onClose: () => void;
}

interface StudentIdentity {
  fullName: string;
  schoolName: string;
  grade: string;
  city: string;
}

const IDENTITY_STORAGE_KEY = 'bina_nusa_identity_v1';

const EMPTY_IDENTITY: StudentIdentity = {
  fullName: '',
  schoolName: '',
  grade: '',
  city: '',
};

function hasIdentityValue(data: StudentIdentity): boolean {
  return Boolean(
    data.fullName.trim() ||
      data.schoolName.trim() ||
      data.grade.trim() ||
      data.city.trim()
  );
}

function loadIdentity(): StudentIdentity {
  if (typeof window === 'undefined') return EMPTY_IDENTITY;
  try {
    const raw = localStorage.getItem(IDENTITY_STORAGE_KEY);
    if (!raw) return EMPTY_IDENTITY;
    const parsed = JSON.parse(raw) as Partial<StudentIdentity>;
    if (!parsed || typeof parsed !== 'object') return EMPTY_IDENTITY;
    return {
      fullName: typeof parsed.fullName === 'string' ? parsed.fullName : '',
      schoolName: typeof parsed.schoolName === 'string' ? parsed.schoolName : '',
      grade: typeof parsed.grade === 'string' ? parsed.grade : '',
      city: typeof parsed.city === 'string' ? parsed.city : '',
    };
  } catch {
    return EMPTY_IDENTITY;
  }
}

export default function ProfileStatsModal({
  open,
  onClose,
}: ProfileStatsModalProps) {
  const [identity, setIdentity] = useState<StudentIdentity>(EMPTY_IDENTITY);
  const [form, setForm] = useState<StudentIdentity>(EMPTY_IDENTITY);
  const [isEditing, setIsEditing] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!open) return;
    const stored = loadIdentity();
    setIdentity(stored);
    setForm(stored);
    setIsEditing(!hasIdentityValue(stored));
    setSavedNotice(false);
    setErrorMsg('');
  }, [open]);

  if (!open) return null;

  const isSaved = hasIdentityValue(identity);

  const handleChange = (field: keyof StudentIdentity, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned: StudentIdentity = {
      fullName: form.fullName.trim(),
      schoolName: form.schoolName.trim(),
      grade: form.grade.trim(),
      city: form.city.trim(),
    };

    if (!hasIdentityValue(cleaned)) {
      setErrorMsg('Isi minimal satu kolom identitas sebelum menyimpan.');
      return;
    }

    try {
      localStorage.setItem(IDENTITY_STORAGE_KEY, JSON.stringify(cleaned));
      window.dispatchEvent(new Event('bina-nusa-identity'));
    } catch {
      setErrorMsg('Identitas tidak dapat disimpan di peramban ini.');
      return;
    }

    setIdentity(cleaned);
    setForm(cleaned);
    setIsEditing(false);
    setSavedNotice(true);
    setErrorMsg('');
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(IDENTITY_STORAGE_KEY);
      window.dispatchEvent(new Event('bina-nusa-identity'));
    } catch {
      // Abaikan jika akses penyimpanan dibatasi peramban
    }
    setIdentity(EMPTY_IDENTITY);
    setForm(EMPTY_IDENTITY);
    setIsEditing(true);
    setSavedNotice(false);
    setErrorMsg('');
  };

  const infoRows = [
    { label: 'Nama Lengkap', value: identity.fullName, icon: User },
    { label: 'Nama Sekolah', value: identity.schoolName, icon: School },
    { label: 'Kelas / Jurusan', value: identity.grade, icon: GraduationCap },
    { label: 'Kota / Kabupaten', value: identity.city, icon: MapPin },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071135]/75">
      <div className="w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 max-h-[90dvh] flex flex-col">
        <div className="px-6 py-5 bg-[#0B1741] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#15286B] border border-[#243E96] flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-extrabold text-base">Identitas Pelajar</h2>
              <p className="text-[11px] text-sky-200">
                Tersimpan di perangkat ini
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Identitas"
            className="w-8 h-8 rounded-full bg-[#15286B] hover:bg-[#1D368C] border border-[#243E96] flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          {savedNotice && !isEditing && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 flex items-center gap-2">
              <Check className="w-4 h-4 text-[#1DB954] shrink-0" />
              <span>Identitas berhasil disimpan.</span>
            </div>
          )}

          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="identity-full-name"
                  className="block text-xs font-bold text-[#081236]"
                >
                  Nama Lengkap
                </label>
                <input
                  id="identity-full-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Contoh: Nadia Putri"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:border-[#1554B8] focus:outline-none text-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="identity-school-name"
                  className="block text-xs font-bold text-[#081236]"
                >
                  Nama Sekolah
                </label>
                <input
                  id="identity-school-name"
                  type="text"
                  value={form.schoolName}
                  onChange={(e) => handleChange('schoolName', e.target.value)}
                  placeholder="Contoh: SMA Negeri 1 Nusantara"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:border-[#1554B8] focus:outline-none text-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="identity-grade"
                    className="block text-xs font-bold text-[#081236]"
                  >
                    Kelas / Jurusan
                  </label>
                  <input
                    id="identity-grade"
                    type="text"
                    value={form.grade}
                    onChange={(e) => handleChange('grade', e.target.value)}
                    placeholder="Contoh: XI TKJ 1"
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:border-[#1554B8] focus:outline-none text-slate-800"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="identity-city"
                    className="block text-xs font-bold text-[#081236]"
                  >
                    Kota / Kabupaten
                  </label>
                  <input
                    id="identity-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    placeholder="Contoh: Bandung"
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:border-[#1554B8] focus:outline-none text-slate-800"
                  />
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
                  {errorMsg}
                </p>
              )}

              <div className="flex items-center gap-2 pt-1">
                {isSaved && (
                  <button
                    type="button"
                    onClick={() => {
                      setForm(identity);
                      setIsEditing(false);
                      setErrorMsg('');
                    }}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Batal
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#104294] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Simpan Identitas
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2.5">
                {infoRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.label}
                      className="p-3.5 rounded-2xl bg-[#F2F7FF] border border-[#D8E6FF] flex items-center gap-3"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white border border-[#D8E6FF] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#1554B8]" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          {row.label}
                        </p>
                        <p className="text-sm font-bold text-[#081236] truncate">
                          {row.value || '-'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setForm(identity);
                    setIsEditing(true);
                    setSavedNotice(false);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#104294] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Ubah Identitas</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 text-slate-600 hover:text-rose-700 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}