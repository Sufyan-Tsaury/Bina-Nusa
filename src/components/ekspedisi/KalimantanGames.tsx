'use client';

import React, { useState } from 'react';
import { Search, ShoppingBag, Trees } from 'lucide-react';
import { playSfx } from '@/lib/soundEngine';

const YUPA_CARDS = [
  { id: 'k1', claim: 'Tujuh Prasasti Yupa di Kutai ditulis dengan aksara Pallawa dan bahasa Sanskerta pada abad ke-4 M.', isFact: true },
  { id: 'k2', claim: 'Kerajaan Kutai Martadipura dipimpin oleh Raja Mulawarman yang dermawan.', isFact: true },
  { id: 'k3', claim: 'Rumah panjang khas suku Dayak di Kalimantan bernama Honai dan beratap jerami bundar.', isFact: false },
  { id: 'k4', claim: 'Sungai Mahakam dan pasar terapung menjadi urat nadi budaya masyarakat Kalimantan.', isFact: true },
];

export default function KalimantanGames({ onAnySuccess }: { onAnySuccess: () => void }) {
  const [tab, setTab] = useState<'yupa' | 'pasar' | 'hutan'>('yupa');

  // Game 1: Yupa
  const [kalAns, setKalAns] = useState<Record<string, boolean>>({});
  const [yupaMsg, setYupaMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Game 2: Pasar Terapung (Anggaran Rp50.000: beli minimal 3 jenis produk lokal tanpa melebihi Rp50.000)
  const [cart, setCart] = useState<string[]>([]);
  const [pasarMsg, setPasarMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const marketItems = [
    { id: 'patin', name: 'Ikan Patin Segar', price: 18000 },
    { id: 'rotan', name: 'Anyaman Tas Rotan', price: 20000 },
    { id: 'jeruk', name: 'Jeruk Banjar (1 kg)', price: 12000 },
    { id: 'mandau-mini', name: 'Suvenir Perisai Mini', price: 32000 },
  ];
  const totalSpend = cart.reduce((sum, id) => sum + (marketItems.find((m) => m.id === id)?.price ?? 0), 0);

  // Game 3: Penjaga Hutan Borneo
  const [ecoPicks, setEcoPicks] = useState<string[]>([]);
  const [ecoMsg, setEcoMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const ecoActions = [
    { id: 'e1', label: 'Menanam kembali pohon hutan (reboisasi)', good: true },
    { id: 'e2', label: 'Membakar lahan sembarangan saat kemarau', good: false },
    { id: 'e3', label: 'Menjaga koridor habitat Orangutan Kalimantan', good: true },
    { id: 'e4', label: 'Tidak membuang limbah plastik ke Sungai Mahakam', good: true },
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white border border-slate-300 p-1.5 shadow-2xs grid grid-cols-3 gap-1.5">
        {[
          { id: 'yupa', label: '1. Detektif Yupa' },
          { id: 'pasar', label: '2. Pasar Terapung' },
          { id: 'hutan', label: '3. Penjaga Borneo' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              playSfx('tab');
              setTab(item.id as 'yupa' | 'pasar' | 'hutan');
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

      {tab === 'yupa' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
            <Search className="w-4 h-4 text-[#1554B8]" />
            <span>Detektif Prasasti Yupa Kutai</span>
          </h2>
          <div className="space-y-2.5">
            {YUPA_CARDS.map((card) => (
              <div key={card.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="font-bold text-[#0B1741]">{card.claim}</p>
                <div className="flex gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setKalAns((p) => ({ ...p, [card.id]: true }));
                    }}
                    className={`px-3 py-1.5 rounded-lg font-extrabold border cursor-pointer ${kalAns[card.id] === true ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-300'}`}
                  >
                    Fakta
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setKalAns((p) => ({ ...p, [card.id]: false }));
                    }}
                    className={`px-3 py-1.5 rounded-lg font-extrabold border cursor-pointer ${kalAns[card.id] === false ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-slate-700 border-slate-300'}`}
                  >
                    Mitos/Salah
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              if (YUPA_CARDS.every((c) => kalAns[c.id] === c.isFact)) {
                playSfx('success');
                onAnySuccess();
                setYupaMsg({ ok: true, text: 'Benar semua! Prasasti Yupa dan rumah Betang/Lamin berhasil diverifikasi.' });
              } else {
                playSfx('error');
                setYupaMsg({ ok: false, text: 'Masih ada yang salah! Ingat: Honai berasal dari Papua, sedangkan Kalimantan memiliki Rumah Betang/Lamin.' });
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
          >
            Sahkan Laporan Arkeologi
          </button>
          {yupaMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${yupaMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {yupaMsg.text}
            </div>
          )}
        </section>
      )}

      {tab === 'pasar' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4 text-[#1554B8]" />
                <span>Simulator Pasar Terapung (Jukung)</span>
              </h2>
              <p className="text-slate-600">
                Anggaranmu <strong>Rp50.000</strong>. Pilih tepat <strong>3 barang lokal</strong> di perahu jukung tanpa melebihi anggaran!
              </p>
            </div>
            <span className={`px-3 py-1.5 rounded-lg font-extrabold border shrink-0 ${totalSpend <= 50000 ? 'bg-sky-50 text-[#1554B8] border-sky-200' : 'bg-rose-50 text-rose-700 border-rose-200'}`}>
              Total: Rp{totalSpend.toLocaleString('id-ID')} / Rp50.000
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {marketItems.map((m) => {
              const selected = cart.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setCart((prev) => (prev.includes(m.id) ? prev.filter((x) => x !== m.id) : [...prev, m.id]));
                    setPasarMsg(null);
                  }}
                  className={`p-3.5 rounded-xl border text-left flex items-center justify-between cursor-pointer ${
                    selected ? 'bg-[#081236] text-white border-[#081236]' : 'bg-slate-50 text-[#0B1741] border-slate-200 hover:border-[#1554B8]'
                  }`}
                >
                  <span className="font-extrabold">{m.name}</span>
                  <span className={`font-mono font-bold ${selected ? 'text-amber-300' : 'text-[#1554B8]'}`}>
                    Rp{m.price.toLocaleString('id-ID')}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              if (cart.length >= 3 && totalSpend <= 50000) {
                playSfx('success');
                onAnySuccess();
                setPasarMsg({ ok: true, text: `Transaksi berhasil! Kamu membeli ${cart.length} produk lokal dengan total Rp${totalSpend.toLocaleString('id-ID')}.` });
              } else {
                playSfx('error');
                setPasarMsg({
                  ok: false,
                  text: totalSpend > 50000 ? 'Anggaran terlampaui! Kurangi barang yang terlalu mahal.' : 'Pilih minimal 3 produk lokal agar belanja lengkap!',
                });
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
          >
            Selesaikan Transaksi Jukung
          </button>

          {pasarMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${pasarMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {pasarMsg.text}
            </div>
          )}
        </section>
      )}

      {tab === 'hutan' && (
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-6 space-y-4 text-xs">
          <h2 className="text-base font-extrabold text-[#0B1741] flex items-center gap-1.5">
            <Trees className="w-4 h-4 text-emerald-600" />
            <span>Penjaga Hutan Hujan Borneo</span>
          </h2>
          <p className="text-slate-600">Pilih <strong>3 tindakan konservasi tepat</strong> untuk menjaga kelestarian hutan hujan dan satwa Kalimantan:</p>

          <div className="space-y-2">
            {ecoActions.map((act) => {
              const active = ecoPicks.includes(act.id);
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setEcoPicks((p) => (p.includes(act.id) ? p.filter((x) => x !== act.id) : [...p, act.id]));
                    setEcoMsg(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border font-bold cursor-pointer ${
                    active ? 'bg-[#081236] text-white border-[#081236]' : 'bg-slate-50 text-[#0B1741] border-slate-200'
                  }`}
                >
                  {act.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              const goodIds = ecoActions.filter((a) => a.good).map((a) => a.id);
              const isExact = ecoPicks.length === goodIds.length && goodIds.every((id) => ecoPicks.includes(id));
              if (isExact) {
                playSfx('success');
                onAnySuccess();
                setEcoMsg({ ok: true, text: 'Luar biasa! Hutan hujan Borneo sebagai paru-paru dunia tetap terjaga.' });
              } else {
                playSfx('error');
                setEcoMsg({ ok: false, text: 'Pilih tepat 3 tindakan positif dan hindari membakar lahan!' });
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold"
          >
            Terapkan Kebijakan Konservasi
          </button>

          {ecoMsg && (
            <div className={`p-3.5 rounded-xl border font-bold ${ecoMsg.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`}>
              {ecoMsg.text}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
