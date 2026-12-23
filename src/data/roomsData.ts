export type RoomSlug =
  | 'teknologi'
  | 'sains'
  | 'literasi-digital'
  | 'matematika'
  | 'literasi-nusantara'
  | 'literasi-hukum';

export interface RoomComponentItem {
  id: string;
  name: string;
  subtitle: string;
  imageSrc: string;
  simulatorType:
    | 'python-live'
    | 'printer-3d'
    | 'microscope-cell'
    | 'atom-board'
    | 'phishing-laptop'
    | 'hoax-tablet'
    | 'linear-graph'
    | 'geometry-3d';
}

export interface NusantaraRegionItem {
  id: string;
  name: string;
  provinces: string;
  imageSrc: string;
  heritageTitle: string;
  localWisdom: string;
  scriptOrLanguage: string;
  quizQuestion: string;
  quizOptions: string[];
  correctIndex: number;
  explanation: string;
}

export interface LearningRoom {
  slug: RoomSlug;
  title: string;
  shortTitle: string;
  levelLabel: string;
  tagline: string;
  description: string;
  menuIconSrc: string;
  roomBgSrc: string;
  roomBgMobileSrc: string;
  accentColor: string;
  badgeBg: string;
  components: RoomComponentItem[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const NUSANTARA_REGIONS: NusantaraRegionItem[] = [
  {
    id: 'sumatra',
    name: 'Sumatra & Kepulauan Sekitarnya',
    provinces: 'Aceh, Sumut, Sumbar, Riau, Kepri, Jambi, Sumsel, Babel, Bengkulu, Lampung',
    imageSrc: '/images/nusantara/sumatra.webp',
    heritageTitle: 'Jalur Rempah Selat Malaka & Sastra Melayu Klasik',
    localWisdom: 'Tradisi musyawarah adat Alam Takambang Jadi Guru serta pusat literasi maritim Samudera Pasai dan Sriwijaya.',
    scriptOrLanguage: 'Aksara Jawi, Aksara Batak, Aksara Kaganga (Rejang/Lampung)',
    quizQuestion: 'Kerajaan maritim besar di Sumatra yang menjadi pusat pembelajaran sastra dan ilmu pengetahuan Nusantara pada abad ke-7 adalah...',
    quizOptions: ['Sriwijaya', 'Majapahit', 'Kutai', 'Tarumanegara'],
    correctIndex: 0,
    explanation: 'Kerajaan Sriwijaya yang berpusat di Sumatra dikenal sebagai pusat pendidikan dan pelayaran maritim terbesar di Asia Tenggara.',
  },
  {
    id: 'jawa-madura',
    name: 'Jawa & Madura',
    provinces: 'Banten, DKI Jakarta, Jawa Barat, Jawa Tengah, DI Yogyakarta, Jawa Timur, Madura',
    imageSrc: '/images/nusantara/jawa-madura.webp',
    heritageTitle: 'Kakawin Sutasoma & Tradisi Aksara Nusantara',
    localWisdom: 'Filosofi Bhinneka Tunggal Ika, seni batik tulis, serta karya sastra dan arsitektur candi bersejarah.',
    scriptOrLanguage: 'Aksara Jawa (Hanacaraka), Aksara Sunda, Bahasa Madura & Betawi',
    quizQuestion: 'Kitab Kakawin Sutasoma yang memuat semboyan "Bhinneka Tunggal Ika" ditulis oleh...',
    quizOptions: ['Mpu Tantular', 'Mpu Prapanca', 'Mpu Sedah', 'Ronggowarsito'],
    correctIndex: 0,
    explanation: 'Mpu Tantular menulis Kakawin Sutasoma yang menjadi sumber semboyan pemersatu bangsa Indonesia.',
  },
  {
    id: 'bali-nusa-tenggara',
    name: 'Bali & Nusa Tenggara',
    provinces: 'Bali, Nusa Tenggara Barat (NTB), Nusa Tenggara Timur (NTT)',
    imageSrc: '/images/nusantara/bali-nusa-tenggara.webp',
    heritageTitle: 'Sistem Subak, Tenun Ikat & Manuskrip Lontar',
    localWisdom: 'Tri Hita Karana (harmoni manusia, alam, dan Tuhan) serta tradisi penulisan ilmu di atas daun lontar.',
    scriptOrLanguage: 'Aksara Bali, Aksara Sasak, Bahasa Bima, Manggarai & Tetun',
    quizQuestion: 'Sistem irigasi pertanian tradisional Bali yang diakui UNESCO sebagai warisan budaya dunia adalah...',
    quizOptions: ['Subak', 'Sasi', 'Terasering Sawah', 'Pawang Hujan'],
    correctIndex: 0,
    explanation: 'Subak mencerminkan kearifan lokal Tri Hita Karana dalam mengelola sumber daya air secara adil dan gotong royong.',
  },
  {
    id: 'kalimantan',
    name: 'Kalimantan',
    provinces: 'Kalimantan Barat, Kalimantan Tengah, Kalimantan Selatan, Kalimantan Timur, Kalimantan Utara',
    imageSrc: '/images/nusantara/kalimantan.webp',
    heritageTitle: 'Prasasti Yupa Kutai & Peradaban Sungai',
    localWisdom: 'Budaya rumah panjang (Betang/Lamin), pelestarian hutan hujan tropis, dan perdagangan pasar terapung.',
    scriptOrLanguage: 'Bahasa Banjar, Rumpun Bahasa Dayak, Bahasa Kutai & Melayu Pontianak',
    quizQuestion: 'Prasasti tertua di Indonesia yang menandai awal zaman sejarah aksara di Nusantara ditemukan di wilayah...',
    quizOptions: ['Kutai, Kalimantan Timur', 'Banten, Jawa Barat', 'Minahasa, Sulawesi Utara', 'Buleleng, Bali'],
    correctIndex: 0,
    explanation: 'Tujuh buah Prasasti Yupa di Kutai (abad ke-4 M) merupakan bukti tertulis tertua di Indonesia.',
  },
  {
    id: 'sulawesi',
    name: 'Sulawesi',
    provinces: 'Sulawesi Utara, Gorontalo, Sulawesi Tengah, Sulawesi Barat, Sulawesi Selatan, Sulawesi Tenggara',
    imageSrc: '/images/nusantara/sulawesi.webp',
    heritageTitle: 'Epos La Galigo & Perahu Pinisi',
    localWisdom: 'Karya sastra terpanjang di dunia (Sureq Galigo) dan ketangguhan pelaut Bugis-Makassar-Mandar dengan kapal Pinisi.',
    scriptOrLanguage: 'Aksara Lontara, Aksara Wolio, Bahasa Minahasa & Gorontalo',
    quizQuestion: 'Karya sastra epik dari Sulawesi Selatan yang tercatat sebagai salah satu naskah sastra terpanjang di dunia adalah...',
    quizOptions: ['Sureq La Galigo', 'Negarakertagama', 'Hikayat Hang Tuah', 'Babad Tanah Jawi'],
    correctIndex: 0,
    explanation: 'Sureq La Galigo ditulis dalam aksara Lontara dan memiliki ribuan halaman puisi epik.',
  },
  {
    id: 'maluku-papua',
    name: 'Maluku & Papua',
    provinces: 'Maluku, Maluku Utara, Papua, Papua Barat, Papua Tengah, Papua Pegunungan, Papua Selatan, Papua Barat Daya',
    imageSrc: '/images/nusantara/maluku-papua.webp',
    heritageTitle: 'Kepulauan Rempah Dunia & Kearifan Konservasi Alam',
    localWisdom: 'Tradisi Sasi (larangan memanen sementara demi kelestarian alam) serta kekayaan ratusan bahasa daerah di Tanah Papua.',
    scriptOrLanguage: 'Bahasa Melayu Ambon, Ternate-Tidore, serta 400+ bahasa daerah di Papua',
    quizQuestion: 'Kearifan lokal masyarakat Maluku dan Papua untuk menjaga kelestarian laut dan hutan dengan mengatur waktu panen disebut...',
    quizOptions: ['Sasi', 'Subak', 'Ngaben', 'Sekaten'],
    correctIndex: 0,
    explanation: 'Tradisi Sasi terbukti menjaga keseimbangan ekosistem laut dan darat secara turun-temurun.',
  },
];

export const LEARNING_ROOMS: LearningRoom[] = [
  {
    slug: 'teknologi',
    title: 'Ruang Lab Teknologi',
    shortTitle: 'Teknologi',
    levelLabel: 'SMP – SMA',
    tagline: 'Eksplorasi Pemrograman Python & Pemodelan 3D Interaktif',
    description:
      'Klik perangkat di dalam laboratorium teknologi untuk menjalankan kode Python secara langsung atau merancang objek cetak 3D.',
    menuIconSrc: '/images/menu/teknologi.webp',
    roomBgSrc: '/images/rooms/desktop-teknologi.webp',
    roomBgMobileSrc: '/images/rooms/phone-teknologi.webp',
    accentColor: '#1554B8',
    badgeBg: 'bg-sky-50 text-[#1554B8] border-sky-200',
    components: [
      {
        id: 'monitor-python',
        name: 'Monitor Coding',
        subtitle: 'Jalankan kode Python secara langsung di browser',
        imageSrc: '/images/ruang/teknologi/monitor.webp',
        simulatorType: 'python-live',
      },
      {
        id: 'printer-3d',
        name: 'Printer 3D & AI',
        subtitle: 'Eksplorasi pemodelan AI & parameter cetak 3D',
        imageSrc: '/images/ruang/teknologi/printer-3d.webp',
        simulatorType: 'printer-3d',
      },
    ],
    quiz: {
      question: 'Perintah Python mana yang digunakan untuk mencetak hasil perhitungan ke layar monitor?',
      options: ['print()', 'scan()', 'input()', 'display()'],
      correctIndex: 0,
      explanation: 'Fungsi print() menampilkan teks maupun hasil operasi matematika di konsol Python.',
    },
  },
  {
    slug: 'sains',
    title: 'Ruang Lab Sains',
    shortTitle: 'Sains',
    levelLabel: 'SMP – SMA',
    tagline: 'Pengamatan Mikroskopis & Eksperimen Struktur Atom',
    description:
      'Gunakan mikroskop digital untuk mengamati sel makhluk hidup dan susun partikel atom pada papan eksperimen sains.',
    menuIconSrc: '/images/menu/sains.webp',
    roomBgSrc: '/images/rooms/desktop-sains.webp',
    roomBgMobileSrc: '/images/rooms/phone-sains.webp',
    accentColor: '#059669',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    components: [
      {
        id: 'mikroskop-sel',
        name: 'Mikroskop Digital',
        subtitle: 'Atur perbesaran lensa untuk mengamati struktur sel',
        imageSrc: '/images/components/mikroskop.webp',
        simulatorType: 'microscope-cell',
      },
      {
        id: 'papan-atom',
        name: 'Papan Struktur Atom',
        subtitle: 'Simulasi proton, neutron, dan kulit elektron unsur',
        imageSrc: '/images/components/papan-atom.webp',
        simulatorType: 'atom-board',
      },
    ],
    quiz: {
      question: 'Partikel penyusun atom yang bermuatan listrik positif dan berada di inti atom adalah...',
      options: ['Proton', 'Elektron', 'Neutron', 'Foton'],
      correctIndex: 0,
      explanation: 'Proton bermuatan positif (+), neutron netral, sedangkan elektron bermuatan negatif (-) mengelilingi inti.',
    },
  },
  {
    slug: 'literasi-digital',
    title: 'Ruang Literasi Digital',
    shortTitle: 'Literasi Digital',
    levelLabel: 'SMP – SMA & Umum',
    tagline: 'Simulasi Keamanan Siber & Detektif Cek Fakta',
    description:
      'Latih ketajaman literasi digitalmu dengan memeriksa tautan phishing di laptop simulasi dan memverifikasi berita hoaks di tablet.',
    menuIconSrc: '/images/menu/literasi-digital.webp',
    roomBgSrc: '/images/rooms/desktop-literasi-digital.webp',
    roomBgMobileSrc: '/images/rooms/phone-literasi-digital.webp',
    accentColor: '#0F766E',
    badgeBg: 'bg-teal-50 text-teal-800 border-teal-200',
    components: [
      {
        id: 'laptop-phishing',
        name: 'Laptop Keamanan Siber',
        subtitle: 'Bedah alamat domain palsu & jebakan pencurian akun',
        imageSrc: '/images/components/laptop.webp',
        simulatorType: 'phishing-laptop',
      },
      {
        id: 'tablet-hoaks',
        name: 'Tablet Cek Fakta',
        subtitle: 'Uji keaslian pesan berantai dan sumber informasi',
        imageSrc: '/images/components/tablet.webp',
        simulatorType: 'hoax-tablet',
      },
    ],
    quiz: {
      question: 'Tanda paling umum dari situs web phishing yang meniru layanan resmi adalah...',
      options: [
        'Alamat domain dieja mirip tetapi berbeda (misal: bank-resmi-hadiah.xyz)',
        'Menggunakan protokol HTTPS dengan domain resmi pemerintah (.go.id)',
        'Tidak meminta kata sandi maupun kode OTP',
        'Memiliki kontak layanan pelanggan resmi yang terverifikasi',
      ],
      correctIndex: 0,
      explanation: 'Pelaku phishing sering memakai domain tiruan atau ekstensi aneh untuk mengecoh korban.',
    },
  },
  {
    slug: 'matematika',
    title: 'Ruang Matematika',
    shortTitle: 'Matematika',
    levelLabel: 'SMP – SMA',
    tagline: 'Visualisasi Grafik Fungsi Linear & Geometri Bangun Ruang',
    description:
      'Ubah gradien persamaan garis di papan tulis interaktif dan hitung volume bangun ruang 3D secara visual.',
    menuIconSrc: '/images/menu/matematika.webp',
    roomBgSrc: '/images/rooms/desktop-matematika.webp',
    roomBgMobileSrc: '/images/rooms/phone-matematika.webp',
    accentColor: '#2563EB',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    components: [
      {
        id: 'papan-tulis-grafik',
        name: 'Papan Tulis Grafik',
        subtitle: 'Eksplorasi kemiringan garis y = mx + c pada koordinat',
        imageSrc: '/images/components/papan-tulis.webp',
        simulatorType: 'linear-graph',
      },
      {
        id: 'rak-bangun-ruang',
        name: 'Rak Bangun Ruang 3D',
        subtitle: 'Hitung luas permukaan & volume kubus, tabung, dan kerucut',
        imageSrc: '/images/components/rak-bangun-ruang.webp',
        simulatorType: 'geometry-3d',
      },
    ],
    quiz: {
      question: 'Jika persamaan garis lurus adalah y = 2x + 3, berapakah nilai y saat x = 4?',
      options: ['11', '9', '14', '7'],
      correctIndex: 0,
      explanation: 'Substitusi x = 4 ke persamaan: y = 2(4) + 3 = 8 + 3 = 11.',
    },
  },
  {
    slug: 'literasi-nusantara',
    title: 'Ruang Literasi Nusantara',
    shortTitle: 'Literasi Nusantara',
    levelLabel: 'SMP – SMA & Umum',
    tagline: 'Peta Interaktif 6 Gugus Kepulauan, Aksara & Kearifan Lokal',
    description:
      'Pilih salah satu dari 6 gugus wilayah kepulauan Indonesia untuk mempelajari warisan literasi, aksara daerah, dan kearifan lokalnya.',
    menuIconSrc: '/images/menu/literasi-nusantara.webp',
    roomBgSrc: '/images/rooms/desktop-literasi-nusantara.webp',
    roomBgMobileSrc: '/images/rooms/phone-literasi-nusantara.webp',
    accentColor: '#C2410C',
    badgeBg: 'bg-orange-50 text-orange-800 border-orange-200',
    components: [],
    quiz: {
      question: 'Apa nama aksara tradisional masyarakat Sulawesi Selatan yang digunakan menulis epos Sureq La Galigo?',
      options: ['Aksara Lontara', 'Aksara Pallawa', 'Aksara Rejang', 'Aksara Kawi'],
      correctIndex: 0,
      explanation: 'Aksara Lontara merupakan aksara tradisional Bugis-Makassar yang digunakan dalam naskah sastra dan sejarah.',
    },
  },
  {
    slug: 'literasi-hukum',
    title: 'Ruang Literasi Hukum',
    shortTitle: 'Literasi Hukum',
    levelLabel: 'SMP – SMA & Umum',
    tagline: 'Studi Kasus KUHP, KUHPerdata & Hierarki Hukum Indonesia',
    description:
      'Pelajari perbedaan Hukum Pidana dan Perdata melalui simulasi studi kasus nyata serta pahami tata urutan peraturan perundang-undangan Indonesia.',
    menuIconSrc: '/images/menu/hukum.webp',
    roomBgSrc: '/images/rooms/desktop-hukum.webp',
    roomBgMobileSrc: '/images/rooms/phone-hukum.webp',
    accentColor: '#B91C1C',
    badgeBg: 'bg-rose-50 text-rose-800 border-rose-200',
    components: [],
    quiz: {
      question: 'Peraturan perundang-undangan yang menempati urutan tertinggi dalam hierarki hukum Indonesia menurut UU No. 12 Tahun 2011 adalah...',
      options: [
        'UUD Negara Republik Indonesia Tahun 1945',
        'Undang-Undang (UU) / Perppu',
        'Peraturan Pemerintah (PP)',
        'Peraturan Daerah (Perda)',
      ],
      correctIndex: 0,
      explanation: 'UUD NRI Tahun 1945 merupakan hukum dasar tertulis tertinggi di Indonesia yang menjadi dasar bagi seluruh peraturan di bawahnya.',
    },
  },
];