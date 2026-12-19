import React from 'react';

export default function HowItWorksSection() {
  return (
    <section
      id="cara-belajar"
      aria-label="Tiga langkah, satu kebiasaan baru"
      className="py-12 sm:py-16 bg-[#0B1741] text-white"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <img
          src="/Infografis_3_Langkah.webp"
          alt="Tiga langkah belajar di Bina Nusa: Pilih Ruang Belajar, Klik Komponen Visual, dan Uji Pemahamanmu"
          className="w-full h-auto rounded-2xl block"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}