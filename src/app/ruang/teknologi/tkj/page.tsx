'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Network,
  Cable,
  Terminal,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Play,
} from 'lucide-react';
import { completeRoomActivity } from '@/lib/storage';

type TkjLabTab = 'kabel' | 'subnet' | 'cli';

const T568B_WIRES = [
  { id: 'w1', label: '1. Putih Oranye', color: 'bg-orange-200 border-orange-400 text-slate-900' },
  { id: 'w2', label: '2. Oranye', color: 'bg-orange-500 border-orange-700 text-white' },
  { id: 'w3', label: '3. Putih Hijau', color: 'bg-emerald-200 border-emerald-400 text-slate-900' },
  { id: 'w4', label: '4. Biru', color: 'bg-blue-600 border-blue-800 text-white' },
  { id: 'w5', label: '5. Putih Biru', color: 'bg-blue-200 border-blue-400 text-slate-900' },
  { id: 'w6', label: '6. Hijau', color: 'bg-emerald-600 border-emerald-800 text-white' },
  { id: 'w7', label: '7. Putih Cokelat', color: 'bg-amber-200 border-amber-400 text-slate-900' },
  { id: 'w8', label: '8. Cokelat', color: 'bg-amber-800 border-amber-950 text-white' },
];

const SHUFFLED_INITIAL_WIRES = [
  T568B_WIRES[3],
  T568B_WIRES[0],
  T568B_WIRES[5],
  T568B_WIRES[1],
  T568B_WIRES[7],
  T568B_WIRES[2],
  T568B_WIRES[4],
  T568B_WIRES[6],
];

