'use client';

import React, { useState } from 'react';
import { Fish, Flame, Sparkles, RotateCcw } from 'lucide-react';
import { playSfx } from '@/lib/soundEngine';

const BAKAR_BATU_STEPS = [
  { id: 'b3', label: 'Melapisi lubang dengan daun pisang & menata umbi/sayur' },
  { id: 'b1', label: 'Menggali lubang tanah & mengumpulkan kayu bakar' },
  { id: 'b4', label: 'Menutup lubang dengan batu panas lalu menyantap bersama' },
  { id: 'b2', label: 'Membakar batu kali di atas tumpukan kayu hingga membara' },
];
const BAKAR_ORDER = ['b1', 'b2', 'b3', 'b4'];

export default function MalukuPapuaGames({ onAnySuccess }: { onAnySuccess: () => void }) {
  const [tab, setTab] = useState<'sasi' | 'bakarbatu' | 'rempah'>('sasi');

  // Game 1: Sasi 3 Musim
  const [season, setSeason] = useState(1);
  const [fish, setFish] = useState(60);
  const [food, setFood] = useState(50);
  const [logs, setLogs] = useState<string[]>([]);
  const [sasiMsg, setSasiMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Game 2: Bakar Batu
  const [bbSlots, setBbSlots] = useState<string[]>([]);
  const [bbMsg, setBbMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Game 3: Rempah & Keragaman
  const [m1, setM1] = useState('');
  const [m2, setM2] = useState('');
  const [m3, setM3] = useState('');
  const [rempahMsg, setRempahMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSasiAction = (closeSasi: boolean) => {
    playSfx('click');
    const nextFish = closeSasi ? Math.min(100, fish + 25) : Math.max(0, fish - 15);
    const nextFood = closeSasi ? Math.max(0, food - 10) : Math.min(100, food + 25);
    setFish(nextFish);
    setFood(nextFood);
    setLogs((l) => [
      ...l,
      `Musim ${season}: ${closeSasi ? 'Tutup Sasi (Ikan +25%, Pangan -10%)' : 'Buka Sasi (Ikan -15%, Pangan +25%)'}`,
    ]);
    if (season === 3) {
      if (nextFish >= 60 && nextFood >= 60) {
        playSfx('success');
        onAnySuccess();
        setSasiMsg({ ok: true, text: 'Berhasil! Laut tetap lestari dan kebutuhan pangan warga Maluku–Papua terpenuhi.' });
      } else {
        playSfx('error');
        setSasiMsg({ ok: false, text: `Keseimbangan belum tercapai (Ikan ${nextFish}%, Pangan ${nextFood}%). Klik Reset dan coba kombinasi lain!` });
      }
    } else {
      setSeason((s) => s + 1);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white border border-slate-300 p-1.5 shadow-2xs grid grid-cols-3 gap-1.5">
        {[
          { id: 'sasi', label: '1. Konservasi Sasi' },
          { id: 'bakarbatu', label: '2. Bakar Batu' },
          { id: 'rempah', label: '3. Rempah & Budaya' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              playSfx('tab');
              setTab(item.id as 'sasi' | 'bakarbatu' | 'rempah');
            }}
            className={`py-2 px-2 rounded-lg text-[11px] sm:text-xs font-extrabold transition-all cursor-pointer ${
              tab === item.id ? 'bg-[#081236] text-white shadow-xs' : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/80'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'sasi' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
                <Fish className="w-4 h-4 text-emerald-600" />
                <span>Simulator Konservasi Sasi Laut (3 Musim)</span>
              </h2>
              <p className="text-slate-600">
                Jaga agar di akhir Musim 3, <strong>Stok Ikan</strong> dan <strong>Pangan Warga</strong> keduanya minimal <strong>60%</strong>!
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setSeason(1);
                setFish(60);
                setFood(50);
                setLogs([]);
                setSasiMsg(null);
              }}
              className="text-xs font-bold text-slate-500 hover:text-[#0B1741] inline-flex items-center gap-1 shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#081236] p-4 rounded-xl text-white">
            <div className="space-y-1.5">
              <div className="flex justify-between font-extrabold">
                <span>🐟 Stok Ikan &amp; Terumbu</span>
                <span className="text-emerald-400">{fish}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-[#11225E] overflow-hidden">
                <div className="h-full bg-emerald-500 transition-all" style={{ width: `${fish}%` }} />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between font-extrabold">
                <span>🍲 Cadangan Pangan Warga</span>
                <span className="text-amber-300">{food}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-[#11225E] overflow-hidden">
                <div className="h-full bg-amber-400 transition-all" style={{ width: `${food}%` }} />
              </div>
            </div>
          </div>

          {!sasiMsg && season <= 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleSasiAction(true)}
                className="p-3.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-left cursor-pointer"
              >
                <p className="font-extrabold text-emerald-900">🛡️ Musim {season}: Tutup Sasi</p>
                <p className="text-[11px] text-emerald-800 mt-0.5">Konservasi laut: Ikan +25%, Pangan -10%</p>
              </button>
              <button
                type="button"
                onClick={() => handleSasiAction(false)}
                className="p-3.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-left cursor-pointer"
              >
                <p className="font-extrabold text-amber-900">🎣 Musim {season}: Buka Sasi</p>
                <p className="text-[11px] text-amber-800 mt-0.5">Panen terkendali: Pangan +25%, Ikan -15%</p>
              </button>
            </div>
          )}

          {logs.length > 0 && (
            <ul className="text-[11px] text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
              {logs.map((l, i) => (
                <li key={i}>• {l}</li>
              ))}
            </ul>
          )}

          {sasiMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${sasiMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {sasiMsg.text}
            </div>
          )}
        </section>
      )}

      {tab === 'bakarbatu' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>Simulasi Tradisi Bakar Batu (Barapen) Papua</span>
              </h2>
              <p className="text-slate-600">Susun 4 tahapan memasak bersama tradisi Bakar Batu dari awal sampai akhir:</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setBbSlots([]);
                setBbMsg(null);
              }}
              className="text-xs font-bold text-slate-500 hover:text-[#0B1741]"
            >
              Reset
            </button>
          </div>

          <div className="space-y-2">
            {[0, 1, 2, 3].map((idx) => {
              const item = BAKAR_BATU_STEPS.find((s) => s.id === bbSlots[idx]);
              return (
                <div key={idx} className={`p-3 rounded-xl border font-bold ${item ? 'bg-[#EBF3FF] border-[#1554B8] text-[#0B1741]' : 'bg-slate-50 border-dashed border-slate-300 text-slate-400'}`}>
                  <span className="text-[10px] uppercase text-[#1554B8] mr-2">Tahap {idx + 1}</span>
                  {item ? item.label : 'Pilih langkah di bawah...'}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {BAKAR_BATU_STEPS.map((st) => {
              const used = bbSlots.includes(st.id);
              return (
                <button
                  key={st.id}
                  type="button"
                  disabled={used}
                  onClick={() => {
                    playSfx('click');
                    setBbSlots((p) => [...p, st.id]);
                    setBbMsg(null);
                  }}
                  className={`p-3 rounded-xl border text-left font-bold cursor-pointer ${used ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed' : 'bg-white border-slate-300 text-[#0B1741] hover:border-[#1554B8]'}`}
                >
                  {st.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={bbSlots.length < 4}
            onClick={() => {
              if (BAKAR_ORDER.every((id, i) => bbSlots[i] === id)) {
                playSfx('success');
                onAnySuccess();
                setBbMsg({ ok: true, text: 'Runtut! Tradisi Bakar Batu (Barapen) melambangkan syukur, persaudaraan, dan perdamaian masyarakat Papua.' });
              } else {
                playSfx('error');
                setBbMsg({ ok: false, text: 'Urutan tahapan belum runtut. Mulai dari menggali lubang → membakar batu → melapisi daun → menutup & menyantap!' });
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-extrabold"
          >
            Periksa Urutan Bakar Batu
          </button>

          {bbMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${bbMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {bbMsg.text}
            </div>
          )}
        </section>
      )}

      {tab === 'rempah' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Rempah Kepulauan Maluku &amp; Budaya Papua</span>
          </h2>

          <div className="space-y-3">
            {[
              { label: '1. Rempah asli Kepulauan Maluku yang dijuluki emas jalur rempah dunia', val: m1, set: setM1, opts: ['Pala & Cengkih', 'Gandum', 'Kurma'] },
              { label: '2. Alat musik pukul khas Maluku dan Papua', val: m2, set: setM2, opts: ['Tifa', 'Gamelan', 'Angklung'] },
              { label: '3. Rumah adat beratap jerami bundar di pegunungan Papua', val: m3, set: setM3, opts: ['Honai', 'Rumah Gadang', 'Joglo'] },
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
                      className={`py-2 px-2 rounded-lg font-bold border cursor-pointer ${q.val === opt ? 'bg-[#081236] text-white border-[#081236]' : 'bg-white text-slate-700 border-slate-200'}`}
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
              if (m1 === 'Pala & Cengkih' && m2 === 'Tifa' && m3 === 'Honai') {
                playSfx('success');
                onAnySuccess();
                setRempahMsg({ ok: true, text: 'Tepat semua! Maluku adalah Kepulauan Rempah dunia dan Papua kaya budaya Tifa, Honai, serta ratusan bahasa daerah.' });
              } else {
                playSfx('error');
                setRempahMsg({ ok: false, text: 'Masih ada jawaban yang kurang pas. Periksa kembali ketiga pertanyaan!' });
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
          >
            Verifikasi Budaya Maluku &amp; Papua
          </button>

          {rempahMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${rempahMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {rempahMsg.text}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
