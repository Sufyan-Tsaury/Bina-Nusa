export interface NusantaraMateriQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface NusantaraMateriChapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  readMinutes: number;
  xpReward: number;
  labRoute: string;
  labLabel: string;
  sections: {
    heading: string;
    paragraphs: string[];
    callout?: {
      title: string;
      points: string[];
    };
  }[];
  quiz: NusantaraMateriQuiz;
}

export const LITERASI_NUSANTARA_MATERI: NusantaraMateriChapter[] = [
  {
    id: 'nus-01',
    number: 1,
    title: 'Geografi Kepulauan dan Jalur Rempah',
    subtitle: 'Memahami posisi strategis Nusantara sebagai penghubung peradaban maritim dunia.',
    readMinutes: 4,
    xpReward: 30,
    labRoute: '/ruang/literasi-nusantara/ekspedisi',
    labLabel: 'Buka Ekspedisi Nusantara',
    sections: [
      {
        heading: 'Negara Maritim Terbesar di Dunia',
        paragraphs: [
          'Indonesia terletak di posisi silang dunia, diapit oleh dua benua (Asia dan Australia) serta dua samudra (Hindia dan Pasifik). Posisi ini menjadikan Nusantara sejak berabad-abad lalu sebagai jalur pelayaran dan perdagangan internasional yang sibuk.',
          'Kekayaan rempah-rempah seperti cengkih, pala, lada, dan kayu manis dari Maluku, Sumatra, hingga Jawa menarik pedagang dari Tiongkok, India, Arab, hingga Eropa. Pertemuan budaya di kota-kota pelabuhan inilah yang melahirkan keragaman sejarah Nusantara.',
        ],
        callout: {
          title: 'Pusat Jalur Rempah Nusantara',
          points: [
            'Maluku (Ternate & Tidore): Penghasil utama cengkih dan pala yang dijuluki Kepulauan Rempah.',
            'Sumatra (Sriwijaya & Aceh): Menguasai Selat Malaka dan perdagangan lada hitam.',
            'Jawa (Tuban, Gresik, Demak, Banten): Pelabuhan dagang dan lumbung beras utama.',
            'Sulawesi (Makassar): Pusat niaga maritim dengan perahu tradisional Pinisi.',
          ],
        },
      },
    ],
    quiz: {
      question: 'Dua komoditas rempah utama dari Kepulauan Maluku yang sangat dicari di jalur perdagangan dunia adalah...',
      options: [
        'Cengkih dan pala',
        'Kopi dan cokelat',
        'Kapas dan gandum',
        'Teh dan kayu jati',
      ],
      correctIndex: 0,
      explanation: 'Maluku dikenal luas sebagai Kepulauan Rempah karena menjadi penghasil utama cengkih dan pala yang bernilai tinggi sejak masa kuno.',
    },
  },
  {
    id: 'nus-02',
    number: 2,
    title: 'Ragam Bahasa dan Aksara Daerah',
    subtitle: 'Mengenal kekayaan ratusan bahasa ibu serta sistem tulisan tradisional Indonesia.',
    readMinutes: 4,
    xpReward: 30,
    labRoute: '/ruang/literasi-nusantara/ekspedisi',
    labLabel: 'Jelajahi Peta Bahasa',
    sections: [
      {
        heading: 'Bahasa Indonesia sebagai Pemersatu',
        paragraphs: [
          'Indonesia memiliki lebih dari 700 bahasa daerah yang tersebar dari Sabang sampai Merauke. Bahasa Indonesia berperan sebagai bahasa persatuan yang menjembatani komunikasi lintas suku, sementara bahasa daerah menyimpan identitas, sejarah, dan cara pandang khas setiap masyarakat.',
        ],
        callout: {
          title: 'Aksara Tradisional Nusantara',
          points: [
            'Aksara Jawa (Hanacaraka) dan Aksara Sunda di Pulau Jawa.',
            'Aksara Bali yang digunakan untuk lontar dan sastra tradisional di Bali.',
            'Aksara Lontara dari masyarakat Bugis dan Makassar di Sulawesi Selatan.',
            'Aksara Batak (Surat Batak) dan Aksara Ulu/Rejang di Pulau Sumatra.',
          ],
        },
      },
      {
        heading: 'Mengapa Melestarikan Bahasa Daerah?',
        paragraphs: [
          'Ketika sebuah bahasa daerah punah, pengetahuan lokal tentang obat tradisional, astronomi pelayaran, hingga sastra lisan ikut hilang. Menggunakan dan mempelajari kosakata daerah membantu menjaga warisan budaya tetap hidup di era digital.',
        ],
      },
    ],
    quiz: {
      question: 'Aksara tradisional yang berasal dari masyarakat Bugis dan Makassar di Sulawesi Selatan adalah...',
      options: ['Aksara Lontara', 'Aksara Hanacaraka', 'Aksara Bali', 'Aksara Rejang'],
      correctIndex: 0,
      explanation: 'Aksara Lontara merupakan sistem tulisan tradisional masyarakat Bugis-Makassar yang dahulu banyak ditulis pada daun lontar.',
    },
  },
  {
    id: 'nus-03',
    number: 3,
    title: 'Kearifan Lokal dan Harmoni Alam',
    subtitle: 'Sistem pengelolaan lingkungan dan gotong royong yang diwariskan lintas generasi.',
    readMinutes: 5,
    xpReward: 30,
    labRoute: '/ruang/literasi-nusantara/ekspedisi',
    labLabel: 'Cek Kearifan Wilayah',
    sections: [
      {
        heading: 'Belajar Keberlanjutan dari Tradisi',
        paragraphs: [
          'Masyarakat adat di berbagai wilayah Indonesia telah mengembangkan aturan lokal untuk menjaga keseimbangan alam dan kerukunan sosial jauh sebelum istilah keberlanjutan modern populer.',
          'Aturan ini biasanya dipadukan dengan nilai gotong royong, musyawarah, serta penghormatan terhadap siklus alam agar sumber daya tetap lestari untuk generasi mendatang.',
        ],
        callout: {
          title: 'Contoh Kearifan Lokal Nusantara',
          points: [
            'Subak (Bali): Sistem irigasi persawahan berbasis gotong royong dan keadilan pembagian air.',
            'Sasi (Maluku & Papua): Larangan adat mengambil hasil laut atau hutan dalam jangka waktu tertentu agar ekosistem pulih.',
            'Rumah Honai (Papua): Dirancang melingkar tanpa jendela dengan atap jerami untuk menahan suhu dingin pegunungan.',
            'Gotong Royong & Mapalus (Minahasa): Tradisi tolong-menolong dalam pertanian dan pembangunan rumah.',
          ],
        },
      },
    ],
    quiz: {
      question: 'Sistem irigasi tradisional masyarakat Bali yang mengatur pembagian air sawah secara adil dan gotong royong disebut...',
      options: ['Sasi', 'Subak', 'Mapalus', 'Pikukuh'],
      correctIndex: 1,
      explanation: 'Subak adalah organisasi pengairan sawah tradisional di Bali yang menekankan harmoni antara manusia, alam, dan spiritualitas.',
    },
  },
  {
    id: 'nus-04',
    number: 4,
    title: 'Seni Pertunjukan dan Kuliner Nusantara',
    subtitle: 'Menelusuri filosofi di balik tarian, musik, dan cita rasa khas setiap pulau.',
    readMinutes: 4,
    xpReward: 30,
    labRoute: '/ruang/literasi-nusantara/ekspedisi',
    labLabel: 'Kembali ke Ekspedisi',
    sections: [
      {
        heading: 'Ekspresi Seni dan Budaya',
        paragraphs: [
          'Seni pertunjukan tradisional di Indonesia bukan hanya hiburan, melainkan media penyampaian nilai moral, sejarah, dan solidaritas sosial. Contohnya adalah Wayang Kulit, Tari Saman dari Aceh yang menuntut kekompakan tinggi, serta alat musik Angklung dari Jawa Barat.',
        ],
        callout: {
          title: 'Kekayaan Kuliner Daerah',
          points: [
            'Rendang (Sumatra Barat): Kaya rempah dan teknik memasak lama yang melambangkan kesabaran.',
            'Gudeg (Yogyakarta) dan Empek-empek (Palembang): Memanfaatkan bahan lokal unggulan seperti nangka muda dan ikan sungai.',
            'Papeda (Maluku & Papua): Terbuat dari sagu yang menjadi pangan pokok berkelanjutan di kawasan timur.',
            'Soto Nusantara: Ragam variasi kuah dari Lamongan, Betawi, Banjar, hingga Makassar.',
          ],
        },
      },
    ],
    quiz: {
      question: 'Makanan pokok tradisional berbahan dasar sagu yang khas dari wilayah Maluku dan Papua adalah...',
      options: ['Papeda', 'Gudeg', 'Rendang', 'Rawon'],
      correctIndex: 0,
      explanation: 'Papeda adalah bubur sagu khas Maluku dan Papua yang biasanya disajikan bersama ikan kuah kuning.',
    },
  },
];