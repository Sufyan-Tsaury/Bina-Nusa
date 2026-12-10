'use client';

import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

const SAMPLE_QUESTIONS = [
  {
    question: 'Apa kepanjangan dari "AI"?',
    options: [
      'Artificial Intelligence',
      'Automatic Internet',
      'Advanced Input',
      'Analog Interface',
    ],
    correctIndex: 0,
    explanation:
      'Tepat! AI adalah Artificial Intelligence (Kecerdasan Buatan), yaitu teknologi yang memungkinkan mesin belajar dan mengambil keputusan.',
  },
  {
    question: 'Apa langkah paling aman saat menerima tautan undian mencurigakan di pesan singkat?',
    options: [
      'Segera klik dan masukkan data diri',
      'Abaikan tautan dan verifikasi lewat kanal resmi',
      'Teruskan ke grup keluarga agar dicek bersama',
      'Balas pesan dengan kode OTP',
    ],
    correctIndex: 1,
    explanation:
      'Benar! Tautan mencurigakan sering kali merupakan jebakan phishing untuk mencuri data akun.',
  },
];

export default function QuickQuizSection() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentQ = SAMPLE_QUESTIONS[questionIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQ.correctIndex;

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setQuestionIndex((prev) => (prev + 1) % SAMPLE_QUESTIONS.length);
  };

  return (
    <section id="coba-kuis" className="py-16 sm:py-20 bg-[#EEF3F9]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1741] tracking-tight">
              Coba satu pertanyaan
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Rasakan gaya belajar Bina Nusa: satu soal, jawaban langsung dengan umpan balik jelas.
            </p>
          </div>

          <div className="md:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-[0_8px_28px_rgba(11,23,65,0.06)] border border-slate-200/70">
              <h3 className="font-bold text-sm sm:text-base text-[#0B1741]">
                {currentQ.question}
              </h3>

              <div className="mt-4 space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  let optionStyle =
                    'border-slate-200 text-slate-700 hover:border-[#1554B8] hover:bg-sky-50/40';

                  if (isAnswered) {
                    if (idx === currentQ.correctIndex) {
                      optionStyle =
                        'border-[#1DB954] bg-emerald-50 text-emerald-900 font-bold';
                    } else if (idx === selectedOption) {
                      optionStyle =
                        'border-rose-400 bg-rose-50 text-rose-900 font-semibold';
                    } else {
                      optionStyle = 'border-slate-100 text-slate-400 opacity-70';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => setSelectedOption(idx)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-[13px] transition-all flex items-center justify-between ${optionStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && idx === currentQ.correctIndex && (
                        <CheckCircle2 className="w-4 h-4 text-[#1DB954] shrink-0" />
                      )}
                      {isAnswered &&
                        idx === selectedOption &&
                        idx !== currentQ.correctIndex && (
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`mt-4 p-3.5 rounded-xl text-xs leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isCorrect
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                      : 'bg-amber-50 text-amber-900 border border-amber-200'
                  }`}
                >
                  <p>{currentQ.explanation}</p>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[#0B1741] font-bold text-[11px] shrink-0 hover:bg-slate-50"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Soal Lainnya</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
