export interface NusantaraMateriQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface NusantaraExploreCard {
  title: string;
  region: string;
  period: string;
  summary: string;
  detail: string;
}

export interface NusantaraGlossaryItem {
  term: string;
  definition: string;
}

export interface NusantaraMateriSection {
  heading: string;
  paragraphs: string[];
  callout?: {
    title: string;
    points: string[];
  };
}

export interface NusantaraMateriChapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  theme: string;
  readMinutes: number;
  labRoute: string;
  labLabel: string;
  audioScript: string;
  sections: NusantaraMateriSection[];
  exploreCards: NusantaraExploreCard[];
  glossary: NusantaraGlossaryItem[];
  quizzes: NusantaraMateriQuiz[];
  reflectionPrompt: string;
}

export const LITERASI_NUSANTARA_MATERI: NusantaraMateriChapter[] = [
  {
    id: 'nus-01',
    number: 1,
    title: 'Sumatra: Pantun Melayu, Jalur Rempah & Warisan Budaya',
    subtitle: 'Menelusuri kejayaan maritim Selat Malaka, seni pantun a-b-a-b, dan identitas Aceh hingga Minangkabau.',
    theme: 'Wilayah 1 • Sumatra',
    readMinutes: 4,
    labRoute: '/ruang/literasi-nusantara/ekspedisi/sumatra',
    labLabel: 'Mainkan 3 Simulasi Sumatra',
    audioScript:
      'Halo, selamat datang di Bab 1 Literasi Nusantara: Wilayah Sumatra. Sejak abad ketujuh, pesisir timur Sumatra dan Selat Malaka menjadi pusat Jalur Rempah yang dikuasai Kerajaan Sriwijaya dengan komoditas lada hitam, cengkih, dan kapur barus. Dari pertemuan budaya maritim inilah lahir tradisi Pantun Melayu yang terdiri dari empat baris: dua baris sampiran dan dua baris isi berima a b a b. Sumatra juga kaya identitas budaya seperti senjata Rencong dan Tari Saman dari Aceh, serta Rumah Gadang beratap bagonjong dan alat musik Talempong dari Minangkabau. Setelah membaca bab ini, kamu bisa langsung mempraktikkan Bengkel Pantun, Kapal Rempah, dan Warisan Sumatra di Ekspedisi Wilayah 1.',
    sections: [
      {
        heading: 'Jalur Rempah Selat Malaka & Sastra Pantun',
        paragraphs: [
          'Wilayah Sumatra menempati posisi strategis di tepi Selat Malaka yang menghubungkan Samudra Hindia dan Laut Tiongkok Selatan. Kapal dagang Sriwijaya dan kesultanan pesisir membawa komoditas bernilai tinggi seperti lada hitam, kapur barus (kamper), dan cengkih.',
          'Selain perdagangan, masyarakat Melayu melahirkan tradisi lisan Pantun yang diakui UNESCO sebagai Warisan Budaya Takbenda. Pantun baku tersusun atas 4 baris: baris 1–2 merupakan sampiran (pengantar imaji alam), baris 3–4 adalah isi (pesan moral/nasihat) dengan pola rima berselang a-b-a-b.',
        ],
        callout: {
          title: 'Bekal 3 Simulasi Wilayah Sumatra',
          points: [
            'Bengkel Pantun: pastikan 2 baris awal adalah sampiran dan 2 baris akhir adalah isi dengan rima a-b-a-b.',
            'Kapal Rempah Sriwijaya: atur muatan lada, cengkih, dan kapur barus agar memenuhi pesanan tanpa melebihi kapasitas kapal.',
            'Warisan Sumatra: Rencong & Tari Saman (Aceh), Rumah Gadang & Talempong (Minangkabau/Sumatra Barat).',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Pantun Melayu (UNESCO)',
        region: 'Riau, Kepri & Pesisir Sumatra',
        period: 'Tradisi Lisan Klasik',
        summary: 'Puisi lama 4 baris bersajak a-b-a-b untuk menyampaikan nasihat secara santun.',
        detail: 'Dalam tradisi Melayu, pantun digunakan dalam musyawarah adat, penyambutan tamu, hingga pertunjukan seni rakyat.',
      },
      {
        title: 'Rumah Gadang & Talempong',
        region: 'Sumatra Barat',
        period: 'Warisan Minangkabau',
        summary: 'Arsitektur atap melengkung (bagonjong) dan alat musik pukul bernada harmonis.',
        detail: 'Atap bagonjong melambangkan ketangguhan dan filosofi Alam Takambang Jadi Guru.',
      },
      {
        title: 'Rencong & Tari Saman',
        region: 'Aceh',
        period: 'Warisan Kesultanan Aceh',
        summary: 'Senjata tradisional khas Aceh dan tarian seribu tangan yang kompak.',
        detail: 'Tari Saman mengandalkan keselarasan tepuk dada, syair dakwah, dan kekompakan antarpenari tanpa iringan alat musik.',
      },
    ],
    glossary: [
      { term: 'Sampiran', definition: 'Baris 1 dan 2 pada pantun yang berfungsi membangun rima dan irama.' },
      { term: 'Kapur Barus', definition: 'Komoditas aromatik bernilai tinggi dari Barus, Sumatra Utara, pada era Jalur Rempah.' },
      { term: 'Bagonjong', definition: 'Bentuk atap melengkung runcing khas Rumah Gadang Minangkabau.' },
    ],
    quizzes: [
      {
        question: 'Susunan baku pantun tradisional Melayu terdiri atas...',
        options: [
          '2 baris sampiran dan 2 baris isi dengan rima a-b-a-b',
          '4 baris isi tanpa sampiran dengan rima a-a-a-a',
          '2 baris syair bebas tanpa aturan rima',
          '6 baris prosa naratif panjang',
        ],
        correctIndex: 0,
        explanation: 'Pantun memiliki 4 baris dengan 2 baris sampiran di awal dan 2 baris isi di akhir bersajak a-b-a-b.',
      },
      {
        question: 'Senjata tradisional dan tari kompak khas Provinsi Aceh adalah...',
        options: ['Rencong dan Tari Saman', 'Kujang dan Tari Jaipong', 'Mandau dan Tari Piring', 'Keris dan Tari Kecak'],
        correctIndex: 0,
        explanation: 'Rencong adalah senjata tradisional Aceh, dan Tari Saman berasal dari dataran tinggi Gayo, Aceh.',
      },
    ],
    reflectionPrompt: 'Bagaimana posisi geografis Selat Malaka mendorong lahirnya tradisi sastra dan perdagangan di Sumatra?',
  },
  {
    id: 'nus-02',
    number: 2,
    title: 'Jawa & Madura: Artefak, Batik & Unggah-Ungguh',
    subtitle: 'Mengenal warisan Kujang, Angklung, filosofi motif batik, Kakawin Sutasoma, dan kesantunan berbahasa.',
    theme: 'Wilayah 2 • Jawa & Madura',
    readMinutes: 4,
    labRoute: '/ruang/literasi-nusantara/ekspedisi/jawa-madura',
    labLabel: 'Mainkan 3 Simulasi Jawa & Madura',
    audioScript:
      'Selamat datang di Bab 2: Wilayah Jawa dan Madura. Wilayah ini kaya warisan budaya seperti senjata Kujang, alat musik bambu Angklung, dan rumah adat Imah Jolopong dari Tatar Sunda. Di bidang sastra, Mpu Tantular menulis Kakawin Sutasoma yang melahirkan semboyan Bhinneka Tunggal Ika. Jawa juga terkenal dengan batik bernilai filosofis: Mega Mendung dari Cirebon melambangkan keteduhan hati, sedangkan motif Kawung dari Solo melambangkan keadilan dan kesucian. Dalam pergaulan sehari-hari, masyarakat Jawa dan Sunda menjunjung unggah-ungguh melalui sapaan sopan seperti Nuwun Sewu dan Punten. Yuk coba 3 simulasi Jawa dan Madura setelah ini.',
    sections: [
      {
        heading: 'Artefak Budaya, Filosofi Batik & Tata Krama',
        paragraphs: [
          'Dari Tatar Sunda di Jawa Barat lahir alat musik bambu Angklung yang dimainkan secara gotong royong, senjata khas Kujang, serta rumah adat Imah Jolopong. Sementara dari warisan sastra klasik Majapahit, Mpu Tantular menggubah Kakawin Sutasoma yang memuat semboyan pemersatu bangsa: Bhinneka Tunggal Ika.',
          'Seni Batik Nusantara yang diakui UNESCO menyimpan makna mendalam pada tiap motifnya. Batik Mega Mendung (Cirebon) bermotif awan biru yang melambangkan ketenangan dan kesabaran pemimpin, sedangkan motif Kawung (Solo/Yogyakarta) berbentuk empat bulatan buah aren melambangkan keadilan dan kemurnian hati.',
        ],
        callout: {
          title: 'Bekal 3 Simulasi Wilayah Jawa & Madura',
          points: [
            'Kurator Museum: Kujang (senjata), Angklung (alat musik), Imah Jolopong (rumah adat Sunda), Mpu Tantular (penulis Kakawin Sutasoma).',
            'Studio Batik: Mega Mendung = keteduhan awan (Cirebon); Kawung = keadilan & kesucian (Solo).',
            'Unggah-Ungguh: ucapkan "Nuwun sewu" (Jawa) atau "Punten" (Sunda) saat melewati orang yang lebih tua.',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Batik Mega Mendung & Kawung',
        region: 'Cirebon & Solo/Yogyakarta',
        period: 'Warisan Wastra Nusantara',
        summary: 'Motif batik penuh makna ketenangan hati, keadilan, dan keselarasan.',
        detail: 'Setiap goresan canting malam pada batik tulis mencerminkan kesabaran dan kearifan lokal pembuatnya.',
      },
      {
        title: 'Angklung & Imah Jolopong',
        region: 'Jawa Barat (Tatar Sunda)',
        period: 'Tradisi Sunda',
        summary: 'Harmoni musik bambu dan kesederhanaan arsitektur rumah adat Sunda.',
        detail: 'Satu buah angklung hanya menghasilkan satu nada, sehingga butuh kerja sama kelompok untuk membentuk melodi.',
      },
      {
        title: 'Kakawin Sutasoma',
        region: 'Jawa Timur (Majapahit)',
        period: 'Abad ke-14 Masehi',
        summary: 'Kitab karya Mpu Tantular sumber semboyan Bhinneka Tunggal Ika.',
        detail: 'Mengajarkan bahwa meski berbeda keyakinan dan latar belakang, masyarakat tetap satu dalam persatuan.',
      },
    ],
    glossary: [
      { term: 'Unggah-Ungguh', definition: 'Tata krama dan kesantunan sikap serta bahasa dalam budaya Jawa.' },
      { term: 'Kakawin', definition: 'Karya puisi sastra Jawa Kuno berirama yang ditulis di atas daun lontar.' },
      { term: 'Imah Jolopong', definition: 'Rumah adat khas Sunda berbentuk atap pelana sederhana.' },
    ],
    quizzes: [
      {
        question: 'Motif batik khas Cirebon berbentuk awan gradasi biru yang melambangkan keteduhan hati adalah...',
        options: ['Mega Mendung', 'Kawung', 'Parang Rusak', 'Truntum'],
        correctIndex: 0,
        explanation: 'Batik Mega Mendung berasal dari Cirebon dengan ciri khas motif awan gradasi biru.',
      },
      {
        question: 'Kitab Kakawin Sutasoma yang memuat semboyan Bhinneka Tunggal Ika ditulis oleh...',
        options: ['Mpu Tantular', 'Mpu Prapanca', 'Mpu Sedah', 'Ronggowarsito'],
        correctIndex: 0,
        explanation: 'Mpu Tantular adalah pujangga Majapahit yang menggubah Kakawin Sutasoma.',
      },
    ],
    reflectionPrompt: 'Mengapa tata krama seperti mengucapkan "Nuwun sewu" atau "Punten" tetap relevan di era digital?',
  },
  {
    id: 'nus-03',
    number: 3,
    title: 'Kalimantan: Prasasti Yupa, Pasar Terapung & Hutan Borneo',
    subtitle: 'Mengungkap bukti tertulis tertua Indonesia, budaya sungai jukung, dan konservasi paru-paru dunia.',
    theme: 'Wilayah 3 • Kalimantan',
    readMinutes: 4,
    labRoute: '/ruang/literasi-nusantara/ekspedisi/kalimantan',
    labLabel: 'Mainkan 3 Simulasi Kalimantan',
    audioScript:
      'Selamat datang di Bab 3: Wilayah Kalimantan. Di tepi Sungai Mahakam, Kalimantan Timur, ditemukan tujuh Prasasti Yupa peninggalan Raja Mulawarman dari Kerajaan Kutai Martadipura abad keempat Masehi. Prasasti beraksara Pallawa dan berbahasa Sanskerta ini adalah bukti tertulis tertua di Indonesia. Masyarakat Kalimantan juga membangun peradaban sungai seperti Pasar Terapung menggunakan perahu jukung, serta tinggal di rumah panjang adat bernama Rumah Betang atau Lamin. Selain budaya, hutan hujan Borneo adalah paru-paru dunia dan habitat Orangutan yang wajib kita jaga dengan reboisasi dan menjaga kebersihan sungai.',
    sections: [
      {
        heading: 'Awal Zaman Sejarah & Peradaban Sungai',
        paragraphs: [
          'Tujuh buah Prasasti Yupa di Kutai Martadipura (Kalimantan Timur) berasal dari abad ke-4 Masehi. Ditulis dengan aksara Pallawa dan bahasa Sanskerta, prasasti ini mengisahkan kedermawanan Raja Mulawarman sekaligus menandai dimulainya zaman sejarah tertulis di Indonesia.',
          'Kehidupan masyarakat Kalimantan sangat erat dengan sungai besar seperti Mahakam, Kapuas, dan Barito. Di atas perahu tradisional (jukung), warga berdagang hasil bumi lokal di Pasar Terapung. Rumah adat komunal masyarakat Dayak disebut Rumah Betang atau Rumah Lamin, yang mencerminkan semangat hidup rukun bersama.',
        ],
        callout: {
          title: 'Bekal 3 Simulasi Wilayah Kalimantan',
          points: [
            'Detektif Yupa: Prasasti Yupa = aksara Pallawa & bahasa Sanskerta (abad ke-4 M); Rumah adat Kalimantan = Betang/Lamin (bukan Honai).',
            'Pasar Terapung: latih literasi numerasi & belanja produk lokal (ikan patin, rotan, jeruk Banjar) sesuai anggaran.',
            'Penjaga Borneo: lindungi Orangutan & Sungai Mahakam dengan reboisasi serta tolak pembakaran lahan.',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Prasasti Yupa Kutai',
        region: 'Kalimantan Timur',
        period: 'Abad ke-4 Masehi',
        summary: 'Tugu batu bertulis tertua di Indonesia peninggalan Raja Mulawarman.',
        detail: 'Menjadi tonggak penting literasi sejarah karena merekam sistem pemerintahan dan tradisi tulis awal Nusantara.',
      },
      {
        title: 'Pasar Terapung & Jukung',
        region: 'Kalimantan Selatan & Timur',
        period: 'Tradisi Sungai Nusantara',
        summary: 'Aktivitas niaga pagi hari di atas perahu kayu di sungai besar.',
        detail: 'Pedagang menukarkan hasil kebun, ikan sungai, dan anyaman rotan langsung dari perahu jukung.',
      },
      {
        title: 'Rumah Betang / Lamin',
        region: 'Pedalaman Kalimantan',
        period: 'Arsitektur Tradisional Dayak',
        summary: 'Rumah panggung panjang yang dihuni banyak keluarga secara harmonis.',
        detail: 'Bentuk panggung melindungi penghuni dari banjir sungai dan menjaga solidaritas komunitas.',
      },
    ],
    glossary: [
      { term: 'Jukung', definition: 'Perahu kayu tradisional Kalimantan yang digunakan berdagang di Pasar Terapung.' },
      { term: 'Prasasti Yupa', definition: 'Tujuh tugu batu beraksara Pallawa dari Kerajaan Kutai Martadipura.' },
      { term: 'Reboisasi', definition: 'Penanaman kembali hutan yang gundul untuk menjaga ekosistem dan mencegah banjir.' },
    ],
    quizzes: [
      {
        question: 'Rumah adat panjang khas suku Dayak di Kalimantan disebut...',
        options: ['Rumah Betang atau Lamin', 'Honai', 'Tongkonan', 'Rumah Gadang'],
        correctIndex: 0,
        explanation: 'Rumah Betang (Kalimantan Tengah/Barat) dan Rumah Lamin (Kalimantan Timur) adalah rumah adat komunal Kalimantan.',
      },
      {
        question: 'Aksara dan bahasa yang digunakan pada 7 Prasasti Yupa di Kutai adalah...',
        options: ['Aksara Pallawa dan Bahasa Sanskerta', 'Aksara Lontara dan Bahasa Bugis', 'Aksara Jawi dan Bahasa Melayu', 'Aksara Bali dan Bahasa Kawi'],
        correctIndex: 0,
        explanation: 'Prasasti Yupa abad ke-4 Masehi menggunakan aksara Pallawa dan bahasa Sanskerta.',
      },
    ],
    reflectionPrompt: 'Bagaimana kearifan hidup berdampingan dengan sungai dan hutan di Kalimantan menginspirasi kita menjaga lingkungan hari ini?',
  },
  {
    id: 'nus-04',
    number: 4,
    title: 'Sulawesi: Adat Toraja, Pelaut Pinisi & Epos La Galigo',
    subtitle: 'Menyelami ketangguhan maritim Pinisi, arsitektur Tongkonan, dan karya sastra terpanjang dunia.',
    theme: 'Wilayah 4 • Sulawesi',
    readMinutes: 4,
    labRoute: '/ruang/literasi-nusantara/ekspedisi/sulawesi',
    labLabel: 'Mainkan 3 Simulasi Sulawesi',
    audioScript:
      'Selamat datang di Bab 4: Wilayah Sulawesi. Pelaut Bugis, Makassar, dan Mandar terkenal tangguh mengarungi samudra dengan perahu layar kayu Pinisi yang memanfaatkan arah angin muson secara presisi. Sulawesi Selatan juga melahirkan Sureq La Galigo, karya sastra epik beraksara Lontara yang tercatat sebagai salah satu naskah terpanjang di dunia. Sementara di pegunungan Tana Toraja, masyarakat menjunjung solidaritas melalui upacara adat Rambu Solo dan rumah adat Tongkonan beratap melengkung seperti perahu dengan lumbung padi bernama Alang di depannya.',
    sections: [
      {
        heading: 'Maritim Pinisi, Sastra La Galigo & Tongkonan',
        paragraphs: [
          'Seni pembuatan kapal kayu Pinisi dari Sulawesi Selatan diakui UNESCO sebagai Warisan Budaya Takbenda. Pelaut Nusantara membaca arah angin muson dan mengatur sudut layar secara cermat agar kapal melaju cepat melintasi samudra.',
          'Di bidang literasi sastra, Sulawesi Selatan mewariskan Sureq La Galigo yang ditulis dalam aksara Lontara dengan ribuan halaman puisi epik. Di Tana Toraja, rumah adat Tongkonan beratap melengkung menyerupai perahu menjadi pusat musyawarah keluarga, dilengkapi lumbung padi Alang di hadapannya serta tradisi solidaritas upacara Rambu Solo’.',
        ],
        callout: {
          title: 'Bekal 3 Simulasi Wilayah Sulawesi',
          points: [
            'Ekspedisi Toraja & La Galigo: Rambu Solo’ = upacara penghormatan leluhur Toraja; Sureq La Galigo = epos beraksara Lontara.',
            'Simulator Layar Pinisi: arahkan sudut layar mendekati 45° mengikuti angin muson agar kecepatan optimal.',
            'Struktur Tongkonan: Atap melengkung = perahu leluhur, Ruang tengah = musyawarah keluarga, Alang = lumbung padi.',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Perahu Pinisi (UNESCO)',
        region: 'Bulukumba, Sulawesi Selatan',
        period: 'Tradisi Bahari Nusantara',
        summary: 'Kapal layar kayu dua tiang dengan tujuh layar kebanggaan pelaut Indonesia.',
        detail: 'Dirakit dengan teknik sambungan kayu presisi tanpa paku besi pada metode tradisionalnya.',
      },
      {
        title: 'Sureq La Galigo & Lontara',
        region: 'Sulawesi Selatan',
        period: 'Sastra Klasik Bugis',
        summary: 'Salah satu karya sastra epik terpanjang di dunia dalam aksara Lontara.',
        detail: 'Memuat kisah penciptaan, pelayaran, adat, dan etika kepemimpinan masyarakat Bugis.',
      },
      {
        title: 'Tongkonan & Alang',
        region: 'Tana Toraja',
        period: 'Arsitektur Adat Toraja',
        summary: 'Rumah adat beratap perahu sebagai pusat kekerabatan dan lumbung pangan.',
        detail: 'Selalu menghadap ke utara sebagai simbol penghormatan terhadap arah asal leluhur.',
      },
    ],
    glossary: [
      { term: 'Alang', definition: 'Lumbung padi tradisional yang berdiri berhadapan dengan rumah adat Tongkonan.' },
      { term: 'Rambu Solo’', definition: 'Upacara adat pemakaman dan penghormatan terakhir leluhur masyarakat Tana Toraja.' },
      { term: 'Aksara Lontara', definition: 'Sistem tulisan tradisional masyarakat Bugis-Makassar di Sulawesi Selatan.' },
    ],
    quizzes: [
      {
        question: 'Lumbung padi tradisional yang berdiri di depan rumah adat Tongkonan disebut...',
        options: ['Alang', 'Subak', 'Jukung', 'Sasi'],
        correctIndex: 0,
        explanation: 'Alang adalah bangunan lumbung padi berukir khas Toraja yang berdiri di depan Tongkonan.',
      },
      {
        question: 'Karya sastra epik Bugis beraksara Lontara yang menjadi salah satu naskah terpanjang dunia adalah...',
        options: ['Sureq La Galigo', 'Kakawin Sutasoma', 'Babad Tanah Jawi', 'Negarakertagama'],
        correctIndex: 0,
        explanation: 'Sureq La Galigo adalah epos sastra klasik dari Sulawesi Selatan beraksara Lontara.',
      },
    ],
    reflectionPrompt: 'Apa pelajaran kerja sama dan kepemimpinan yang bisa kita petik dari tradisi pelaut Pinisi dan Tongkonan?',
  },
  {
    id: 'nus-05',
    number: 5,
    title: 'Bali & Nusa Tenggara: Irigasi Subak, Sasando & Tri Hita Karana',
    subtitle: 'Mempelajari keadilan pengairan sawah UNESCO, harmoni musik daun lontar NTT, dan 3 pilar keseimbangan hidup.',
    theme: 'Wilayah 5 • Bali & Nusra',
    readMinutes: 4,
    labRoute: '/ruang/literasi-nusantara/ekspedisi/bali-nusa-tenggara',
    labLabel: 'Mainkan 3 Simulasi Bali & Nusra',
    audioScript:
      'Selamat datang di Bab 5: Wilayah Bali dan Nusa Tenggara. Masyarakat Bali hidup berpedoman pada filosofi Tri Hita Karana, yaitu tiga pilar harmoni: Parahyangan atau hubungan dengan Tuhan, Pawongan atau hubungan antarmanusia, dan Palemahan atau hubungan dengan alam. Filosofi ini terwujud nyata dalam sistem irigasi Subak yang membagi debit air sungai secara adil bagi sawah hulu, tengah, hingga hilir. Sementara dari Pulau Rote di Nusa Tenggara Timur, terdapat alat musik petik Sasando yang dibuat dari daun lontar dengan suara merdu khas Nusantara timur.',
    sections: [
      {
        heading: 'Tri Hita Karana, Subak & Sasando NTT',
        paragraphs: [
          'Sistem pengairan sawah tradisional Subak di Bali diakui UNESCO sebagai Warisan Budaya Dunia. Melalui musyawarah petani, debit air sungai dibagi secara transparan melalui pintu-pintu air dari petak hulu, tengah, hingga hilir agar tidak ada sawah yang kekeringan maupun kebanjiran.',
          'Subak berakar pada filosofi Tri Hita Karana: Parahyangan (harmoni dengan Tuhan), Pawongan (harmoni dengan sesama manusia), dan Palemahan (harmoni dengan lingkungan alam). Di Nusa Tenggara Timur (Pulau Rote), kearifan alam juga hadir dalam alat musik petik Sasando yang memakai wadah resonansi dari daun lontar.',
        ],
        callout: {
          title: 'Bekal 3 Simulasi Wilayah Bali & Nusa Tenggara',
          points: [
            'Simulator Subak: bagi debit 90 L/detik secara adil (25–35 L/detik per petak) agar Hulu, Tengah, dan Hilir subur bersama.',
            'Dawai Sasando: kenali alat musik petik daun lontar khas Pulau Rote, NTT, dengan memainkan pola nada melodinya.',
            'Tri Hita Karana: Parahyangan (Tuhan), Pawongan (Sesama Manusia), Palemahan (Alam).',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Sistem Irigasi Subak',
        region: 'Bali',
        period: 'Sejak abad ke-9 Masehi',
        summary: 'Organisasi pengairan sawah demokratis yang diakui UNESCO.',
        detail: 'Mengatur jadwal tanam dan distribusi air secara kolektif agar hama terkendali dan hasil panen merata.',
      },
      {
        title: 'Alat Musik Sasando',
        region: 'Pulau Rote, NTT',
        period: 'Warisan Musik Tradisional',
        summary: 'Alat musik petik berdawai dengan ruang resonansi dari anyaman daun lontar.',
        detail: 'Menghasilkan timbre lembut menyerupai harpa yang kerap mengiringi tarian dan syair daerah NTT.',
      },
      {
        title: 'Manuskrip Lontar & Tenun Ikat',
        region: 'Bali, NTB & NTT',
        period: 'Tradisi Literasi & Wastra',
        summary: 'Penulisan ilmu pengetahuan di daun lontar serta tenun ikat bermotif simbolis.',
        detail: 'Menunjukkan tingginya budaya literasi dan ketekunan seni masyarakat kepulauan Nusa Tenggara.',
      },
    ],
    glossary: [
      { term: 'Parahyangan', definition: 'Hubungan harmonis antara manusia dengan Tuhan Yang Maha Esa.' },
      { term: 'Pawongan', definition: 'Hubungan harmonis dan gotong royong antar sesama manusia.' },
      { term: 'Palemahan', definition: 'Hubungan harmonis manusia dalam menjaga kelestarian alam dan lingkungan.' },
    ],
    quizzes: [
      {
        question: 'Pilar Tri Hita Karana yang mengatur keharmonisan manusia dengan alam lingkungan disebut...',
        options: ['Palemahan', 'Parahyangan', 'Pawongan', 'Subak'],
        correctIndex: 0,
        explanation: 'Palemahan berarti menjaga keselarasan manusia dengan lingkungan alam.',
      },
      {
        question: 'Alat musik petik tradisional dari Pulau Rote, Nusa Tenggara Timur, yang menggunakan daun lontar adalah...',
        options: ['Sasando', 'Angklung', 'Talempong', 'Tifa'],
        correctIndex: 0,
        explanation: 'Sasando adalah alat musik petik khas Pulau Rote, NTT.',
      },
    ],
    reflectionPrompt: 'Bagaimana prinsip keadilan pembagian air pada sistem Subak dapat diterapkan dalam pengelolaan sumber daya modern?',
  },
  {
    id: 'nus-06',
    number: 6,
    title: 'Maluku & Papua: Konservasi Sasi, Bakar Batu & Kepulauan Rempah',
    subtitle: 'Menjelajahi hukum adat konservasi laut, tradisi persaudaraan Barapen, serta pala dan cengkih dunia.',
    theme: 'Wilayah 6 • Maluku & Papua',
    readMinutes: 4,
    labRoute: '/ruang/literasi-nusantara/ekspedisi/maluku-papua',
    labLabel: 'Mainkan 3 Simulasi Maluku & Papua',
    audioScript:
      'Selamat datang di Bab 6: Wilayah Maluku dan Papua. Maluku dikenal dunia sebagai Kepulauan Rempah karena merupakan tanah asal cengkih dan pala. Di perairan Maluku dan pesisir Papua, masyarakat menjaga keseimbangan ekosistem lewat hukum adat Sasi, yaitu larangan sementara memanen ikan atau hasil hutan hingga populasi alam pulih kembali. Di pegunungan tengah Papua, masyarakat merayakan syukur dan perdamaian melalui tradisi Bakar Batu atau Barapen, mulai dari menggali lubang, membakar batu kali, melapisi daun pisang, hingga menyantap umbi dan sayur bersama. Wilayah ini juga identik dengan alat musik pukul Tifa, rumah adat Honai, serta ratusan bahasa daerah.',
    sections: [
      {
        heading: 'Kearifan Sasi, Tradisi Bakar Batu & Kepulauan Rempah',
        paragraphs: [
          'Jauh sebelum istilah konservasi modern populer, masyarakat Maluku dan Papua telah mempraktikkan tradisi Sasi. Saat "Tutup Sasi" diberlakukan, warga dilarang mengambil ikan atau hasil laut tertentu agar terumbu karang dan populasi ikan berkembang biak. Saat "Buka Sasi", panen dilakukan bersama secara terkendali.',
          'Di Tanah Papua yang memiliki lebih dari 400 bahasa daerah, masyarakat pegunungan tengah melestarikan tradisi Bakar Batu (Barapen) sebagai simbol persaudaraan, syukur, dan perdamaian. Wilayah Maluku–Papua juga dikenal dengan rempah asli Pala dan Cengkih, alat musik pukul Tifa, serta rumah adat Honai beratap jerami bundar yang menjaga kehangatan di daerah dingin.',
        ],
        callout: {
          title: 'Bekal 3 Simulasi Wilayah Maluku & Papua',
          points: [
            'Simulator Sasi: seimbangkan keputusan Tutup Sasi (konservasi) dan Buka Sasi (panen) selama 3 musim agar ikan dan pangan terjaga.',
            'Tradisi Bakar Batu: urutkan 4 tahap dari menggali lubang → membakar batu → melapisi daun & bahan → menutup & menyantap bersama.',
            'Rempah & Budaya: Pala & Cengkih (Maluku), Tifa (alat musik pukul), Honai (rumah adat Papua).',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Tradisi Sasi Laut',
        region: 'Maluku & Papua Barat',
        period: 'Hukum Adat Konservasi',
        summary: 'Pengaturan masa buka-tutup panen alam demi keberlanjutan ekosistem.',
        detail: 'Terbukti ilmiah mampu menjaga biomassa ikan dan kesehatan terumbu karang lintas generasi.',
      },
      {
        title: 'Bakar Batu (Barapen)',
        region: 'Pegunungan Tengah Papua',
        period: 'Tradisi Sosial Papua',
        summary: 'Memasak bersama menggunakan batu panas di dalam lubang tanah berlapis daun.',
        detail: 'Menjadi ruang perekat persaudaraan antarsuku untuk merayakan panen, pernikahan, atau perdamaian.',
      },
      {
        title: 'Pala, Cengkih, Tifa & Honai',
        region: 'Maluku & Papua',
        period: 'Identitas Nusantara Timur',
        summary: 'Rempah legendaris dunia serta kekayaan musik dan arsitektur Papua.',
        detail: 'Rumah Honai dibangun tanpa jendela dengan atap jerami tebal untuk menahan suhu dingin pegunungan.',
      },
    ],
    glossary: [
      { term: 'Sasi', definition: 'Hukum adat larangan sementara mengambil sumber daya laut atau hutan agar ekosistem pulih.' },
      { term: 'Barapen', definition: 'Sebutan tradisi Bakar Batu masyarakat Papua untuk memasak dan makan bersama.' },
      { term: 'Honai', definition: 'Rumah adat tradisional Papua berbentuk bundar beratap jerami untuk menjaga kehangatan.' },
    ],
    quizzes: [
      {
        question: 'Apa tujuan utama pemberlakuan "Tutup Sasi" oleh masyarakat adat Maluku dan Papua?',
        options: [
          'Memberi waktu bagi ekosistem laut dan hutan untuk pulih sehingga tetap lestari',
          'Menutup seluruh pelabuhan agar tidak ada kapal yang melintas selamanya',
          'Melarang masyarakat memasak makanan tradisional',
          'Mengganti seluruh tanaman rempah dengan gandum',
        ],
        correctIndex: 0,
        explanation: 'Tutup Sasi adalah mekanisme konservasi adat untuk mencegah eksploitasi berlebihan.',
      },
      {
        question: 'Urutan langkah awal yang benar dalam tradisi Bakar Batu (Barapen) adalah...',
        options: [
          'Menggali lubang tanah dan mengumpulkan kayu bakar lalu membakar batu kali hingga membara',
          'Langsung menyantap umbi mentah tanpa dibakar',
          'Menutup lubang sebelum batu dipanaskan',
          'Merendam batu dingin ke dalam sungai',
        ],
        correctIndex: 0,
        explanation: 'Bakar Batu dimulai dengan menggali lubang, memanaskan batu di atas api, melapisi daun & bahan makanan, lalu menutupnya hingga matang.',
      },
    ],
    reflectionPrompt: 'Bagaimana kearifan tradisi Sasi dapat menjadi contoh nyata pelestarian laut Indonesia di masa depan?',
  },
  {
    id: 'nus-07',
    number: 7,
    title: 'Sumpah Pemuda & Literasi Kebangsaan Nusantara',
    subtitle: 'Merajut keberagaman 6 wilayah Nusantara dalam semangat Bhinneka Tunggal Ika di era digital.',
    theme: 'Sintesis • Kebangsaan',
    readMinutes: 4,
    labRoute: '/ruang/literasi-nusantara/ekspedisi',
    labLabel: 'Buka Peta OpenStreetMap Nusantara',
    audioScript:
      'Selamat datang di Bab 7: Sumpah Pemuda dan Literasi Kebangsaan Nusantara. Keenam wilayah Indonesia dari Sumatra hingga Papua dipersatukan oleh semangat Sumpah Pemuda 28 Oktober 1928: bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan Bahasa Indonesia. Dengan literasi Nusantara, kita menjaga ratusan bahasa daerah, kearifan lokal, dan sejarah bangsa agar tetap hidup di era digital. Selamat menjelajahi seluruh 18 simulasi pada Peta OpenStreetMap Ekspedisi Nusantara!',
    sections: [
      {
        heading: 'Dari Keragaman Pulau Menuju Satu Bangsa',
        paragraphs: [
          'Kongres Pemuda II pada 28 Oktober 1928 menyatukan perwakilan pemuda dari berbagai pulau—mulai dari Jong Sumatranen Bond, Jong Java, Jong Celebes, hingga Jong Ambon—dalam satu ikrar: Sumpah Pemuda.',
          'Di era digital saat ini, merawat kebinekaan berarti aktif mendokumentasikan budaya lokal, menghormati perbedaan adat antarwilayah, serta memverifikasi informasi sejarah dari sumber terpercaya.',
        ],
        callout: {
          title: 'Tiga Ikrar Sumpah Pemuda (28 Oktober 1928)',
          points: [
            'Kami putra dan putri Indonesia, mengaku bertumpah darah yang satu, tanah air Indonesia.',
            'Kami putra dan putri Indonesia, mengaku berbangsa yang satu, bangsa Indonesia.',
            'Kami putra dan putri Indonesia, menjunjung bahasa persatuan, bahasa Indonesia.',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Kongres Pemuda II',
        region: 'Batavia (Jakarta)',
        period: '27–28 Oktober 1928',
        summary: 'Pertemuan pemuda lintas pulau yang melahirkan Sumpah Pemuda dan lagu Indonesia Raya.',
        detail: 'Menjadi tonggak persatuan nasional yang melampaui sekat suku, agama, dan daerah.',
      },
      {
        title: 'Bahasa Persatuan & Bahasa Daerah',
        region: 'Seluruh Indonesia',
        period: 'Masa Kini',
        summary: 'Utamakan Bahasa Indonesia, lestarikan bahasa daerah, kuasai bahasa asing.',
        detail: 'Trigatra Bangun Bahasa menjaga komunikasi nasional sekaligus mencegah kepunahan bahasa ibu daerah.',
      },
    ],
    glossary: [
      { term: 'Bhinneka Tunggal Ika', definition: 'Berbeda-beda tetapi tetap satu jua; semboyan negara Indonesia.' },
      { term: 'Trigatra Bahasa', definition: 'Prinsip mengutamakan Bahasa Indonesia, melestarikan bahasa daerah, dan menguasai bahasa asing.' },
    ],
    quizzes: [
      {
        question: 'Semangat utama Sumpah Pemuda 28 Oktober 1928 terhadap bahasa di Indonesia adalah...',
        options: [
          'Menjunjung Bahasa Indonesia sebagai bahasa persatuan sambil tetap menghargai keragaman daerah',
          'Menghapus seluruh bahasa daerah dari kehidupan masyarakat',
          'Melarang pelajar mempelajari sejarah wilayah lain',
          'Membatasi kerja sama antarpulau',
        ],
        correctIndex: 0,
        explanation: 'Bahasa Indonesia menjadi pemersatu nasional tanpa menghilangkan kelestarian bahasa daerah.',
      },
    ],
    reflectionPrompt: 'Kontribusi nyata apa yang dapat kamu lakukan sebagai pelajar untuk memperkenalkan budaya daerahmu secara positif di internet?',
  },
];
