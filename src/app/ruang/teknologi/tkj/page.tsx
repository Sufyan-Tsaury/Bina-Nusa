'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Network,
  Cable,
  CheckCircle2,
  RotateCcw,
  Monitor,
  Router as RouterIcon,
  Server,
  Globe,
  Trash2,
  ShieldCheck,
  Wrench,
  Send,
  X,
  Calculator,
  Terminal,
  Play,
  AlertCircle,
} from 'lucide-react';
import { completeRoomActivity } from '@/lib/storage';
import { playSfx } from '@/lib/soundEngine';
import SoundToggleButton from '@/components/SoundToggleButton';

type LabModuleTab = 'topologi' | 'crimping' | 'subnetting' | 'linux';
type MissionId = 'misi-1' | 'misi-2' | 'misi-3';
type CableType = 'straight' | 'crossover';
type DeviceKind = 'isp' | 'mikrotik' | 'switch' | 'pc';

interface PortDef {
  id: string;
  label: string;
}

interface CoordPoint {
  x: number;
  y: number;
}

interface DeviceNode {
  id: string;
  name: string;
  kind: DeviceKind;
  desktop: CoordPoint;
  mobile: CoordPoint;
  ports: PortDef[];
}

interface CableConnection {
  id: string;
  fromDevice: string;
  fromPort: string;
  toDevice: string;
  toPort: string;
  type: CableType;
}

interface PcNetworkConfig {
  mode: 'static' | 'dhcp';
  ip: string;
  mask: string;
  gateway: string;
  dns: string;
}

interface MikroTikConfig {
  ether1Ip: string;
  ether1Mask: string;
  ispGateway: string;
  ether2Ip: string;
  ether2Mask: string;
  dhcpEnabled: boolean;
  natMasquerade: boolean;
}

interface MissionScenario {
  id: MissionId;
  badge: string;
  title: string;
  objective: string;
  checklist: string[];
  devices: DeviceNode[];
  initialCables: CableConnection[];
  initialPcConfigs: Record<string, PcNetworkConfig>;
  initialMikroTik: MikroTikConfig;
  targetPingHint: string;
}

const ISP_IP = '202.150.10.1';
const ISP_MASK = '255.255.255.252';

const MISSIONS: Record<MissionId, MissionScenario> = {
  'misi-1': {
    id: 'misi-1',
    badge: 'Misi 1 • Dasar LAN',
    title: 'Koneksi Peer-to-Peer (PC 1 ↔ PC 2)',
    objective:
      'Hubungkan PC 1 dan PC 2 menggunakan jenis kabel yang tepat, atur IP Address satu jaringan, lalu uji ping antar-PC.',
    checklist: [
      'Pasang kabel Cross-Over dari PC 1 (eth0) ke PC 2 (eth0)',
      'Atur PC 1 ke IP 192.168.1.10 dan PC 2 ke IP 192.168.1.20 (Mask 255.255.255.0)',
      'Buka Command Prompt PC 1 lalu jalankan ping 192.168.1.20 hingga Reply',
    ],
    devices: [
      {
        id: 'pc1',
        name: 'PC 1',
        kind: 'pc',
        desktop: { x: 26, y: 52 },
        mobile: { x: 50, y: 26 },
        ports: [{ id: 'eth0', label: 'eth0' }],
      },
      {
        id: 'pc2',
        name: 'PC 2',
        kind: 'pc',
        desktop: { x: 74, y: 52 },
        mobile: { x: 50, y: 74 },
        ports: [{ id: 'eth0', label: 'eth0' }],
      },
    ],
    initialCables: [],
    initialPcConfigs: {
      pc1: { mode: 'static', ip: '', mask: '255.255.255.0', gateway: '', dns: '' },
      pc2: { mode: 'static', ip: '', mask: '255.255.255.0', gateway: '', dns: '' },
    },
    initialMikroTik: {
      ether1Ip: '',
      ether1Mask: '255.255.255.252',
      ispGateway: ISP_IP,
      ether2Ip: '',
      ether2Mask: '255.255.255.0',
      dhcpEnabled: false,
      natMasquerade: false,
    },
    targetPingHint: 'ping 192.168.1.20',
  },
  'misi-2': {
    id: 'misi-2',
    badge: 'Misi 2 • Routing & NAT',
    title: 'Konfigurasi Router MikroTik ke Internet',
    objective:
      'Rakit jalur ISP → MikroTik → PC 1, konfigurasi IP ether1/ether2 & Firewall NAT Masquerade, lalu hubungkan PC 1 ke internet.',
    checklist: [
      'Pasang kabel Straight-Through: ISP (wan) ↔ MikroTik (ether1) dan MikroTik (ether2) ↔ PC 1 (eth0)',
      'Di MikroTik: isi ether1 = 202.150.10.2 (mask 255.255.255.252), ether2 = 192.168.10.1 (mask 255.255.255.0), dan aktifkan NAT Masquerade',
      'Atur PC 1 (Static 192.168.10.10 / Gateway 192.168.10.1 atau aktifkan DHCP), lalu ping 8.8.8.8 dari CMD PC 1',
    ],
    devices: [
      {
        id: 'isp',
        name: 'Modem ISP',
        kind: 'isp',
        desktop: { x: 18, y: 52 },
        mobile: { x: 50, y: 15 },
        ports: [{ id: 'wan', label: 'wan' }],
      },
      {
        id: 'mikrotik',
        name: 'MikroTik RB',
        kind: 'mikrotik',
        desktop: { x: 50, y: 52 },
        mobile: { x: 50, y: 50 },
        ports: [
          { id: 'ether1', label: 'ether1' },
          { id: 'ether2', label: 'ether2' },
        ],
      },
      {
        id: 'pc1',
        name: 'PC 1',
        kind: 'pc',
        desktop: { x: 82, y: 52 },
        mobile: { x: 50, y: 85 },
        ports: [{ id: 'eth0', label: 'eth0' }],
      },
    ],
    initialCables: [],
    initialPcConfigs: {
      pc1: { mode: 'static', ip: '', mask: '255.255.255.0', gateway: '', dns: '8.8.8.8' },
    },
    initialMikroTik: {
      ether1Ip: '',
      ether1Mask: '255.255.255.252',
      ispGateway: ISP_IP,
      ether2Ip: '',
      ether2Mask: '255.255.255.0',
      dhcpEnabled: false,
      natMasquerade: false,
    },
    targetPingHint: 'ping 8.8.8.8',
  },
  'misi-3': {
    id: 'misi-3',
    badge: 'Misi 3 • Troubleshooting',
    title: 'Perbaiki Jaringan Lab yang Bermasalah',
    objective:
      'Jaringan kantor berikut gagal mengakses internet (8.8.8.8). Temukan 3 kesalahan pada kabel, MikroTik, dan IP PC 1 lalu perbaiki!',
    checklist: [
      'Periksa jenis kabel antara MikroTik (ether2) dan Switch (port1) — ganti jika salah tipe',
      'Periksa konfigurasi Firewall NAT Masquerade pada Router MikroTik',
      'Periksa alamat Default Gateway pada PC 1 agar sesuai dengan IP ether2 MikroTik, lalu ping 8.8.8.8',
    ],
    devices: [
      {
        id: 'isp',
        name: 'Modem ISP',
        kind: 'isp',
        desktop: { x: 14, y: 50 },
        mobile: { x: 50, y: 11 },
        ports: [{ id: 'wan', label: 'wan' }],
      },
      {
        id: 'mikrotik',
        name: 'MikroTik RB',
        kind: 'mikrotik',
        desktop: { x: 38, y: 50 },
        mobile: { x: 50, y: 36 },
        ports: [
          { id: 'ether1', label: 'ether1' },
          { id: 'ether2', label: 'ether2' },
        ],
      },
      {
        id: 'switch',
        name: 'Switch LAN',
        kind: 'switch',
        desktop: { x: 62, y: 50 },
        mobile: { x: 50, y: 61 },
        ports: [
          { id: 'port1', label: 'port1' },
          { id: 'port2', label: 'port2' },
          { id: 'port3', label: 'port3' },
        ],
      },
      {
        id: 'pc1',
        name: 'PC 1',
        kind: 'pc',
        desktop: { x: 86, y: 28 },
        mobile: { x: 26, y: 87 },
        ports: [{ id: 'eth0', label: 'eth0' }],
      },
      {
        id: 'pc2',
        name: 'PC 2',
        kind: 'pc',
        desktop: { x: 86, y: 72 },
        mobile: { x: 74, y: 87 },
        ports: [{ id: 'eth0', label: 'eth0' }],
      },
    ],
    initialCables: [
      {
        id: 'cab-1',
        fromDevice: 'isp',
        fromPort: 'wan',
        toDevice: 'mikrotik',
        toPort: 'ether1',
        type: 'straight',
      },
      {
        id: 'cab-2',
        fromDevice: 'mikrotik',
        fromPort: 'ether2',
        toDevice: 'switch',
        toPort: 'port1',
        type: 'crossover',
      },
      {
        id: 'cab-3',
        fromDevice: 'switch',
        fromPort: 'port2',
        toDevice: 'pc1',
        toPort: 'eth0',
        type: 'straight',
      },
      {
        id: 'cab-4',
        fromDevice: 'switch',
        fromPort: 'port3',
        toDevice: 'pc2',
        toPort: 'eth0',
        type: 'straight',
      },
    ],
    initialPcConfigs: {
      pc1: {
        mode: 'static',
        ip: '192.168.10.11',
        mask: '255.255.255.0',
        gateway: '192.168.99.1',
        dns: '8.8.8.8',
      },
      pc2: {
        mode: 'static',
        ip: '192.168.10.12',
        mask: '255.255.255.0',
        gateway: '192.168.10.1',
        dns: '8.8.8.8',
      },
    },
    initialMikroTik: {
      ether1Ip: '202.150.10.2',
      ether1Mask: '255.255.255.252',
      ispGateway: ISP_IP,
      ether2Ip: '192.168.10.1',
      ether2Mask: '255.255.255.0',
      dhcpEnabled: true,
      natMasquerade: false,
    },
    targetPingHint: 'ping 8.8.8.8',
  },
};

