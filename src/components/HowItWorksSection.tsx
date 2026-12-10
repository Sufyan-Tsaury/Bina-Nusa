import React from 'react';

const STEPS = [
  {
    number: '1',
    title: 'Pilih Ruang Belajar',
    description:
      'Masuk ke ruang Teknologi, Sains, Literasi Digital, Matematika, atau Literasi Nusantara.',
  },
  {
    number: '2',
    title: 'Klik Komponen Visual',
    description:
      'Gunakan Monitor, Mikroskop, Papan Tulis, Laptop, atau Peta Pulau untuk praktikum langsung.',
  },
  {
    number: '3',
    title: 'Kumpulkan XP & Sertifikat',
    description:
      'Selesaikan simulasi serta kuis pemahaman untuk membuka lencana dan sertifikat kelulusan.',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="cara-belajar" className="py-16 sm:py-20 bg-[#0B1741] text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Tiga langkah, satu kebiasaan baru
          </h2>
          <p className="text-xs sm:text-sm text-sky-200/80 mt-2 leading-relaxed">
            Belajar konsep SMP–SMA dan literasi bangsa lewat pengalaman visual interaktif yang mudah dipahami.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 backdrop-blur-xs"
            >
              <span className="block text-xl font-extrabold text-amber-400">
                {step.number}
              </span>
              <h3 className="mt-2 font-bold text-base text-white">{step.title}</h3>
              <p className="mt-2 text-xs text-sky-100/75 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
