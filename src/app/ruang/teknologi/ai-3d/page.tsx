'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Cpu,
  Layers,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Sliders,
  Eye,
  ScanLine,
} from 'lucide-react';
import { completeRoomActivity, getProgress } from '@/lib/storage';
import FloatingBookButton from '@/components/FloatingBookButton';

type StudioTab = 'train' | 'params' | 'print';
type SampleLabel = 'normal' | 'defect';

interface TrainingSample {
  id: string;
  title: string;
  description: string;
  correctLabel: SampleLabel;
}

const TRAINING_SAMPLES: TrainingSample[] = [
  {
    id: 's1',
    title: 'Sampel #01 — Lapisan Rata & Presisi',
    description: 'Garis filamen tersusun rapat sejajar tanpa celah maupun serabut.',
    correctLabel: 'normal',
  },
  {
    id: 's2',
    title: 'Sampel #02 — Serabut Kusut (Spaghetti)',
    description: 'Filamen tidak menempel pada alas cetak sehingga menggumpal acak.',
    correctLabel: 'defect',
  },
  {
    id: 's3',
    title: 'Sampel #03 — Pergeseran Sumbu (Layer Shift)',
    description: 'Bagian atas objek bergeser miring dari jalur lapisan bawahnya.',
    correctLabel: 'defect',
  },
  {
    id: 's4',
    title: 'Sampel #04 — Dinding Kuat & Simetris',
    description: 'Sudut cetakan tajam dan ketebalan dinding merata di semua sisi.',
    correctLabel: 'normal',
  },
];

interface ObjectPreset {
  id: string;
  name: string;
  material: string;
  idealTemp: number;
  idealInfill: number;
  summary: string;
}

const OBJECT_PRESETS: ObjectPreset[] = [
  {
    id: 'gear',
    name: 'Gigi Roda Mekanik',
    material: 'Filamen PLA+ Kuat',
    idealTemp: 210,
    idealInfill: 60,
    summary: 'Membutuhkan kepadatan tinggi (60%) agar gigi roda tidak patah saat berputar.',
  },
  {
    id: 'candi',
    name: 'Miniatur Candi Nusantara',
    material: 'Filamen PLA Standar',
    idealTemp: 200,
    idealInfill: 25,
    summary: 'Fokus pada detail ukiran luar dengan kepadatan sedang (25%) agar hemat bahan.',
  },
];