/* --- DATA CRIMPING KABEL UTP --- */
type WireColorId =
  | 'putih-hijau'
  | 'hijau'
  | 'putih-oranye'
  | 'biru'
  | 'putih-biru'
  | 'oranye'
  | 'putih-coklat'
  | 'coklat';

interface WireMeta {
  id: WireColorId;
  label: string;
  shortLabel: string;
  bgClass: string;
  borderClass: string;
}

const UTP_WIRES: WireMeta[] = [
  {
    id: 'putih-oranye',
    label: 'Putih Oranye',
    shortLabel: 'P. Oranye',
    bgClass: 'bg-[repeating-linear-gradient(45deg,#ffffff,#ffffff_4px,#f97316_4px,#f97316_8px)]',
    borderClass: 'border-orange-500',
  },
  {
    id: 'oranye',
    label: 'Oranye',
    shortLabel: 'Oranye',
    bgClass: 'bg-orange-500',
    borderClass: 'border-orange-600',
  },
  {
    id: 'putih-hijau',
    label: 'Putih Hijau',
    shortLabel: 'P. Hijau',
    bgClass: 'bg-[repeating-linear-gradient(45deg,#ffffff,#ffffff_4px,#16a34a_4px,#16a34a_8px)]',
    borderClass: 'border-green-600',
  },
  {
    id: 'biru',
    label: 'Biru',
    shortLabel: 'Biru',
    bgClass: 'bg-blue-600',
    borderClass: 'border-blue-700',
  },
  {
    id: 'putih-biru',
    label: 'Putih Biru',
    shortLabel: 'P. Biru',
    bgClass: 'bg-[repeating-linear-gradient(45deg,#ffffff,#ffffff_4px,#2563eb_4px,#2563eb_8px)]',
    borderClass: 'border-blue-600',
  },
  {
    id: 'hijau',
    label: 'Hijau',
    shortLabel: 'Hijau',
    bgClass: 'bg-green-600',
    borderClass: 'border-green-700',
  },
  {
    id: 'putih-coklat',
    label: 'Putih Coklat',
    shortLabel: 'P. Coklat',
    bgClass: 'bg-[repeating-linear-gradient(45deg,#ffffff,#ffffff_4px,#78350f_4px,#78350f_8px)]',
    borderClass: 'border-amber-900',
  },
  {
    id: 'coklat',
    label: 'Coklat',
    shortLabel: 'Coklat',
    bgClass: 'bg-amber-900',
    borderClass: 'border-amber-950',
  },
];

const T568A_PINOUT: WireColorId[] = [
  'putih-hijau',
  'hijau',
  'putih-oranye',
  'biru',
  'putih-biru',
  'oranye',
  'putih-coklat',
  'coklat',
];

const T568B_PINOUT: WireColorId[] = [
  'putih-oranye',
  'oranye',
  'putih-hijau',
  'biru',
  'putih-biru',
  'hijau',
  'putih-coklat',
  'coklat',
];

/* --- DATA LAB SUBNETTING --- */
interface SubnetChallenge {
  id: string;
  level: string;
  prompt: string;
  givenIp: string;
  maskAnswer: string;
  networkAnswer: string;
  broadcastAnswer: string;
  usableHostsAnswer: string;
  hint: string;
}

const SUBNET_CHALLENGES: SubnetChallenge[] = [
  {
    id: 'sub-1',
    level: 'Latihan 1 • Dasar /24',
    prompt: 'Diketahui komputer klien menggunakan alamat IP 192.168.10.25/24. Hitung parameter jaringannya:',
    givenIp: '192.168.10.25/24',
    maskAnswer: '255.255.255.0',
    networkAnswer: '192.168.10.0',
    broadcastAnswer: '192.168.10.255',
    usableHostsAnswer: '254',
    hint: 'Prefix /24 menyisakan 8 bit host: 2^8 - 2 = 254 host valid.',
  },
  {
    id: 'sub-2',
    level: 'Latihan 2 • Subnetting /26',
    prompt: 'Ruang Lab TKJ menggunakan blok 192.168.20.70/26. Tentukan Subnet Mask, Network ID, Broadcast, dan total host valid:',
    givenIp: '192.168.20.70/26',
    maskAnswer: '255.255.255.192',
    networkAnswer: '192.168.20.64',
    broadcastAnswer: '192.168.20.127',
    usableHostsAnswer: '62',
    hint: 'Kelipatan blok /26 adalah 256 - 192 = 64 (0, 64, 128, 192). Angka 70 masuk ke blok 64–127.',
  },
  {
    id: 'sub-3',
    level: 'Latihan 3 • Point-to-Point Router /30',
    prompt: 'Kabel WAN antara Modem ISP dan MikroTik memakai 202.150.10.2/30. Hitung detail subnetting-nya:',
    givenIp: '202.150.10.2/30',
    maskAnswer: '255.255.255.252',
    networkAnswer: '202.150.10.0',
    broadcastAnswer: '202.150.10.3',
    usableHostsAnswer: '2',
    hint: 'Prefix /30 hanya memiliki 2 bit host: 2^2 - 2 = 2 IP valid (cocok untuk sambungan 2 router).',
  },
];

function parseIpv4(ip: string): number[] | null {
  const trimmed = ip.trim();
  const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(trimmed);
  if (!match) return null;
  const octets = [Number(match[1]), Number(match[2]), Number(match[3]), Number(match[4])];
  if (octets.some((o) => o < 0 || o > 255)) return null;
  return octets;
}

function ipToInt(octets: number[]): number {
  return (
    ((octets[0] << 24) >>> 0) +
    ((octets[1] << 16) >>> 0) +
    ((octets[2] << 8) >>> 0) +
    (octets[3] >>> 0)
  );
}

function isSameSubnet(ipA: string, ipB: string, maskStr: string): boolean {
  const a = parseIpv4(ipA);
  const b = parseIpv4(ipB);
  const m = parseIpv4(maskStr);
  if (!a || !b || !m) return false;
  const intA = ipToInt(a);
  const intB = ipToInt(b);
  const intM = ipToInt(m);
  if (intA === intB) return false;
  const netA = (intA & intM) >>> 0;
  const netB = (intB & intM) >>> 0;
  if (netA !== netB) return false;
  const hostMask = (~intM) >>> 0;
  const hostA = (intA & hostMask) >>> 0;
  const hostB = (intB & hostMask) >>> 0;
  if (hostA === 0 || hostA === hostMask || hostB === 0 || hostB === hostMask) return false;
  return true;
}