export default function TkjLabPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TkjLabTab>('kabel');

  // State Simulasi 1: Urutan Kabel UTP T568B
  const [selectedWires, setSelectedWires] = useState<typeof T568B_WIRES>([]);
  const [wireStatus, setWireStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  // State Simulasi 2: Kalkulator Subnetting IPv4
  const [prefix, setPrefix] = useState<number>(24);
  const [hostOctet, setHostOctet] = useState<number>(10);

  // State Simulasi 3: Terminal Diagnostik
  const [cliOutput, setCliOutput] = useState<string[]>([
    'Lab Terminal TKJ Siap. Pilih perintah diagnostik di bawah untuk menguji jaringan.',
  ]);

  const remainingWires = SHUFFLED_INITIAL_WIRES.filter(
    (w) => !selectedWires.some((sel) => sel.id === w.id)
  );

  const handleCheckWires = () => {
    if (selectedWires.length < 8) {
      setWireStatus({
        ok: false,
        msg: `Masih kurang ${8 - selectedWires.length} helai kabel lagi untuk dimasukkan ke konektor RJ-45.`,
      });
      return;
    }

    const isExact = selectedWires.every((w, idx) => w.id === T568B_WIRES[idx].id);
    if (!isExact) {
      const wrongIdx = selectedWires.findIndex((w, idx) => w.id !== T568B_WIRES[idx].id);
      setWireStatus({
        ok: false,
        msg: `Urutan Pin ke-${wrongIdx + 1} belum sesuai standar T568B. Klik kabel yang salah untuk melepasnya.`,
      });
      return;
    }

    setWireStatus({
      ok: true,
      msg: 'Susunan Pin 1–8 T568B Straight-Through tepat! Lampu LAN Tester menyala berurutan 1 sampai 8 (+30 XP).',
    });
    completeRoomActivity('teknologi', 'printer-3d', 30);
  };

  // Perhitungan Subnetting /24 - /30 pada blok 192.168.10.x
  const blockSize = Math.pow(2, 32 - prefix);
  const subnetMaskLastOctet = 256 - blockSize;
  const networkLastOctet = Math.floor(hostOctet / blockSize) * blockSize;
  const broadcastLastOctet = networkLastOctet + blockSize - 1;
  const firstHost = networkLastOctet + 1;
  const lastHost = broadcastLastOctet - 1;
  const validHostsCount = Math.max(0, blockSize - 2);

  const runCliCommand = (cmd: string) => {
    if (cmd === 'ipconfig') {
      setCliOutput((prev) => [
        ...prev,
        '> ipconfig',
        'Ethernet adapter LAN-Lab:',
        '   IPv4 Address. . . . . : 192.168.10.15',
        '   Subnet Mask . . . . . : 255.255.255.0',
        '   Default Gateway . . . : 192.168.10.1',
      ]);
    } else if (cmd === 'ping') {
      setCliOutput((prev) => [
        ...prev,
        '> ping 192.168.10.1',
        'Reply from 192.168.10.1: bytes=32 time=1ms TTL=64',
        'Reply from 192.168.10.1: bytes=32 time=1ms TTL=64',
        'Packets: Sent = 2, Received = 2, Lost = 0 (0% loss)',
      ]);
      completeRoomActivity('teknologi', 'printer-3d', 30);
    } else if (cmd === 'nslookup') {
      setCliOutput((prev) => [
        ...prev,
        '> nslookup portal.binanusa.sch.id',
        'Server:  dns.binanusa.local (192.168.10.2)',
        'Name:    portal.binanusa.sch.id',
        'Address: 103.145.22.18',
      ]);
    }
  };

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Bilah Atas */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white px-3 sm:px-6 h-13 flex items-center justify-between border-b border-[#162766] shrink-0">
        <button
          type="button"
          onClick={() => router.replace('/ruang/teknologi')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ruang Teknologi</span>
        </button>

        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold">
          <Network className="w-4 h-4 text-[#1DB954]" />
          <span>Lab Praktik TKJ</span>
        </div>

        <button
          type="button"
          onClick={() => router.replace('/ruang/teknologi/materi')}
          className="text-xs font-bold text-sky-300 hover:text-white cursor-pointer"
        >
          Buku Materi
        </button>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-3 sm:p-5 space-y-4">
        {/* Navigasi 3 Praktik TKJ */}
        <div className="grid grid-cols-3 p-1 rounded-xl bg-slate-200/90 border border-slate-300/80">
          {(
            [
              { key: 'kabel', label: '1. Kabel UTP T568B' },
              { key: 'subnet', label: '2. Subnetting IPv4' },
              { key: 'cli', label: '3. Diagnostik CLI' },
            ] as { key: TkjLabTab; label: string }[]
          ).map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-3 py-2.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#081236] text-white shadow-xs'
                    : 'text-slate-700 hover:text-[#0B1741]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: SUSUN KABEL UTP T568B */}
        {activeTab === 'kabel' && (
          <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Cable className="w-5 h-5 text-[#1554B8]" />
                <h1 className="text-base sm:text-lg font-black text-[#0B1741]">
                  Crimping Kabel UTP Straight-Through (Standar T568B)
                </h1>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedWires([]);
                  setWireStatus(null);
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-rose-600 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Ketuk 8 helai kabel di bawah secara berurutan dari <strong>Pin 1 sampai Pin 8</strong> sesuai standar <strong>T568B</strong> sebelum dikunci ke konektor RJ-45.
            </p>

            {/* Slot Konektor RJ-45 */}
            <div className="rounded-xl bg-[#0B1741] p-4 border border-[#223C94] space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-sky-200">
                Susunan Pin Konektor RJ-45 ({selectedWires.length}/8)
              </p>
              {selectedWires.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-300/80">
                  Pilih helai kabel pertama (Putih Oranye) di bawah...
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {selectedWires.map((wire, idx) => (
                    <button
                      key={wire.id}
                      type="button"
                      onClick={() => {
                        setSelectedWires((prev) => prev.filter((w) => w.id !== wire.id));
                        setWireStatus(null);
                      }}
                      className={`px-3 py-2 rounded-lg border text-xs font-bold text-left cursor-pointer ${wire.color}`}
                    >
                      Pin {idx + 1}: {wire.label.replace(/^\d+\.\s*/, '')}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {wireStatus && (
              <div
                className={`rounded-xl p-3.5 border border-l-4 text-xs flex items-start gap-2.5 ${
                  wireStatus.ok
                    ? 'bg-emerald-50 border-emerald-200 border-l-[#1DB954] text-emerald-950'
                    : 'bg-rose-50 border-rose-200 border-l-rose-600 text-rose-950'
                }`}
              >
                {wireStatus.ok ? (
                  <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <p className="font-semibold leading-relaxed">{wireStatus.msg}</p>
              </div>
            )}

            {/* Pilihan Kabel Acak */}
            <div className="flex flex-wrap gap-2">
              {remainingWires.map((wire) => (
                <button
                  key={wire.id}
                  type="button"
                  onClick={() => {
                    setSelectedWires((prev) => [...prev, wire]);
                    setWireStatus(null);
                  }}
                  className={`px-3 py-2 rounded-lg border text-xs font-bold cursor-pointer transition-transform active:scale-95 ${wire.color}`}
                >
                  + {wire.label.replace(/^\d+\.\s*/, '')}
                </button>
              ))}
            </div>

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={handleCheckWires}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1DB954] hover:bg-[#189e47] text-white text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Uji LAN Tester</span>
              </button>
            </div>
          </section>
        )}

        {/* TAB 2: KALKULATOR SUBNETTING IPV4 */}
        {activeTab === 'subnet' && (
          <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-5">
            <div>
              <h1 className="text-base sm:text-lg font-black text-[#0B1741]">
                Simulator Subnetting IPv4 (Blok 192.168.10.{hostOctet}/{prefix})
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Geser prefix CIDR dan oktet host untuk mengamati perubahan Network ID, rentang IP valid, serta Broadcast Address secara langsung.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex justify-between text-xs font-extrabold">
                  <span>Prefix CIDR</span>
                  <span className="text-[#1554B8]">/{prefix}</span>
                </div>
                <input
                  type="range"
                  min={24}
                  max={30}
                  value={prefix}
                  onChange={(e) => setPrefix(Number(e.target.value))}
                  className="w-full accent-[#1554B8] cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex justify-between text-xs font-extrabold">
                  <span>Oktet ke-4 IP Host</span>
                  <span className="text-[#1554B8]">192.168.10.{hostOctet}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={254}
                  value={hostOctet}
                  onChange={(e) => setHostOctet(Number(e.target.value))}
                  className="w-full accent-[#1DB954] cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200">
                <p className="text-slate-500 font-bold">Subnet Mask</p>
                <p className="mt-1 font-mono text-sm font-extrabold text-[#0B1741]">
                  255.255.255.{subnetMaskLastOctet}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200">
                <p className="text-slate-500 font-bold">Jumlah Host Valid</p>
                <p className="mt-1 font-mono text-sm font-extrabold text-[#0B1741]">
                  {validHostsCount} perangkat
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-slate-500 font-bold">Network ID</p>
                <p className="mt-1 font-mono text-sm font-extrabold text-[#1554B8]">
                  192.168.10.{networkLastOctet}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-slate-500 font-bold">Broadcast Address</p>
                <p className="mt-1 font-mono text-sm font-extrabold text-rose-700">
                  192.168.10.{broadcastLastOctet}
                </p>
              </div>
              <div className="sm:col-span-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <p className="text-emerald-900 font-bold">Rentang IP Valid untuk Komputer Klien</p>
                <p className="mt-1 font-mono text-sm font-extrabold text-emerald-950">
                  192.168.10.{firstHost} s/d 192.168.10.{lastHost}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* TAB 3: TERMINAL DIAGNOSTIK JARINGAN */}
        {activeTab === 'cli' && (
          <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-[#1DB954]" />
                <h1 className="text-base sm:text-lg font-black text-[#0B1741]">
                  Simulasi Command Prompt Diagnostik Jaringan
                </h1>
              </div>
              <button
                type="button"
                onClick={() =>
                  setCliOutput(['Terminal dibersihkan. Pilih perintah di bawah untuk menjalankan.'])
                }
                className="text-xs font-bold text-slate-500 hover:text-rose-600 cursor-pointer"
              >
                Bersihkan Layar
              </button>
            </div>

            <div className="min-h-52 max-h-72 overflow-y-auto rounded-xl bg-[#0B1224] text-emerald-300 font-mono text-xs p-4 space-y-1">
              {cliOutput.map((line, idx) => (
                <div key={idx} className="leading-relaxed">
                  {line}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => runCliCommand('ipconfig')}
                className="px-3.5 py-2 rounded-xl bg-[#081236] hover:bg-[#1554B8] text-white font-mono text-xs font-bold transition-colors cursor-pointer"
              >
                Jalankan: ipconfig
              </button>
              <button
                type="button"
                onClick={() => runCliCommand('ping')}
                className="px-3.5 py-2 rounded-xl bg-[#081236] hover:bg-[#1554B8] text-white font-mono text-xs font-bold transition-colors cursor-pointer"
              >
                Jalankan: ping 192.168.10.1
              </button>
              <button
                type="button"
                onClick={() => runCliCommand('nslookup')}
                className="px-3.5 py-2 rounded-xl bg-[#081236] hover:bg-[#1554B8] text-white font-mono text-xs font-bold transition-colors cursor-pointer"
              >
                Jalankan: nslookup portal.binanusa.sch.id
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}