export default function Ai3dStudioPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<StudioTab>('train');
  const [isCompleted, setIsCompleted] = useState(false);

  const [userLabels, setUserLabels] = useState<Record<string, SampleLabel | null>>({
    s1: null,
    s2: null,
    s3: null,
    s4: null,
  });
  const [aiTrained, setAiTrained] = useState(false);
  const [trainMessage, setTrainMessage] = useState<{
    type: 'error' | 'success';
    title: string;
    detail: string;
  } | null>(null);

  const [selectedPresetId, setSelectedPresetId] = useState<string>('gear');
  const [nozzleTemp, setNozzleTemp] = useState<number>(185);
  const [infillPercent, setInfillPercent] = useState<number>(15);
  const [paramsConfirmed, setParamsConfirmed] = useState(false);
  const [paramFeedback, setParamFeedback] = useState<{
    type: 'error' | 'success';
    title: string;
    detail: string;
  } | null>(null);

  const [isPrinting, setIsPrinting] = useState(false);
  const [printProgress, setPrintProgress] = useState(0);
  const [printFinished, setPrintFinished] = useState(false);

  useEffect(() => {
    const progress = getProgress();
    if (progress.completedActivities.teknologi?.includes('printer-3d')) {
      setIsCompleted(true);
    }
  }, []);

  useEffect(() => {
    if (!isPrinting) return;
    const timer = setInterval(() => {
      setPrintProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsPrinting(false);
          setPrintFinished(true);
          if (!isCompleted) {
            completeRoomActivity('teknologi', 'printer-3d', 30);
            setIsCompleted(true);
          }
          return 100;
        }
        return prev + 5;
      });
    }, 180);

    return () => clearInterval(timer);
  }, [isPrinting, isCompleted]);

  const currentPreset =
    OBJECT_PRESETS.find((item) => item.id === selectedPresetId) || OBJECT_PRESETS[0];

  const handleLabelSample = (sampleId: string, label: SampleLabel) => {
    setUserLabels((prev) => ({ ...prev, [sampleId]: label }));
    setTrainMessage(null);
  };

  const handleVerifyTraining = () => {
    const unanswered = TRAINING_SAMPLES.filter((s) => userLabels[s.id] === null);
    if (unanswered.length > 0) {
      setTrainMessage({
        type: 'error',
        title: 'Pelabelan Data Belum Lengkap',
        detail: `Masih ada ${unanswered.length} sampel gambar yang belum diberi label Normal atau Cacat Cetak.`,
      });
      return;
    }

    const wrongSamples = TRAINING_SAMPLES.filter((s) => userLabels[s.id] !== s.correctLabel);
    if (wrongSamples.length > 0) {
      setTrainMessage({
        type: 'error',
        title: `Akurasi Model Masih Rendah (${4 - wrongSamples.length}/4 Benar)`,
        detail: `Periksa kembali ${wrongSamples[0].title}. Label yang keliru akan membuat AI gagal mendeteksi cacat.`,
      });
      return;
    }

    setAiTrained(true);
    setTrainMessage({
      type: 'success',
      title: 'Model AI Vision Terlatih (Akurasi 100%)',
      detail: 'AI kini mampu membedakan cetakan presisi dan kegagalan lapisan. Lanjut ke tab 2. Parameter.',
    });
  };

  const handleApplyAiSuggestion = () => {
    setNozzleTemp(currentPreset.idealTemp);
    setInfillPercent(currentPreset.idealInfill);
    setParamFeedback(null);
  };

  const handleVerifyParams = () => {
    if (!aiTrained) {
      setParamFeedback({
        type: 'error',
        title: 'Model AI Belum Dilatih',
        detail: 'Selesaikan pelabelan data pada tab 1. Latih AI terlebih dahulu.',
      });
      return;
    }

    if (nozzleTemp < 195) {
      setParamFeedback({
        type: 'error',
        title: 'Suhu Nozzle Terlalu Rendah',
        detail: `Suhu ${nozzleTemp}°C membuat filamen PLA tidak meleleh sempurna. Naikkan ke kisaran ${currentPreset.idealTemp}°C.`,
      });
      return;
    }

    if (nozzleTemp > 225) {
      setParamFeedback({
        type: 'error',
        title: 'Suhu Nozzle Terlalu Panas',
        detail: `Suhu ${nozzleTemp}°C membuat plastik meleleh berlebihan sehingga bentuk ${currentPreset.name} melengkung.`,
      });
      return;
    }

    if (selectedPresetId === 'gear' && infillPercent < 45) {
      setParamFeedback({
        type: 'error',
        title: 'Kepadatan Infill Kurang Kuat',
        detail: 'Gigi Roda Mekanik membutuhkan infill minimal 50%–60% agar tahan beban putaran.',
      });
      return;
    }

    setParamsConfirmed(true);
    setParamFeedback({
      type: 'success',
      title: 'Parameter Slicing Terkunci',
      detail: `Konfigurasi ${currentPreset.name} (${nozzleTemp}°C, Infill ${infillPercent}%) siap dicetak di tab 3. Cetak 3D.`,
    });
  };

  const handleStartPrint = () => {
    if (!aiTrained || !paramsConfirmed) return;
    setPrintFinished(false);
    setPrintProgress(0);
    setIsPrinting(true);
  };

  const handleResetAll = () => {
    setUserLabels({ s1: null, s2: null, s3: null, s4: null });
    setAiTrained(false);
    setTrainMessage(null);
    setParamsConfirmed(false);
    setParamFeedback(null);
    setIsPrinting(false);
    setPrintProgress(0);
    setPrintFinished(false);
    setActiveTab('train');
  };

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col">
      <header className="sticky top-0 z-30 bg-[#081236] text-white px-3 sm:px-6 h-13 flex items-center justify-between border-b border-[#162766] shrink-0">
        <button
          type="button"
          onClick={() => router.replace('/ruang/teknologi')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Lab</span>
        </button>

        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight">
          <Cpu className="w-4 h-4 text-[#1DB954]" />
          <span>Studio AI &amp; Cetak 3D</span>
        </div>

        <span
          className={`px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-extrabold ${
            isCompleted
              ? 'bg-[#1DB954] text-white'
              : 'bg-[#11225E] text-slate-200 border border-[#223C94]'
          }`}
        >
          {isCompleted ? 'Selesai (+30 XP)' : 'Lab Manufaktur'}
        </span>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-3 sm:p-5 flex flex-col gap-3.5 sm:gap-4">
        <section className="rounded-xl bg-white border border-slate-300 shadow-xs overflow-hidden shrink-0">
          <div className="bg-[#0B1741] text-white px-3.5 py-2 border-b border-[#223C94] flex items-center justify-between text-[11px]">
            <span className="font-extrabold flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-[#1DB954]" />
              <span>Monitor Kamera AI Vision</span>
            </span>
            <span className="font-mono text-slate-300">
              {aiTrained ? 'MODEL: AKTIF (100%)' : 'MODEL: BELUM DILATIH'}
            </span>
          </div>

          <div className="p-4 sm:p-5 bg-slate-100 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 rounded-lg bg-[#081236] border border-[#223C94] p-3 flex flex-col items-center justify-center">
              <svg
                viewBox="0 0 220 150"
                className="w-full max-w-[210px] h-32"
                aria-label="Simulasi Mesin Cetak 3D"
              >
                <rect x="24" y="14" width="172" height="122" rx="6" fill="#0B1741" stroke="#223C94" strokeWidth="3" />
                <rect x="44" y="114" width="132" height="8" rx="2" fill="#334155" />
                <line
                  x1="32"
                  y1={108 - printProgress * 0.68}
                  x2="188"
                  y2={108 - printProgress * 0.68}
                  stroke="#64748B"
                  strokeWidth="3"
                />
                {printProgress > 0 && (
                  <rect
                    x={selectedPresetId === 'gear' ? 74 : 80}
                    y={114 - printProgress * 0.64}
                    width={selectedPresetId === 'gear' ? 72 : 60}
                    height={printProgress * 0.64}
                    rx="3"
                    fill="#1DB954"
                  />
                )}
                <rect
                  x={98 + Math.sin(printProgress * 0.4) * 24}
                  y={96 - printProgress * 0.68}
                  width="24"
                  height="14"
                  rx="2"
                  fill="#F59E0B"
                />
                <polygon
                  points={`${106 + Math.sin(printProgress * 0.4) * 24},${110 - printProgress * 0.68} ${
                    114 + Math.sin(printProgress * 0.4) * 24
                  },${110 - printProgress * 0.68} ${110 + Math.sin(printProgress * 0.4) * 24},${
                    115 - printProgress * 0.68
                  }`}
                  fill="#FBBF24"
                />
              </svg>
              <div className="w-full mt-2 flex items-center justify-between text-[10px] font-bold text-slate-300">
                <span>Progres Lapisan</span>
                <span className="text-[#1DB954]">{printProgress}%</span>
              </div>
            </div>

            <div className="sm:col-span-7 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm sm:text-base font-extrabold text-[#0B1741]">
                  {currentPreset.name}
                </h2>
                <span className="px-2.5 py-0.5 rounded bg-white border border-slate-300 text-[11px] font-bold text-slate-700">
                  {currentPreset.material}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="p-2.5 rounded-lg bg-white border border-slate-300">
                  <p className="text-[10px] font-bold text-slate-500">Status AI</p>
                  <p className="mt-0.5 font-extrabold text-[#0B1741]">
                    {aiTrained ? 'Siap Deteksi' : 'Perlu Latih'}
                  </p>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-slate-300">
                  <p className="text-[10px] font-bold text-slate-500">Suhu Nozzle</p>
                  <p className="mt-0.5 font-extrabold text-[#1554B8]">{nozzleTemp}°C</p>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-slate-300">
                  <p className="text-[10px] font-bold text-slate-500">Kepadatan</p>
                  <p className="mt-0.5 font-extrabold text-[#1DB954]">{infillPercent}%</p>
                </div>
              </div>

              <p className="text-[11px] text-slate-600 leading-relaxed">
                {printFinished
                  ? 'Cetakan selesai tanpa cacat lapisan. Kamera AI Vision memverifikasi dimensi objek sesuai standar.'
                  : isPrinting
                  ? 'Kamera AI Vision sedang memindai setiap lapisan filamen secara langsung...'
                  : currentPreset.summary}
              </p>
            </div>
          </div>
        </section>

        <section className="flex-1 rounded-xl bg-white border border-slate-300 shadow-xs p-3 sm:p-5 flex flex-col gap-3.5">
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 p-1 rounded-lg bg-slate-200">
            {(
              [
                { key: 'train', label: '1. Latih AI', done: aiTrained },
                { key: 'params', label: '2. Parameter', done: paramsConfirmed },
                { key: 'print', label: '3. Cetak 3D', done: printFinished },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-2 px-2 rounded-md text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-[#081236] text-white shadow-xs'
                      : 'text-slate-700 hover:text-[#0B1741]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.done && <CheckCircle2 className="w-3.5 h-3.5 text-[#1DB954] shrink-0" />}
                </button>
              );
            })}
          </div>

          {activeTab === 'train' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-700">
                  Beri label setiap sampel hasil cetak agar AI mengenali pola cacat:
                </p>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-rose-600 shrink-0"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TRAINING_SAMPLES.map((sample) => {
                  const chosen = userLabels[sample.id];
                  return (
                    <div
                      key={sample.id}
                      className="p-3 rounded-lg bg-slate-50 border border-slate-300 flex flex-col justify-between gap-2.5"
                    >
                      <div>
                        <p className="text-xs font-extrabold text-[#0B1741]">{sample.title}</p>
                        <p className="mt-1 text-[11px] text-slate-600 leading-relaxed">
                          {sample.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 pt-1">
                        <button
                          type="button"
                          onClick={() => handleLabelSample(sample.id, 'normal')}
                          className={`py-1.5 px-2 rounded text-[11px] font-extrabold border transition-colors cursor-pointer ${
                            chosen === 'normal'
                              ? 'bg-[#1DB954] border-[#1DB954] text-white'
                              : 'bg-white border-slate-300 text-slate-700 hover:border-[#0B1741]'
                          }`}
                        >
                          Normal
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLabelSample(sample.id, 'defect')}
                          className={`py-1.5 px-2 rounded text-[11px] font-extrabold border transition-colors cursor-pointer ${
                            chosen === 'defect'
                              ? 'bg-rose-600 border-rose-600 text-white'
                              : 'bg-white border-slate-300 text-slate-700 hover:border-[#0B1741]'
                          }`}
                        >
                          Cacat Cetak
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {trainMessage && (
                <div
                  className={`rounded-lg p-3 bg-white border border-slate-300 border-l-4 text-xs flex items-start gap-2.5 ${
                    trainMessage.type === 'error' ? 'border-l-rose-600' : 'border-l-[#1DB954]'
                  }`}
                >
                  {trainMessage.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-extrabold text-[#0B1741]">{trainMessage.title}</p>
                    <p className="mt-0.5 text-[11px] text-slate-600">{trainMessage.detail}</p>
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={handleVerifyTraining}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1554B8] hover:bg-[#0B1741] text-white text-xs font-extrabold cursor-pointer"
                >
                  <ScanLine className="w-4 h-4" />
                  <span>Latih &amp; Uji Akurasi AI</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'params' && (
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700">
                  Pilih objek 3D &amp; atur suhu pencetakan:
                </span>
                <button
                  type="button"
                  onClick={handleApplyAiSuggestion}
                  className="px-3 py-1.5 rounded-lg bg-[#081236] hover:bg-[#1554B8] text-white text-[11px] font-extrabold cursor-pointer"
                >
                  Terapkan Rekomendasi AI
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {OBJECT_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setSelectedPresetId(preset.id);
                      setParamsConfirmed(false);
                      setParamFeedback(null);
                    }}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      selectedPresetId === preset.id
                        ? 'bg-[#0B1741] border-[#0B1741] text-white'
                        : 'bg-slate-50 border-slate-300 text-[#0B1741] hover:border-[#0B1741]'
                    }`}
                  >
                    <p className="text-xs font-extrabold">{preset.name}</p>
                    <p
                      className={`text-[11px] mt-0.5 ${
                        selectedPresetId === preset.id ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {preset.material} • Ideal {preset.idealTemp}°C
                    </p>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-300">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-extrabold">
                    <span>Suhu Nozzle</span>
                    <span className="text-[#1554B8]">{nozzleTemp}°C</span>
                  </div>
                  <input
                    type="range"
                    min={170}
                    max={245}
                    step={5}
                    value={nozzleTemp}
                    onChange={(e) => {
                      setNozzleTemp(Number(e.target.value));
                      setParamsConfirmed(false);
                    }}
                    className="w-full accent-[#1554B8] cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-extrabold">
                    <span>Kepadatan Infill</span>
                    <span className="text-[#1DB954]">{infillPercent}%</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    step={5}
                    value={infillPercent}
                    onChange={(e) => {
                      setInfillPercent(Number(e.target.value));
                      setParamsConfirmed(false);
                    }}
                    className="w-full accent-[#1DB954] cursor-pointer"
                  />
                </div>
              </div>

              {paramFeedback && (
                <div
                  className={`rounded-lg p-3 bg-white border border-slate-300 border-l-4 text-xs flex items-start gap-2.5 ${
                    paramFeedback.type === 'error' ? 'border-l-rose-600' : 'border-l-[#1DB954]'
                  }`}
                >
                  {paramFeedback.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-extrabold text-[#0B1741]">{paramFeedback.title}</p>
                    <p className="mt-0.5 text-[11px] text-slate-600">{paramFeedback.detail}</p>
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={handleVerifyParams}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1554B8] hover:bg-[#0B1741] text-white text-xs font-extrabold cursor-pointer"
                >
                  <Sliders className="w-4 h-4" />
                  <span>Kunci Parameter Slicing</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'print' && (
            <div className="space-y-3.5">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-300 space-y-2 text-xs">
                <p className="font-extrabold text-[#0B1741] flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-[#1554B8]" />
                  <span>Kesiapan Sistem Manufaktur Cerdas</span>
                </p>
                <ul className="space-y-1 text-[11px] text-slate-700">
                  <li>
                    • Model AI Vision:{' '}
                    <strong className={aiTrained ? 'text-[#1DB954]' : 'text-rose-600'}>
                      {aiTrained ? 'Terlatih & Aktif' : 'Belum Dilatih (Kembali ke Tab 1)'}
                    </strong>
                  </li>
                  <li>
                    • Parameter Slicing:{' '}
                    <strong className={paramsConfirmed ? 'text-[#1DB954]' : 'text-rose-600'}>
                      {paramsConfirmed
                        ? `${currentPreset.name} (${nozzleTemp}°C • Infill ${infillPercent}%)`
                        : 'Belum Dikunci (Kembali ke Tab 2)'}
                    </strong>
                  </li>
                </ul>
              </div>

              {printFinished && (
                <div className="rounded-lg p-3.5 bg-white border border-slate-300 border-l-4 border-l-[#1DB954] text-xs flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-extrabold text-[#0B1741]">
                      Pencetakan Selesai &amp; Lolos Inspeksi AI (+30 XP)
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-600">
                      Seluruh lapisan {currentPreset.name} berhasil dicetak dengan pengawasan AI Vision.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  disabled={!aiTrained || !paramsConfirmed || isPrinting}
                  onClick={handleStartPrint}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1DB954] hover:bg-[#189e47] disabled:bg-slate-300 disabled:text-slate-500 text-white text-xs sm:text-sm font-extrabold cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>
                    {isPrinting
                      ? `Mencetak (${printProgress}%)...`
                      : printFinished
                      ? 'Cetak Ulang Objek'
                      : 'Mulai Cetak dengan Pengawasan AI'}
                  </span>
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      <FloatingBookButton
        initialChapterId="tek-ai-3d"
        label="Panduan AI & Koordinat 3D"
        roomSlug="teknologi"
      />
    </div>
  );
}