export default function TkjLabPage() {
  const router = useRouter();
  const [activeLabTab, setActiveLabTab] = useState<LabModuleTab>('topologi');

  /* ==================== STATE TAB 1: TOPOLOGI & MIKROTIK ==================== */
  const [missionId, setMissionId] = useState<MissionId>('misi-1');
  const [isMobileView, setIsMobileView] = useState(false);
  const scenario = MISSIONS[missionId];

  useEffect(() => {
    const checkViewport = () => setIsMobileView(window.innerWidth < 640);
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const [cables, setCables] = useState<CableConnection[]>(scenario.initialCables);
  const [pcConfigs, setPcConfigs] = useState<Record<string, PcNetworkConfig>>(
    scenario.initialPcConfigs
  );
  const [mikrotik, setMikrotik] = useState<MikroTikConfig>(scenario.initialMikroTik);

  const [wiringMode, setWiringMode] = useState<CableType | null>(null);
  const [pendingPort, setPendingPort] = useState<{ deviceId: string; portId: string } | null>(
    null
  );
  const [canvasNotice, setCanvasNotice] = useState<{ ok: boolean; text: string } | null>(null);

  const [openDeviceId, setOpenDeviceId] = useState<string | null>(null);
  const [mikrotikTab, setMikrotikTab] = useState<'ip' | 'dhcp' | 'nat'>('ip');
  const [pcTab, setPcTab] = useState<'adapter' | 'cmd'>('adapter');
  const [cmdHistory, setCmdHistory] = useState<Record<string, string[]>>({
    pc1: ['Microsoft Windows [Lab TKJ Bina Nusa]', 'Ketik perintah seperti: ipconfig atau ping ...'],
    pc2: ['Microsoft Windows [Lab TKJ Bina Nusa]', 'Ketik perintah seperti: ipconfig atau ping ...'],
  });
  const [cmdInput, setCmdInput] = useState('');

  const [solvedMissions, setSolvedMissions] = useState<Record<MissionId, boolean>>({
    'misi-1': false,
    'misi-2': false,
    'misi-3': false,
  });

  /* ==================== STATE TAB 2: CRIMPING KABEL UTP ==================== */
  const [crimpingTarget, setCrimpingTarget] = useState<'straight' | 'crossover'>('straight');
  const [activeConnector, setActiveConnector] = useState<'A' | 'B'>('A');
  const [pinsA, setPinsA] = useState<(WireColorId | null)[]>(Array(8).fill(null));
  const [pinsB, setPinsB] = useState<(WireColorId | null)[]>(Array(8).fill(null));
  const [testerStep, setTesterStep] = useState<number | null>(null);
  const [crimpingResult, setCrimpingResult] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  /* ==================== STATE TAB 3: SUBNETTING IP ==================== */
  const [subnetIdx, setSubnetIdx] = useState(0);
  const currentSubnet = SUBNET_CHALLENGES[subnetIdx];
  const [subMaskIn, setSubMaskIn] = useState('');
  const [subNetIn, setSubNetIn] = useState('');
  const [subBcastIn, setSubBcastIn] = useState('');
  const [subHostIn, setSubHostIn] = useState('');
  const [subnetFeedback, setSubnetFeedback] = useState<{
    checked: boolean;
    maskOk: boolean;
    netOk: boolean;
    bcastOk: boolean;
    hostOk: boolean;
  } | null>(null);

  /* ==================== STATE TAB 4: TERMINAL LINUX SERVER ==================== */
  const [linuxIpConfigured, setLinuxIpConfigured] = useState(false);
  const [linuxBindInstalled, setLinuxBindInstalled] = useState(false);
  const [linuxWebFolderReady, setLinuxWebFolderReady] = useState(false);
  const [linuxChmodDone, setLinuxChmodDone] = useState(false);
  const [linuxLog, setLinuxLog] = useState<string[]>([
    'Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-generic x86_64)',
    'Selamat datang di Lab Terminal Linux Server TKJ!',
    'Ketik "help" atau klik tombol perintah cepat di bawah untuk memulai praktik.',
  ]);
  const [linuxInput, setLinuxInput] = useState('');
  const linuxTerminalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (linuxTerminalRef.current) {
      linuxTerminalRef.current.scrollTop = linuxTerminalRef.current.scrollHeight;
    }
  }, [linuxLog]);

  /* ==================== LOGIKA TAB 1: TOPOLOGI ==================== */
  const getDevicePos = (dev: DeviceNode): CoordPoint =>
    isMobileView ? dev.mobile : dev.desktop;

  const loadMission = (nextId: MissionId) => {
    playSfx('tab');
    const nextScenario = MISSIONS[nextId];
    setMissionId(nextId);
    setCables(nextScenario.initialCables.map((c) => ({ ...c })));
    setPcConfigs(
      Object.fromEntries(
        Object.entries(nextScenario.initialPcConfigs).map(([k, v]) => [k, { ...v }])
      )
    );
    setMikrotik({ ...nextScenario.initialMikroTik });
    setWiringMode(null);
    setPendingPort(null);
    setCanvasNotice(null);
    setOpenDeviceId(null);
    setCmdHistory({
      pc1: ['Microsoft Windows [Lab TKJ Bina Nusa]', `Target uji: ${nextScenario.targetPingHint}`],
      pc2: ['Microsoft Windows [Lab TKJ Bina Nusa]', `Target uji: ${nextScenario.targetPingHint}`],
    });
  };

  const evaluateCableHealth = (cab: CableConnection): { valid: boolean; reason: string } => {
    const devA = scenario.devices.find((d) => d.id === cab.fromDevice);
    const devB = scenario.devices.find((d) => d.id === cab.toDevice);
    if (!devA || !devB) return { valid: false, reason: 'Perangkat tidak ditemukan.' };

    const isSameKind = devA.kind === devB.kind;
    if (isSameKind && cab.type !== 'crossover') {
      return {
        valid: false,
        reason: `${devA.name} ke ${devB.name} adalah perangkat sejenis. Wajib memakai kabel Cross-Over!`,
      };
    }
    if (!isSameKind && cab.type !== 'straight') {
      return {
        valid: false,
        reason: `${devA.name} ke ${devB.name} adalah perangkat berbeda jenis. Wajib memakai kabel Straight-Through!`,
      };
    }
    return { valid: true, reason: 'Link fisik UP (1000 Mbps Full-Duplex)' };
  };

  const isPortUsed = (deviceId: string, portId: string) =>
    cables.some(
      (c) =>
        (c.fromDevice === deviceId && c.fromPort === portId) ||
        (c.toDevice === deviceId && c.toPort === portId)
    );

  const handlePortClick = (deviceId: string, portId: string) => {
    if (!wiringMode) {
      playSfx('click');
      setOpenDeviceId(deviceId);
      return;
    }

    if (isPortUsed(deviceId, portId)) {
      playSfx('error');
      setCanvasNotice({
        ok: false,
        text: `Port ${portId} sudah terpasang kabel. Ketuk label kabel pada kanvas jika ingin melepasnya.`,
      });
      return;
    }

    if (!pendingPort) {
      playSfx('click');
      setPendingPort({ deviceId, portId });
      const dev = scenario.devices.find((d) => d.id === deviceId);
      setCanvasNotice({
        ok: true,
        text: `Ujung pertama terpasang di ${dev?.name} (${portId}). Pilih port tujuan...`,
      });
      return;
    }

    if (pendingPort.deviceId === deviceId) {
      playSfx('error');
      setCanvasNotice({
        ok: false,
        text: 'Tidak bisa menyambungkan kabel ke perangkat yang sama.',
      });
      setPendingPort(null);
      return;
    }

    const newCable: CableConnection = {
      id: `cab-${Date.now()}`,
      fromDevice: pendingPort.deviceId,
      fromPort: pendingPort.portId,
      toDevice: deviceId,
      toPort: portId,
      type: wiringMode,
    };

    const health = evaluateCableHealth(newCable);
    playSfx(health.valid ? 'cablePlug' : 'error');
    setCables((prev) => [...prev, newCable]);
    setPendingPort(null);
    setWiringMode(null);
    setCanvasNotice({
      ok: health.valid,
      text: health.valid
        ? `Kabel ${wiringMode === 'straight' ? 'Straight-Through' : 'Cross-Over'} terhubung! ${health.reason}`
        : `Peringatan Kabel: ${health.reason}`,
    });
  };

  const handleRemoveCable = (cableId: string) => {
    playSfx('cableUnplug');
    setCables((prev) => prev.filter((c) => c.id !== cableId));
    setCanvasNotice({ ok: true, text: 'Kabel dilepas dari port.' });
  };

  const findConnectedNeighbor = (
    deviceId: string,
    portId?: string
  ): {
    neighborId: string;
    neighborPort: string;
    cable: CableConnection;
    valid: boolean;
    reason: string;
  } | null => {
    const cab = cables.find(
      (c) =>
        (c.fromDevice === deviceId && (!portId || c.fromPort === portId)) ||
        (c.toDevice === deviceId && (!portId || c.toPort === portId))
    );
    if (!cab) return null;
    const health = evaluateCableHealth(cab);
    if (cab.fromDevice === deviceId) {
      return {
        neighborId: cab.toDevice,
        neighborPort: cab.toPort,
        cable: cab,
        valid: health.valid,
        reason: health.reason,
      };
    }
    return {
      neighborId: cab.fromDevice,
      neighborPort: cab.fromPort,
      cable: cab,
      valid: health.valid,
      reason: health.reason,
    };
  };

  const handleRequestDhcp = (pcId: string) => {
    const pcLink = findConnectedNeighbor(pcId, 'eth0');
    if (!pcLink) {
      playSfx('error');
      setCanvasNotice({ ok: false, text: 'Kabel jaringan PC belum terpasang!' });
      return;
    }
    if (!pcLink.valid) {
      playSfx('error');
      setCanvasNotice({ ok: false, text: pcLink.reason });
      return;
    }

    let reachesMikrotikLan = false;
    if (pcLink.neighborId === 'mikrotik' && pcLink.neighborPort === 'ether2') {
      reachesMikrotikLan = true;
    } else if (pcLink.neighborId === 'switch') {
      const swToMt = findConnectedNeighbor('mikrotik', 'ether2');
      if (swToMt && swToMt.neighborId === 'switch' && swToMt.valid) {
        reachesMikrotikLan = true;
      }
    }

    if (!reachesMikrotikLan || !mikrotik.dhcpEnabled || !parseIpv4(mikrotik.ether2Ip)) {
      playSfx('error');
      setPcConfigs((prev) => ({
        ...prev,
        [pcId]: {
          ...prev[pcId],
          mode: 'dhcp',
          ip: '169.254.12.44',
          mask: '255.255.0.0',
          gateway: '',
          dns: '',
        },
      }));
      setCanvasNotice({
        ok: false,
        text: 'DHCP Discover gagal! Pastikan DHCP Server pada ether2 MikroTik aktif dan kabel terhubung.',
      });
      return;
    }

    const mtOctets = parseIpv4(mikrotik.ether2Ip)!;
    const assignedLastOctet = pcId === 'pc1' ? 101 : 102;
    const assignedIp = `${mtOctets[0]}.${mtOctets[1]}.${mtOctets[2]}.${assignedLastOctet}`;

    playSfx('success');
    setPcConfigs((prev) => ({
      ...prev,
      [pcId]: {
        mode: 'dhcp',
        ip: assignedIp,
        mask: mikrotik.ether2Mask,
        gateway: mikrotik.ether2Ip,
        dns: '8.8.8.8',
      },
    }));
    setCanvasNotice({
      ok: true,
      text: `DHCP ACK diterima! ${pcId.toUpperCase()} memperoleh IP ${assignedIp} dari MikroTik.`,
    });
  };

  const executePcCommand = (pcId: string, rawCmd: string) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();
    const cfg = pcConfigs[pcId];
    const appendLines = (lines: string[]) => {
      setCmdHistory((prev) => ({
        ...prev,
        [pcId]: [...(prev[pcId] || []), `C:\\Users\\Teknisi> ${cmd}`, ...lines],
      }));
    };

    if (lower === 'cls' || lower === 'clear') {
      playSfx('click');
      setCmdHistory((prev) => ({ ...prev, [pcId]: [] }));
      return;
    }

    if (lower === 'ipconfig') {
      playSfx('click');
      appendLines([
        'Ethernet adapter Ethernet0:',
        `   DHCP Enabled. . . . . . . . . . . : ${cfg.mode === 'dhcp' ? 'Yes' : 'No'}`,
        `   IPv4 Address. . . . . . . . . . . : ${cfg.ip || '0.0.0.0 (Belum diatur)'}`,
        `   Subnet Mask . . . . . . . . . . . : ${cfg.mask || '0.0.0.0'}`,
        `   Default Gateway . . . . . . . . . : ${cfg.gateway || '(Kosong)'}`,
        `   DNS Servers . . . . . . . . . . . : ${cfg.dns || '(Kosong)'}`,
      ]);
      return;
    }

    if (lower.startsWith('ping ')) {
      const target = lower.replace('ping ', '').trim();
      if (!parseIpv4(cfg.ip)) {
        playSfx('error');
        appendLines(['PING: transmit failed. IPv4 Address pada PC ini belum diatur.']);
        return;
      }

      const pcLink = findConnectedNeighbor(pcId, 'eth0');
      if (!pcLink) {
        playSfx('error');
        appendLines(['PING: transmit failed. Kabel LAN pada eth0 belum terpasang.']);
        return;
      }
      if (!pcLink.valid) {
        playSfx('error');
        appendLines([`PING: transmit failed. ${pcLink.reason}`]);
        return;
      }

      const otherPcId = Object.keys(pcConfigs).find(
        (id) => id !== pcId && pcConfigs[id].ip === target
      );
      if (otherPcId) {
        const otherCfg = pcConfigs[otherPcId];
        if (!isSameSubnet(cfg.ip, otherCfg.ip, cfg.mask)) {
          playSfx('error');
          appendLines([
            `Pinging ${target} with 32 bytes of data:`,
            'Destination host unreachable. (IP kedua PC tidak berada dalam satu subnet yang sama)',
          ]);
          return;
        }

        const directPeer = pcLink.neighborId === otherPcId;
        const viaSwitch =
          pcLink.neighborId === 'switch' &&
          findConnectedNeighbor(otherPcId, 'eth0')?.neighborId === 'switch' &&
          findConnectedNeighbor(otherPcId, 'eth0')?.valid;

        if (directPeer || viaSwitch) {
          playSfx('success');
          appendLines([
            `Pinging ${target} with 32 bytes of data:`,
            `Reply from ${target}: bytes=32 time<1ms TTL=128`,
            `Reply from ${target}: bytes=32 time<1ms TTL=128`,
            'Packets: Sent = 2, Received = 2, Lost = 0 (0% loss)',
          ]);
          if (missionId === 'misi-1') {
            setSolvedMissions((prev) => ({ ...prev, 'misi-1': true }));
            completeRoomActivity('teknologi', 'tkj-misi-1', 30);
          }
          return;
        }
      }

      let reachesMikrotikLan = false;
      if (pcLink.neighborId === 'mikrotik' && pcLink.neighborPort === 'ether2') {
        reachesMikrotikLan = true;
      } else if (pcLink.neighborId === 'switch') {
        const swToMt = findConnectedNeighbor('mikrotik', 'ether2');
        if (!swToMt || swToMt.neighborId !== 'switch') {
          playSfx('error');
          appendLines([
            `Pinging ${target} with 32 bytes of data:`,
            'Request timed out. (Switch belum terhubung ke port ether2 MikroTik)',
          ]);
          return;
        }
        if (!swToMt.valid) {
          playSfx('error');
          appendLines([`PING: transmit failed. ${swToMt.reason}`]);
          return;
        }
        reachesMikrotikLan = true;
      }

      if (reachesMikrotikLan && target === mikrotik.ether2Ip) {
        if (!isSameSubnet(cfg.ip, mikrotik.ether2Ip, cfg.mask)) {
          playSfx('error');
          appendLines([
            `Pinging ${target} with 32 bytes of data:`,
            'Destination host unreachable. (IP PC dan IP ether2 MikroTik beda subnet)',
          ]);
          return;
        }
        playSfx('success');
        appendLines([
          `Pinging ${target} with 32 bytes of data:`,
          `Reply from ${target}: bytes=32 time=1ms TTL=64`,
          `Reply from ${target}: bytes=32 time=1ms TTL=64`,
          'Packets: Sent = 2, Received = 2, Lost = 0 (0% loss)',
        ]);
        return;
      }

      if (target === '8.8.8.8' || target === '1.1.1.1' || target === ISP_IP) {
        if (!reachesMikrotikLan) {
          playSfx('error');
          appendLines([
            `Pinging ${target} with 32 bytes of data:`,
            'Request timed out. (PC belum terhubung ke jalur LAN MikroTik)',
          ]);
          return;
        }
        if (!isSameSubnet(cfg.ip, mikrotik.ether2Ip, cfg.mask)) {
          playSfx('error');
          appendLines([
            `Pinging ${target} with 32 bytes of data:`,
            'Destination host unreachable. (IP PC tidak satu jaringan dengan ether2 MikroTik)',
          ]);
          return;
        }
        if (cfg.gateway.trim() !== mikrotik.ether2Ip.trim()) {
          playSfx('error');
          appendLines([
            `Pinging ${target} with 32 bytes of data:`,
            `Request timed out. (Default Gateway PC "${cfg.gateway || 'kosong'}" tidak mengarah ke IP ether2 MikroTik "${mikrotik.ether2Ip}")`,
          ]);
          return;
        }
        const mtToIsp = findConnectedNeighbor('mikrotik', 'ether1');
        if (!mtToIsp || mtToIsp.neighborId !== 'isp') {
          playSfx('error');
          appendLines([
            `Pinging ${target} with 32 bytes of data:`,
            'Destination net unreachable. (Port ether1 MikroTik belum terhubung ke Modem ISP)',
          ]);
          return;
        }
        if (!mtToIsp.valid) {
          playSfx('error');
          appendLines([`PING: transmit failed. ${mtToIsp.reason}`]);
          return;
        }
        if (!isSameSubnet(mikrotik.ether1Ip, ISP_IP, mikrotik.ether1Mask)) {
          playSfx('error');
          appendLines([
            `Pinging ${target} with 32 bytes of data:`,
            'Destination net unreachable. (IP ether1 MikroTik belum satu segmen dengan ISP 202.150.10.1/30)',
          ]);
          return;
        }
        if (!mikrotik.natMasquerade) {
          playSfx('error');
          appendLines([
            `Pinging ${target} with 32 bytes of data:`,
            'Request timed out. (Paket sampai ke ISP tetapi balasan hilang karena Firewall NAT Masquerade di MikroTik belum aktif!)',
          ]);
          return;
        }

        playSfx('success');
        appendLines([
          `Pinging ${target} with 32 bytes of data:`,
          `Reply from ${target}: bytes=32 time=14ms TTL=56`,
          `Reply from ${target}: bytes=32 time=13ms TTL=56`,
          'Packets: Sent = 2, Received = 2, Lost = 0 (0% loss) — Koneksi Internet Aktif!',
        ]);
        if (missionId === 'misi-2' || missionId === 'misi-3') {
          setSolvedMissions((prev) => ({ ...prev, [missionId]: true }));
          completeRoomActivity('teknologi', `tkj-${missionId}`, 30);
        }
        return;
      }

      playSfx('error');
      appendLines([`Pinging ${target} with 32 bytes of data:`, 'Request timed out.']);
      return;
    }

    playSfx('error');
    appendLines([`'${cmd}' tidak dikenali. Gunakan: ipconfig, ping <ip>, atau cls.`]);
  };

  /* ==================== LOGIKA TAB 2: CRIMPING UTP ==================== */
  const handlePickWireColor = (color: WireColorId) => {
    setCrimpingResult(null);
    setTesterStep(null);
    if (activeConnector === 'A') {
      const nextEmpty = pinsA.findIndex((p) => p === null);
      if (nextEmpty !== -1) {
        playSfx('cablePlug');
        const updated = [...pinsA];
        updated[nextEmpty] = color;
        setPinsA(updated);
      }
    } else {
      const nextEmpty = pinsB.findIndex((p) => p === null);
      if (nextEmpty !== -1) {
        playSfx('cablePlug');
        const updated = [...pinsB];
        updated[nextEmpty] = color;
        setPinsB(updated);
      }
    }
  };

  const handleClearPin = (side: 'A' | 'B', idx: number) => {
    playSfx('cableUnplug');
    setCrimpingResult(null);
    setTesterStep(null);
    if (side === 'A') {
      const updated = [...pinsA];
      updated[idx] = null;
      setPinsA(updated);
    } else {
      const updated = [...pinsB];
      updated[idx] = null;
      setPinsB(updated);
    }
  };

  const handleResetCrimping = () => {
    playSfx('click');
    setPinsA(Array(8).fill(null));
    setPinsB(Array(8).fill(null));
    setCrimpingResult(null);
    setTesterStep(null);
  };

  const handleRunLanTester = () => {
    if (pinsA.some((p) => p === null) || pinsB.some((p) => p === null)) {
      playSfx('error');
      setCrimpingResult({
        ok: false,
        message: 'Lengkapi seluruh 8 pin pada Konektor A dan Konektor B terlebih dahulu!',
      });
      return;
    }

    let step = 0;
    setTesterStep(0);
    const interval = setInterval(() => {
      step += 1;
      if (step >= 8) {
        clearInterval(interval);
        setTesterStep(7);
      } else {
        setTesterStep(step);
      }
    }, 180);

    if (crimpingTarget === 'straight') {
      const matchB =
        pinsA.every((w, i) => w === T568B_PINOUT[i]) &&
        pinsB.every((w, i) => w === T568B_PINOUT[i]);
      const matchA =
        pinsA.every((w, i) => w === T568A_PINOUT[i]) &&
        pinsB.every((w, i) => w === T568A_PINOUT[i]);

      if (matchB || matchA) {
        playSfx('success');
        setCrimpingResult({
          ok: true,
          message: `Lampu LED 1–8 menyala berurutan! Susunan kabel Straight-Through (${
            matchB ? 'T568B' : 'T568A'
          }) berhasil dikrimping (+25 XP).`,
        });
        completeRoomActivity('teknologi', 'tkj-crimping', 25);
      } else {
        playSfx('error');
        const wrongPins = pinsA
          .map((_, i) =>
            pinsA[i] !== T568B_PINOUT[i] || pinsB[i] !== T568B_PINOUT[i] ? i + 1 : null
          )
          .filter(Boolean);
        setCrimpingResult({
          ok: false,
          message: `Susunan Straight-Through (T568B) belum tepat pada Pin: ${wrongPins.join(', ')}.`,
        });
      }
    } else {
      const validCross =
        (pinsA.every((w, i) => w === T568A_PINOUT[i]) &&
          pinsB.every((w, i) => w === T568B_PINOUT[i])) ||
        (pinsA.every((w, i) => w === T568B_PINOUT[i]) &&
          pinsB.every((w, i) => w === T568A_PINOUT[i]));

      if (validCross) {
        playSfx('success');
        setCrimpingResult({
          ok: true,
          message:
            'Pin TX/RX (1↔3 dan 2↔6) bersilangan sempurna! Kabel Cross-Over siap dipakai (+25 XP).',
        });
        completeRoomActivity('teknologi', 'tkj-crimping', 25);
      } else {
        playSfx('error');
        setCrimpingResult({
          ok: false,
          message:
            'Kabel Cross-Over harus memasang standar T568A di satu ujung dan T568B di ujung lainnya.',
        });
      }
    }
  };

  /* ==================== LOGIKA TAB 3: SUBNETTING ==================== */
  const handleSelectSubnetChallenge = (idx: number) => {
    playSfx('tab');
    setSubnetIdx(idx);
    setSubMaskIn('');
    setSubNetIn('');
    setSubBcastIn('');
    setSubHostIn('');
    setSubnetFeedback(null);
  };

  const handleCheckSubnet = (e: React.FormEvent) => {
    e.preventDefault();
    const maskOk = subMaskIn.trim() === currentSubnet.maskAnswer;
    const netOk = subNetIn.trim() === currentSubnet.networkAnswer;
    const bcastOk = subBcastIn.trim() === currentSubnet.broadcastAnswer;
    const hostOk = subHostIn.trim() === currentSubnet.usableHostsAnswer;
    setSubnetFeedback({ checked: true, maskOk, netOk, bcastOk, hostOk });

    if (maskOk && netOk && bcastOk && hostOk) {
      playSfx('success');
      completeRoomActivity('teknologi', `tkj-subnet-${currentSubnet.id}`, 25);
    } else {
      playSfx('error');
    }
  };

  /* ==================== LOGIKA TAB 4: TERMINAL LINUX ==================== */
  const executeLinuxCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();
    const promptPrefix = `teknisi@ubuntu-srv:~$ ${cmd}`;

    if (lower === 'clear') {
      playSfx('click');
      setLinuxLog([]);
      return;
    }

    if (lower === 'help') {
      playSfx('click');
      setLinuxLog((prev) => [
        ...prev,
        promptPrefix,
        'Daftar perintah tersedia di simulator:',
        '  ip a                                   -> Cek IP interface jaringan',
        '  sudo netplan apply                     -> Terapkan IP static 192.168.10.2/24',
        '  sudo mkdir -p /var/www/sekolah         -> Buat direktori web server',
        '  sudo chmod 755 /var/www/sekolah        -> Atur hak akses direktori',
        '  sudo apt install bind9                 -> Instal paket DNS Server',
        '  sudo systemctl status bind9            -> Cek status layanan DNS',
        '  clear                                  -> Bersihkan layar terminal',
      ]);
      return;
    }

    if (lower === 'ip a' || lower === 'ifconfig') {
      playSfx('click');
      setLinuxLog((prev) => [
        ...prev,
        promptPrefix,
        '1: lo: <LOOPBACK,UP> mtu 65536 state UNKNOWN',
        '    inet 127.0.0.1/8 scope host lo',
        '2: enp0s3: <BROADCAST,MULTICAST,UP> mtu 1500 state UP',
        linuxIpConfigured
          ? '    inet 192.168.10.2/24 brd 192.168.10.255 scope global enp0s3'
          : '    inet (belum dikonfigurasi — jalankan "sudo netplan apply")',
      ]);
      return;
    }

    if (lower === 'sudo netplan apply' || lower === 'netplan apply') {
      playSfx('success');
      setLinuxIpConfigured(true);
      completeRoomActivity('teknologi', 'tkj-linux-netplan', 20);
      setLinuxLog((prev) => [
        ...prev,
        promptPrefix,
        '[OK] Konfigurasi /etc/netplan/00-installer-config.yaml diterapkan.',
        'Interface enp0s3 aktif dengan IP 192.168.10.2/24 (Gateway 192.168.10.1).',
      ]);
      return;
    }

    if (lower.includes('mkdir') && lower.includes('/var/www/sekolah')) {
      playSfx('success');
      setLinuxWebFolderReady(true);
      setLinuxLog((prev) => [
        ...prev,
        promptPrefix,
        '[OK] Direktori /var/www/sekolah berhasil dibuat.',
      ]);
      return;
    }

    if (lower.includes('chmod 755') && lower.includes('/var/www/sekolah')) {
      if (!linuxWebFolderReady) {
        playSfx('error');
        setLinuxLog((prev) => [
          ...prev,
          promptPrefix,
          "chmod: cannot access '/var/www/sekolah': No such file or directory (Buat folder dengan mkdir lebih dulu)",
        ]);
        return;
      }
      playSfx('success');
      setLinuxChmodDone(true);
      completeRoomActivity('teknologi', 'tkj-linux-chmod', 20);
      setLinuxLog((prev) => [
        ...prev,
        promptPrefix,
        '[OK] Permission drwxr-xr-x (755) diterapkan pada /var/www/sekolah.',
      ]);
      return;
    }

    if (lower.includes('apt install bind9')) {
      playSfx('success');
      setLinuxBindInstalled(true);
      completeRoomActivity('teknologi', 'tkj-linux-bind9', 20);
      setLinuxLog((prev) => [
        ...prev,
        promptPrefix,
        'Reading package lists... Done',
        'Setting up bind9 (1:9.18.24-0ubuntu5) ...',
        'Created symlink /etc/systemd/system/multi-user.target.wants/named.service.',
      ]);
      return;
    }

    if (lower.includes('systemctl status bind9')) {
      if (!linuxBindInstalled) {
        playSfx('error');
        setLinuxLog((prev) => [
          ...prev,
          promptPrefix,
          'Unit bind9.service could not be found. (Instal dulu dengan: sudo apt install bind9)',
        ]);
        return;
      }
      playSfx('success');
      setLinuxLog((prev) => [
        ...prev,
        promptPrefix,
        '● named.service - BIND Domain Name Server',
        '     Loaded: loaded (/lib/systemd/system/named.service; enabled)',
        '     Active: active (running) since Sun 2026-12-13 19:45:10 WIB',
      ]);
      return;
    }

    playSfx('error');
    setLinuxLog((prev) => [
      ...prev,
      promptPrefix,
      `bash: ${cmd.split(' ')[0]}: perintah tidak ditemukan. Ketik "help" untuk bantuan.`,
    ]);
  };

  const activeDevice = useMemo(
    () => scenario.devices.find((d) => d.id === openDeviceId) || null,
    [scenario.devices, openDeviceId]
  );

  const renderDeviceIcon = (kind: DeviceKind, small = false) => {
    const cls = small ? 'w-5 h-5 sm:w-6 sm:h-6' : 'w-6 h-6';
    switch (kind) {
      case 'isp':
        return <Globe className={`${cls} text-sky-400`} />;
      case 'mikrotik':
        return <RouterIcon className={`${cls} text-amber-400`} />;
      case 'switch':
        return <Server className={`${cls} text-indigo-300`} />;
      case 'pc':
        return <Monitor className={`${cls} text-emerald-400`} />;
    }
  };

  const canvasHeightClass =
    missionId === 'misi-3'
      ? 'h-[560px] sm:h-[430px]'
      : missionId === 'misi-2'
      ? 'h-[470px] sm:h-[410px]'
      : 'h-[370px] sm:h-[380px]';

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      {/* Header Atas */}
      <header className="sticky top-0 z-30 bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between border-b border-[#162766] shrink-0">
        <button
          type="button"
          onClick={() => {
            playSfx('click');
            router.replace('/ruang/teknologi');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ruang Teknologi</span>
        </button>

        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold">
          <Network className="w-4 h-4 text-[#1DB954]" />
          <span className="truncate max-w-[165px] sm:max-w-none">
            Laboratorium Praktik TKJ
          </span>
        </div>

        <div className="flex items-center gap-2">
          <SoundToggleButton />
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              router.replace('/ruang/teknologi/materi');
            }}
            className="text-xs font-bold text-sky-300 hover:text-white cursor-pointer"
          >
            Buku Materi
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto p-3 sm:p-5 space-y-4">
        {/* Navigasi 4 Simulator TKJ */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          {(
            [
              { key: 'topologi', label: 'Topologi & MikroTik', icon: Network },
              { key: 'crimping', label: 'Crimping UTP', icon: Cable },
              { key: 'subnetting', label: 'Subnetting IP', icon: Calculator },
              { key: 'linux', label: 'Terminal Linux', icon: Terminal },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeLabTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  playSfx('tab');
                  setActiveLabTab(tab.key);
                }}
                className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#081236] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#1DB954]' : 'text-[#1554B8]'}`} />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ===================================================================== */}
        {/* TAB 1: TOPOLOGI & MIKROTIK                                            */}
        {/* ===================================================================== */}
        {activeLabTab === 'topologi' && (
          <>
            <div className="grid grid-cols-3 p-1 rounded-xl bg-slate-200/90 border border-slate-300/80">
              {(['misi-1', 'misi-2', 'misi-3'] as MissionId[]).map((id, idx) => {
                const active = missionId === id;
                const done = solvedMissions[id];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => loadMission(id)}
                    className={`px-2.5 py-2.5 rounded-lg text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      active
                        ? 'bg-[#1554B8] text-white shadow-xs'
                        : 'text-slate-700 hover:text-[#0B1741]'
                    }`}
                  >
                    <span>Misi {idx + 1}</span>
                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#1DB954]" />}
                  </button>
                );
              })}
            </div>

            <section className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-2xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1554B8]">
                    {scenario.badge}
                  </span>
                  <h1 className="text-base sm:text-lg font-black text-[#0B1741]">
                    {scenario.title}
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => loadMission(missionId)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Misi</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {scenario.objective}
              </p>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1.5">
                {scenario.checklist.map((step, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                    <span className="font-extrabold text-[#1554B8]">{i + 1}.</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              {solvedMissions[missionId] && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 border-l-4 border-l-[#1DB954] p-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-emerald-950">
                    <CheckCircle2 className="w-5 h-5 text-[#1DB954] shrink-0" />
                    <span>{scenario.badge} Berhasil Diselesaikan! (+30 XP)</span>
                  </div>
                  {missionId !== 'misi-3' && (
                    <button
                      type="button"
                      onClick={() => loadMission(missionId === 'misi-1' ? 'misi-2' : 'misi-3')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1DB954] hover:bg-[#189e47] text-white text-xs font-extrabold cursor-pointer"
                    >
                      <span>Lanjut Misi Berikutnya</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}
            </section>

            <section className="rounded-2xl bg-white border border-slate-200 p-3.5 sm:p-4 shadow-2xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setWiringMode(null);
                      setPendingPort(null);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                      wiringMode === null
                        ? 'bg-[#081236] text-white border-[#081236]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Setting Perangkat</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setWiringMode('straight');
                      setPendingPort(null);
                      setCanvasNotice({
                        ok: true,
                        text: 'Mode Kabel Straight-Through aktif: ketuk port asal lalu port tujuan.',
                      });
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                      wiringMode === 'straight'
                        ? 'bg-[#1554B8] text-white border-[#1554B8]'
                        : 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100'
                    }`}
                  >
                    <Cable className="w-3.5 h-3.5" />
                    <span>+ Straight</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setWiringMode('crossover');
                      setPendingPort(null);
                      setCanvasNotice({
                        ok: true,
                        text: 'Mode Kabel Cross-Over aktif: ketuk port asal lalu port tujuan.',
                      });
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                      wiringMode === 'crossover'
                        ? 'bg-amber-600 text-white border-amber-600'
                        : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                    }`}
                  >
                    <Cable className="w-3.5 h-3.5" />
                    <span>+ Cross-Over</span>
                  </button>
                </div>

                <span className="text-[11px] font-semibold text-slate-500">
                  {wiringMode
                    ? 'Pilih port pada dua perangkat untuk menyambung'
                    : 'Klik perangkat untuk mengatur IP / MikroTik / CMD'}
                </span>
              </div>

              {canvasNotice && (
                <div
                  className={`rounded-xl px-3.5 py-2.5 border text-xs font-semibold flex items-center justify-between gap-2 ${
                    canvasNotice.ok
                      ? 'bg-sky-50 border-sky-200 text-sky-950'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                  }`}
                >
                  <span>{canvasNotice.text}</span>
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setCanvasNotice(null);
                    }}
                    className="text-slate-500 hover:text-slate-800 cursor-pointer shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <div
                className={`relative w-full ${canvasHeightClass} rounded-2xl bg-[#081236] border border-[#1B2F78] overflow-hidden select-none transition-all`}
              >
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  {cables.map((cab) => {
                    const devA = scenario.devices.find((d) => d.id === cab.fromDevice);
                    const devB = scenario.devices.find((d) => d.id === cab.toDevice);
                    if (!devA || !devB) return null;
                    const posA = getDevicePos(devA);
                    const posB = getDevicePos(devB);
                    const health = evaluateCableHealth(cab);
                    return (
                      <line
                        key={cab.id}
                        x1={`${posA.x}%`}
                        y1={`${posA.y}%`}
                        x2={`${posB.x}%`}
                        y2={`${posB.y}%`}
                        stroke={health.valid ? '#1DB954' : '#EF4444'}
                        strokeWidth="3"
                        strokeDasharray={cab.type === 'crossover' ? '6 4' : undefined}
                      />
                    );
                  })}
                </svg>

                {cables.map((cab) => {
                  const devA = scenario.devices.find((d) => d.id === cab.fromDevice);
                  const devB = scenario.devices.find((d) => d.id === cab.toDevice);
                  if (!devA || !devB) return null;
                  const posA = getDevicePos(devA);
                  const posB = getDevicePos(devB);
                  const midX = (posA.x + posB.x) / 2;
                  const midY = (posA.y + posB.y) / 2;
                  const health = evaluateCableHealth(cab);
                  return (
                    <button
                      key={`badge-${cab.id}`}
                      type="button"
                      onClick={() => handleRemoveCable(cab.id)}
                      title="Ketuk untuk melepas kabel ini"
                      style={{ left: `${midX}%`, top: `${midY}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-extrabold border shadow-md cursor-pointer transition-transform hover:scale-105 ${
                        health.valid
                          ? 'bg-[#0B1741] text-emerald-300 border-emerald-500/60'
                          : 'bg-rose-950 text-rose-200 border-rose-500'
                      }`}
                    >
                      <span>{cab.type === 'straight' ? 'Straight' : 'Cross'}</span>
                      <Trash2 className="w-2.5 h-2.5 text-rose-400" />
                    </button>
                  );
                })}

                {scenario.devices.map((dev) => {
                  const pos = getDevicePos(dev);
                  const pcIp = dev.kind === 'pc' ? pcConfigs[dev.id]?.ip : null;
                  return (
                    <div
                      key={dev.id}
                      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (!wiringMode) {
                            playSfx('click');
                            setOpenDeviceId(dev.id);
                          } else if (dev.ports.length === 1) {
                            handlePortClick(dev.id, dev.ports[0].id);
                          }
                        }}
                        className={`w-[86px] sm:w-28 rounded-xl sm:rounded-2xl bg-[#0F205A] hover:bg-[#152B75] border-2 px-2 py-1.5 sm:px-2.5 sm:py-2.5 flex flex-col items-center gap-0.5 sm:gap-1 shadow-lg transition-all cursor-pointer ${
                          openDeviceId === dev.id ? 'border-[#1DB954]' : 'border-[#2B49AD]'
                        }`}
                      >
                        {renderDeviceIcon(dev.kind, true)}
                        <span className="text-[10px] sm:text-[11px] font-extrabold text-white leading-tight text-center">
                          {dev.name}
                        </span>
                        <span className="text-[8px] sm:text-[9px] font-mono text-sky-200 truncate max-w-full">
                          {dev.kind === 'isp'
                            ? ISP_IP
                            : dev.kind === 'mikrotik'
                            ? mikrotik.ether2Ip || 'Belum diset'
                            : dev.kind === 'pc'
                            ? pcIp || 'Belum diset'
                            : 'L2 Switch'}
                        </span>
                      </button>

                      <div className="mt-1 flex flex-wrap justify-center gap-1 max-w-[130px] sm:max-w-36">
                        {dev.ports.map((port) => {
                          const used = isPortUsed(dev.id, port.id);
                          const isPending =
                            pendingPort?.deviceId === dev.id && pendingPort?.portId === port.id;
                          return (
                            <button
                              key={port.id}
                              type="button"
                              onClick={() => handlePortClick(dev.id, port.id)}
                              className={`px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] font-mono font-bold border transition-colors cursor-pointer ${
                                isPending
                                  ? 'bg-amber-400 text-[#081236] border-amber-200 animate-pulse'
                                  : used
                                  ? 'bg-emerald-600/90 text-white border-emerald-400'
                                  : wiringMode
                                  ? 'bg-[#1554B8] text-white border-sky-300 hover:bg-sky-500'
                                  : 'bg-[#0B1741] text-slate-300 border-[#263F96]'
                              }`}
                            >
                              {port.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {activeDevice && (
              <section className="rounded-2xl bg-white border-2 border-[#081236] p-4 sm:p-6 shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#081236] flex items-center justify-center shrink-0">
                      {renderDeviceIcon(activeDevice.kind)}
                    </div>
                    <div>
                      <h2 className="text-sm sm:text-base font-black text-[#0B1741]">
                        Pengaturan {activeDevice.name}
                      </h2>
                      <p className="text-[11px] text-slate-500">
                        {activeDevice.kind === 'mikrotik'
                          ? 'Winbox Mini — Konfigurasi IP, DHCP Server & Firewall NAT'
                          : activeDevice.kind === 'pc'
                          ? 'Network Adapter IPv4 & Command Prompt'
                          : activeDevice.kind === 'isp'
                          ? 'Gateway Internet Provider (Read-Only)'
                          : 'Unmanaged Layer-2 Switch (Otomatis meneruskan frame MAC)'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setOpenDeviceId(null);
                    }}
                    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {activeDevice.kind === 'isp' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-slate-500 font-bold">IP Public Gateway ISP</p>
                      <p className="mt-1 font-mono font-extrabold text-[#0B1741]">{ISP_IP}</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-slate-500 font-bold">Subnet Mask</p>
                      <p className="mt-1 font-mono font-extrabold text-[#0B1741]">{ISP_MASK} (/30)</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-slate-500 font-bold">DNS Publik Uji</p>
                      <p className="mt-1 font-mono font-extrabold text-[#1DB954]">8.8.8.8 / 1.1.1.1</p>
                    </div>
                  </div>
                )}

                {activeDevice.kind === 'switch' && (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Switch bekerja pada Layer 2 (Data Link) dan tidak memerlukan pengaturan IP Address. Pastikan seluruh kabel yang menancap pada port1, port2, dan port3 menggunakan tipe <strong>Straight-Through</strong>.
                  </p>
                )}

                {activeDevice.kind === 'mikrotik' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 p-1 rounded-xl bg-slate-100 border border-slate-200">
                      {(
                        [
                          { key: 'ip', label: '1. IP Addresses' },
                          { key: 'dhcp', label: '2. DHCP Server' },
                          { key: 'nat', label: '3. Firewall NAT' },
                        ] as const
                      ).map((t) => (
                        <button
                          key={t.key}
                          type="button"
                          onClick={() => {
                            playSfx('tab');
                            setMikrotikTab(t.key);
                          }}
                          className={`py-2 rounded-lg text-xs font-extrabold cursor-pointer ${
                            mikrotikTab === t.key
                              ? 'bg-[#081236] text-white'
                              : 'text-slate-700 hover:text-[#0B1741]'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>

                    {mikrotikTab === 'ip' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                          <p className="font-extrabold text-[#1554B8]">
                            Interface ether1 (Menuju Modem ISP)
                          </p>
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">
                              IP Address ether1 (Satu subnet dengan 202.150.10.1/30)
                            </label>
                            <input
                              type="text"
                              value={mikrotik.ether1Ip}
                              onChange={(e) =>
                                setMikrotik((prev) => ({ ...prev, ether1Ip: e.target.value }))
                              }
                              placeholder="Contoh: 202.150.10.2"
                              className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 font-mono"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">
                              Subnet Mask ether1
                            </label>
                            <input
                              type="text"
                              value={mikrotik.ether1Mask}
                              onChange={(e) =>
                                setMikrotik((prev) => ({ ...prev, ether1Mask: e.target.value }))
                              }
                              className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 font-mono"
                            />
                          </div>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                          <p className="font-extrabold text-[#1DB954]">
                            Interface ether2 (Gateway Jaringan LAN)
                          </p>
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">
                              IP Address ether2
                            </label>
                            <input
                              type="text"
                              value={mikrotik.ether2Ip}
                              onChange={(e) =>
                                setMikrotik((prev) => ({ ...prev, ether2Ip: e.target.value }))
                              }
                              placeholder="Contoh: 192.168.10.1"
                              className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 font-mono"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">
                              Subnet Mask ether2
                            </label>
                            <input
                              type="text"
                              value={mikrotik.ether2Mask}
                              onChange={(e) =>
                                setMikrotik((prev) => ({ ...prev, ether2Mask: e.target.value }))
                              }
                              className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 font-mono"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {mikrotikTab === 'dhcp' && (
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                        <div className="space-y-1">
                          <p className="text-xs sm:text-sm font-extrabold text-[#0B1741]">
                            DHCP Server pada Interface ether2
                          </p>
                          <p className="text-xs text-slate-600">
                            Membagikan IP otomatis ke PC klien berdasarkan segmen IP ether2 (
                            {mikrotik.ether2Ip || 'belum diisi'}).
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            playSfx(!mikrotik.dhcpEnabled ? 'success' : 'click');
                            setMikrotik((prev) => ({ ...prev, dhcpEnabled: !prev.dhcpEnabled }));
                          }}
                          className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer shrink-0 ${
                            mikrotik.dhcpEnabled
                              ? 'bg-[#1DB954] text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {mikrotik.dhcpEnabled ? 'Aktif (Enabled)' : 'Nonaktif (Disabled)'}
                        </button>
                      </div>
                    )}

                    {mikrotikTab === 'nat' && (
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#0B1741]">
                            <ShieldCheck className="w-4 h-4 text-[#1554B8] shrink-0" />
                            <span>Chain: srcnat | Out. Interface: ether1 | Action: masquerade</span>
                          </div>
                          <p className="text-xs text-slate-600">
                            Menerjemahkan IP Private LAN ke IP Public ether1 agar paket internet dari PC klien bisa diteruskan ke ISP.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            playSfx(!mikrotik.natMasquerade ? 'success' : 'click');
                            setMikrotik((prev) => ({
                              ...prev,
                              natMasquerade: !prev.natMasquerade,
                            }));
                          }}
                          className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer shrink-0 ${
                            mikrotik.natMasquerade
                              ? 'bg-[#1DB954] text-white'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {mikrotik.natMasquerade ? 'Aktif (Masquerade ON)' : 'Mati (Masquerade OFF)'}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {activeDevice.kind === 'pc' && pcConfigs[activeDevice.id] && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 border border-slate-200">
                      <button
                        type="button"
                        onClick={() => {
                          playSfx('tab');
                          setPcTab('adapter');
                        }}
                        className={`py-2 rounded-lg text-xs font-extrabold cursor-pointer ${
                          pcTab === 'adapter'
                            ? 'bg-[#081236] text-white'
                            : 'text-slate-700 hover:text-[#0B1741]'
                        }`}
                      >
                        1. Pengaturan IPv4
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playSfx('tab');
                          setPcTab('cmd');
                        }}
                        className={`py-2 rounded-lg text-xs font-extrabold cursor-pointer ${
                          pcTab === 'cmd'
                            ? 'bg-[#081236] text-white'
                            : 'text-slate-700 hover:text-[#0B1741]'
                        }`}
                      >
                        2. Command Prompt (CMD)
                      </button>
                    </div>

                    {pcTab === 'adapter' && (
                      <div className="space-y-4 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              playSfx('click');
                              setPcConfigs((prev) => ({
                                ...prev,
                                [activeDevice.id]: { ...prev[activeDevice.id], mode: 'static' },
                              }));
                            }}
                            className={`px-3.5 py-2 rounded-lg font-extrabold border cursor-pointer ${
                              pcConfigs[activeDevice.id].mode === 'static'
                                ? 'bg-[#1554B8] text-white border-[#1554B8]'
                                : 'bg-slate-50 text-slate-700 border-slate-200'
                            }`}
                          >
                            IP Static (Manual)
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRequestDhcp(activeDevice.id)}
                            className={`px-3.5 py-2 rounded-lg font-extrabold border cursor-pointer ${
                              pcConfigs[activeDevice.id].mode === 'dhcp'
                                ? 'bg-[#1DB954] text-white border-[#1DB954]'
                                : 'bg-slate-50 text-slate-700 border-slate-200'
                            }`}
                          >
                            Minta IP Otomatis (DHCP)
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">IPv4 Address</label>
                            <input
                              type="text"
                              value={pcConfigs[activeDevice.id].ip}
                              disabled={pcConfigs[activeDevice.id].mode === 'dhcp'}
                              onChange={(e) =>
                                setPcConfigs((prev) => ({
                                  ...prev,
                                  [activeDevice.id]: {
                                    ...prev[activeDevice.id],
                                    ip: e.target.value,
                                  },
                                }))
                              }
                              placeholder="Contoh: 192.168.10.10"
                              className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 font-mono disabled:bg-slate-100"
                            />
                          </div>

                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Subnet Mask</label>
                            <input
                              type="text"
                              value={pcConfigs[activeDevice.id].mask}
                              disabled={pcConfigs[activeDevice.id].mode === 'dhcp'}
                              onChange={(e) =>
                                setPcConfigs((prev) => ({
                                  ...prev,
                                  [activeDevice.id]: {
                                    ...prev[activeDevice.id],
                                    mask: e.target.value,
                                  },
                                }))
                              }
                              className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 font-mono disabled:bg-slate-100"
                            />
                          </div>

                          <div>
                            <label className="block font-bold text-slate-700 mb-1">
                              Default Gateway
                            </label>
                            <input
                              type="text"
                              value={pcConfigs[activeDevice.id].gateway}
                              disabled={pcConfigs[activeDevice.id].mode === 'dhcp'}
                              onChange={(e) =>
                                setPcConfigs((prev) => ({
                                  ...prev,
                                  [activeDevice.id]: {
                                    ...prev[activeDevice.id],
                                    gateway: e.target.value,
                                  },
                                }))
                              }
                              placeholder="Contoh: 192.168.10.1"
                              className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 font-mono disabled:bg-slate-100"
                            />
                          </div>

                          <div>
                            <label className="block font-bold text-slate-700 mb-1">
                              Preferred DNS Server
                            </label>
                            <input
                              type="text"
                              value={pcConfigs[activeDevice.id].dns}
                              disabled={pcConfigs[activeDevice.id].mode === 'dhcp'}
                              onChange={(e) =>
                                setPcConfigs((prev) => ({
                                  ...prev,
                                  [activeDevice.id]: {
                                    ...prev[activeDevice.id],
                                    dns: e.target.value,
                                  },
                                }))
                              }
                              placeholder="Contoh: 8.8.8.8"
                              className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 font-mono disabled:bg-slate-100"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {pcTab === 'cmd' && (
                      <div className="space-y-3">
                        <div className="h-48 overflow-y-auto rounded-xl bg-[#0B1224] text-emerald-300 font-mono text-xs p-3.5 space-y-1">
                          {(cmdHistory[activeDevice.id] || []).map((line, i) => (
                            <div key={i} className="leading-relaxed">
                              {line}
                            </div>
                          ))}
                        </div>

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            executePcCommand(activeDevice.id, cmdInput);
                            setCmdInput('');
                          }}
                          className="flex gap-2"
                        >
                          <input
                            type="text"
                            value={cmdInput}
                            onChange={(e) => setCmdInput(e.target.value)}
                            placeholder={`Ketik perintah (misal: ${scenario.targetPingHint})`}
                            className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 font-mono text-xs focus:outline-none focus:border-[#1554B8]"
                          />
                          <button
                            type="submit"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#081236] hover:bg-[#1554B8] text-white text-xs font-extrabold cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Jalankan</span>
                          </button>
                        </form>

                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() => executePcCommand(activeDevice.id, 'ipconfig')}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-mono text-[11px] font-bold text-slate-700 cursor-pointer"
                          >
                            ipconfig
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              executePcCommand(activeDevice.id, scenario.targetPingHint)
                            }
                            className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 font-mono text-[11px] font-bold text-emerald-900 cursor-pointer"
                          >
                            {scenario.targetPingHint}
                          </button>
                          {missionId !== 'misi-1' && mikrotik.ether2Ip && (
                            <button
                              type="button"
                              onClick={() =>
                                executePcCommand(activeDevice.id, `ping ${mikrotik.ether2Ip}`)
                              }
                              className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200 font-mono text-[11px] font-bold text-sky-900 cursor-pointer"
                            >
                              ping {mikrotik.ether2Ip}
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </section>
            )}
          </>
        )}

        {/* ===================================================================== */}
        {/* TAB 2: SIMULATOR CRIMPING KABEL UTP & LAN TESTER                      */}
        {/* ===================================================================== */}
        {activeLabTab === 'crimping' && (
          <section className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-6 shadow-2xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1554B8]">
                  Praktik Instalasi Fisik Jaringan
                </span>
                <h1 className="text-base sm:text-xl font-black text-[#0B1741]">
                  Simulator Crimping Kabel UTP &amp; LAN Tester
                </h1>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playSfx('tab');
                    setCrimpingTarget('straight');
                    handleResetCrimping();
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
                    crimpingTarget === 'straight'
                      ? 'bg-[#081236] text-white border-[#081236]'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  Target: Straight-Through
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSfx('tab');
                    setCrimpingTarget('crossover');
                    handleResetCrimping();
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
                    crimpingTarget === 'crossover'
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  Target: Cross-Over
                </button>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600">
              {crimpingTarget === 'straight'
                ? 'Susun urutan 8 warna kabel standar T568B pada Konektor Ujung A dan Ujung B untuk menghubungkan perangkat berbeda jenis (misal PC ke Switch).'
                : 'Susun standar T568A pada Konektor Ujung A dan standar T568B pada Konektor Ujung B untuk menghubungkan perangkat sejenis (misal PC ke PC).'}
            </p>

            {/* Palet 8 Warna Kabel UTP */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[#0B1741]">
                  Pilih Warna Kabel (Sedang mengisi:{' '}
                  <span className="text-[#1554B8]">Konektor Ujung {activeConnector}</span>)
                </span>
                <button
                  type="button"
                  onClick={handleResetCrimping}
                  className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                >
                  Kosongkan Semua Pin
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {UTP_WIRES.map((wire) => (
                  <button
                    key={wire.id}
                    type="button"
                    onClick={() => handlePickWireColor(wire.id)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-xs font-bold text-slate-800 cursor-pointer transition-colors"
                  >
                    <span
                      className={`w-4 h-4 rounded-full border shrink-0 ${wire.bgClass} ${wire.borderClass}`}
                    />
                    <span className="truncate">{wire.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Dua Konektor RJ-45 + Indikator LED LAN Tester */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(['A', 'B'] as const).map((side) => {
                const pinList = side === 'A' ? pinsA : pinsB;
                const isSelectedSide = activeConnector === side;
                return (
                  <div
                    key={side}
                    onClick={() => {
                      playSfx('click');
                      setActiveConnector(side);
                    }}
                    className={`rounded-2xl p-4 border-2 transition-all cursor-pointer space-y-3 ${
                      isSelectedSide
                        ? 'bg-[#081236] text-white border-[#1DB954]'
                        : 'bg-[#0B1741] text-slate-200 border-[#263F96]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold">
                        Konektor RJ-45 Ujung {side}{' '}
                        {crimpingTarget === 'crossover'
                          ? side === 'A'
                            ? '(T568A)'
                            : '(T568B)'
                          : '(T568B)'}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 font-bold">
                        {isSelectedSide ? 'Aktif' : 'Klik untuk isi'}
                      </span>
                    </div>

                    <div className="grid grid-cols-8 gap-1.5 pt-2">
                      {pinList.map((wireId, idx) => {
                        const meta = UTP_WIRES.find((w) => w.id === wireId);
                        const ledActive = testerStep !== null && testerStep >= idx;
                        return (
                          <div key={idx} className="flex flex-col items-center gap-1.5">
                            <span
                              className={`w-2.5 h-2.5 rounded-full ${
                                ledActive ? 'bg-[#1DB954] shadow-sm shadow-emerald-400' : 'bg-slate-700'
                              }`}
                            />
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleClearPin(side, idx);
                              }}
                              title={meta ? `${meta.label} (Klik untuk hapus)` : `Pin ${idx + 1} kosong`}
                              className={`w-full h-20 rounded-lg border-2 flex flex-col items-center justify-between p-1 transition-all cursor-pointer ${
                                meta
                                  ? `${meta.bgClass} ${meta.borderClass}`
                                  : 'bg-slate-900/80 border-dashed border-slate-600'
                              }`}
                            >
                              <span className="w-full h-2 rounded-xs bg-amber-300/90" />
                              <span className="text-[9px] font-black px-1 rounded bg-black/65 text-white">
                                {idx + 1}
                              </span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleRunLanTester}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#114496] text-white text-xs font-extrabold cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Uji Kabel dengan LAN Tester</span>
              </button>

              <span className="text-[11px] text-slate-500">
                Tip: Klik pin pada konektor jika ingin menghapus warna yang salah.
              </span>
            </div>

            {crimpingResult && (
              <div
                className={`rounded-xl p-4 border text-xs sm:text-sm font-bold flex items-center gap-2.5 ${
                  crimpingResult.ok
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}
              >
                {crimpingResult.ok ? (
                  <CheckCircle2 className="w-5 h-5 text-[#1DB954] shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
                <span>{crimpingResult.message}</span>
              </div>
            )}
          </section>
        )}

        {/* ===================================================================== */}
        {/* TAB 3: LAB SUBNETTING IP                                              */}
        {/* ===================================================================== */}
        {activeLabTab === 'subnetting' && (
          <section className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-6 shadow-2xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1554B8]">
                  Perhitungan Alamat IPv4 &amp; CIDR
                </span>
                <h1 className="text-base sm:text-xl font-black text-[#0B1741]">
                  Lab Subnetting &amp; Pembagian Blok IP
                </h1>
              </div>

              <div className="flex gap-1.5">
                {SUBNET_CHALLENGES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSubnetChallenge(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                      subnetIdx === idx
                        ? 'bg-[#081236] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Soal {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 space-y-1.5">
              <p className="text-xs font-extrabold text-[#1554B8]">{currentSubnet.level}</p>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                {currentSubnet.prompt}
              </p>
              <p className="font-mono text-sm font-black text-[#0B1741] pt-1">
                Target IP: {currentSubnet.givenIp}
              </p>
            </div>

            <form onSubmit={handleCheckSubnet} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Subnet Mask (Desimal)
                  </label>
                  <input
                    type="text"
                    value={subMaskIn}
                    onChange={(e) => setSubMaskIn(e.target.value)}
                    placeholder="Contoh: 255.255.255.0"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 font-mono"
                  />
                  {subnetFeedback?.checked && (
                    <p
                      className={`mt-1 font-bold ${
                        subnetFeedback.maskOk ? 'text-[#1DB954]' : 'text-rose-600'
                      }`}
                    >
                      {subnetFeedback.maskOk
                        ? 'Tepat!'
                        : `Belum tepat (Jawaban: ${currentSubnet.maskAnswer})`}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Network ID</label>
                  <input
                    type="text"
                    value={subNetIn}
                    onChange={(e) => setSubNetIn(e.target.value)}
                    placeholder="Contoh: 192.168.10.0"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 font-mono"
                  />
                  {subnetFeedback?.checked && (
                    <p
                      className={`mt-1 font-bold ${
                        subnetFeedback.netOk ? 'text-[#1DB954]' : 'text-rose-600'
                      }`}
                    >
                      {subnetFeedback.netOk
                        ? 'Tepat!'
                        : `Belum tepat (Jawaban: ${currentSubnet.networkAnswer})`}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Broadcast Address</label>
                  <input
                    type="text"
                    value={subBcastIn}
                    onChange={(e) => setSubBcastIn(e.target.value)}
                    placeholder="Contoh: 192.168.10.255"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 font-mono"
                  />
                  {subnetFeedback?.checked && (
                    <p
                      className={`mt-1 font-bold ${
                        subnetFeedback.bcastOk ? 'text-[#1DB954]' : 'text-rose-600'
                      }`}
                    >
                      {subnetFeedback.bcastOk
                        ? 'Tepat!'
                        : `Belum tepat (Jawaban: ${currentSubnet.broadcastAnswer})`}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Jumlah Host Valid (Angka)
                  </label>
                  <input
                    type="text"
                    value={subHostIn}
                    onChange={(e) => setSubHostIn(e.target.value)}
                    placeholder="Contoh: 254"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 font-mono"
                  />
                  {subnetFeedback?.checked && (
                    <p
                      className={`mt-1 font-bold ${
                        subnetFeedback.hostOk ? 'text-[#1DB954]' : 'text-rose-600'
                      }`}
                    >
                      {subnetFeedback.hostOk
                        ? 'Tepat!'
                        : `Belum tepat (Jawaban: ${currentSubnet.usableHostsAnswer})`}
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-amber-950">
                <strong>Petunjuk:</strong> {currentSubnet.hint}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1554B8] hover:bg-[#114496] text-white text-xs font-extrabold cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Periksa Jawaban Subnetting</span>
              </button>
            </form>
          </section>
        )}

        {/* ===================================================================== */}
        {/* TAB 4: SIMULATOR TERMINAL LINUX SERVER                                */}
        {/* ===================================================================== */}
        {activeLabTab === 'linux' && (
          <section className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-6 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1554B8]">
                  Administrasi Sistem Jaringan (Ubuntu Server)
                </span>
                <h1 className="text-base sm:text-xl font-black text-[#0B1741]">
                  Simulator Terminal Linux Server
                </h1>
              </div>

              <button
                type="button"
                onClick={() => executeLinuxCommand('clear')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Bersihkan Layar</span>
              </button>
            </div>

            {/* Indikator 3 Misi Praktik Linux */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div
                className={`p-3 rounded-xl border ${
                  linuxIpConfigured
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-extrabold">1. IP Static Netplan (+20 XP)</p>
                  {linuxIpConfigured && <CheckCircle2 className="w-4 h-4 text-[#1DB954]" />}
                </div>
                <p className="text-[11px] mt-0.5">Jalankan sudo netplan apply</p>
              </div>

              <div
                className={`p-3 rounded-xl border ${
                  linuxChmodDone
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-extrabold">2. Direktori &amp; chmod 755 (+20 XP)</p>
                  {linuxChmodDone && <CheckCircle2 className="w-4 h-4 text-[#1DB954]" />}
                </div>
                <p className="text-[11px] mt-0.5">Buat &amp; atur izin /var/www/sekolah</p>
              </div>

              <div
                className={`p-3 rounded-xl border ${
                  linuxBindInstalled
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-extrabold">3. DNS Server BIND9 (+20 XP)</p>
                  {linuxBindInstalled && <CheckCircle2 className="w-4 h-4 text-[#1DB954]" />}
                </div>
                <p className="text-[11px] mt-0.5">Instal &amp; cek status paket bind9</p>
              </div>
            </div>

            {/* Layar Terminal Ubuntu */}
            <div
              ref={linuxTerminalRef}
              className="h-64 overflow-y-auto rounded-2xl bg-[#081236] border border-[#1B2F78] text-emerald-300 font-mono text-xs p-4 space-y-1.5"
            >
              {linuxLog.map((line, i) => (
                <div key={i} className="whitespace-pre-wrap leading-relaxed">
                  {line}
                </div>
              ))}
            </div>

            {/* Input Perintah Linux */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                executeLinuxCommand(linuxInput);
                setLinuxInput('');
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={linuxInput}
                onChange={(e) => setLinuxInput(e.target.value)}
                placeholder="Ketik perintah Linux (misal: help, ip a, sudo netplan apply)..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 font-mono text-xs focus:outline-none focus:border-[#1554B8]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#081236] hover:bg-[#1554B8] text-white text-xs font-extrabold cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Jalankan</span>
              </button>
            </form>

            {/* Tombol Pintasan Perintah Praktik */}
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold text-slate-500">Perintah Cepat Praktikum:</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'help',
                  'ip a',
                  'sudo netplan apply',
                  'sudo mkdir -p /var/www/sekolah',
                  'sudo chmod 755 /var/www/sekolah',
                  'sudo apt install bind9',
                  'sudo systemctl status bind9',
                ].map((quickCmd) => (
                  <button
                    key={quickCmd}
                    type="button"
                    onClick={() => executeLinuxCommand(quickCmd)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 font-mono text-[11px] font-bold text-slate-800 cursor-pointer transition-colors"
                  >
                    {quickCmd}
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}