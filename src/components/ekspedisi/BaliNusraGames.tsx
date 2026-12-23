'use client';

import React, { useState } from 'react';
import { Droplets, Music, HeartHandshake } from 'lucide-react';
import { isSoundMuted, playSfx } from '@/lib/soundEngine';

const SASANDO_NOTES = [
  { id: 'do', label: 'Do', freq: 261.63 },
  { id: 're', label: 'Re', freq: 293.66 },
  { id: 'mi', label: 'Mi', freq: 329.63 },
  { id: 'sol', label: 'Sol', freq: 392.0 },
  { id: 'la', label: 'La', freq: 440.0 },
];
const TARGET_MELODY = ['do', 'mi', 'sol', 'mi'];

function playPluckNote(freq: number) {
  if (typeof window === 'undefined' || isSoundMuted()) return;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(0.16, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.46);
}

export default function BaliNusraGames({ onAnySuccess }: { onAnySuccess: () => void }) {
  const [tab, setTab] = useState<'subak' | 'sasando' | 'trihita'>('subak');

  // Game 1: Subak
  const [hulu, setHulu] = useState(50);
  const [tengah, setTengah] = useState(30);
  const [hilir, setHilir] = useState(10);
  const [subakMsg, setSubakMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const totalFlow = hulu + tengah + hilir;

  // Game 2: Sasando NTT
  const [playedNotes, setPlayedNotes] = useState<string[]>([]);
  const [sasandoMsg, setSasandoMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Game 3: Tri Hita Karana
  const [th1, setTh1] = useState('');
  const [th2, setTh2] = useState('');
  const [th3, setTh3] = useState('');
  const [thMsg, setThMsg] = useState<{ ok: boolean; text: string } | null>(null);

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white border border-slate-300 p-1.5 shadow-2xs grid grid-cols-3 gap-1.5">
        {[
          { id: 'subak', label: '1. Irigasi Subak' },
          { id: 'sasando', label: '2. Dawai Sasando' },
          { id: 'trihita', label: '3. Tri Hita Karana' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              playSfx('tab');
              setTab(item.id as 'subak' | 'sasando' | 'trihita');
            }}
            className={`py-2 px-2 rounded-lg text-[11px] sm:text-xs font-extrabold transition-all cursor-pointer ${
              tab === item.id ? 'bg-[#081236] text-white shadow-xs' : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/80'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'subak' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-sky-600" />
                <span>Simulator Pintu Air Irigasi Subak</span>
              </h2>
              <p className="text-slate-600">
                Total debit sungai <strong>90 L/detik</strong>. Atur 3 pintu air agar sawah Hulu, Tengah, dan Hilir masing-masing mendapat <strong>25–35 L/detik</strong>.
              </p>
            </div>
            <span className={`px-3 py-1.5 rounded-lg font-extrabold border shrink-0 ${totalFlow <= 90 ? 'bg-sky-50 text-[#1554B8] border-sky-200' : 'bg-rose-50 text-rose-700 border-rose-200'}`}>
              Terpakai: {totalFlow} / 90 L/dtk
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#081236] p-4 rounded-xl text-white">
            {[
              { name: 'Petak Hulu', flow: hulu, set: setHulu },
              { name: 'Petak Tengah', flow: tengah, set: setTengah },
              { name: 'Petak Hilir', flow: hilir, set: setHilir },
            ].map((p) => {
              const ok = p.flow >= 25 && p.flow <= 35;
              return (
                <div key={p.name} className="p-3.5 rounded-xl bg-[#11225E] border border-[#223C94] space-y-2">
                  <div className="flex justify-between font-extrabold">
                    <span>{p.name}</span>
                    <span className="text-sky-300">{p.flow} L/dtk</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#081236] overflow-hidden">
                    <div className={`h-full ${ok ? 'bg-emerald-500' : p.flow < 25 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${Math.min(100, (p.flow / 60) * 100)}%` }} />
                  </div>
                  <input type="range" min={0} max={60} step={5} value={p.flow} onChange={(e) => p.set(Number(e.target.value))} className="w-full accent-sky-400 cursor-pointer" />
                  <p className={`text-[11px] font-bold ${ok ? 'text-emerald-400' : 'text-amber-300'}`}>
                    {ok ? 'Subur & Adil' : p.flow < 25 ? 'Kekeringan' : 'Berlebih'}
                  </p>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              if (hulu >= 25 && hulu <= 35 && tengah >= 25 && tengah <= 35 && hilir >= 25 && hilir <= 35 && totalFlow <= 90) {
                playSfx('success');
                onAnySuccess();
                setSubakMsg({ ok: true, text: 'Harmonis! Seluruh sawah Subak terairi merata sesuai Tri Hita Karana.' });
              } else {
                playSfx('error');
                setSubakMsg({ ok: false, text: 'Atur masing-masing petak di kisaran 25–35 L/detik (total maks 90 L/detik).' });
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
          >
            Alirkan Air Subak
          </button>

          {subakMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${subakMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {subakMsg.text}
            </div>
          )}
        </section>
      )}

      {tab === 'sasando' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
                <Music className="w-4 h-4 text-[#1554B8]" />
                <span>Penala Dawai Sasando (Pulau Rote, NTT)</span>
              </h2>
              <p className="text-slate-600">
                Petik dawai Sasando sesuai pola melodi: <strong>Do – Mi – Sol – Mi</strong>!
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setPlayedNotes([]);
                setSasandoMsg(null);
              }}
              className="text-xs font-bold text-slate-500 hover:text-[#0B1741]"
            >
              Reset
            </button>
          </div>

          <div className="bg-[#081236] p-4 rounded-xl text-white space-y-3">
            <div className="flex justify-center gap-2">
              {TARGET_MELODY.map((n, i) => (
                <span
                  key={i}
                  className={`px-3 py-1 rounded-lg font-extrabold text-xs border ${
                    playedNotes[i] === n
                      ? 'bg-emerald-500 border-emerald-300 text-white'
                      : 'bg-[#11225E] border-[#223C94] text-sky-200'
                  }`}
                >
                  {n.toUpperCase()}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-5 gap-2">
              {SASANDO_NOTES.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => {
                    playPluckNote(note.freq);
                    const next = [...playedNotes, note.id].slice(0, 4);
                    setPlayedNotes(next);
                    if (next.length === 4) {
                      if (TARGET_MELODY.every((t, idx) => next[idx] === t)) {
                        playSfx('success');
                        onAnySuccess();
                        setSasandoMsg({ ok: true, text: 'Merdu! Kamu berhasil memainkan melodi dawai daun lontar Sasando NTT.' });
                      } else {
                        playSfx('error');
                        setSasandoMsg({ ok: false, text: 'Urutan nada belum tepat (Do – Mi – Sol – Mi). Klik Reset dan coba petik ulang!' });
                      }
                    }
                  }}
                  className="py-5 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-[#081236] font-black text-sm shadow transition-transform cursor-pointer"
                >
                  {note.label}
                </button>
              ))}
            </div>
          </div>

          {sasandoMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${sasandoMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {sasandoMsg.text}
            </div>
          )}
        </section>
      )}

      {tab === 'trihita' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
            <HeartHandshake className="w-4 h-4 text-[#1554B8]" />
            <span>Peta 3 Pilar Tri Hita Karana</span>
          </h2>
          <div className="space-y-3">
            {[
              { label: '1. Hubungan harmonis manusia dengan Tuhan Yang Maha Esa', val: th1, set: setTh1, opts: ['Parahyangan', 'Pawongan', 'Palemahan'] },
              { label: '2. Hubungan harmonis antar sesama manusia (gotong royong)', val: th2, set: setTh2, opts: ['Parahyangan', 'Pawongan', 'Palemahan'] },
              { label: '3. Hubungan harmonis manusia dengan alam & lingkungan', val: th3, set: setTh3, opts: ['Parahyangan', 'Pawongan', 'Palemahan'] },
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
                      className={`py-2 px-2 rounded-lg font-bold border cursor-pointer ${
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
              if (th1 === 'Parahyangan' && th2 === 'Pawongan' && th3 === 'Palemahan') {
                playSfx('success');
                onAnySuccess();
                setThMsg({ ok: true, text: 'Sempurna! Parahyangan, Pawongan, dan Palemahan adalah tiga pilar keseimbangan hidup Tri Hita Karana.' });
              } else {
                playSfx('error');
                setThMsg({ ok: false, text: 'Masih ada pilar yang tertukar. Periksa kembali ketiga maknanya!' });
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
          >
            Verifikasi Tri Hita Karana
          </button>

          {thMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${thMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {thMsg.text}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
