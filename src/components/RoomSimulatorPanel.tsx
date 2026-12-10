'use client';

import React, { useState } from 'react';
import { RoomComponentItem } from '@/data/roomsData';
import { Play, CheckCircle2, ShieldAlert, ShieldCheck } from 'lucide-react';

interface RoomSimulatorPanelProps {
  component: RoomComponentItem;
  isCompleted: boolean;
  onComplete: () => void;
}

export default function RoomSimulatorPanel({
  component,
  isCompleted,
  onComplete,
}: RoomSimulatorPanelProps) {
  // 1. Python Live Sandbox State
  const [pyName, setPyName] = useState('Nusantara');
  const [pyNumA, setPyNumA] = useState(12);
  const [pyNumB, setPyNumB] = useState(8);
  const [pyOutput, setPyOutput] = useState<string | null>(null);

  // 2. Printer 3D State
  const [dimX, setDimX] = useState(40);
  const [dimY, setDimY] = useState(40);
  const [dimZ, setDimZ] = useState(25);

  // 3. Microscope State
  const [zoomLevel, setZoomLevel] = useState<'40x' | '100x' | '400x'>('100x');

  // 4. Atom Board State
  const [protons, setProtons] = useState(6);

  // 5. Phishing Detector State
  const [selectedUrlChoice, setSelectedUrlChoice] = useState<number | null>(null);

  // 6. Hoax Checker State
  const [hoaxStep, setHoaxStep] = useState(false);

  // 7. Linear Graph y = mx + c State
  const [slopeM, setSlopeM] = useState(1);
  const [interceptC, setInterceptC] = useState(2);

  // 8. Geometry 3D State
  const [cubeSide, setCubeSide] = useState(5);

  const renderSimulator = () => {
    switch (component.simulatorType) {
      case 'python-live':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Variabel teks (nama)
                </label>
                <input
                  type="text"
                  value={pyName}
                  onChange={(e) => setPyName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono text-slate-800"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Variabel angka a
                </label>
                <input
                  type="number"
                  value={pyNumA}
                  onChange={(e) => setPyNumA(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono text-slate-800"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Variabel angka b
                </label>
                <input
                  type="number"
                  value={pyNumB}
                  onChange={(e) => setPyNumB(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono text-slate-800"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#081236] text-sky-200 p-4 font-mono text-xs space-y-1">
              <p className="text-slate-400"># Kode Python Interaktif</p>
              <p>
                nama = <span className="text-amber-300">&quot;{pyName}&quot;</span>
              </p>
              <p>
                hasil = <span className="text-emerald-300">{pyNumA}</span> +{' '}
                <span className="text-emerald-300">{pyNumB}</span>
              </p>
              <p>
                <span className="text-sky-400">print</span>(f&quot;Halo &#123;nama&#125;, totalnya &#123;hasil&#125;&quot;)
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setPyOutput(`Halo ${pyName}, totalnya ${pyNumA + pyNumB}`);
                  onComplete();
                }}
                className="px-5 py-2.5 rounded-full bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Jalankan Kode Python</span>
              </button>

              {pyOutput && (
                <div className="px-4 py-2 rounded-xl bg-slate-900 text-emerald-400 font-mono text-xs">
                  Output: &gt; {pyOutput}
                </div>
              )}
            </div>
          </div>
        );

      case 'printer-3d': {
        const volumeCm3 = ((dimX * dimY * dimZ) / 1000).toFixed(2);
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600">
                  Panjang X: {dimX} mm
                </label>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={dimX}
                  onChange={(e) => setDimX(Number(e.target.value))}
                  className="w-full accent-[#1554B8]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600">
                  Lebar Y: {dimY} mm
                </label>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={dimY}
                  onChange={(e) => setDimY(Number(e.target.value))}
                  className="w-full accent-[#1554B8]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600">
                  Tinggi Z: {dimZ} mm
                </label>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={dimZ}
                  onChange={(e) => setDimZ(Number(e.target.value))}
                  className="w-full accent-[#1554B8]"
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center justify-center w-28 h-28 rounded-xl bg-white/5 border border-white/10">
                <div
                  style={{
                    width: `${Math.max(24, dimX * 0.7)}px`,
                    height: `${Math.max(24, dimZ * 0.7)}px`,
                  }}
                  className="bg-gradient-to-tr from-[#1554B8] to-sky-400 rounded-md border border-white/40 transition-all"
                />
              </div>
              <div className="text-xs space-y-1.5 flex-1">
                <p className="font-bold text-sky-300">Pratinjau Dimensi Objek 3D</p>
                <p>
                  Ukuran: {dimX} × {dimY} × {dimZ} mm
                </p>
                <p>Estimasi Volume Filamen: {volumeCm3} cm³</p>
                <button
                  type="button"
                  onClick={onComplete}
                  className="mt-2 px-4 py-2 rounded-full bg-[#1DB954] text-white font-bold text-xs"
                >
                  Simulasikan Cetak Objek
                </button>
              </div>
            </div>
          </div>
        );
      }

      case 'microscope-cell':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              {(['40x', '100x', '400x'] as const).map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => {
                    setZoomLevel(z);
                    if (z === '400x') onComplete();
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                    zoomLevel === z
                      ? 'bg-[#059669] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Perbesaran {z}
                </button>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-[#071135] text-white flex flex-col sm:flex-row items-center gap-5">
              <div className="w-32 h-32 rounded-full border-4 border-emerald-400/60 bg-emerald-950/60 flex items-center justify-center relative overflow-hidden shrink-0">
                <div
                  className={`rounded-2xl border-2 border-emerald-300 bg-emerald-500/20 flex items-center justify-center transition-all duration-300 ${
                    zoomLevel === '40x'
                      ? 'w-10 h-10'
                      : zoomLevel === '100x'
                      ? 'w-16 h-16'
                      : 'w-24 h-24'
                  }`}
                >
                  <div className="w-5 h-5 rounded-full bg-amber-300/90" title="Inti Sel (Nukleus)" />
                </div>
              </div>
              <div className="text-xs space-y-1.5">
                <p className="font-bold text-emerald-300">
                  Preparat Sel Tumbuhan (Lensa {zoomLevel})
                </p>
                <p className="text-sky-100/85 leading-relaxed">
                  {zoomLevel === '40x' &&
                    'Terlihat susunan dinding sel berbentuk kotak-kotak rapat.'}
                  {zoomLevel === '100x' &&
                    'Mulai tampak membran sel dan sitoplasma di dalam tiap ruang sel.'}
                  {zoomLevel === '400x' &&
                    'Inti sel (nukleus) berwarna kuning keemasan dan kloroplas terlihat jelas!'}
                </p>
              </div>
            </div>
          </div>
        );

      case 'atom-board': {
        const elements: Record<number, { symbol: string; name: string }> = {
          1: { symbol: 'H', name: 'Hidrogen' },
          2: { symbol: 'He', name: 'Helium' },
          6: { symbol: 'C', name: 'Karbon' },
          7: { symbol: 'N', name: 'Nitrogen' },
          8: { symbol: 'O', name: 'Oksigen' },
        };
        const currentEl = elements[protons] || { symbol: `Z=${protons}`, name: 'Unsur Kimia' };
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {[1, 2, 6, 7, 8].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    setProtons(p);
                    onComplete();
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold ${
                    protons === p
                      ? 'bg-[#059669] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {p} Proton ({elements[p].symbol})
                </button>
              ))}
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-emerald-900">
                  Unsur: {currentEl.name} ({currentEl.symbol})
                </p>
                <p className="text-[11px] text-emerald-700 mt-0.5">
                  Nomor Atom = {protons} • Jumlah Proton = {protons} • Elektron Netral = {protons}
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#059669] text-white font-black text-lg flex items-center justify-center">
                {currentEl.symbol}
              </div>
            </div>
          </div>
        );
      }

      case 'phishing-laptop':
        return (
          <div className="space-y-3">
            <p className="text-xs font-semibold text-slate-700">
              Pilih tautan situs web yang aman untuk memasukkan akun sekolah:
            </p>
            {[
              {
                url: 'https://portal-belajar-gratis-hadiah.xyz/login-pin',
                safe: false,
                note: 'Berbahaya! Domain .xyz mencurigakan dan memakai kata pancingan hadiah.',
              },
              {
                url: 'https://belajar.kemdikbud.go.id',
                safe: true,
                note: 'Aman! Menggunakan domain resmi pemerintah (.go.id) dan protokol HTTPS.',
              },
            ].map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setSelectedUrlChoice(idx);
                  if (item.safe) onComplete();
                }}
                className={`w-full text-left p-3.5 rounded-xl border text-xs font-mono flex items-center justify-between ${
                  selectedUrlChoice === idx
                    ? item.safe
                      ? 'border-[#1DB954] bg-emerald-50 text-emerald-900 font-bold'
                      : 'border-rose-400 bg-rose-50 text-rose-900'
                    : 'border-slate-200 hover:border-[#1554B8]'
                }`}
              >
                <span>{item.url}</span>
                {selectedUrlChoice === idx &&
                  (item.safe ? (
                    <ShieldCheck className="w-4 h-4 text-[#1DB954] shrink-0" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" />
                  ))}
              </button>
            ))}
            {selectedUrlChoice !== null && (
              <p className="text-xs text-slate-600 bg-slate-100 p-3 rounded-xl">
                {selectedUrlChoice === 1
                  ? 'Tepat! Selalu periksa nama domain utama sebelum mengetik kata sandi.'
                  : 'Hati-hati, tautan tersebut adalah jebakan phishing. Coba pilih tautan yang resmi.'}
              </p>
            )}
          </div>
        );

      case 'hoax-tablet':
        return (
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
              <p className="font-bold">Contoh Pesan Berantai:</p>
              <p className="mt-1 italic">
                &ldquo;SEBARKAN KE 10 GRUP SEKARANG!! Kuota belajar 100GB gratis untuk semua nomor tanpa syarat, klik bit.ly/kuota-kilat-99&rdquo;
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setHoaxStep(true);
                onComplete();
              }}
              className="px-4 py-2 rounded-full bg-[#0F766E] text-white text-xs font-bold"
            >
              Tampilkan Hasil Analisis Cek Fakta
            </button>
            {hoaxStep && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                <p className="font-bold">Indikator Hoaks Terdeteksi:</p>
                <p>1. Menggunakan huruf kapital berlebihan & desakan menyebarkan ke banyak grup.</p>
                <p>2. Memakai tautan pendek tidak resmi, bukan situs resmi penyedia layanan.</p>
              </div>
            )}
          </div>
        );

      case 'linear-graph': {
        // Map x in [-4, 4] to SVG coordinates (200x200, center at 100,100, scale 20px/unit)
        const x1 = -4;
        const y1 = slopeM * x1 + interceptC;
        const x2 = 4;
        const y2 = slopeM * x2 + interceptC;
        const svgX1 = 100 + x1 * 20;
        const svgY1 = 100 - y1 * 20;
        const svgX2 = 100 + x2 * 20;
        const svgY2 = 100 - y2 * 20;

        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs font-mono font-bold text-blue-900">
                Persamaan: y = {slopeM}x {interceptC >= 0 ? `+ ${interceptC}` : `- ${Math.abs(interceptC)}`}
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600">
                  Gradien (m): {slopeM}
                </label>
                <input
                  type="range"
                  min={-3}
                  max={3}
                  step={1}
                  value={slopeM}
                  onChange={(e) => {
                    setSlopeM(Number(e.target.value));
                    onComplete();
                  }}
                  className="w-full accent-[#2563EB]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600">
                  Titik Potong Sumbu Y (c): {interceptC}
                </label>
                <input
                  type="range"
                  min={-3}
                  max={3}
                  step={1}
                  value={interceptC}
                  onChange={(e) => {
                    setInterceptC(Number(e.target.value));
                    onComplete();
                  }}
                  className="w-full accent-[#2563EB]"
                />
              </div>
            </div>

            <div className="flex justify-center">
              <svg
                viewBox="0 0 200 200"
                className="w-48 h-48 rounded-2xl bg-slate-900 border border-slate-700"
              >
                <line x1="100" y1="0" x2="100" y2="200" stroke="#64748B" strokeWidth="1" />
                <line x1="0" y1="100" x2="200" y2="100" stroke="#64748B" strokeWidth="1" />
                <line
                  x1={svgX1}
                  y1={svgY1}
                  x2={svgX2}
                  y2={svgY2}
                  stroke="#38BDF8"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx={100} cy={100 - interceptC * 20} r="4" fill="#FBBF24" />
              </svg>
            </div>
          </div>
        );
      }

      case 'geometry-3d': {
        const volume = cubeSide ** 3;
        const surfaceArea = 6 * cubeSide ** 2;
        return (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Panjang Rusuk Kubus (s): {cubeSide} cm
              </label>
              <input
                type="range"
                min={2}
                max={12}
                value={cubeSide}
                onChange={(e) => {
                  setCubeSide(Number(e.target.value));
                  onComplete();
                }}
                className="w-full accent-[#2563EB]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200">
                <p className="text-slate-500">Volume Kubus (s³)</p>
                <p className="text-lg font-extrabold text-[#0B1741] mt-0.5">{volume} cm³</p>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <p className="text-slate-500">Luas Permukaan (6 × s²)</p>
                <p className="text-lg font-extrabold text-[#0B1741] mt-0.5">{surfaceArea} cm²</p>
              </div>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <img
            src={component.imageSrc}
            alt={component.name}
            className="w-12 h-12 object-contain shrink-0"
          />
          <div>
            <h3 className="font-extrabold text-sm sm:text-base text-[#0B1741]">
              {component.name}
            </h3>
            <p className="text-xs text-slate-500">{component.subtitle}</p>
          </div>
        </div>

        {isCompleted && (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-[#1DB954] text-[11px] font-bold shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Selesai</span>
          </span>
        )}
      </div>

      {renderSimulator()}
    </div>
  );
}
