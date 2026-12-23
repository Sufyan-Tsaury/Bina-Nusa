'use client';

import React, { useState } from 'react';
import { Palette, Sparkles, MessageSquare } from 'lucide-react';
import { playSfx } from '@/lib/soundEngine';

const BATIK_ORDERS = [
  {
    id: 'b1',
    client: 'Pameran Keraton Cirebon',
    request: 'Klien mencari motif batik berbentuk awan berarak yang melambangkan keteduhan hati dan kesabaran pemimpin.',
    options: [
      { id: 'megamendung', label: 'Mega Mendung (Cirebon)', color: 'from-sky-600 to-blue-900' },
      { id: 'parang', label: 'Parang Rusak (Yogyakarta)', color: 'from-amber-700 to-stone-900' },
      { id: 'kawung', label: 'Kawung (Solo)', color: 'from-yellow-700 to-amber-950' },
    ],
    correctId: 'megamendung',
    explanation: 'Tepat! Batik Mega Mendung khas Cirebon bermotif awan gradasi biru yang melambangkan ketenangan jiwa.',
  },
  {
    id: 'b2',
    client: 'Seminar Kepemimpinan Mataram',
    request: 'Klien meminta motif geometris berbentuk empat bulatan mirip buah aren yang melambangkan keadilan dan kesucian hati.',
    options: [
      { id: 'megamendung', label: 'Mega Mendung (Cirebon)', color: 'from-sky-600 to-blue-900' },
      { id: 'parang', label: 'Parang Rusak (Yogyakarta)', color: 'from-amber-700 to-stone-900' },
      { id: 'kawung', label: 'Kawung (Solo)', color: 'from-yellow-700 to-amber-950' },
    ],
    correctId: 'kawung',
    explanation: 'Benar! Motif Kawung terinspirasi buah kolang-kaling (aren) yang melambangkan kemurnian dan keadilan.',
  },
];

