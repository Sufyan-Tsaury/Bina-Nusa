export type HukumTrack = 'kuhp' | 'kuhper' | 'ketatanegaraan';

export interface HukumChapter {
  id: string;
  track: HukumTrack;
  chapterNumber: number;
  title: string;
  readMinutes: number;
  summary: string;
  audioSrc: string;
  paragraphs: string[];
  keyPoints: string[];
  exampleTitle: string;
  exampleText: string;
  visualDiagram?: 'trias-politica' | 'hierarki-hukum';
}

export const HUKUM_TRACK_META: Record<
  HukumTrack,
  { label: string; shortLabel: string; badgeClass: string; subtitle: string }
> = {
  kuhp: {
    label: 'Modul 1: KUHP (Pidana)',
    shortLabel: 'KUHP (Pidana)',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    subtitle: 'Asas pidana, unsur tindak pidana, jenis pelanggaran, & alur persidangan',
  },
  kuhper: {
    label: 'Modul 2: KUHPerdata',
    shortLabel: 'KUHPerdata',
    badgeClass: 'bg-sky-50 text-[#1554B8] border-sky-200',
    subtitle: 'Sistematika hukum privat, syarat sah kontrak, wanprestasi, & PMH',
  },
  ketatanegaraan: {
    label: 'Modul 3: Trias Politica & Hierarki',
    shortLabel: 'Trias & Hierarki',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    subtitle: 'Pemisahan kekuasaan negara & urutan hukum UUD 1945 hingga Perda',
  },
};

