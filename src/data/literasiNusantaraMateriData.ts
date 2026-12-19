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
    title: 'Geografi Kepulauan dan Jalur Rempah',
    subtitle: 'Memahami posisi strategis Nusantara sebagai penghubung peradaban maritim dunia.',
    theme: 'Geografi & Maritim',
    readMinutes: 4,
    labRoute: '/ruang/literasi-nusantara/ekspedisi',
    labLabel: 'Buka Ekspedisi Nusantara',
    audioScript:
      'Halo, selamat datang di Bab 1 Literasi Nusantara: Geografi Kepulauan dan Jalur Rempah. Indonesia berada di posisi silang dunia karena diapit dua benua, yaitu Asia dan Australia, serta dua samudra, yaitu Hindia dan Pasifik. Berdasarkan penelaahan Badan Informasi Geospasial pada tahun 2024, Indonesia memiliki 17.380 pulau yang bernama dan berkoordinat. Sejak berabad-abad lalu, posisi ini menjadikan pelabuhan Nusantara sebagai titik temu pedagang dari berbagai bangsa. Komoditas utama seperti cengkih dan pala dari Maluku, lada dari Sumatra, serta beras dari Jawa membentuk jaringan perdagangan yang kita kenal sebagai Jalur Rempah. Dari pertemuan itu, lahir pertukaran bahasa, kuliner, dan pengetahuan bahari di seluruh kepulauan. Silakan buka kartu eksplorasi di bawah, lalu kerjakan dua soal cek pemahaman.',
    sections: [
      {
        heading: 'Negara Maritim Terbesar di Dunia',
        paragraphs: [
          'Indonesia terletak di posisi silang dunia, diapit oleh Benua Asia dan Benua Australia serta Samudra Hindia dan Samudra Pasifik. Berdasarkan data Badan Informasi Geospasial tahun 2024, tercatat sebanyak 17.380 pulau yang memiliki nama dan koordinat di wilayah Indonesia.',
          'Kekayaan rempah seperti cengkih, pala, lada, dan kayu manis dari Maluku, Sumatra, hingga Jawa menarik pedagang dari Tiongkok, India, Arab, hingga Eropa. Pertemuan budaya di kota-kota pelabuhan inilah yang membentuk keragaman sejarah Nusantara.',
        ],
        callout: {
          title: 'Simpul Utama Jalur Rempah',
          points: [
            'Maluku dengan Ternate dan Tidore: penghasil utama cengkih dan pala yang dikenal sebagai Kepulauan Rempah.',
            'Sumatra dengan Sriwijaya dan Aceh: menguasai jalur Selat Malaka serta perdagangan lada hitam.',
            'Jawa dengan Tuban, Gresik, Demak, dan Banten: pelabuhan dagang sekaligus lumbung pangan utama.',
            'Sulawesi dengan Makassar: pusat niaga maritim dengan tradisi pelayaran perahu Pinisi.',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Selat Malaka',
        region: 'Pesisir Timur Sumatra',
        period: 'Sejak abad ke-7 Masehi',
        summary: 'Jalur laut tersibuk yang menghubungkan Samudra Hindia dan Laut Tiongkok Selatan.',
        detail: 'Kapal dagang bergantung pada angin muson untuk berlayar ke timur maupun ke barat, sehingga pelabuhan di sepanjang Selat Malaka berkembang menjadi pusat transit dan pertukaran budaya.',
      },
      {
        title: 'Kepulauan Rempah',
        region: 'Maluku Utara',
        period: 'Abad ke-14 hingga ke-17',
        summary: 'Sumber utama cengkih dan pala bernilai tinggi di pasar dunia.',
        detail: 'Perdagangan rempah dari Ternate dan Tidore memicu pertumbuhan kota pelabuhan Nusantara sekaligus menarik kedatangan pelaut lintas samudra.',
      },
      {
        title: 'Pelabuhan Pantai Utara Jawa',
        region: 'Tuban, Gresik, Demak, Banten',
        period: 'Abad ke-15 hingga ke-17',
        summary: 'Titik temu hasil bumi pedalaman dengan jaringan dagang maritim.',
        detail: 'Beras, garam, dan hasil pertanian dari pedalaman Jawa ditukarkan dengan rempah dari timur serta tekstil dan keramik dari luar negeri.',
      },
    ],
    glossary: [
      {
        term: 'Posisi Silang',
        definition: 'Letak geografis Indonesia di antara Benua Asia dan Australia serta Samudra Hindia dan Pasifik.',
      },
      {
        term: 'Jalur Rempah',
        definition: 'Jaringan pelayaran dan perdagangan rempah-rempah yang menghubungkan kepulauan Nusantara dengan dunia.',
      },
      {
        term: 'Angin Muson',
        definition: 'Angin yang berganti arah setiap setengah tahun dan dahulu dimanfaatkan pelaut tradisional untuk berlayar.',
      },
    ],
    quizzes: [
      {
        question: 'Dua komoditas rempah utama dari Kepulauan Maluku yang sangat dicari di jalur perdagangan dunia adalah...',
        options: [
          'Kopi dan cokelat',
          'Cengkih dan pala',
          'Kapas dan gandum',
          'Teh dan kayu jati',
        ],
        correctIndex: 1,
        explanation: 'Maluku dikenal sebagai Kepulauan Rempah karena menghasilkan cengkih dan pala yang bernilai tinggi sejak masa perdagangan kuno.',
      },
      {
        question: 'Posisi silang geografis Indonesia diapit oleh...',
        options: [
          'Benua Afrika dan Asia serta Samudra Atlantik dan Hindia',
          'Benua Eropa dan Asia serta Samudra Pasifik dan Arktik',
          'Benua Asia dan Australia serta Samudra Hindia dan Pasifik',
          'Benua Australia dan Amerika serta Samudra Atlantik dan Pasifik',
        ],
        correctIndex: 2,
        explanation: 'Indonesia berada di antara Benua Asia dan Australia serta di antara Samudra Hindia dan Samudra Pasifik.',
      },
    ],
    reflectionPrompt: 'Bagaimana kondisi geografis di daerah tempat tinggalmu memengaruhi mata pencaharian atau tradisi masyarakat sekitar?',
  },
  {
    id: 'nus-02',
    number: 2,
    title: 'Ragam Bahasa dan Aksara Daerah',
    subtitle: 'Mengenal kekayaan ratusan bahasa ibu serta sistem tulisan tradisional Indonesia.',
    theme: 'Bahasa & Aksara',
    readMinutes: 4,
    labRoute: '/ruang/literasi-nusantara/ekspedisi',
    labLabel: 'Jelajahi Peta Bahasa',
    audioScript:
      'Halo, selamat datang di Bab 2: Ragam Bahasa dan Aksara Daerah. Tahukah kamu bahwa menurut pemetaan Badan Pengembangan dan Pembinaan Bahasa Kemendikdasmen, Indonesia memiliki 718 bahasa daerah yang tersebar dari Sumatra hingga Papua? Angka ini menempatkan Indonesia sebagai negara dengan jumlah bahasa terbanyak kedua di dunia. Bahasa Indonesia hadir sebagai bahasa persatuan yang menjembatani komunikasi antarsuku, sedangkan bahasa daerah menyimpan pengetahuan lokal, cerita rakyat, dan identitas masyarakat. Selain bahasa lisan, leluhur kita juga mewariskan aksara tradisional seperti Hanacaraka di Jawa, Aksara Sunda, Aksara Bali, Aksara Lontara di Sulawesi Selatan, serta Surat Batak di Sumatra. Mari kita simak contoh aksara pada kartu eksplorasi dan lanjutkan ke soal pemahaman.',
    sections: [
      {
        heading: 'Bahasa Indonesia sebagai Pemersatu',
        paragraphs: [
          'Berdasarkan pemetaan Badan Pengembangan dan Pembinaan Bahasa Kemendikdasmen, terdapat 718 bahasa daerah yang tersebar di seluruh wilayah Indonesia, dengan jumlah terbanyak di kawasan timur seperti Papua dan Maluku. Capaian tersebut menjadikan Indonesia negara dengan jumlah bahasa terbanyak kedua di dunia.',
          'Bahasa Indonesia berperan sebagai bahasa persatuan yang menjembatani komunikasi lintas suku, sementara bahasa daerah menyimpan sejarah, tata krama, dan cara pandang khas setiap masyarakat.',
        ],
        callout: {
          title: 'Aksara Tradisional Nusantara',
          points: [
            'Aksara Jawa Hanacaraka dan Aksara Sunda berkembang di Pulau Jawa.',
            'Aksara Bali banyak digunakan untuk menulis naskah lontar dan sastra tradisional di Bali.',
            'Aksara Lontara digunakan oleh masyarakat Bugis dan Makassar di Sulawesi Selatan.',
            'Surat Batak serta Aksara Ulu atau Rejang berkembang di Pulau Sumatra.',
          ],
        },
      },
      {
        heading: 'Merawat Bahasa Daerah di Era Digital',
        paragraphs: [
          'Ketika sebuah bahasa daerah berhenti dituturkan, pengetahuan lokal mengenai obat tradisional, navigasi laut, hingga sastra lisan ikut memudar. Mendokumentasikan kosakata daerah dan menggunakannya secara tepat membantu menjaga warisan tersebut tetap hidup.',
        ],
      },
    ],
    exploreCards: [
      {
        title: 'Aksara Lontara',
        region: 'Sulawesi Selatan',
        period: 'Tradisi naskah Bugis-Makassar',
        summary: 'Sistem tulisan tradisional yang banyak ditulis pada daun lontar.',
        detail: 'Aksara ini merekam silsilah, hukum laut, kronik kerajaan, hingga sastra klasik seperti tradisi naskah panjang di Sulawesi Selatan.',
      },
      {
        title: 'Hanacaraka & Aksara Sunda',
        region: 'Jawa Tengah, Yogyakarta, Jawa Timur, Jawa Barat',
        period: 'Tradisi tulis di Pulau Jawa',
        summary: 'Aksara turunan tradisi tulis Nusantara yang masih diajarkan di sekolah.',
        detail: 'Kedua aksara ini juga kini banyak didukung papan ketik digital sehingga mudah dipakai dalam desain nama jalan, buku, dan media belajar.',
      },
      {
        title: 'Surat Batak',
        region: 'Sumatra Utara',
        period: 'Tradisi pustaha laklak',
        summary: 'Aksara tradisional yang ditulis pada lipatan kulit kayu.',
        detail: 'Naskah kuno beraksara Batak menyimpan catatan pengobatan tradisional, penanggalan, dan nasihat masyarakat.',
      },
    ],
    glossary: [
      {
        term: 'Bahasa Ibu',
        definition: 'Bahasa pertama yang dipelajari seseorang sejak kecil di lingkungan keluarga.',
      },
      {
        term: 'Vitalitas Bahasa',
        definition: 'Tingkat ketahanan dan keaktifan suatu bahasa dalam digunakan oleh penuturnya dari generasi ke generasi.',
      },
      {
        term: 'Lontar',
        definition: 'Daun pohon siwalan atau lontar yang dikeringkan dan dipakai sebagai media menulis naskah kuno.',
      },
    ],
    quizzes: [
      {
        question: 'Aksara tradisional yang berasal dari masyarakat Bugis dan Makassar di Sulawesi Selatan adalah...',
        options: [
          'Aksara Lontara',
          'Aksara Hanacaraka',
          'Aksara Bali',
          'Aksara Rejang',
        ],
        correctIndex: 0,
        explanation: 'Aksara Lontara merupakan sistem tulisan tradisional masyarakat Bugis dan Makassar yang dahulu banyak dituliskan pada daun lontar.',
      },
      {
        question: 'Berdasarkan pemetaan Badan Pengembangan dan Pembinaan Bahasa Kemendikdasmen, berapa jumlah bahasa daerah di Indonesia?',
        options: [
          '250 bahasa daerah',
          '412 bahasa daerah',
          '718 bahasa daerah',
          '950 bahasa daerah',
        ],
        correctIndex: 2,
        explanation: 'Data pemetaan resmi Badan Pengembangan dan Pembinaan Bahasa Kemendikdasmen mencatat 718 bahasa daerah di seluruh Indonesia.',
      },
    ],
    reflectionPrompt: 'Kosakata atau ungkapan bahasa daerah apa yang paling sering kamu dengar di rumah, dan bagaimana cara memperkenalkan maknanya kepada teman dari daerah lain?',
  },
  {
    id: 'nus-03',
    number: 3,
    title: 'Kearifan Lokal dan Harmoni Alam',
    subtitle: 'Sistem pengelolaan lingkungan dan gotong royong yang diwariskan lintas generasi.',
    theme: 'Kearifan Lokal',
    readMinutes: 5,
    labRoute: '/ruang/literasi-nusantara/ekspedisi',
    labLabel: 'Cek Kearifan Wilayah',
    audioScript:
      'Halo, selamat datang di Bab 3: Kearifan Lokal dan Harmoni Alam. Jauh sebelum istilah keberlanjutan lingkungan dikenal luas, masyarakat adat di Nusantara telah menyusun aturan untuk menjaga keseimbangan alam dan kerukunan sosial. Di Bali, ada Subak, sistem pengairan sawah berbasis gotong royong yang diakui UNESCO sebagai Warisan Budaya Dunia sejak tahun 2012 karena mencerminkan filosofi Tri Hita Karana. Di Maluku dan Papua, tradisi Sasi mengatur larangan sementara pengambilan hasil laut atau hutan agar ekosistem dapat pulih. Ada pula rumah Honai di pegunungan Papua yang dirancang melingkar untuk menahan hawa dingin, serta Mapalus di Minahasa sebagai semangat tolong-menolong. Yuk jelajahi tiap contohnya lalu uji pemahamanmu.',
    sections: [
      {
        heading: 'Belajar Keberlanjutan dari Tradisi',
        paragraphs: [
          'Masyarakat adat di berbagai wilayah Indonesia mengembangkan aturan lokal untuk menjaga keseimbangan alam dan kerukunan sosial melalui gotong royong, musyawarah, serta penghormatan terhadap siklus alam.',
          'Salah satu contoh yang diakui dunia adalah lanskap budaya sistem Subak di Bali yang ditetapkan UNESCO sebagai Warisan Budaya Dunia pada 6 Juli 2012 sebagai perwujudan filosofi Tri Hita Karana.',
        ],
        callout: {
          title: 'Contoh Kearifan Lokal Nusantara',
          points: [
            'Subak di Bali: organisasi irigasi persawahan yang mengatur pembagian air secara adil dan bergotong royong.',
            'Sasi di Maluku dan Papua: larangan adat mengambil hasil laut atau hutan dalam periode tertentu agar sumber daya pulih.',
            'Rumah Honai di Papua: bangunan melingkar beratap jerami yang mampu mempertahankan kehangatan di daerah pegunungan.',
            'Mapalus di Minahasa: tradisi kerja sama dan tolong-menolong dalam pertanian serta kegiatan sosial.',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Sistem Subak',
        region: 'Bali',
        period: 'Warisan UNESCO sejak 2012',
        summary: 'Pengelolaan air sawah yang menyatukan aspek sosial, alam, dan spiritual.',
        detail: 'Setiap petani memiliki hak dan tanggung jawab setara dalam menjaga saluran irigasi sehingga panen tetap adil dari hulu hingga hilir.',
      },
      {
        title: 'Tradisi Sasi',
        region: 'Maluku & Papua',
        period: 'Tradisi adat pesisir & hutan',
        summary: 'Penutupan sementara area panen untuk mencegah eksploitasi berlebihan.',
        detail: 'Saat masa sasi dicabut, masyarakat memanen hasil laut seperti teripang atau hasil kebun secara terukur demi kelestarian bersama.',
      },
      {
        title: 'Arsitektur Honai',
        region: 'Pegunungan Papua',
        period: 'Tradisi hunian lokal',
        summary: 'Desain rumah bundar berdinding kayu dan beratap ilalang.',
        detail: 'Bentuknya yang rapat dengan ukuran pintu kecil membantu menahan angin malam pegunungan agar suhu di dalam ruangan tetap hangat.',
      },
    ],
    glossary: [
      {
        term: 'Kearifan Lokal',
        definition: 'Nilai, pengetahuan, dan aturan hidup yang tumbuh di masyarakat setempat dan diwariskan lintas generasi.',
      },
      {
        term: 'Tri Hita Karana',
        definition: 'Filosofi masyarakat Bali tentang tiga sumber keharmonisan: hubungan manusia dengan Tuhan, sesama, dan alam.',
      },
      {
        term: 'Ekologi',
        definition: 'Ilmu tentang hubungan timbal balik antara makhluk hidup dan lingkungan sekitarnya.',
      },
    ],
    quizzes: [
      {
        question: 'Sistem irigasi tradisional masyarakat Bali yang mengatur pembagian air sawah secara adil disebut...',
        options: ['Sasi', 'Subak', 'Mapalus', 'Honai'],
        correctIndex: 1,
        explanation: 'Subak merupakan organisasi pengairan sawah tradisional di Bali yang menekankan keadilan pembagian air dan filosofi Tri Hita Karana.',
      },
      {
        question: 'Larangan adat di Maluku dan Papua untuk tidak mengambil hasil laut atau hutan selama jangka waktu tertentu agar ekosistem pulih disebut...',
        options: ['Subak', 'Mapalus', 'Honai', 'Sasi'],
        correctIndex: 3,
        explanation: 'Sasi memberi waktu bagi ikan, hasil laut, atau tanaman hutan untuk tumbuh kembali sebelum dipanen bersama.',
      },
    ],
    reflectionPrompt: 'Kebiasaan menjaga lingkungan apa di sekitarmu yang memiliki semangat mirip Subak atau Sasi?',
  },
  {
    id: 'nus-04',
    number: 4,
    title: 'Seni Pertunjukan dan Kuliner Nusantara',
    subtitle: 'Menelusuri filosofi di balik tarian, musik, wastra, dan cita rasa khas kepulauan.',
    theme: 'Seni & Kuliner',
    readMinutes: 4,
    labRoute: '/ruang/literasi-nusantara/ekspedisi',
    labLabel: 'Kembali ke Ekspedisi',
    audioScript:
      'Halo, selamat datang di Bab 4: Seni Pertunjukan dan Kuliner Nusantara. Di Indonesia, seni dan makanan bukan sekadar hiburan atau santapan, melainkan sarana menyimpan nilai moral dan sejarah. Banyak warisan budaya Indonesia telah diakui UNESCO, mulai dari batik, wayang, angklung, Tari Saman dari Aceh, gamelan, pencak silat, jamu, hingga kebaya. Dari sisi kuliner, kekayaan rempah melahirkan hidangan ikonik seperti rendang dari Sumatra Barat, gudeg dari Yogyakarta, pempek dari Palembang, serta papeda berbahan sagu sebagai pangan pokok lestari di Maluku dan Papua. Mari eksplorasi filosofi tiap karya dan selesaikan dua soal evaluasi.',
    sections: [
      {
        heading: 'Ekspresi Seni yang Diakui Dunia',
        paragraphs: [
          'Seni pertunjukan tradisional di Indonesia menjadi media penyampaian nilai moral, sejarah, dan kebersamaan sosial. Sejumlah warisan budaya Indonesia telah diakui UNESCO, antara lain batik, wayang, angklung, Tari Saman, gamelan, pencak silat, jamu, dan kebaya.',
        ],
        callout: {
          title: 'Kekayaan Kuliner Daerah',
          points: [
            'Rendang dari Sumatra Barat: memadukan rempah dan teknik memasak perlahan yang melambangkan kesabaran.',
            'Gudeg dari Yogyakarta dan pempek dari Palembang: mengolah bahan lokal seperti nangka muda serta ikan.',
            'Papeda dari Maluku dan Papua: olahan sagu yang menjadi pangan pokok penting di kawasan timur.',
            'Ragam soto daerah: hadir dengan variasi bumbu dan kuah dari Lamongan, Betawi, Banjar, hingga Makassar.',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Tari Saman',
        region: 'Aceh',
        period: 'Warisan budaya takbenda UNESCO',
        summary: 'Tarian duduk dengan tepukan tangan dan gerak ritmis yang menuntut kekompakan.',
        detail: 'Syair yang dilantunkan selama tarian memuat nasihat pendidikan, keagamaan, dan pesan persatuan.',
      },
      {
        title: 'Angklung',
        region: 'Jawa Barat',
        period: 'Warisan budaya takbenda UNESCO',
        summary: 'Alat musik bambu bernada yang harus dimainkan bersama untuk membentuk melodi utuh.',
        detail: 'Karena satu angklung umumnya menghasilkan satu nada, permainan ini melatih kerja sama dan kepekaan mendengarkan sesama pemain.',
      },
      {
        title: 'Papeda & Ikan Kuah Kuning',
        region: 'Maluku & Papua',
        period: 'Tradisi pangan pokok timur',
        summary: 'Bubur sagu yang memanfaatkan potensi hutan sagu lokal tanpa merusak ekosistem.',
        detail: 'Papeda menjadi bukti bahwa keberagaman pangan lokal menjaga ketahanan pangan di luar ketergantungan pada beras.',
      },
    ],
    glossary: [
      {
        term: 'Warisan Budaya Takbenda',
        definition: 'Tradisi, seni pertunjukan, pengetahuan alam, kerajinan, dan ekspresi budaya yang hidup dalam masyarakat.',
      },
      {
        term: 'Wastra',
        definition: 'Kain tradisional Indonesia yang memiliki nilai makna dan teknik pembuatan khas seperti batik dan tenun.',
      },
      {
        term: 'Pangan Lokal',
        definition: 'Bahan makanan yang tumbuh dan diolah secara turun-temurun sesuai kondisi geografis suatu daerah.',
      },
    ],
    quizzes: [
      {
        question: 'Makanan pokok tradisional berbahan dasar sagu yang khas dari wilayah Maluku dan Papua adalah...',
        options: ['Papeda', 'Gudeg', 'Rendang', 'Rawon'],
        correctIndex: 0,
        explanation: 'Papeda adalah bubur sagu khas Maluku dan Papua yang lazim disajikan bersama ikan kuah kuning.',
      },
      {
        question: 'Manakah kelompok warisan budaya Indonesia yang telah diakui oleh UNESCO?',
        options: [
          'Kain wol dan opera barok',
          'Origami dan upacara teh',
          'Batik, wayang, angklung, dan Tari Saman',
          'Flamenko dan gitar klasik',
        ],
        correctIndex: 2,
        explanation: 'UNESCO telah mengakui beragam warisan budaya Indonesia, termasuk batik, wayang, angklung, Tari Saman, gamelan, pencak silat, jamu, dan kebaya.',
      },
    ],
    reflectionPrompt: 'Seni pertunjukan atau kuliner khas daerahmu apa yang menurutmu paling menarik untuk diperkenalkan kepada pelajar dari luar pulau?',
  },
  {
    id: 'nus-05',
    number: 5,
    title: 'Jejak Kerajaan Hindu-Buddha di Nusantara',
    subtitle: 'Menelusuri bukti tertulis tertua, kejayaan maritim, hingga arsitektur candi megah.',
    theme: 'Sejarah Klasik',
    readMinutes: 5,
    labRoute: '/ruang/literasi-nusantara/ekspedisi',
    labLabel: 'Telusuri Ekspedisi Sejarah',
    audioScript:
      'Halo, selamat datang di Bab 5: Jejak Kerajaan Hindu-Buddha di Nusantara. Babak sejarah tertulis di Indonesia dimulai dari penemuan Prasasti Yupa di Kerajaan Kutai, tepi Sungai Mahakam, Kalimantan Timur, sekitar abad ke-4 atau ke-5 Masehi. Prasasti tersebut mengisahkan kemakmuran Raja Mulawarman yang mempersembahkan dua puluh ribu ekor sapi bagi kaum Brahmana. Bergeser ke Sumatra Selatan, Kerajaan Sriwijaya meninggalkan Prasasti Kedukan Bukit bertahun 682 Masehi yang ditulis dengan aksara Pallawa dan bahasa Melayu Kuno sebagai bukti kekuatan bahari besar. Di Jawa Tengah, Dinasti Syailendra membangun Candi Borobudur pada abad ke-8 hingga ke-9 Masehi, dan bersama Candi Prambanan keduanya masuk daftar Warisan Budaya Dunia UNESCO sejak 1991. Puncak penyatuan wilayah berlanjut pada Kerajaan Majapahit yang didirikan Raden Wijaya tahun 1293 Masehi, dengan tokoh patih Gajah Mada yang terkenal lewat Sumpah Palapa. Mari periksa lini masa pada kartu eksplorasi dan kerjakan kuis.',
    sections: [
      {
        heading: 'Dari Prasasti Yupa hingga Kejayaan Bahari',
        paragraphs: [
          'Masuknya pengaruh Hindu dan Buddha melalui jalur perdagangan membawa tradisi tulis, seni arsitektur batu, dan tata pemerintahan kerajaan. Di tepi Sungai Mahakam, Kalimantan Timur, Kerajaan Kutai meninggalkan Prasasti Yupa dari sekitar abad ke-4 atau ke-5 Masehi yang menceritakan kemakmuran pada masa Raja Mulawarman.',
          'Di Sumatra Selatan, Kerajaan Sriwijaya tumbuh sebagai kerajaan maritim besar. Prasasti Kedukan Bukit bertarikh 604 Saka atau 682 Masehi, yang ditulis dalam aksara Pallawa dan bahasa Melayu Kuno, menceritakan perjalanan suci Dapunta Hyang Sri Jayanasa.',
        ],
        callout: {
          title: 'Warisan Utama Periode Hindu-Buddha',
          points: [
            'Kutai di Kalimantan Timur: Prasasti Yupa mengisahkan persembahan 20.000 ekor sapi oleh Raja Mulawarman kepada kaum Brahmana.',
            'Sriwijaya di Palembang: Prasasti Kedukan Bukit bertahun 682 Masehi menjadi bukti tertulis tertua awal berdirinya kedatuan bahari ini.',
            'Candi Borobudur dan Candi Prambanan: keduanya ditetapkan sebagai Warisan Budaya Dunia UNESCO pada 13 Desember 1991.',
            'Majapahit tahun 1293 Masehi: didirikan oleh Raden Wijaya dan mencapai masa keemasan dengan Patih Gajah Mada yang mengucapkan Sumpah Palapa.',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Prasasti Yupa',
        region: 'Muara Kaman, Kalimantan Timur',
        period: 'Abad ke-4 atau ke-5 Masehi',
        summary: 'Tugu batu bertulis yang menandai lahirnya era sejarah tertulis di Indonesia.',
        detail: 'Keberadaan prasasti ini membuktikan keterbukaan masyarakat Nusantara dalam mengadopsi aksara dan tradisi literasi sejak masa kuno.',
      },
      {
        title: 'Prasasti Kedukan Bukit',
        region: 'Palembang, Sumatra Selatan',
        period: '682 Masehi',
        summary: 'Bukti tertulis tertua Sriwijaya yang memakai bahasa Melayu Kuno.',
        detail: 'Penggunaan bahasa Melayu Kuno menjadi tonggak penting perkembangan bahasa Melayu yang kelak berakar menjadi bahasa Indonesia.',
      },
      {
        title: 'Candi Borobudur',
        region: 'Lembah Kedu, Jawa Tengah',
        period: 'Abad ke-8 hingga ke-9 Masehi',
        summary: 'Monumen Buddha bertingkat yang dibangun Dinasti Syailendra.',
        detail: 'Borobudur menampilkan relief kehidupan masyarakat kuno, kapal layar Nusantara, serta harmoni arsitektur batu dengan bentang pegunungan.',
      },
    ],
    glossary: [
      {
        term: 'Prasasti',
        definition: 'Sumber sejarah tertulis yang dipahatkan pada batu, logam, atau media tahan lama lainnya.',
      },
      {
        term: 'Aksara Pallawa',
        definition: 'Aksara asal India Selatan yang menjadi induk berbagai aksara kuno di Asia Tenggara dan Nusantara.',
      },
      {
        term: 'Sumpah Palapa',
        definition: 'Janji Patih Gajah Mada pada masa Majapahit untuk menyatukan wilayah Nusantara.',
      },
    ],
    quizzes: [
      {
        question: 'Bukti tertulis tertua Kerajaan Kutai di tepi Sungai Mahakam yang berasal dari sekitar abad ke-4 atau ke-5 Masehi adalah...',
        options: [
          'Prasasti Kedukan Bukit',
          'Kakawin Sutasoma',
          'Prasasti Yupa',
          'Batu Nisan Malik al-Saleh',
        ],
        correctIndex: 2,
        explanation: 'Prasasti Yupa merupakan sumber tertulis Kerajaan Kutai yang mencatat silsilah dan kedermawanan Raja Mulawarman.',
      },
      {
        question: 'Prasasti Kedukan Bukit di Palembang ditulis menggunakan aksara Pallawa dan bahasa Melayu Kuno pada tahun...',
        options: [
          '400 Masehi',
          '682 Masehi',
          '1293 Masehi',
          '1514 Masehi',
        ],
        correctIndex: 1,
        explanation: 'Prasasti Kedukan Bukit bertarikh 604 Saka atau 682 Masehi dan menjadi bukti penting awal sejarah Kerajaan Sriwijaya.',
      },
    ],
    reflectionPrompt: 'Menurutmu, mengapa bahasa Melayu Kuno pada Prasasti Kedukan Bukit dapat berkembang luas hingga menjadi cikal bakal bahasa persatuan kita?',
  },
  {
    id: 'nus-06',
    number: 6,
    title: 'Kesultanan Maritim dan Akulturasi Budaya Islam',
    subtitle: 'Bagaimana dakwah damai dan perniagaan laut melahirkan perpaduan arsitektur serta sastra.',
    theme: 'Kesultanan & Akulturasi',
    readMinutes: 5,
    labRoute: '/ruang/literasi-nusantara/ekspedisi',
    labLabel: 'Cek Jalur Kesultanan',
    audioScript:
      'Halo, selamat datang di Bab 6: Kesultanan Maritim dan Akulturasi Budaya Islam. Perdagangan maritim kembali membawa perubahan besar sejak abad ke-13 Masehi. Di pesisir utara Sumatra, Kesultanan Samudera Pasai muncul sebagai kerajaan Islam pertama di Indonesia dengan tokoh Sultan Malik al-Saleh yang batu nisannya berangka tahun 1297. Di Pulau Jawa, Kesultanan Demak berdiri pada akhir abad ke-15 di bawah kepemimpinan Raden Patah dan berperan besar bersama Wali Songo. Penyebaran Islam di Nusantara berlangsung melalui pendekatan akulturasi, yakni memadukan ajaran Islam dengan tradisi lokal. Contohnya tampak pada atap tumpang tiga masjid kuno yang menyerupai struktur lokal dan bangunan Masjid Menara Kudus yang dibangun pada masa Sunan Kudus. Dari Banten, Gowa-Tallo, hingga Ternate dan Tidore, jaringan kesultanan ini memperkuat hubungan dagang kepulauan. Mari pelajari kartu eksplorasi dan uji pemahamanmu.',
    sections: [
      {
        heading: 'Jaringan Kesultanan di Nusantara',
        paragraphs: [
          'Pertumbuhan jaringan dagang antara pedagang Muslim dan pelabuhan lokal melahirkan kesultanan maritim dari barat hingga timur Indonesia. Kesultanan Samudera Pasai di pesisir utara Aceh yang berdiri pada abad ke-13 dikenal sebagai kerajaan Islam pertama di Indonesia, dengan bukti batu nisan Sultan Malik al-Saleh berangka tahun 1297.',
          'Di Pulau Jawa, Kesultanan Demak yang didirikan Raden Patah pada akhir abad ke-15 menjadi pelopor perkembangan Islam dengan dukungan para ulama Wali Songo. Jaringan serupa berkembang pesat di Banten, Gowa-Tallo, Aceh Darussalam, serta Ternate dan Tidore di Maluku.',
        ],
        callout: {
          title: 'Wujud Akulturasi Budaya',
          points: [
            'Arsitektur masjid tradisional menggunakan konstruksi kayu dan atap tumpang tiga yang dekat dengan tradisi lokal.',
            'Masjid Menara Kudus di Jawa Tengah menjadi bukti perpaduan artistik masa Sunan Kudus atau Sayyid Ja’far Shadiq.',
            'Pesantren tumbuh sebagai pusat literasi, pendidikan moral, dan pengajaran ilmu keislaman.',
            'Seni sastra, kaligrafi, dan pertunjukan lokal menjadi media penyampaian nilai kehidupan secara damai.',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Samudera Pasai',
        region: 'Pesisir Utara Aceh',
        period: 'Abad ke-13 Masehi',
        summary: 'Kerajaan Islam pertama di Indonesia sekaligus bandar niaga Selat Malaka.',
        detail: 'Batu nisan Sultan Malik al-Saleh berangka tahun 1297 menjadi penanda arkeologis penting perkembangan Islam di Nusantara.',
      },
      {
        title: 'Kesultanan Demak & Wali Songo',
        region: 'Pesisir Utara Jawa Tengah',
        period: 'Akhir abad ke-15 hingga ke-16',
        summary: 'Pusat penyebaran Islam pertama di Jawa melalui dakwah budaya dan pendidikan.',
        detail: 'Raden Patah membangun Demak sebagai simpul perdagangan laut sekaligus basis dakwah yang merangkul tradisi masyarakat Jawa.',
      },
      {
        title: 'Masjid Menara Kudus',
        region: 'Kudus, Jawa Tengah',
        period: 'Masa Sunan Kudus',
        summary: 'Ikon toleransi dan akulturasi seni bangunan di Jawa.',
        detail: 'Bentuk menara yang memadukan langgam arsitektur lokal menunjukkan pendekatan dakwah yang menghormati kearifan setempat.',
      },
    ],
    glossary: [
      {
        term: 'Akulturasi',
        definition: 'Perpaduan dua kebudayaan atau lebih yang menghasilkan unsur budaya baru tanpa menghilangkan jati diri budaya lokal.',
      },
      {
        term: 'Kesultanan',
        definition: 'Bentuk pemerintahan kerajaan bercorak Islam yang dipimpin oleh seorang sultan.',
      },
      {
        term: 'Wali Songo',
        definition: 'Sembilan tokoh penyebar agama Islam di Pulau Jawa yang dikenal menggunakan pendekatan budaya dan pendidikan.',
      },
    ],
    quizzes: [
      {
        question: 'Kerajaan Islam pertama di Indonesia yang berkembang di pesisir utara Sumatra pada abad ke-13 adalah...',
        options: [
          'Kesultanan Demak',
          'Kesultanan Ternate',
          'Kesultanan Gowa-Tallo',
          'Kesultanan Samudera Pasai',
        ],
        correctIndex: 3,
        explanation: 'Kesultanan Samudera Pasai di pesisir utara Sumatra diakui secara luas sebagai kerajaan Islam pertama di Indonesia dengan peninggalan nisan Sultan Malik al-Saleh berangka tahun 1297.',
      },
      {
        question: 'Pendiri Kesultanan Demak sebagai kerajaan Islam pertama di Pulau Jawa pada akhir abad ke-15 adalah...',
        options: [
          'Raden Wijaya',
          'Raden Patah',
          'Sultan Malik al-Saleh',
          'Dapunta Hyang Sri Jayanasa',
        ],
        correctIndex: 1,
        explanation: 'Kesultanan Demak berdiri pada akhir abad ke-15 di bawah kepemimpinan Raden Patah dengan dukungan Wali Songo.',
      },
    ],
    reflectionPrompt: 'Apa contoh akulturasi budaya yang masih bisa kamu jumpai di lingkungan kota atau kabupatenmu hari ini?',
  },
  {
    id: 'nus-07',
    number: 7,
    title: 'Pergerakan Nasional dan Sumpah Pemuda',
    subtitle: 'Peran pendidikan, literasi, dan persatuan pemuda dalam merintis kemerdekaan Indonesia.',
    theme: 'Kebangsaan & Literasi',
    readMinutes: 5,
    labRoute: '/ruang/literasi-nusantara/ekspedisi',
    labLabel: 'Kembali ke Ekspedisi',
    audioScript:
      'Halo, selamat datang di Bab 7: Pergerakan Nasional dan Sumpah Pemuda. Memasuki abad ke-20, perjuangan bangsa Indonesia bergeser menuju organisasi modern, pendidikan, dan kekuatan gagasan. Tonggak pentingnya diawali berdirinya Budi Utomo pada 20 Mei 1908. Di bidang pendidikan, Ki Hajar Dewantara mendirikan Perguruan Nasional Taman Siswa pada 3 Juli 1922 di Yogyakarta agar rakyat luas memperoleh akses belajar. Puncak kesadaran persatuan terjadi pada Kongres Pemuda II tanggal 28 Oktober 1928 di Gedung Indonesische Clubhuis Kramat 106, yang kini menjadi Museum Sumpah Pemuda. Di bawah pimpinan Soegondo Djojopoespito, para pemuda mengucapkan ikrar bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan, bahasa Indonesia, diiringi alunan biola lagu Indonesia Raya oleh Wage Rudolf Supratman. Mari pelajari kronologi peristiwanya dan kerjakan soal cek pemahaman.',
    sections: [
      {
        heading: 'Lahirnya Kesadaran Persatuan Modern',
        paragraphs: [
          'Pada awal abad ke-20, perjuangan tidak lagi hanya bersifat kedaerahan, melainkan digerakkan oleh organisasi modern, pendidikan, dan media cetak. Berdirinya Budi Utomo pada 20 Mei 1908 menjadi tonggak penting kebangkitan nasional.',
          'Kesadaran literasi dan pendidikan makin meluas ketika Ki Hajar Dewantara mendirikan Perguruan Nasional Taman Siswa di Yogyakarta pada 3 Juli 1922, yang membuka ruang belajar bagi rakyat tanpa memandang latar belakang sosial.',
        ],
        callout: {
          title: 'Tiga Ikrar Sumpah Pemuda 28 Oktober 1928',
          points: [
            'Pertama: Kami putra dan putri Indonesia, mengaku bertumpah darah yang satu, tanah air Indonesia.',
            'Kedua: Kami putra dan putri Indonesia, mengaku berbangsa yang satu, bangsa Indonesia.',
            'Ketiga: Kami putra dan putri Indonesia, menjunjung bahasa persatuan, bahasa Indonesia.',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Budi Utomo',
        region: 'Batavia',
        period: '20 Mei 1908',
        summary: 'Tonggak awal lahirnya organisasi pergerakan nasional modern.',
        detail: 'Semangat pengorganisasian pelajar dan kaum terpelajar mendorong munculnya berbagai perkumpulan kebangsaan lain di Nusantara.',
      },
      {
        title: 'Taman Siswa',
        region: 'Yogyakarta',
        period: '3 Juli 1922',
        summary: 'Gerakan pendidikan kebangsaan yang dirintis Ki Hajar Dewantara.',
        detail: 'Taman Siswa menekankan pendidikan keluarga, perguruan, dan pergerakan pemuda sebagai satu kesatuan untuk membentuk manusia merdeka.',
      },
      {
        title: 'Kongres Pemuda II',
        region: 'Kramat 106, Jakarta',
        period: '28 Oktober 1928',
        summary: 'Perumusan ikrar Sumpah Pemuda dan pemutaran perdana lagu Indonesia Raya.',
        detail: 'Sidang terakhir dipimpin Soegondo Djojopoespito dan ditutup dengan permainan biola lagu Indonesia Raya oleh Wage Rudolf Supratman.',
      },
    ],
    glossary: [
      {
        term: 'Kebangkitan Nasional',
        definition: 'Masa tumbuhnya kesadaran bersama untuk bersatu dan memperjuangkan nasib bangsa melalui organisasi modern.',
      },
      {
        term: 'Kongres Pemuda II',
        definition: 'Pertemuan pemuda lintas daerah pada 27–28 Oktober 1928 yang melahirkan ikrar Sumpah Pemuda.',
      },
      {
        term: 'Tri Pusat Pendidikan',
        definition: 'Gagasan Taman Siswa bahwa pendidikan berlangsung di tiga ruang utama: keluarga, sekolah, dan masyarakat.',
      },
    ],
    quizzes: [
      {
        question: 'Perguruan Nasional Taman Siswa yang didirikan Ki Hajar Dewantara di Yogyakarta lahir pada tanggal...',
        options: [
          '20 Mei 1908',
          '28 Oktober 1928',
          '3 Juli 1922',
          '17 Agustus 1945',
        ],
        correctIndex: 2,
        explanation: 'Ki Hajar Dewantara mendirikan Perguruan Nasional Taman Siswa pada 3 Juli 1922 di Yogyakarta.',
      },
      {
        question: 'Pada sidang penutup Kongres Pemuda II tanggal 28 Oktober 1928, lagu Indonesia Raya diperdengarkan dengan biola oleh...',
        options: [
          'W.R. Supratman',
          'Soegondo Djojopoespito',
          'Ki Hajar Dewantara',
          'Mpu Tantular',
        ],
        correctIndex: 0,
        explanation: 'Wage Rudolf Supratman memainkan lagu Indonesia Raya menggunakan biola pada penutupan Kongres Pemuda II tahun 1928.',
      },
    ],
    reflectionPrompt: 'Sebagai pelajar saat ini, bagaimana cara sederhana menghidupkan semangat belajar dan persatuan ala pemuda tahun 1928 di sekolah maupun ruang digital?',
  },
  {
    id: 'nus-08',
    number: 8,
    title: 'Bhinneka Tunggal Ika dan Literasi Kebangsaan',
    subtitle: 'Merawat toleransi, jati diri bangsa, dan budaya Nusantara di tengah arus informasi digital.',
    theme: 'Kebinekaan & Era Digital',
    readMinutes: 4,
    labRoute: '/ruang/literasi-nusantara/ekspedisi',
    labLabel: 'Uji Pemahaman di Ekspedisi',
    audioScript:
      'Halo, selamat datang di bab penutup, Bab 8: Bhinneka Tunggal Ika dan Literasi Kebangsaan. Semboyan negara kita berasal dari Kakawin Sutasoma karya Mpu Tantular yang ditulis pada akhir abad ke-14 di masa Majapahit. Ungkapan utuhnya berbunyi Bhinneka Tunggal Ika tan hana dharma mangrwa, yang pada awalnya mengajarkan kerukunan antarumat Hindu Siwa dan Buddha, lalu meluas menjadi semangat persatuan atas seluruh keragaman Indonesia. Di era digital, literasi Nusantara berarti mampu menjaga etika saat berinteraksi lintas daerah, memeriksa kebenaran informasi budaya sebelum membagikannya, serta memanfaatkan teknologi untuk mendokumentasikan sejarah dan bahasa lokal. Selamat telah sampai di bab terakhir. Selesaikan dua soal evaluasi dan buka Ekspedisi Nusantara untuk mempraktikkan pemahamanmu.',
    sections: [
      {
        heading: 'Akar Sejarah Semboyan Persatuan',
        paragraphs: [
          'Semboyan nasional Bhinneka Tunggal Ika dipetik dari Kakawin Sutasoma karya Mpu Tantular pada akhir abad ke-14 di masa Kerajaan Majapahit. Di dalam kitab berbahasa Jawa Kuno tersebut, ungkapan lengkapnya tertulis Bhinneka Tunggal Ika tan hana dharma mangrwa yang menekankan semangat toleransi dan kebenaran yang tunggal.',
          'Sebagai semboyan negara Indonesia, maknanya meluas mencakup keragaman suku, bahasa, adat istiadat, agama, dan kondisi geografis dari barat hingga timur kepulauan.',
        ],
        callout: {
          title: 'Praktik Literasi Kebangsaan di Era Digital',
          points: [
            'Verifikasi fakta sejarah dan budaya dari sumber museum, arsip resmi, atau lembaga pendidikan sebelum membagikan ulang.',
            'Hargai dialek, logat, serta adat masyarakat lain di kolom komentar maupun ruang diskusi daring.',
            'Manfaatkan media digital untuk mendokumentasikan cerita keluarga, resep tradisional, dan kosakata daerah.',
            'Jadikan perbedaan sudut pandang sebagai bahan diskusi konstruktif, bukan sumber perpecahan.',
          ],
        },
      },
    ],
    exploreCards: [
      {
        title: 'Kakawin Sutasoma',
        region: 'Kerajaan Majapahit',
        period: 'Akhir abad ke-14 Masehi',
        summary: 'Karya sastra Jawa Kuno gubahan Mpu Tantular yang menjadi asal semboyan bangsa.',
        detail: 'Naskah ini mengajarkan bahwa perbedaan lahiriah tidak semestinya menjadi alasan perpecahan karena nilai kebenaran mendorong kerukunan.',
      },
      {
        title: 'Arsip & Literasi Sumber',
        region: 'Seluruh Indonesia',
        period: 'Era digital',
        summary: 'Kebiasaan memeriksa keaslian foto, kutipan tokoh, dan data budaya.',
        detail: 'Informasi sejarah yang dipotong dari konteks mudah menimbulkan salah paham sehingga pengecekan silang sangat penting dilakukan pelajar.',
      },
      {
        title: 'Dokumentasi Budaya Lokal',
        region: 'Lingkungan sekolah & keluarga',
        period: 'Saat ini',
        summary: 'Langkah nyata pelajar melestarikan pengetahuan daerah.',
        detail: 'Mencatat wawancara dengan sesepuh, menyusun kamus mini daerah, atau membuat artikel sejarah lokal memperkaya khazanah Nusantara di internet.',
      },
    ],
    glossary: [
      {
        term: 'Bhinneka Tunggal Ika',
        definition: 'Semboyan bangsa Indonesia yang bermakna berbeda-beda tetapi tetap satu jua.',
      },
      {
        term: 'Toleransi',
        definition: 'Sikap saling menghormati dan menghargai perbedaan keyakinan, tradisi, serta latar belakang sosial.',
      },
      {
        term: 'Verifikasi Sumber',
        definition: 'Langkah memeriksa kebenaran suatu informasi dengan membandingkannya pada rujukan resmi atau tepercaya.',
      },
    ],
    quizzes: [
      {
        question: 'Semboyan Bhinneka Tunggal Ika berasal dari kitab sastra Jawa Kuno karya Mpu Tantular pada masa Majapahit, yaitu...',
        options: [
          'Prasasti Kedukan Bukit',
          'Prasasti Yupa',
          'Surat Batak',
          'Kakawin Sutasoma',
        ],
        correctIndex: 3,
        explanation: 'Kakawin Sutasoma karya Mpu Tantular pada akhir abad ke-14 menjadi sumber semboyan Bhinneka Tunggal Ika.',
      },
      {
        question: 'Sikap literasi kebangsaan yang paling tepat dilakukan pelajar di era digital adalah...',
        options: [
          'Membagikan ulang informasi budaya yang belum jelas kebenarannya',
          'Mendokumentasikan cerita lokal serta memeriksa sumber informasi sebelum membagikan',
          'Menghindari semua informasi sejarah tanpa membandingkan sumber',
          'Menyeragamkan seluruh dialek daerah menjadi satu logat tunggal',
        ],
        correctIndex: 1,
        explanation: 'Merawat budaya sekaligus memeriksa kebenaran informasi membantu mencegah salah paham dan menjaga keberagaman tetap lestari.',
      },
    ],
    reflectionPrompt: 'Konten atau dokumentasi kecil apa tentang budaya daerahmu yang bisa kamu buat bersama teman sekelas minggu ini?',
  },
];