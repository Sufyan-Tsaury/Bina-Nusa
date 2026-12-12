'use client';

import React, { useState } from 'react';
import { RoomComponentItem } from '@/data/roomsData';
import {
  Play,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  Microscope,
  Focus,
  Sun,
  Info,
  Atom,
  Plus,
  Minus,
} from 'lucide-react';

interface RoomSimulatorPanelProps {
  component: RoomComponentItem;
  isCompleted: boolean;
  onComplete: () => void;
}

type SpecimenType = 'tumbuhan' | 'hewan';

interface OrganelleInfo {
  id: string;
  name: string;
  role: string;
  detail: string;
  badgeColor: string;
}

const CELL_SPECIMENS: Record<
  SpecimenType,
  {
    title: string;
    latin: string;
    summary: string;
    organelles: OrganelleInfo[];
  }
> = {
  tumbuhan: {
    title: 'Sel Tumbuhan (Daun Elodea)',
    latin: 'Elodea canadensis',
    summary:
      'Memiliki dinding sel kaku dari selulosa, vakuola tengah besar, serta kloroplas untuk fotosintesis.',
    organelles: [
      {
        id: 'dinding-sel',
        name: 'Dinding Sel',
        role: 'Pelindung & Penopang Bentuk',
        detail:
          'Lapisan kaku tersusun dari selulosa yang menjaga bentuk sel tumbuhan tetap kokoh dan tidak mudah pecah.',
        badgeColor: 'bg-emerald-600 text-white',
      },
      {
        id: 'kloroplas',
        name: 'Kloroplas',
        role: 'Tempat Fotosintesis',
        detail:
          'Mengandung pigmen hijau klorofil untuk menangkap energi cahaya matahari dan mengubahnya menjadi glukosa.',
        badgeColor: 'bg-lime-600 text-white',
      },
      {
        id: 'nukleus',
        name: 'Inti Sel (Nukleus)',
        role: 'Pusat Kendali Genetik',
        detail:
          'Menyimpan materi genetik (DNA) dan mengatur seluruh aktivitas metabolisme serta pembelahan sel.',
        badgeColor: 'bg-amber-500 text-slate-950',
      },
      {
        id: 'vakuola',
        name: 'Vakuola Tengah',
        role: 'Penyimpan Air & Cadangan Makanan',
        detail:
          'Kantung besar berisi cairan sel yang menjaga tekanan turgor sehingga daun tetap segar dan tegak.',
        badgeColor: 'bg-sky-500 text-white',
      },
    ],
  },
  hewan: {
    title: 'Sel Hewan (Epitel Mukosa Pipi)',
    latin: 'Homo sapiens (Epitelium)',
    summary:
      'Tidak memiliki dinding sel maupun kloroplas sehingga bentuknya fleksibel, kaya akan mitokondria penghasil energi.',
    organelles: [
      {
        id: 'membran-sel',
        name: 'Membran Plasma',
        role: 'Pengatur Lalu Lintas Zat',
        detail:
          'Selaput tipis selektif permeabel yang mengontrol keluar-masuknya ion, nutrisi, dan zat sisa sel.',
        badgeColor: 'bg-rose-600 text-white',
      },
      {
        id: 'nukleus-hewan',
        name: 'Inti Sel (Nukleus)',
        role: 'Pengendali Aktivitas Sel',
        detail:
          'Terletak di bagian tengah sel hewan, memuat kromosom dan mengatur sintesis protein.',
        badgeColor: 'bg-amber-500 text-slate-950',
      },
      {
        id: 'mitokondria',
        name: 'Mitokondria',
        role: 'Pembangkit Energi (ATP)',
        detail:
          'Tempat berlangsungnya respirasi seluler aerob untuk menghasilkan molekul energi ATP.',
        badgeColor: 'bg-orange-600 text-white',
      },
      {
        id: 'sitoplasma',
        name: 'Sitoplasma',
        role: 'Media Reaksi Kimia Sel',
        detail:
          'Cairan kental tempat mengapungnya berbagai organel sel dan berlangsungnya glikolisis.',
        badgeColor: 'bg-indigo-600 text-white',
      },
    ],
  },
};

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

  // 3. Microscope State (Enhanced)
  const [specimen, setSpecimen] = useState<SpecimenType>('tumbuhan');
  const [zoomLevel, setZoomLevel] = useState<'40x' | '100x' | '400x'>('100x');
  const [focusValue, setFocusValue] = useState<number>(75);
  const [lampOn, setLampOn] = useState<boolean>(true);
  const [selectedOrganelleId, setSelectedOrganelleId] = useState<string>('nukleus');
  const [inspectedOrganelles, setInspectedOrganelles] = useState<string[]>(['nukleus']);

  // 4. Atom Board State (Enhanced)
  const [protons, setProtons] = useState<number>(6);
  const [neutrons, setNeutrons] = useState<number>(6);
  const [electrons, setElectrons] = useState<number>(6);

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
                className="px-5 py-2.5 rounded-full bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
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
                  className="mt-2 px-4 py-2 rounded-full bg-[#1DB954] text-white font-bold text-xs cursor-pointer"
                >
                  Simulasikan Cetak Objek
                </button>
              </div>
            </div>
          </div>
        );
      }

      case 'microscope-cell': {
        const currentSpecimen = CELL_SPECIMENS[specimen];
        const activeOrganelle =
          currentSpecimen.organelles.find((o) => o.id === selectedOrganelleId) ||
          currentSpecimen.organelles[0];

        // Optimal focus around 78
        const focusDelta = Math.abs(focusValue - 78);
        const blurPx = focusDelta <= 8 ? 0 : Math.min(5, Number(((focusDelta - 8) * 0.08).toFixed(2)));
        const isSharp = blurPx === 0;

        const scaleFactor = zoomLevel === '40x' ? 0.65 : zoomLevel === '100x' ? 1 : 1.42;

        const handleSelectOrganelle = (orgId: string) => {
          setSelectedOrganelleId(orgId);
          setInspectedOrganelles((prev) => {
            const next = prev.includes(orgId) ? prev : [...prev, orgId];
            if (next.length >= 3 && zoomLevel === '400x' && isSharp) {
              onComplete();
            }
            return next;
          });
        };

        const handleSwitchSpecimen = (nextSpec: SpecimenType) => {
          setSpecimen(nextSpec);
          const firstOrg = CELL_SPECIMENS[nextSpec].organelles[0].id;
          setSelectedOrganelleId(firstOrg);
        };

        const missionReady = inspectedOrganelles.length >= 3 && zoomLevel === '400x' && isSharp;

        return (
          <div className="space-y-4">
            {/* Baris 1: Pilih Preparat & Lampu Kondensor */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-xl bg-slate-100 p-1 gap-1 border border-slate-200">
                <button
                  type="button"
                  onClick={() => handleSwitchSpecimen('tumbuhan')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                    specimen === 'tumbuhan'
                      ? 'bg-[#081236] text-white'
                      : 'text-slate-700 hover:text-[#0B1741]'
                  }`}
                >
                  Preparat Sel Tumbuhan
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchSpecimen('hewan')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                    specimen === 'hewan'
                      ? 'bg-[#081236] text-white'
                      : 'text-slate-700 hover:text-[#0B1741]'
                  }`}
                >
                  Preparat Sel Hewan
                </button>
              </div>

              <button
                type="button"
                onClick={() => setLampOn((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold border transition-colors cursor-pointer ${
                  lampOn
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>{lampOn ? 'Lampu Kondensor: ON' : 'Lampu Kondensor: OFF'}</span>
              </button>
            </div>

            {/* Baris 2: Kontrol Lensa Objektif & Sekrup Fokus Halus */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div>
                <span className="block text-[11px] font-extrabold text-slate-600 mb-1.5">
                  Lensa Objektif (Perbesaran)
                </span>
                <div className="flex items-center gap-1.5">
                  {(['40x', '100x', '400x'] as const).map((z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => {
                        setZoomLevel(z);
                        if (z === '400x' && isSharp && inspectedOrganelles.length >= 3) {
                          onComplete();
                        }
                      }}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                        zoomLevel === z
                          ? 'bg-[#1554B8] text-white'
                          : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {z}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] font-extrabold mb-1.5">
                  <span className="text-slate-600 inline-flex items-center gap-1">
                    <Focus className="w-3.5 h-3.5 text-[#1554B8]" />
                    <span>Fokus Mikrometer: {focusValue}%</span>
                  </span>
                  <span className={isSharp ? 'text-[#1DB954]' : 'text-amber-600'}>
                    {isSharp ? 'Tajam Optimal' : 'Putar ke ~78%'}
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={focusValue}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setFocusValue(val);
                    const sharpNow = Math.abs(val - 78) <= 8;
                    if (sharpNow && zoomLevel === '400x' && inspectedOrganelles.length >= 3) {
                      onComplete();
                    }
                  }}
                  className="w-full accent-[#1554B8] cursor-pointer"
                />
              </div>
            </div>

            {/* Baris 3: Lensa Pengamatan SVG + Kartu Detail Organel */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#081236] text-white grid grid-cols-1 sm:grid-cols-12 gap-4 items-center border border-[#1E357A]">
              {/* Lensa Okuler */}
              <div className="sm:col-span-5 flex flex-col items-center">
                <div
                  className={`w-44 h-44 rounded-full border-4 relative overflow-hidden flex items-center justify-center transition-colors ${
                    lampOn
                      ? specimen === 'tumbuhan'
                        ? 'border-emerald-400/80 bg-emerald-950'
                        : 'border-rose-400/80 bg-rose-950'
                      : 'border-slate-600 bg-slate-950'
                  }`}
                >
                  <svg
                    viewBox="0 0 200 200"
                    style={{
                      transform: `scale(${scaleFactor})`,
                      filter: `blur(${blurPx}px)`,
                      opacity: lampOn ? 1 : 0.18,
                    }}
                    className="w-full h-full transition-all duration-300"
                    aria-label="Tampilan Preparat Mikroskop"
                  >
                    {/* Grid skala mikrometer */}
                    <line x1="100" y1="0" x2="100" y2="200" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1" />
                    <line x1="0" y1="100" x2="200" y2="100" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1" />

                    {specimen === 'tumbuhan' ? (
                      <g>
                        {/* Dinding Sel Tumbuhan (Poligonal/Persegi Panjang) */}
                        <rect
                          x="28"
                          y="34"
                          width="144"
                          height="132"
                          rx="18"
                          fill="#065F46"
                          stroke="#34D399"
                          strokeWidth="7"
                          className="cursor-pointer"
                          onClick={() => handleSelectOrganelle('dinding-sel')}
                        />
                        {/* Membran & Sitoplasma */}
                        <rect
                          x="36"
                          y="42"
                          width="128"
                          height="116"
                          rx="13"
                          fill="#10B981"
                          fillOpacity="0.28"
                          stroke="#A7F3D0"
                          strokeWidth="2"
                        />
                        {/* Vakuola Tengah */}
                        <ellipse
                          cx="112"
                          cy="104"
                          rx="38"
                          ry="30"
                          fill="#38BDF8"
                          fillOpacity="0.45"
                          stroke="#7DD3FC"
                          strokeWidth="2.5"
                          className="cursor-pointer"
                          onClick={() => handleSelectOrganelle('vakuola')}
                        />
                        {/* Nukleus (Inti Sel) */}
                        <circle
                          cx="64"
                          cy="78"
                          r="15"
                          fill="#FBBF24"
                          stroke="#FEF08A"
                          strokeWidth="2.5"
                          className="cursor-pointer"
                          onClick={() => handleSelectOrganelle('nukleus')}
                        />
                        <circle cx="64" cy="78" r="5" fill="#B45309" pointerEvents="none" />
                        {/* Kloroplas */}
                        {[
                          [56, 124],
                          [84, 56],
                          [142, 64],
                          [144, 138],
                          [82, 142],
                        ].map(([cx, cy], i) => (
                          <ellipse
                            key={i}
                            cx={cx}
                            cy={cy}
                            rx="9"
                            ry="5"
                            fill="#84CC16"
                            stroke="#ECFCCB"
                            strokeWidth="1.5"
                            className="cursor-pointer"
                            onClick={() => handleSelectOrganelle('kloroplas')}
                          />
                        ))}
                      </g>
                    ) : (
                      <g>
                        {/* Membran Plasma Sel Hewan (Bentuk Organik Fleksibel) */}
                        <path
                          d="M42,88 C36,52 74,30 112,36 C150,42 172,72 164,110 C156,148 124,168 84,162 C48,156 48,122 42,88 Z"
                          fill="#9F1239"
                          fillOpacity="0.45"
                          stroke="#FB7185"
                          strokeWidth="4.5"
                          className="cursor-pointer"
                          onClick={() => handleSelectOrganelle('membran-sel')}
                        />
                        {/* Sitoplasma */}
                        <circle
                          cx="102"
                          cy="100"
                          r="48"
                          fill="#F43F5E"
                          fillOpacity="0.16"
                          className="cursor-pointer"
                          onClick={() => handleSelectOrganelle('sitoplasma')}
                        />
                        {/* Nukleus Tengah */}
                        <circle
                          cx="100"
                          cy="98"
                          r="19"
                          fill="#FBBF24"
                          stroke="#FEF08A"
                          strokeWidth="2.5"
                          className="cursor-pointer"
                          onClick={() => handleSelectOrganelle('nukleus-hewan')}
                        />
                        <circle cx="100" cy="98" r="6" fill="#92400E" pointerEvents="none" />
                        {/* Mitokondria */}
                        {[
                          [66, 72, -25],
                          [134, 78, 30],
                          [74, 130, 20],
                          [130, 128, -35],
                        ].map(([x, y, rot], i) => (
                          <g
                            key={i}
                            transform={`translate(${x}, ${y}) rotate(${rot})`}
                            className="cursor-pointer"
                            onClick={() => handleSelectOrganelle('mitokondria')}
                          >
                            <rect
                              x="-11"
                              y="-5.5"
                              width="22"
                              height="11"
                              rx="5.5"
                              fill="#F97316"
                              stroke="#FFEDD5"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M-7,0 L-3,-2.5 L0,2.5 L3,-2.5 L7,0"
                              fill="none"
                              stroke="#7C2D12"
                              strokeWidth="1.2"
                            />
                          </g>
                        ))}
                      </g>
                    )}
                  </svg>

                  {/* Badge perbesaran di sudut lensa */}
                  <span className="absolute bottom-2 px-2 py-0.5 rounded-full bg-black/70 text-[10px] font-mono font-bold text-emerald-300 border border-white/15">
                    {zoomLevel} • {isSharp ? 'FOKUS' : 'BLUR'}
                  </span>
                </div>
                <p className="text-[10px] text-slate-300 mt-2 text-center">
                  Klik organel di dalam lensa atau tombol di samping
                </p>
              </div>

              {/* Panel Analisis Organel */}
              <div className="sm:col-span-7 space-y-2.5 text-xs">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-emerald-300 flex items-center gap-1.5">
                      <Microscope className="w-3.5 h-3.5" />
                      <span>{currentSpecimen.title}</span>
                    </span>
                    <span className="text-[10px] italic text-slate-400">{currentSpecimen.latin}</span>
                  </div>
                  <p className="text-[11px] text-slate-200/90 mt-1 leading-relaxed">
                    {currentSpecimen.summary}
                  </p>
                </div>

                {/* Tombol Pilihan Organel */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {currentSpecimen.organelles.map((org) => {
                    const active = org.id === activeOrganelle.id;
                    const seen = inspectedOrganelles.includes(org.id);
                    return (
                      <button
                        key={org.id}
                        type="button"
                        onClick={() => handleSelectOrganelle(org.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer inline-flex items-center gap-1 ${
                          active
                            ? 'bg-[#1DB954] text-white'
                            : 'bg-[#0B1741] text-slate-200 border border-[#223C94] hover:border-sky-400'
                        }`}
                      >
                        <span>{org.name}</span>
                        {seen && !active && <CheckCircle2 className="w-3 h-3 text-[#1DB954]" />}
                      </button>
                    );
                  })}
                </div>

                {/* Kartu Penjelasan Organel Terpilih */}
                <div className="p-3 rounded-xl bg-[#0B1741] border border-[#223C94] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-white flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-sky-400" />
                      <span>{activeOrganelle.name}</span>
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${activeOrganelle.badgeColor}`}>
                      {activeOrganelle.role}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    {activeOrganelle.detail}
                  </p>
                </div>

                {/* Status Misi Pengamatan */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-[11px] text-slate-300">
                    Syarat selesai: Fokus tajam + lensa 400x + periksa 3 organel (
                    <strong className="text-emerald-300">
                      {Math.min(3, inspectedOrganelles.length)}/3
                    </strong>
                    )
                  </span>
                  {missionReady && !isCompleted && (
                    <button
                      type="button"
                      onClick={onComplete}
                      className="px-3.5 py-1.5 rounded-lg bg-[#1DB954] hover:bg-[#189e47] text-white text-[11px] font-extrabold cursor-pointer"
                    >
                      Simpan Hasil Pengamatan
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'atom-board': {
        const elementMap: Record<number, { symbol: string; name: string }> = {
          1: { symbol: 'H', name: 'Hidrogen' },
          2: { symbol: 'He', name: 'Helium' },
          3: { symbol: 'Li', name: 'Litium' },
          4: { symbol: 'Be', name: 'Berilium' },
          5: { symbol: 'B', name: 'Boron' },
          6: { symbol: 'C', name: 'Karbon' },
          7: { symbol: 'N', name: 'Nitrogen' },
          8: { symbol: 'O', name: 'Oksigen' },
          9: { symbol: 'F', name: 'Fluorin' },
          10: { symbol: 'Ne', name: 'Neon' },
          11: { symbol: 'Na', name: 'Natrium' },
          12: { symbol: 'Mg', name: 'Magnesium' },
        };

        const currentEl = elementMap[protons] || { symbol: `Z=${protons}`, name: 'Unsur' };
        const massNumber = protons + neutrons;
        const netCharge = protons - electrons;
        const chargeLabel =
          netCharge === 0
            ? 'Atom Netral (0)'
            : netCharge > 0
            ? `Kation (+${netCharge})`
            : `Anion (${netCharge})`;

        // Distribusi kulit elektron Bohr (K max 2, L max 8, M max 8)
        const shellK = Math.min(2, electrons);
        const shellL = Math.min(8, Math.max(0, electrons - 2));
        const shellM = Math.min(8, Math.max(0, electrons - 10));
        const shellConfig = [shellK, shellL, shellM].filter((c) => c > 0).join(', ') || '0';

        const adjustParticle = (
          setter: React.Dispatch<React.SetStateAction<number>>,
          delta: number,
          minVal: number,
          maxVal: number
        ) => {
          setter((prev) => {
            const next = Math.max(minVal, Math.min(maxVal, prev + delta));
            return next;
          });
          onComplete();
        };

        return (
          <div className="space-y-4">
            {/* Preset Unsur Cepat */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { p: 1, n: 0, e: 1, label: 'Hidrogen (H)' },
                { p: 6, n: 6, e: 6, label: 'Karbon (C)' },
                { p: 8, n: 8, e: 8, label: 'Oksigen (O)' },
                { p: 11, n: 12, e: 10, label: 'Ion Na⁺' },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setProtons(preset.p);
                    setNeutrons(preset.n);
                    setElectrons(preset.e);
                    onComplete();
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                    protons === preset.p && electrons === preset.e
                      ? 'bg-[#1554B8] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Visual Model Bohr + Kontrol Partikel */}
            <div className="p-4 rounded-2xl bg-[#081236] text-white grid grid-cols-1 sm:grid-cols-12 gap-4 items-center border border-[#1E357A]">
              {/* Diagram Atom Bohr SVG */}
              <div className="sm:col-span-5 flex flex-col items-center">
                <svg viewBox="0 0 180 180" className="w-40 h-40">
                  {/* Kulit M */}
                  {shellM > 0 && (
                    <circle
                      cx="90"
                      cy="90"
                      r="74"
                      fill="none"
                      stroke="#38BDF8"
                      strokeOpacity="0.35"
                      strokeDasharray="3 3"
                    />
                  )}
                  {/* Kulit L */}
                  {shellL > 0 && (
                    <circle
                      cx="90"
                      cy="90"
                      r="54"
                      fill="none"
                      stroke="#38BDF8"
                      strokeOpacity="0.45"
                      strokeDasharray="3 3"
                    />
                  )}
                  {/* Kulit K */}
                  <circle
                    cx="90"
                    cy="90"
                    r="34"
                    fill="none"
                    stroke="#38BDF8"
                    strokeOpacity="0.6"
                  />

                  {/* Inti Atom */}
                  <circle cx="90" cy="90" r="16" fill="#1554B8" stroke="#93C5FD" strokeWidth="2" />
                  <text
                    x="90"
                    y="94"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="bold"
                  >
                    {currentEl.symbol}
                  </text>

                  {/* Elektron Kulit K */}
                  {Array.from({ length: shellK }).map((_, idx) => {
                    const angle = (idx * 2 * Math.PI) / shellK;
                    return (
                      <circle
                        key={`k-${idx}`}
                        cx={90 + 34 * Math.cos(angle)}
                        cy={90 + 34 * Math.sin(angle)}
                        r="4"
                        fill="#1DB954"
                      />
                    );
                  })}

                  {/* Elektron Kulit L */}
                  {Array.from({ length: shellL }).map((_, idx) => {
                    const angle = (idx * 2 * Math.PI) / shellL - Math.PI / 4;
                    return (
                      <circle
                        key={`l-${idx}`}
                        cx={90 + 54 * Math.cos(angle)}
                        cy={90 + 54 * Math.sin(angle)}
                        r="4"
                        fill="#38BDF8"
                      />
                    );
                  })}

                  {/* Elektron Kulit M */}
                  {Array.from({ length: shellM }).map((_, idx) => {
                    const angle = (idx * 2 * Math.PI) / shellM;
                    return (
                      <circle
                        key={`m-${idx}`}
                        cx={90 + 74 * Math.cos(angle)}
                        cy={90 + 74 * Math.sin(angle)}
                        r="4"
                        fill="#FBBF24"
                      />
                    );
                  })}
                </svg>
              </div>

              {/* Kontrol Partikel & Notasi Atom */}
              <div className="sm:col-span-7 space-y-2.5 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0B1741] border border-[#223C94]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-lg bg-[#1554B8] flex flex-col items-center justify-center font-mono leading-tight">
                      <span className="text-[9px] text-sky-200">{massNumber}</span>
                      <strong className="text-sm">{currentEl.symbol}</strong>
                      <span className="text-[9px] text-sky-200">{protons}</span>
                    </div>
                    <div>
                      <p className="font-extrabold text-white flex items-center gap-1">
                        <Atom className="w-3.5 h-3.5 text-sky-400" />
                        <span>{currentEl.name}</span>
                      </p>
                      <p className="text-[11px] text-slate-300">
                        Konfigurasi: <strong className="text-emerald-300">{shellConfig}</strong>
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-[10px] font-extrabold ${
                      netCharge === 0
                        ? 'bg-[#1DB954] text-white'
                        : 'bg-amber-500 text-slate-950'
                    }`}
                  >
                    {chargeLabel}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    {
                      label: 'Proton (+)',
                      val: protons,
                      color: 'text-rose-400',
                      onMinus: () => adjustParticle(setProtons, -1, 1, 12),
                      onPlus: () => adjustParticle(setProtons, 1, 1, 12),
                    },
                    {
                      label: 'Neutron (0)',
                      val: neutrons,
                      color: 'text-slate-300',
                      onMinus: () => adjustParticle(setNeutrons, -1, 0, 14),
                      onPlus: () => adjustParticle(setNeutrons, 1, 0, 14),
                    },
                    {
                      label: 'Elektron (-)',
                      val: electrons,
                      color: 'text-sky-400',
                      onMinus: () => adjustParticle(setElectrons, -1, 0, 18),
                      onPlus: () => adjustParticle(setElectrons, 1, 0, 18),
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="p-2 rounded-xl bg-[#0B1741] border border-[#223C94] text-center space-y-1"
                    >
                      <span className={`block text-[10px] font-bold ${item.color}`}>
                        {item.label}
                      </span>
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={item.onMinus}
                          className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 flex items-center justify-center cursor-pointer"
                          aria-label={`Kurangi ${item.label}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <strong className="font-mono text-sm w-5">{item.val}</strong>
                        <button
                          type="button"
                          onClick={item.onPlus}
                          className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 flex items-center justify-center cursor-pointer"
                          aria-label={`Tambah ${item.label}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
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
                className={`w-full text-left p-3.5 rounded-xl border text-xs font-mono flex items-center justify-between cursor-pointer ${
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
              className="px-4 py-2 rounded-full bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
            >
              Tampilkan Hasil Analisis Cek Fakta
            </button>
            {hoaxStep && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                <p className="font-bold">Indikator Hoaks Terdeteksi:</p>
                <p>1. Menggunakan huruf kapital berlebihan &amp; desakan menyebarkan ke banyak grup.</p>
                <p>2. Memakai tautan pendek tidak resmi, bukan situs resmi penyedia layanan.</p>
              </div>
            )}
          </div>
        );

      case 'linear-graph': {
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