export const HUKUM_MATERI_LIST: HukumChapter[] = [
  // =========================================================
  // MODUL 1: KUHP (HUKUM PIDANA)
  // =========================================================
  {
    id: 'hukum-kuhp-1',
    track: 'kuhp',
    chapterNumber: 1,
    title: 'Pengantar Hukum Pidana & Asas Legalitas',
    readMinutes: 4,
    summary:
      'Memahami ruang lingkup KUHP, tujuan hukum pidana melindungi kepentingan umum, serta Asas Legalitas sebagai pelindung warga negara.',
    audioSrc: '/audio/materi/hukum-kuhp-1.mp3',
    paragraphs: [
      'Hukum Pidana adalah keseluruhan aturan hukum yang menentukan perbuatan apa saja yang dilarang karena merugikan kepentingan umum dan disertai ancaman sanksi pidana bagi pelanggarnya. Di Indonesia, induk hukum pidana diatur dalam Kitab Undang-Undang Hukum Pidana (KUHP), termasuk pembaruannya melalui UU No. 1 Tahun 2023 (KUHP Nasional).',
      'Prinsip paling mendasar dalam KUHP adalah Asas Legalitas (Nullum delictum nulla poena sine praevia lege poenali): tidak ada satu perbuatan pun yang dapat dipidana kecuali sudah ada peraturan perundang-undangan yang melarangnya sebelum perbuatan itu dilakukan.',
      'Berbeda dengan Hukum Perdata yang mengatur hubungan privat antarindividu, perkara pidana menyangkut ketertiban umum sehingga negara melalui Jaksa Penuntut Umum turun tangan langsung menuntut pelaku di pengadilan.',
    ],
    keyPoints: [
      'KUHP melindungi kepentingan umum, keamanan, jiwa, harta benda, dan kehormatan warga.',
      'Asas Legalitas mencegah penghukuman sewenang-wenang tanpa dasar undang-undang.',
      'Hukum pidana tidak berlaku surut (non-retroaktif), kecuali aturan baru lebih menguntungkan terdakwa.',
    ],
    exampleTitle: 'Contoh Penerapan Asas Legalitas',
    exampleText:
      'Jika suatu perilaku baru dilarang oleh undang-undang pada tahun 2026, seseorang tidak dapat dipidana atas perbuatan yang ia lakukan pada tahun 2024 sebelum larangan tersebut berlaku.',
  },
  {
    id: 'hukum-kuhp-2',
    track: 'kuhp',
    chapterNumber: 2,
    title: 'Unsur Tindak Pidana & Pertanggungjawaban',
    readMinutes: 4,
    summary:
      'Mengenal syarat agar seseorang dapat dimintai pertanggungjawaban pidana: perbuatan melawan hukum (actus reus) dan sikap batin (mens rea).',
    audioSrc: '/audio/materi/hukum-kuhp-2.mp3',
    paragraphs: [
      'Dalam hukum pidana dikenal asas "Tiada Pidana Tanpa Kesalahan" (Geen straf zonder schuld). Hakim tidak hanya melihat akibat perbuatan, tetapi juga memeriksa unsur objektif dan unsur subjektif dari tindakan terdakwa.',
      'Unsur objektif (actus reus) mencakup wujud perbuatan nyata yang melanggar larangan undang-undang dan menimbulkan akibat tertentu. Sementara unsur subjektif (mens rea) menilai sikap batin pelaku: apakah dilakukan dengan kesengajaan (dolus) atau karena kelalaian/kealpaan (culpa).',
      'KUHP juga mengenal alasan penghapus pidana, seperti pembelaan terpaksa (noodweer) ketika seseorang membela nyawanya dari serangan mendadak yang seimbang, atau kondisi gangguan jiwa berat sehingga pelaku tidak mampu mempertanggungjawabkan perbuatannya.',
    ],
    keyPoints: [
      'Actus Reus: perbuatan nyata yang bersifat melawan hukum.',
      'Mens Rea: kesalahan pelaku, berupa kesengajaan (dolus) atau kelalaian (culpa).',
      'Alasan pembenar/pemaaf dapat menghapus pidana jika syarat ketatnya terbukti di persidangan.',
    ],
    exampleTitle: 'Beda Kesengajaan vs Kelalaian',
    exampleText:
      'Seseorang yang sengaja merusak kaca halte bus memenuhi unsur kesengajaan (dolus), sedangkan pengemudi yang kurang hati-hati hingga menabrak pejalan kaki dinilai dari unsur kelalaian (culpa).',
  },
  {
    id: 'hukum-kuhp-3',
    track: 'kuhp',
    chapterNumber: 3,
    title: 'Ragam Tindak Pidana Umum di Masyarakat',
    readMinutes: 5,
    summary:
      'Membedah contoh tindak pidana yang sering ditemui sehari-hari: pencurian, penipuan, penganiayaan, perusakan, dan pencemaran nama baik.',
    audioSrc: '/audio/materi/hukum-kuhp-3.mp3',
    paragraphs: [
      'KUHP mengelompokkan tindak pidana berdasarkan kepentingan hukum yang dilindungi. Pertama, tindak pidana terhadap harta benda, seperti pencurian (mengambil barang milik orang lain tanpa izin dengan maksud dimiliki secara melawan hukum) dan penipuan (memakai nama palsu atau tipu muslihat agar korban menyerahkan uang atau barang).',
      'Kedua, tindak pidana terhadap tubuh dan nyawa, seperti penganiayaan yang sengaja menyebabkan rasa sakit atau luka pada orang lain. Ketiga, tindak pidana perusakan barang dan fasilitas umum yang membuat barang milik orang lain atau publik tidak dapat digunakan.',
      'Keempat, tindak pidana terhadap kehormatan dan nama baik, seperti pencemaran atau fitnah—yakni menuduhkan sesuatu tanpa bukti agar diketahui umum. Di era digital, perbuatan pencemaran atau penipuan elektronik juga bersinggungan dengan UU ITE.',
    ],
    keyPoints: [
      'Pencurian: mengambil barang milik orang lain tanpa hak untuk dimiliki sendiri.',
      'Penipuan: rangkaian kebohongan/tipu muslihat yang menggerakkan korban menyerahkan harta.',
      'Penganiayaan & Perusakan: kekerasan fisik pada tubuh atau penghancuran barang/fasilitas publik.',
      'Pencemaran/Fitnah: menyerang kehormatan orang lain di muka umum tanpa bukti sah.',
    ],
    exampleTitle: 'Kaitan dengan Simulasi Sidang KUHP',
    exampleText:
      'Kelima kategori tindak pidana ini dapat kamu praktikkan langsung sebagai Hakim pada halaman Sidang Kasus KUHP melalui pemeriksaan CCTV, visum, dan bukti transfer.',
  },
  {
    id: 'hukum-kuhp-4',
    track: 'kuhp',
    chapterNumber: 4,
    title: 'Alur Peradilan Pidana & Jenis Sanksi',
    readMinutes: 4,
    summary:
      'Memahami tahapan penegakan hukum pidana dari pelaporan hingga vonis hakim serta prinsip keadilan restoratif.',
    audioSrc: '/audio/materi/hukum-kuhp-4.mp3',
    paragraphs: [
      'Penegakan hukum pidana di Indonesia diatur dalam KUHAP (Kitab Undang-Undang Hukum Acara Pidana). Prosesnya dimulai dari laporan atau pengaduan ke Kepolisian untuk penyelidikan dan penyidikan guna mengumpulkan alat bukti yang sah (minimal dua alat bukti).',
      'Setelah berkas lengkap, Kejaksaan (Jaksa Penuntut Umum) menyusun surat dakwaan dan melimpahkan perkara ke Pengadilan Negeri. Di ruang sidang, Hakim memeriksa bukti, saksi, dakwaan Jaksa, dan pembelaan Terdakwa sebelum mengetok palu vonis berdasarkan asas praduga tak bersalah.',
      'Jenis sanksi dalam KUHP meliputi pidana pokok (seperti pidana penjara, denda, serta pidana pengawasan/kerja sosial dalam KUHP Nasional) dan pidana tambahan (seperti pencabutan hak tertentu). Untuk perkara ringan tertentu, hukum modern juga mendorong keadilan restoratif demi pemulihan korban.',
    ],
    keyPoints: [
      'Asas Praduga Tak Bersalah: seseorang dianggap tidak bersalah sampai ada putusan pengadilan berkekuatan hukum tetap.',
      'Minimal 2 alat bukti sah diperlukan agar hakim memperoleh keyakinan menjatuhkan putusan.',
      'Pihak utama di ruang sidang pidana: Hakim, Jaksa Penuntut Umum, Terdakwa, dan Penasihat Hukum.',
    ],
    exampleTitle: 'Alur Singkat Perkara Pidana',
    exampleText:
      'Laporan/Pengaduan → Penyidikan Polisi → Penuntutan Jaksa → Pemeriksaan Bukti & Saksi di Pengadilan → Putusan (Vonis) Hakim.',
  },

  // =========================================================
  // MODUL 2: KUHPERDATA (HUKUM PERDATA)
  // =========================================================
  {
    id: 'hukum-kuhper-1',
    track: 'kuhper',
    chapterNumber: 1,
    title: 'Pengantar & Sistematika KUHPerdata',
    readMinutes: 4,
    summary:
      'Mengenal hukum privat yang mengatur hak, kewajiban, harta benda, dan hubungan hukum antarwarga negara.',
    audioSrc: '/audio/materi/hukum-kuhper-1.mp3',
    paragraphs: [
      'Hukum Perdata (Burgerlijk Wetboek / KUHPerdata) adalah cabang hukum privat yang mengatur kepentingan perseorangan, keluarga, kepemilikan benda, serta perjanjian antarindividu atau badan hukum. Inisiatif penyelesaian sengketa perdata berada di tangan pihak yang merasa dirugikan (Penggugat).',
      'Secara sistematis, KUHPerdata terbagi menjadi 4 buku utama: Buku I tentang Orang (subjek hukum, kecakapan, perkawinan, perwalian), Buku II tentang Benda (hak milik, waris, jaminan), Buku III tentang Perikatan (perjanjian, jual beli, sewa-menyewa, ganti rugi), dan Buku IV tentang Pembuktian dan Daluwarsa.',
      'Memahami KUHPerdata sangat penting dalam kehidupan sehari-hari karena hampir setiap aktivitas kita—mulai dari membeli barang, menyewa kos, hingga meminjam modal usaha—merupakan peristiwa hukum perdata.',
    ],
    keyPoints: [
      'Buku I (Orang): mengatur subjek hukum dan kecakapan bertindak.',
      'Buku II (Benda): mengatur hak kebendaan dan pewarisan.',
      'Buku III (Perikatan): mengatur kontrak, wanprestasi, dan ganti rugi.',
      'Buku IV (Pembuktian & Daluwarsa): mengatur alat bukti perdata dan batas waktu tuntutan.',
    ],
    exampleTitle: 'Peristiwa Perdata Sehari-hari',
    exampleText:
      'Menyewa kamar kos selama 1 tahun, memesan seragam ke konveksi, atau membuat surat perjanjian pinjaman modal bersama teman termasuk ranah Buku III KUHPerdata.',
  },
  {
    id: 'hukum-kuhper-2',
    track: 'kuhper',
    chapterNumber: 2,
    title: 'Syarat Sah Perjanjian (Pasal 1320) & Pacta Sunt Servanda',
    readMinutes: 5,
    summary:
      'Memahami 4 syarat agar sebuah kontrak sah di mata hukum dan mengapa perjanjian mengikat seperti undang-undang.',
    audioSrc: '/audio/materi/hukum-kuhper-2.mp3',
    paragraphs: [
      'Menurut Pasal 1320 KUHPerdata, suatu perjanjian dinyatakan sah apabila memenuhi 4 syarat: dua syarat subjektif (kesepakatan para pihak tanpa paksaan/penipuan, dan kecakapan untuk membuat perikatan) serta dua syarat objektif (suatu hal tertentu yang jelas objeknya, dan sebab yang halal atau tidak melanggar hukum).',
      'Jika syarat subjektif tidak terpenuhi—misalnya perjanjian ditandatangani anak di bawah umur tanpa izin orang tua/wali—perjanjian tersebut "dapat dibatalkan" melalui permohonan pihak terkait. Namun jika syarat objektif dilanggar (misalnya kontrak jual beli barang terlarang), perjanjian otomatis "batal demi hukum" sejak semula.',
      'Apabila keempat syarat terpenuhi, berlakulah Asas Pacta Sunt Servanda (Pasal 1338 KUHPerdata): semua perjanjian yang dibuat secara sah berlaku sebagai undang-undang bagi mereka yang membuatnya dan tidak boleh ditarik kembali secara sepihak.',
    ],
    keyPoints: [
      'Syarat Subjektif (Sepakat + Cakap) dilanggar → Perjanjian Dapat Dibatalkan.',
      'Syarat Objektif (Hal Tertentu + Sebab Halal) dilanggar → Batal Demi Hukum.',
      'Pacta Sunt Servanda (Pasal 1338): kontrak sah mengikat kuat kedua belah pihak.',
    ],
    exampleTitle: 'Contoh Syarat Kecakapan',
    exampleText:
      'Anak berusia 13 tahun yang menjual sepeda motor orang tuanya tanpa persetujuan wali tidak memenuhi syarat cakap hukum, sehingga orang tua dapat memintakan pembatalan perjanjian.',
  },
  {
    id: 'hukum-kuhper-3',
    track: 'kuhper',
    chapterNumber: 3,
    title: 'Wanprestasi & Perbuatan Melawan Hukum (PMH)',
    readMinutes: 4,
    summary:
      'Membedakan kerugian yang timbul karena ingkar janji kontrak (Wanprestasi) dengan kerugian akibat kelalaian tanpa kontrak (PMH).',
    audioSrc: '/audio/materi/hukum-kuhper-3.mp3',
    paragraphs: [
      'Dalam sengketa perdata, tuntutan ganti rugi umumnya berasal dari dua dasar hukum utama: Wanprestasi (Pasal 1243 KUHPerdata) dan Perbuatan Melawan Hukum atau PMH (Pasal 1365 KUHPerdata).',
      'Wanprestasi terjadi apabila sebelumnya sudah ada perjanjian/kontrak yang sah, lalu salah satu pihak tidak melaksanakan kewajibannya, melaksanakannya terlambat, atau melaksanakannya tidak sesuai kesepakatan. Biasanya diawali dengan surat teguran resmi (somasi).',
      'Sebaliknya, Perbuatan Melawan Hukum (PMH) tidak memerlukan adanya kontrak sebelumnya. Setiap perbuatan melawan hukum—termasuk kelalaian atau kecerobohan—yang membawa kerugian kepada orang lain mewajibkan orang yang karena salahnya menyebabkan kerugian itu untuk mengganti kerugian tersebut.',
    ],
    keyPoints: [
      'Wanprestasi (Pasal 1243): ada kontrak sebelumnya, lalu salah satu pihak ingkar janji.',
      'PMH (Pasal 1365): tidak perlu kontrak, kerugian timbul karena pelanggaran hak atau kelalaian.',
      'Ganti rugi perdata dapat mencakup biaya nyata, kerugian, dan pemulihan keadaan.',
    ],
    exampleTitle: 'Perbandingan Cepat',
    exampleText:
      'Konveksi gagal mengirim seragam sesuai kontrak = Wanprestasi. Pengemudi lalai bermain ponsel lalu menabrak pagar rumah tetangga = Perbuatan Melawan Hukum (PMH).',
  },
  {
    id: 'hukum-kuhper-4',
    track: 'kuhper',
    chapterNumber: 4,
    title: 'Penyelesaian Sengketa Perdata & Mediasi',
    readMinutes: 4,
    summary:
      'Mengenal jalur damai (musyawarah/mediasi) dan mekanisme gugatan perdata antara Penggugat dan Tergugat di Pengadilan Negeri.',
    audioSrc: '/audio/materi/hukum-kuhper-4.mp3',
    paragraphs: [
      'Dalam perkara perdata, hukum mengutamakan penyelesaian secara damai sebelum berlanjut ke pembuktian yang panjang. Pihak yang dirugikan dapat terlebih dahulu berdialog atau mengirimkan somasi agar kewajiban segera dipenuhi secara sukarela.',
      'Apabila gugatan diajukan ke Pengadilan Negeri, hakim wajib menempuh tahap Mediasi terlebih dahulu agar Penggugat dan Tergugat mencapai kesepakatan win-win. Jika mediasi tidak berhasil, sidang berlanjut ke pemeriksaan gugatan, jawaban tergugat, serta alat bukti tertulis seperti kontrak, kuitansi, dan saksi.',
      'Penting diingat: dalam sengketa perdata murni seperti utang-piutang, tidak ada pihak yang boleh bertindak main hakim sendiri (eigenrichting) seperti menyita barang orang lain secara paksa tanpa putusan pengadilan.',
    ],
    keyPoints: [
      'Mediasi adalah langkah wajib pertama di pengadilan perdata untuk mencari jalan damai.',
      'Alat bukti tertulis (akta, surat kontrak, kuitansi, transfer) sangat menentukan dalam sidang perdata.',
      'Main hakim sendiri dilarang; eksekusi hak hanya boleh dilakukan lewat jalur hukum yang sah.',
    ],
    exampleTitle: 'Langkah Tepat Saat Sengketa Utang',
    exampleText:
      'Musyawarah kekeluargaan → Kirim Somasi Tertulis → Mediasi / Gugatan Wanprestasi ke Pengadilan Negeri, bukan menyita barang secara sepihak.',
  },

  // =========================================================
  // MODUL 3: TRIAS POLITICA & HIERARKI HUKUM INDONESIA
  // =========================================================
  {
    id: 'hukum-tata-1',
    track: 'ketatanegaraan',
    chapterNumber: 1,
    title: 'Konsep Negara Hukum & Trias Politica',
    readMinutes: 4,
    summary:
      'Memahami mengapa Indonesia disebut Negara Hukum (Pasal 1 ayat 3 UUD 1945) dan konsep pembagian kekuasaan Trias Politica.',
    audioSrc: '/audio/materi/hukum-tata-1.mp3',
    paragraphs: [
      'Pasal 1 ayat (3) UUD Negara Republik Indonesia Tahun 1945 menegaskan bahwa "Negara Indonesia adalah negara hukum". Artinya, segala tindakan pemerintah maupun warga negara harus tunduk pada hukum, bukan pada kekuasaan semata.',
      'Agar kekuasaan negara tidak menumpuk di satu tangan dan disalahgunakan secara otoriter, filsuf Montesquieu merumuskan ajaran Trias Politica yang membagi kekuasaan negara ke dalam tiga cabang utama: Legislatif (pembuat undang-undang), Eksekutif (pelaksana undang-undang), dan Yudikatif (pengawal dan penegak keadilan).',
      'Di Indonesia, penerapan Trias Politica bersifat "pembagian kekuasaan" (distribution of power) dengan mekanisme saling mengawasi dan mengimbangi (checks and balances), sehingga ketiga cabang tetap bekerja sama secara konstitusional.',
    ],
    keyPoints: [
      'Pasal 1 ayat (3) UUD 1945: Indonesia adalah negara hukum (Rechtsstaat).',
      'Trias Politica mencegah pemusatan kekuasaan absolut di satu lembaga saja.',
      'Indonesia menerapkan pembagian kekuasaan dengan sistem checks and balances.',
    ],
    exampleTitle: 'Mengapa Kekuasaan Harus Dibagi?',
    exampleText:
      'Jika pembuat hukum, pelaksana hukum, dan hakim berada di satu tangan yang sama, warga tidak akan punya tempat netral untuk mencari keadilan saat pemerintah berbuat keliru.',
    visualDiagram: 'trias-politica',
  },
  {
    id: 'hukum-tata-2',
    track: 'ketatanegaraan',
    chapterNumber: 2,
    title: 'Legislatif, Eksekutif, & Yudikatif di Indonesia',
    readMinutes: 5,
    summary:
      'Mengenal lembaga-lembaga tinggi negara dalam tiga pilar kekuasaan Indonesia beserta cara kerjanya saling mengawasi.',
    audioSrc: '/audio/materi/hukum-tata-2.mp3',
    paragraphs: [
      'Cabang Legislatif bertugas membentuk undang-undang, menetapkan anggaran negara (APBN), dan mengawasi jalannya pemerintahan. Di Indonesia, fungsi ini dijalankan oleh DPR bersama DPD dan MPR sebagai lembaga permusyawaratan.',
      'Cabang Eksekutif bertugas menjalankan undang-undang serta menyelenggarakan pemerintahan dan pelayanan publik sehari-hari. Kekuasaan ini dipegang oleh Presiden, dibantu Wakil Presiden dan para Menteri dalam kabinet, hingga kepala daerah di tingkat provinsi dan kabupaten/kota.',
      'Cabang Yudikatif bertugas menegakkan hukum dan keadilan secara merdeka tanpa campur tangan kekuasaan lain. Di Indonesia, kekuasaan kehakiman dilaksanakan oleh Mahkamah Agung (MA) beserta badan peradilan di bawahnya, serta Mahkamah Konstitusi (MK), dengan Komisi Yudisial (KY) menjaga kehormatan hakim.',
    ],
    keyPoints: [
      'Legislatif (DPR, DPD, MPR): membentuk UU, menyusun anggaran, dan mengawasi pemerintah.',
      'Eksekutif (Presiden, Wakil Presiden, Menteri): melaksanakan UU dan kebijakan negara.',
      'Yudikatif (MA, MK, KY): mengadili perkara secara independen dan menjaga konstitusi.',
    ],
    exampleTitle: 'Contoh Checks and Balances',
    exampleText:
      'Undang-Undang dibahas dan disetujui bersama oleh DPR (Legislatif) dan Presiden (Eksekutif). Jika warga menilai UU tersebut melanggar UUD 1945, Mahkamah Konstitusi (Yudikatif) berwenang membatalkannya.',
    visualDiagram: 'trias-politica',
  },
  {
    id: 'hukum-tata-3',
    track: 'ketatanegaraan',
    chapterNumber: 3,
    title: 'Hierarki Peraturan Perundang-undangan (UUD hingga Perda)',
    readMinutes: 5,
    summary:
      'Memahami 7 tingkatan struktur hukum resmi di Indonesia menurut Pasal 7 ayat (1) UU No. 12 Tahun 2011 dari yang tertinggi sampai terbawah.',
    audioSrc: '/audio/materi/hukum-tata-3.mp3',
    paragraphs: [
      'Struktur peraturan hukum di Indonesia tersusun seperti piramida dari aturan paling tinggi (konstitusi) hingga aturan paling teknis di daerah. Urutan resminya ditetapkan dalam Pasal 7 ayat (1) UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan.',
      'Tiga tingkatan teratas adalah: (1) UUD Negara Republik Indonesia Tahun 1945 sebagai hukum dasar tertinggi, (2) Ketetapan Majelis Permusyawaratan Rakyat (TAP MPR), dan (3) Undang-Undang (UU) atau Peraturan Pemerintah Pengganti Undang-Undang (Perppu) dalam hal ihwal kegentingan memaksa.',
      'Empat tingkatan di bawahnya adalah aturan pelaksana dan daerah: (4) Peraturan Pemerintah (PP) untuk menjalankan UU, (5) Peraturan Presiden (Perpres), (6) Peraturan Daerah Provinsi (Perda Provinsi) oleh DPRD Provinsi & Gubernur, dan (7) Peraturan Daerah Kabupaten/Kota (Perda Kab/Kota) oleh DPRD Kab/Kota & Bupati/Wali Kota.',
    ],
    keyPoints: [
      '1. UUD NRI Tahun 1945 (Hukum Dasar Tertinggi) → 2. Ketetapan MPR → 3. UU / Perppu.',
      '4. Peraturan Pemerintah (PP) → 5. Peraturan Presiden (Perpres).',
      '6. Perda Provinsi → 7. Perda Kabupaten/Kota (tingkatan daerah paling bawah).',
    ],
    exampleTitle: 'Hubungan Aturan Atas dan Bawah',
    exampleText:
      'UUD 1945 menjamin hak pendidikan → dijabarkan oleh UU Sisdiknas → diatur teknisnya lewat PP & Perpres → lalu disesuaikan kebutuhan lokal oleh Perda Provinsi dan Perda Kabupaten/Kota.',
    visualDiagram: 'hierarki-hukum',
  },
  {
    id: 'hukum-tata-4',
    track: 'ketatanegaraan',
    chapterNumber: 4,
    title: 'Asas Hierarki Hukum & Uji Materi (Judicial Review)',
    readMinutes: 4,
    summary:
      'Memahami asas Lex Superior Derogat Legi Inferiori serta peran Mahkamah Konstitusi dan Mahkamah Agung saat terjadi pertentangan aturan.',
    audioSrc: '/audio/materi/hukum-tata-4.mp3',
    paragraphs: [
      'Konsekuensi langsung dari piramida hierarki hukum adalah asas "Lex Superior Derogat Legi Inferiori", yang berarti peraturan yang lebih tinggi mengesampingkan peraturan yang lebih rendah. Sebuah Perda atau Perpres tidak boleh bertentangan dengan Undang-Undang maupun UUD 1945.',
      'Selain itu dikenal pula dua asas penyelesaian konflik aturan yang setingkat: "Lex Specialis Derogat Legi Generali" (aturan yang lebih khusus mengesampingkan aturan umum) dan "Lex Posterior Derogat Legi Priori" (aturan yang lebih baru mengesampingkan aturan lama).',
      'Apabila masyarakat menemukan peraturan yang bertentangan dengan hukum di atasnya, warga dapat mengajukan Uji Materi (Judicial Review): pengujian Undang-Undang terhadap UUD 1945 diajukan ke Mahkamah Konstitusi (MK), sedangkan pengujian aturan di bawah UU (PP, Perpres, Perda) terhadap UU diajukan ke Mahkamah Agung (MA).',
    ],
    keyPoints: [
      'Lex Superior: aturan lebih tinggi mengalahkan aturan lebih rendah.',
      'Mahkamah Konstitusi (MK): menguji Undang-Undang terhadap UUD 1945.',
      'Mahkamah Agung (MA): menguji PP, Perpres, dan Perda terhadap Undang-Undang.',
    ],
    exampleTitle: 'Contoh Uji Materi',
    exampleText:
      'Jika sebuah Perda Kabupaten memuat pungutan yang bertentangan dengan Undang-Undang di atasnya, warga dapat mengajukan uji materi ke Mahkamah Agung agar pasal Perda tersebut dibatalkan.',
    visualDiagram: 'hierarki-hukum',
  },
];
