'use client';

import React, { useState } from 'react';
import { Wind, Home, BookOpen } from 'lucide-react';
import { playSfx } from '@/lib/soundEngine';

const SULAWESI_STEPS = [
  {
    title: 'Babak 1 • Kearifan Tana Toraja',
    prompt: 'Upacara penghormatan terakhir bagi leluhur di Tana Toraja yang mempererat solidaritas keluarga besar disebut...',
    options: ['Rambu Solo’', 'Subak', 'Ngaben', 'Tabuik'],
    correctIndex: 0,
    explanation: 'Tepat! Rambu Solo’ adalah upacara adat penghormatan leluhur masyarakat Toraja.',
  },
  {
    title: 'Babak 2 • Epos Sastra Dunia',
    prompt: 'Karya sastra epik dari Sulawesi Selatan beraksara Lontara yang tercatat sebagai salah satu naskah terpanjang di dunia adalah...',
    options: ['Sureq La Galigo', 'Kakawin Sutasoma', 'Hikayat Sri Rama', 'Babad Tanah Jawi'],
    correctIndex: 0,
    explanation: 'Benar! Sureq La Galigo merupakan warisan sastra agung Bugis-Makassar.',
  },
];

export default function SulawesiGames({ onAnySuccess }: { onAnySuccess: () => void }) {
  const [tab, setTab] = useState<'toraja' | 'pinisi' | 'tongkonan'>('toraja');

  // Game 1: Toraja & La Galigo
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [torajaMsg, setTorajaMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Game 2: Simulator Layar Perahu Pinisi (Angin muson datang dari 45°, sudut layar ideal 40°–50°)
  const [sailAngle, setSailAngle] = useState(15);
  const [pinisiMsg, setPinisiMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const speedKnot = Math.max(2, Math.round(18 - Math.abs(45 - sailAngle) * 0.35));

  // Game 3: Struktur Tongkonan
  const [tTop, setTTop] = useState('');
  const [tMid, setTMid] = useState('');
  const [tBot, setTBot] = useState('');
  const [tongMsg, setTongMsg] = useState<{ ok: boolean; text: string } | null>(null);

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white border border-slate-300 p-1.5 shadow-2xs grid grid-cols-3 gap-1.5">
        {[
          { id: 'toraja', label: '1. Toraja & La Galigo' },
          { id: 'pinisi', label: '2. Layar Pinisi' },
          { id: 'tongkonan', label: '3. Struktur Tongkonan' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              playSfx('tab');
              setTab(item.id as 'toraja' | 'pinisi' | 'tongkonan');
            }}
            className={`py-2 px-2 rounded-lg text-[11px] sm:text-xs font-extrabold transition-all cursor-pointer ${
              tab === item.id ? 'bg-[#081236] text-white shadow-xs' : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/80'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'toraja' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#1554B8]" />
              <span>{SULAWESI_STEPS[step].title}</span>
            </h2>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 font-extrabold border border-slate-200">
              Babak {step + 1}/{SULAWESI_STEPS.length}
            </span>
          </div>
          <p className="text-sm font-bold text-[#0B1741] bg-slate-50 p-4 rounded-xl border border-slate-200">
            {SULAWESI_STEPS[step].prompt}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {SULAWESI_STEPS[step].options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setChoice(idx);
                  if (idx === SULAWESI_STEPS[step].correctIndex) {
                    playSfx('success');
                    onAnySuccess();
                    setTorajaMsg({ ok: true, text: SULAWESI_STEPS[step].explanation });
                  } else {
                    playSfx('error');
                    setTorajaMsg({ ok: false, text: 'Belum tepat, coba pilihan lain!' });
                  }
                }}
                className={`p-3 rounded-xl border text-left font-bold cursor-pointer ${
                  choice === idx
                    ? idx === SULAWESI_STEPS[step].correctIndex
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white border-slate-300 text-[#0B1741]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {torajaMsg && (
            <div className={`p-3.5 rounded-xl border font-bold flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${torajaMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              <span>{torajaMsg.text}</span>
              {torajaMsg.ok && step === 0 && (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setStep(1);
                    setChoice(null);
                    setTorajaMsg(null);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#081236] text-white font-extrabold shrink-0"
                >
                  Lanjut Babak 2 →
                </button>
              )}
            </div>
          )}
        </section>
      )}

      {tab === 'pinisi' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
                <Wind className="w-4 h-4 text-[#1554B8]" />
                <span>Simulator Layar Perahu Pinisi</span>
              </h2>
              <p className="text-slate-600">
                Angin Muson bertiup dari sudut <strong>45°</strong>. Putar sudut layar Pinisi agar kecepatan kapal mencapai minimal <strong>16 knot</strong>!
              </p>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-sky-50 text-[#1554B8] border border-sky-200 font-extrabold shrink-0">
              Kecepatan: {speedKnot} Knot
            </span>
          </div>

          <div className="bg-[#081236] rounded-xl p-5 text-white flex flex-col items-center space-y-3">
            <svg viewBox="0 0 300 130" className="w-full max-w-sm">
              <line x1="20" y1="108" x2="280" y2="108" stroke="#38BDF8" strokeWidth="3" strokeDasharray="6 4" />
              {/* Lambung Pinisi */}
              <path d="M85,95 L215,95 L195,112 L105,112 Z" fill="#B45309" stroke="#FDE68A" strokeWidth="2" />
              {/* Tiang & Layar Berputar */}
              <line x1="150" y1="95" x2="150" y2="20" stroke="#F8FAFC" strokeWidth="3" />
              <g style={{ transformOrigin: '150px 60px', transform: `skewX(${(sailAngle - 45) * 0.4}deg)`, transition: 'transform 200ms ease' }}>
                <polygon points="150,24 208,82 150,86" fill={speedKnot >= 16 ? '#34D399' : '#38BDF8'} opacity="0.9" />
                <polygon points="146,32 104,82 146,86" fill="#E0F2FE" opacity="0.85" />
              </g>
            </svg>
            <div className="w-full max-w-sm space-y-1">
              <div className="flex justify-between font-bold text-sky-200">
                <span>Sudut Layar: {sailAngle}°</span>
                <span>Target Angin: 40° – 50°</span>
              </div>
              <input
                type="range"
                min={0}
                max={90}
                value={sailAngle}
                onChange={(e) => setSailAngle(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (speedKnot >= 16) {
                playSfx('success');
                onAnySuccess();
                setPinisiMsg({ ok: true, text: `Pinisi melesat ${speedKnot} knot! Layar menangkap angin muson dengan sempurna.` });
              } else {
                playSfx('error');
                setPinisiMsg({ ok: false, text: `Kecepatan masih ${speedKnot} knot. Arahkan sudut layar mendekati 45°!` });
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
          >
            Uji Pelayaran Pinisi
          </button>

          {pinisiMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${pinisiMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {pinisiMsg.text}
            </div>
          )}
        </section>
      )}

      {tab === 'tongkonan' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
            <Home className="w-4 h-4 text-[#1554B8]" />
            <span>Kenali 3 Bagian Rumah Adat Tongkonan</span>
          </h2>

          <div className="space-y-3">
            {[
              { label: '1. Bentuk Atap Melengkung Tongkonan Menyerupai...', val: tTop, set: setTTop, opts: ['Perahu Leluhur', 'Kubah Masjid', 'Piramida'] },
              { label: '2. Fungsi Utama Ruang Tengah (Kale Banua)', val: tMid, set: setTMid, opts: ['Musyawarah & Hunian Keluarga', 'Garasi Kendaraan', 'Pasar Umum'] },
              { label: '3. Lumbung Padi di Depan Tongkonan Disebut...', val: tBot, set: setTBot, opts: ['Alang', 'Joglo', 'Subak'] },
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
              if (tTop === 'Perahu Leluhur' && tMid === 'Musyawarah & Hunian Keluarga' && tBot === 'Alang') {
                playSfx('success');
                onAnySuccess();
                setTongMsg({ ok: true, text: 'Tepat! Atap perahu, ruang musyawarah keluarga, dan lumbung Alang adalah ciri khas Tongkonan.' });
              } else {
                playSfx('error');
                setTongMsg({ ok: false, text: 'Masih ada jawaban yang kurang pas. Periksa kembali ketiga bagian Tongkonan!' });
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
          >
            Verifikasi Arsitektur Tongkonan
          </button>

          {tongMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${tongMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {tongMsg.text}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
