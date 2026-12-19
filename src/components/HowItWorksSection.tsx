import React from 'react';

export default function HowItWorksSection() {
  return (
    <section
      id="cara-belajar"
      aria-label="Tiga langkah, satu kebiasaan baru"
      className="w-full bg-[#0B1741] overflow-hidden"
    >
      <img
        src="/Infografis_3_Langkah.webp"
        alt="Tiga langkah belajar di Bina Nusa: Pilih Ruang Belajar, Klik Komponen Visual, dan Uji Pemahamanmu"
        className="block w-full h-auto"
        loading="lazy"
        decoding="async"
      />
    </section>
  );
}