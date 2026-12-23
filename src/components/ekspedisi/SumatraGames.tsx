'use client';

import React, { useState } from 'react';
import { RotateCcw, Ship, ScrollText, Sparkles } from 'lucide-react';
import { playSfx } from '@/lib/soundEngine';

const PANTUN_POOL = [
  { id: 'p3', text: 'Warisan leluhur harus dikenang', rhyme: 'A' },
  { id: 'p1', text: 'Berlayar perahu ke pulau seberang', rhyme: 'A' },
  { id: 'p4', text: 'Jaga bersama setiap hari', rhyme: 'B' },
  { id: 'p2', text: 'Membawa rempah wangi berseri', rhyme: 'B' },
];
const PANTUN_ORDER = ['p1', 'p2', 'p3', 'p4'];

export default function SumatraGames({ onAnySuccess }: { onAnySuccess: () => void }) {
  const [tab, setTab] = useState<'pantun' | 'rempah' | 'warisan'>('pantun');

  // Game 1: Pantun
  const [slots, setSlots] = useState<string[]>([]);
  const [pantunMsg, setPantunMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Game 2: Kapal Rempah Sriwijaya (Max kapasitas 100 kg; target: Lada >= 30, Cengkih >= 25, Kamper >= 20, total <= 100)
  const [lada, setLada] = useState(20);
  const [cengkih, setCengkih] = useState(15);
  const [kamper, setKamper] = useState(15);
  const [shipMsg, setShipMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Game 3: Cocokkan Warisan Sumatra
  const [w1, setW1] = useState('');
  const [w2, setW2] = useState('');
  const [w3, setW3] = useState('');
  const [w4, setW4] = useState('');
  const [warisanMsg, setWarisanMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const totalCargo = lada + cengkih + kamper;

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white border border-slate-300 p-1.5 shadow-2xs grid grid-cols-3 gap-1.5">
        {[
          { id: 'pantun', label: '1. Bengkel Pantun' },
          { id: 'rempah', label: '2. Kapal Rempah' },
          { id: 'warisan', label: '3. Warisan Sumatra' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              playSfx('tab');
              setTab(item.id as 'pantun' | 'rempah' | 'warisan');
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

      {/* GAME 1: BENGKEL PANTUN */}
      {tab === 'pantun' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
                <ScrollText className="w-4 h-4 text-[#1554B8]" />
                <span>Bengkel Pantun Melayu</span>
              </h2>
              <p className="text-xs text-slate-600">
                Susun 4 baris pantun (2 Sampiran + 2 Isi) membentuk rima berselang <strong>a-b-a-b</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setSlots([]);
                setPantunMsg(null);
              }}
              className="text-xs font-bold text-slate-500 hover:text-[#0B1741] inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>

          <div className="space-y-2">
            {[0, 1, 2, 3].map((idx) => {
              const item = PANTUN_POOL.find((p) => p.id === slots[idx]);
              return (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-2 text-xs ${
                    item
                      ? 'bg-[#EBF3FF] border-[#1554B8] text-[#0B1741] font-bold'
                      : 'bg-slate-50 border-dashed border-slate-300 text-slate-400'
                  }`}
                >
                  <span>
                    <strong className="text-[10px] uppercase mr-2 text-[#1554B8]">
                      Baris {idx + 1} • {idx < 2 ? 'Sampiran' : 'Isi'}
                    </strong>
                    {item ? item.text : 'Klik potongan baris di bawah...'}
                  </span>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600 shrink-0">
                    {idx % 2 === 0 ? 'Rima A (-ang)' : 'Rima B (-i)'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PANTUN_POOL.map((line) => {
              const used = slots.includes(line.id);
              return (
                <button
                  key={line.id}
                  type="button"
                  disabled={used}
                  onClick={() => {
                    playSfx('click');
                    setSlots((p) => [...p, line.id]);
                    setPantunMsg(null);
                  }}
                  className={`p-3 rounded-xl border text-left text-xs font-bold cursor-pointer ${
                    used
                      ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                      : 'bg-white border-slate-300 text-[#0B1741] hover:border-[#1554B8]'
                  }`}
                >
                  {line.text}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={slots.length < 4}
            onClick={() => {
              if (PANTUN_ORDER.every((id, i) => slots[i] === id)) {
                playSfx('success');
                onAnySuccess();
                setPantunMsg({ ok: true, text: 'Sempurna! Pantun Melayu tersusun runtut dengan rima a-b-a-b.' });
              } else {
                playSfx('error');
                setPantunMsg({ ok: false, text: 'Urutan sampiran/isi atau rima belum tepat. Klik Reset untuk mencoba lagi!' });
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white text-xs font-extrabold"
          >
            Periksa Susunan Pantun
          </button>

          {pantunMsg && (
            <div className={`p-3.5 rounded-xl border text-xs font-bold ${pantunMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {pantunMsg.text}
            </div>
          )}
        </section>
      )}

      {/* GAME 2: SIMULATOR KAPAL REMPAH SRIWIJAYA */}
      {tab === 'rempah' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
                <Ship className="w-4 h-4 text-[#1554B8]" />
                <span>Simulator Kapal Rempah Selat Malaka</span>
              </h2>
              <p className="text-slate-600">
                Isi muatan kapal dagang Sriwijaya (kapasitas maks <strong>100 kg</strong>) agar memenuhi pesanan: <strong>Lada ≥ 35 kg</strong>, <strong>Cengkih ≥ 25 kg</strong>, dan <strong>Kapur Barus/Kamper ≥ 20 kg</strong>.
              </p>
            </div>
            <span className={`px-3 py-1.5 rounded-lg font-extrabold border shrink-0 ${totalCargo <= 100 ? 'bg-sky-50 text-[#1554B8] border-sky-200' : 'bg-rose-50 text-rose-700 border-rose-200'}`}>
              Muatan: {totalCargo} / 100 kg
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#081236] p-4 rounded-xl text-white">
            {[
              { name: 'Lada Hitam (Min 35 kg)', val: lada, set: setLada, min: 35 },
              { name: 'Cengkih (Min 25 kg)', val: cengkih, set: setCengkih, min: 25 },
              { name: 'Kapur Barus (Min 20 kg)', val: kamper, set: setKamper, min: 20 },
            ].map((c) => (
              <div key={c.name} className="p-3.5 rounded-xl bg-[#11225E] border border-[#223C94] space-y-2">
                <div className="flex justify-between font-extrabold">
                  <span>{c.name.split(' (')[0]}</span>
                  <span className="text-amber-300">{c.val} kg</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={60}
                  step={5}
                  value={c.val}
                  onChange={(e) => c.set(Number(e.target.value))}
                  className="w-full accent-sky-400 cursor-pointer"
                />
                <p className={`text-[11px] font-bold ${c.val >= c.min ? 'text-emerald-400' : 'text-slate-300'}`}>
                  {c.val >= c.min ? 'Pesanan terpenuhi' : `Kurang ${c.min - c.val} kg`}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              if (totalCargo <= 100 && lada >= 35 && cengkih >= 25 && kamper >= 20) {
                playSfx('success');
                onAnySuccess();
                setShipMsg({
                  ok: true,
                  text: `Kapal Sriwijaya siap berlayar! Muatan ${totalCargo} kg aman dan seluruh pesanan rempah terpenuhi.`,
                });
              } else {
                playSfx('error');
                setShipMsg({
                  ok: false,
                  text: totalCargo > 100
                    ? `Muatan ${totalCargo} kg melebihi batas kapal (100 kg), kapal bisa karam!`
                    : 'Pastikan Lada ≥ 35 kg, Cengkih ≥ 25 kg, dan Kapur Barus ≥ 20 kg!',
                });
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
          >
            Berangkatkan Kapal Rempah
          </button>

          {shipMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${shipMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {shipMsg.text}
            </div>
          )}
        </section>
      )}

      {/* GAME 3: COCOKKAN WARISAN SUMATRA */}
      {tab === 'warisan' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Cocokkan 4 Identitas Budaya Sumatra</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: '1. Senjata Tradisional Aceh', val: w1, set: setW1, opts: ['Rencong', 'Kujang', 'Mandau'] },
              { label: '2. Alat Musik Pukul Minangkabau', val: w2, set: setW2, opts: ['Talempong', 'Angklung', 'Sasando'] },
              { label: '3. Rumah Adat Atap Bagonjong', val: w3, set: setW3, opts: ['Rumah Gadang', 'Tongkonan', 'Honai'] },
              { label: '4. Tari Seribu Tangan dari Aceh', val: w4, set: setW4, opts: ['Tari Saman', 'Tari Kecak', 'Tari Jaipong'] },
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
              if (w1 === 'Rencong' && w2 === 'Talempong' && w3 === 'Rumah Gadang' && w4 === 'Tari Saman') {
                playSfx('success');
                onAnySuccess();
                setWarisanMsg({ ok: true, text: 'Tepat semua! Kamu mengenal warisan budaya Aceh hingga Minangkabau dengan sangat baik.' });
              } else {
                playSfx('error');
                setWarisanMsg({ ok: false, text: 'Masih ada pasangan yang kurang tepat. Periksa kembali keempat identitas Sumatra di atas!' });
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
          >
            Verifikasi Warisan Sumatra
          </button>

          {warisanMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${warisanMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {warisanMsg.text}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