export default function JawaGames({ onAnySuccess }: { onAnySuccess: () => void }) {
  const [tab, setTab] = useState<'kurator' | 'batik' | 'unggah'>('kurator');

  // Game 1: Kurator
  const [weapon, setWeapon] = useState('');
  const [music, setMusic] = useState('');
  const [house, setHouse] = useState('');
  const [author, setAuthor] = useState('');
  const [kuratorMsg, setKuratorMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Game 2: Studio Batik
  const [batikIdx, setBatikIdx] = useState(0);
  const [batikMsg, setBatikMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Game 3: Unggah-Ungguh
  const [u1, setU1] = useState<number | null>(null);
  const [unggahMsg, setUnggahMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const curBatik = BATIK_ORDERS[batikIdx];

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white border border-slate-300 p-1.5 shadow-2xs grid grid-cols-3 gap-1.5">
        {[
          { id: 'kurator', label: '1. Kurator Museum' },
          { id: 'batik', label: '2. Studio Batik' },
          { id: 'unggah', label: '3. Unggah-Ungguh' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              playSfx('tab');
              setTab(item.id as 'kurator' | 'batik' | 'unggah');
            }}
            className={`py-2 px-2 rounded-lg text-[11px] sm:text-xs font-extrabold transition-all cursor-pointer ${
              tab === item.id
                ? 'bg-[#081236] text-white shadow-xs'
                : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/80'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'kurator' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Kurator Museum Budaya Jawa &amp; Madura</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: '1. Senjata Tradisional Jawa Barat', val: weapon, set: setWeapon, opts: ['Kujang', 'Rencong', 'Mandau'] },
              { label: '2. Alat Musik Bambu UNESCO', val: music, set: setMusic, opts: ['Angklung', 'Sasando', 'Tifa'] },
              { label: '3. Rumah Adat Sunda', val: house, set: setHouse, opts: ['Imah Jolopong', 'Rumah Gadang', 'Honai'] },
              { label: '4. Penulis Kakawin Sutasoma', val: author, set: setAuthor, opts: ['Mpu Tantular', 'Mpu Prapanca', 'Mpu Gandring'] },
            ].map((q) => (
              <div key={q.label} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <p className="font-extrabold text-[#0B1741]">{q.label}</p>
                <div className="grid grid-cols-3 gap-1.5">
                  {q.opts.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        q.set(opt);
                      }}
                      className={`py-2 px-1.5 rounded-lg font-bold border cursor-pointer ${
                        q.val === opt ? 'bg-[#081236] text-white border-[#081236]' : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              if (weapon === 'Kujang' && music === 'Angklung' && house === 'Imah Jolopong' && author === 'Mpu Tantular') {
                playSfx('success');
                onAnySuccess();
                setKuratorMsg({ ok: true, text: 'Kurasi Sempurna! Seluruh label artefak dan penulis Kakawin Sutasoma terverifikasi.' });
              } else {
                playSfx('error');
                setKuratorMsg({ ok: false, text: 'Masih ada label yang belum tepat. Cek kembali keempat pilihan!' });
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
          >
            Verifikasi Koleksi Museum
          </button>

          {kuratorMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${kuratorMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {kuratorMsg.text}
            </div>
          )}
        </section>
      )}

      {tab === 'batik' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
              <Palette className="w-4 h-4 text-[#1554B8]" />
              <span>Studio Pola Batik Nusantara</span>
            </h2>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 font-extrabold border border-slate-200">
              Pesanan {batikIdx + 1}/{BATIK_ORDERS.length}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <p className="text-[11px] font-extrabold text-[#1554B8] uppercase">{curBatik.client}</p>
            <p className="text-sm font-bold text-[#0B1741]">{curBatik.request}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {curBatik.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  if (opt.id === curBatik.correctId) {
                    playSfx('success');
                    onAnySuccess();
                    setBatikMsg({ ok: true, text: curBatik.explanation });
                  } else {
                    playSfx('error');
                    setBatikMsg({ ok: false, text: 'Motif ini belum sesuai dengan filosofi pesanan klien. Coba pilih motif lain!' });
                  }
                }}
                className="p-3 rounded-xl border border-slate-300 hover:border-[#1554B8] bg-white text-left space-y-2 cursor-pointer transition-all hover:shadow-xs"
              >
                <div className={`h-16 rounded-lg bg-gradient-to-br ${opt.color} flex items-center justify-center text-white font-black text-xs`}>
                  MOTIF BATIK
                </div>
                <p className="font-extrabold text-[#0B1741]">{opt.label}</p>
              </button>
            ))}
          </div>

          {batikMsg && (
            <div className={`p-3.5 rounded-xl border font-bold flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${batikMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              <span>{batikMsg.text}</span>
              {batikMsg.ok && (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setBatikIdx((i) => (i + 1) % BATIK_ORDERS.length);
                    setBatikMsg(null);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#081236] text-white font-extrabold shrink-0"
                >
                  Pesanan Berikutnya →
                </button>
              )}
            </div>
          )}
        </section>
      )}

      {tab === 'unggah' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-[#1554B8]" />
            <span>Tebak Unggah-Ungguh &amp; Filosofi Jawa–Sunda</span>
          </h2>

          <p className="text-sm font-bold text-[#0B1741] bg-slate-50 p-4 rounded-xl border border-slate-200">
            Ketika berjalan melewati orang yang lebih tua di lingkungan masyarakat Jawa atau Sunda, ungkapan sopan santun yang biasa diucapkan sambil sedikit menunduk adalah...
          </p>

          <div className="space-y-2">
            {[
              '“Nuwun sewu / Punten” sebagai bentuk rasa hormat dan permisi',
              'Langsung berlari melewati tanpa menyapa sama sekali',
              'Berteriak dari jauh agar semua orang minggir',
            ].map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setU1(idx);
                  if (idx === 0) {
                    playSfx('success');
                    onAnySuccess();
                    setUnggahMsg({ ok: true, text: 'Tepat! "Nuwun sewu" (Jawa) dan "Punten" (Sunda) mencerminkan tata krama unggah-ungguh Nusantara.' });
                  } else {
                    playSfx('error');
                    setUnggahMsg({ ok: false, text: 'Kurang tepat. Budaya Nusantara menjunjung tinggi kesantunan kepada yang lebih tua.' });
                  }
                }}
                className={`w-full text-left p-3 rounded-xl border font-bold cursor-pointer ${
                  u1 === idx ? (idx === 0 ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-rose-600 text-white border-rose-600') : 'bg-white border-slate-300 text-[#0B1741]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {unggahMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${unggahMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {unggahMsg.text}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
