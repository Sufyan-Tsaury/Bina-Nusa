export interface DigitalMateriQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DigitalMateriTable {
  headers: string[];
  rows: string[][];
}

export interface DigitalMateriCallout {
  title: string;
  intro?: string;
  points: {
    label?: string;
    text: string;
  }[];
}

export interface DigitalMateriStep {
  title: string;
  description: string;
}

export interface DigitalMateriStepGroup {
  title: string;
  steps: DigitalMateriStep[];
}

export interface DigitalMateriCaseStudy {
  title: string;
  situation: string;
  analysisLabel: string;
  points: {
    label: string;
    text: string;
  }[];
}

export interface DigitalMateriChecklist {
  title: string;
  intro: string;
  items: string[];
}

export interface DigitalMateriSection {
  heading: string;
  paragraphs?: string[];
  bullets?: {
    label?: string;
    text: string;
  }[];
  callout?: DigitalMateriCallout;
  table?: DigitalMateriTable;
  stepsIntro?: string;
  numberedSteps?: DigitalMateriStep[];
  stepGroups?: DigitalMateriStepGroup[];
  secondaryCallout?: DigitalMateriCallout;
  caseStudy?: DigitalMateriCaseStudy;
  checklist?: DigitalMateriChecklist;
}

export interface DigitalMateriChapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  readMinutes: number;
  xpReward: number;
  labRoute: string;
  labLabel: string;
  learningObjectives: string[];
  sections: DigitalMateriSection[];
  quizzes: DigitalMateriQuiz[];
}

export const LITERASI_DIGITAL_MATERI: DigitalMateriChapter[] = [
  {
    id: 'dig-01',
    number: 1,
    title: 'Empat Pilar Literasi Digital',
    subtitle: 'Fondasi kecakapan, keamanan, etika, dan budaya di ruang daring.',
    readMinutes: 5,
    xpReward: 30,
    labRoute: '/ruang/literasi-digital/simulasi?tab=hoaks',
    labLabel: 'Coba Simulasi Detektif Hoaks',
    learningObjectives: [
      'Memahami makna literasi digital secara utuh, melampaui sekadar mahir mengoperasikan gawai.',
      'Mengidentifikasi empat pilar utama literasi digital di Indonesia (Cakap, Aman, Budaya, Etika).',
      'Menerapkan keempat pilar secara bersamaan saat beraktivitas, belajar, dan berinteraksi di internet.',
    ],
    sections: [
      {
        heading: 'Mengapa Literasi Digital Penting?',
        paragraphs: [
          'Literasi digital bukan sekadar kemampuan mengoperasikan gawai, membuka media sosial, atau berselancar di internet. Ini adalah kecakapan memahami, mengevaluasi, memanfaatkan, serta menyebarkan informasi secara bijak, aman, dan bertanggung jawab.',
          'Di Indonesia, kerangka literasi digital dibangun di atas empat pilar utama yang saling melengkapi agar pengguna internet tidak hanya aktif secara teknis, tetapi juga aman dari kejahatan siber dan beretika saat berinteraksi. Kerangka ini dikenal luas dalam program Gerakan Nasional Literasi Digital (GNLD) Siberkreasi bersama Kementerian Komunikasi dan Digital (Komdigi) dengan akronim CABE: Cakap, Aman, Budaya, dan Etika.',
        ],
        callout: {
          title: 'Empat Pilar Utama Literasi Digital',
          intro: 'Keempat pilar ini menjadi fondasi wajib bagi pelajar, pekerja, kreator konten, maupun masyarakat umum di era digital:',
          points: [
            {
              label: 'Cakap Digital (Digital Skills)',
              text: 'Kemampuan mengetahui, memahami, dan menggunakan perangkat keras, perangkat lunak, serta sistem operasi digital dalam kehidupan sehari-hari.',
            },
            {
              label: 'Aman Digital (Digital Safety)',
              text: 'Kemampuan mengenali, mempolakan, menerapkan, menganalisis, dan meningkatkan kesadaran perlindungan data pribadi serta keamanan siber.',
            },
            {
              label: 'Budaya Digital (Digital Culture)',
              text: 'Kemampuan membaca, menguraikan, membiasakan, memeriksa, dan membangun wawasan kebangsaan, nilai Pancasila, serta kebinekaan di ruang digital.',
            },
            {
              label: 'Etika Digital (Digital Ethics)',
              text: 'Kemampuan menyadari, mencontohkan, menyesuaikan diri, merasionalkan, dan mengembangkan tata krama (netiket) saat berinteraksi dengan sesama pengguna.',
            },
          ],
        },
      },
      {
        heading: 'Rincian dan Contoh Penerapan Setiap Pilar',
        table: {
          headers: ['Pilar', 'Fokus Kemampuan', 'Contoh Praktik Nyata', 'Risiko Jika Diabaikan'],
          rows: [
            [
              'Cakap Digital (Digital Skills)',
              'Mengoperasikan gawai, aplikasi produktivitas, mesin pencari, dan transaksi digital.',
              'Membuat presentasi daring, memakai kata kunci pencarian yang akurat, membandingkan fitur dompet digital.',
              'Tertinggal dalam pekerjaan/belajar dan mudah bingung oleh fitur aplikasi baru.',
            ],
            [
              'Aman Digital (Digital Safety)',
              'Proteksi perangkat, kerahasiaan akun, privasi data pribadi, dan deteksi ancaman.',
              'Membuat sandi kuat, mengaktifkan autentikasi dua faktor (2FA), menolak membagikan kode OTP dan file .apk asing.',
              'Akun diretas, pencurian identitas, saldo terkuras oleh penipuan siber.',
            ],
            [
              'Budaya Digital (Digital Culture)',
              'Menjaga toleransi, menghormati keberagaman, dan melestarikan nilai positif di dunia maya.',
              'Menghindari penyebaran ujaran kebencian SARA, mempromosikan produk lokal atau konten budaya Indonesia.',
              'Polarisasi sosial, konflik di grup komunitas, terkikisnya toleransi dan identitas bangsa.',
            ],
            [
              'Etika Digital (Digital Ethics)',
              'Tata krama komunikasi, kejujuran informasi, hak cipta, dan menghormati privasi orang lain.',
              'Berkomentar santun, mencantumkan sumber gambar/tulisan, tidak menyebar foto teman tanpa izin.',
              'Cyberbullying, pelanggaran hak cipta, rusaknya reputasi dan jejak digital jangka panjang.',
            ],
          ],
        },
      },
      {
        heading: 'Bagaimana Keempat Pilar Saling Terhubung?',
        paragraphs: [
          "Dalam kehidupan nyata, satu tindakan di internet jarang hanya menyangkut satu pilar. Pengguna yang hanya 'cakap' secara teknis (misalnya jago mengedit video dan mengunggah ke media sosial) tetap bisa menimbulkan masalah jika mengabaikan etika, keamanan, atau budaya.",
        ],
        caseStudy: {
          title: "STUDI KASUS MINI: Pesan Viral 'Beasiswa Nasional' di Grup Kelas",
          situation: "Sebuah pesan berantai masuk ke grup WhatsApp kelas berisi tautan pendaftaran 'Beasiswa Rp 5 Juta untuk Semua Pelajar' lengkap dengan batas waktu 2 jam lagi dan instruksi mengisi NIK, nomor HP, serta foto KTP/Kartu Pelajar.",
          analysisLabel: 'Analisis & Langkah Tepat:',
          points: [
            {
              label: 'Cakap Digital',
              text: 'Mampu memeriksa alamat URL tautan tersebut (apakah benar berdomain resmi .go.id atau domain gratis yang mencurigakan) dan mencari info pembanding di mesin pencari.',
            },
            {
              label: 'Aman Digital',
              text: 'Menahan diri untuk tidak mengunggah NIK, data keluarga, atau kode OTP ke situs yang belum terverifikasi keasliannya.',
            },
            {
              label: 'Etika Digital',
              text: 'Tidak langsung meneruskan pesan (forward) ke grup lain sebelum kebenarannya dipastikan agar teman-teman tidak ikut menjadi korban.',
            },
            {
              label: 'Budaya Digital',
              text: 'Mengingatkan anggota grup dengan bahasa yang tenang, sopan, dan membangun—tanpa mempermalukan pengirim pertama.',
            },
          ],
        },
      },
      {
        heading: 'Checklist Evaluasi Diri (Self-Check)',
        checklist: {
          title: 'Checklist Evaluasi Diri (Self-Check)',
          intro: 'Beri tanda centang pada kebiasaan digital yang sudah rutin kamu terapkan:',
          items: [
            'Cakap: Saya bisa mengelola file di penyimpanan awan (cloud) dan membedakan hasil pencarian iklan vs organik.',
            'Aman: Akun email dan media sosial utama saya sudah dilindungi kata sandi unik dan autentikasi dua faktor (2FA).',
            'Aman: Saya selalu memeriksa ulang keaslian tautan dan pengirim sebelum mengunduh file atau mentransfer uang.',
            'Budaya: Saya menghargai perbedaan pendapat dan tidak menyebarkan konten yang memecah belah suku, agama, ras, atau antargolongan.',
            'Etika: Saya selalu meminta izin sebelum memotret/mengunggah wajah orang lain ke ruang publik dan mencantumkan sumber karya.',
            'Etika: Saya menerapkan jeda berpikir beberapa detik sebelum menuliskan komentar di kolom media sosial.',
          ],
        },
      },
    ],
    quizzes: [
      {
        question: 'Seorang siswa mahir mengedit video dan mengelola akun media sosial, tetapi sering mengambil lagu komersial tanpa izin serta menyindir teman dengan komentar kasar. Pilar literasi digital mana yang paling perlu ditingkatkan siswa tersebut?',
        options: [
          'Cakap Digital',
          'Etika Digital',
          'Kecepatan Koneksi Digital',
          'Keterampilan Perangkat Keras',
        ],
        correctIndex: 1,
        explanation: 'Etika Digital: Menghargai hak cipta dan menjaga tata krama komunikasi merupakan inti dari etika di ruang digital.',
      },
      {
        question: 'Mengaktifkan autentikasi dua faktor (2FA) dan menolak membagikan kode OTP termasuk penerapan pilar:',
        options: [
          'Budaya Digital',
          'Cakap Digital',
          'Aman Digital',
          'Etika Digital',
        ],
        correctIndex: 2,
        explanation: 'Aman Digital: Perlindungan akun dari akses ilegal melalui 2FA dan kerahasiaan OTP merupakan praktik utama keamanan digital.',
      },
      {
        question: 'Tindakan berikut yang paling mencerminkan Budaya Digital di ruang daring Indonesia adalah:',
        options: [
          'Membagikan berita heboh agar grup menjadi ramai',
          'Menjaga sikap toleransi saat berdiskusi dengan pengguna dari daerah dan latar belakang berbeda',
          'Memakai kata sandi yang sama di semua aplikasi agar mudah diingat',
          'Menghapus aplikasi perpesanan agar tidak terkena hoaks',
        ],
        correctIndex: 1,
        explanation: 'Toleransi dalam Diskusi: Budaya digital berfokus pada wawasan kebangsaan, nilai kebersamaan, dan menghormati keberagaman di internet.',
      },
    ],
  },
  {
    id: 'dig-02',
    number: 2,
    title: 'Deteksi Phishing dan Keamanan Akun',
    subtitle: 'Cara mengenali pesan jebakan, file .apk berbahaya, dan mengamankan akun.',
    readMinutes: 6,
    xpReward: 30,
    labRoute: '/ruang/literasi-digital/simulasi?tab=phishing',
    labLabel: 'Latihan Radar Phishing',
    learningObjectives: [
      'Memahami pengertian phishing dan taktik psikologis yang digunakan penipu digital.',
      'Mengenali ciri-ciri tautan palsu, rekayasa sosial, dan file .apk berbahaya di WhatsApp/SMS.',
      'Menerapkan langkah pengamanan akun berlapis serta prosedur darurat saat telanjur menjadi target.',
    ],
    sections: [
      {
        heading: 'Apa Itu Phishing?',
        paragraphs: [
          'Phishing adalah teknik penipuan digital di mana pelaku menyamar sebagai pihak resmi seperti bank, sekolah, layanan kurir, atau platform media sosial untuk mencuri data sensitif berupa kata sandi, PIN, atau kode OTP.',
          'Modus ini umumnya memanfaatkan rasa panik atau urgensi, misalnya ancaman pemblokiran akun dalam 24 jam, paket tertahan di gudang, atau iming-iming hadiah uang tunai. Saat korban panik, kemampuan berpikir kritis menurun sehingga korban cenderung langsung mengklik tautan atau memberikan informasi rahasia tanpa memeriksa pengirimnya.',
        ],
      },
      {
        heading: 'Ragam Modus Phishing yang Sering Terjadi',
        table: {
          headers: ['Jenis Modus', 'Media Penyebaran', 'Cara Kerja Pelaku', 'Target Pencurian'],
          rows: [
            [
              'Phishing Tautan (Link Palsu)',
              'SMS, Email, DM Medsos, Iklan Pencarian',
              'Mengirim tautan menuju situs tiruan yang tampilannya persis seperti halaman login bank, dompet digital, atau email.',
              'Username, kata sandi, PIN, dan kode OTP.',
            ],
            [
              'File .apk Berbahaya (Malware Android)',
              'WhatsApp / Telegram dari nomor tak dikenal',
              "Menyamarkan aplikasi perusak menjadi file bertuliskan 'Undangan Pernikahan.apk', 'Foto Paket.apk', 'Surat Tilang.apk', atau 'Tagihan PLN.apk'.",
              'Akses membaca SMS berisi OTP perbankan & kendali perangkat.',
            ],
            [
              'Typosquatting (Domain Mirip)',
              'Email resmi palsu & pesan berantai',
              "Menggunakan alamat web yang mirip aslinya dengan mengganti satu huruf, misalnya 'bca-layanan.xyz' atau 'g00gle-verify.com'.",
              'Data login dan informasi kartu debit/kredit.',
            ],
            [
              'Vishing & Smishing (Telepon / SMS)',
              'Panggilan suara atau SMS penipuan',
              'Penipu mengaku petugas bank/kurir dan memandu korban menekan menu tertentu atau membacakan kode OTP.',
              'Kode OTP sekali pakai & pengambilalihan akun.',
            ],
          ],
        },
        callout: {
          title: 'TANDA-TANDA PESAN JEBAKAN (RED FLAGS)',
          points: [
            {
              label: 'Menciptakan Rasa Panik / Terburu-buru',
              text: "Kalimat seperti 'Akun Anda akan diblokir permanen hari ini!' atau 'Klik dalam 10 menit untuk klaim hadiah.'",
            },
            {
              label: 'Lampiran Berekstensi .apk',
              text: 'Foto, dokumen undangan, atau resi kurir yang asli berekstensi .jpg, .png, atau .pdf—bukan .apk (paket aplikasi Android).',
            },
            {
              label: 'Alamat Situs Tidak Resmi',
              text: 'Cermati nama domain utama sebelum garis miring pertama. Bank/lembaga resmi tidak memakai domain gratis seperti .xyz, .top, .vip, atau blogspot.',
            },
            {
              label: 'Meminta Data Rahasia',
              text: 'Pihak resmi (bank, sekolah, WhatsApp, lokapasar) tidak pernah meminta kata sandi, PIN, atau kode OTP melalui chat maupun telepon.',
            },
            {
              label: 'Bahasa Kaku & Nomor Pribadi',
              text: "Pesan layanan korporat sering menggunakan sapaan umum ('Nasabah Yth') dari nomor HP biasa alih-alih akun centang terverifikasi.",
            },
          ],
        },
      },
      {
        heading: 'Cara Mengamankan Akun Berlapis',
        numberedSteps: [
          {
            title: 'Gunakan Kata Sandi Kuat dan Unik',
            description: 'Buat minimal 12 karakter dengan kombinasi huruf besar, kecil, angka, dan simbol—atau gunakan frasa panjang (passphrase) yang mudah diingat namun sulit ditebak. Jangan pakai tanggal lahir atau satu sandi untuk semua akun.',
          },
          {
            title: 'Aktifkan Autentikasi Dua Faktor (2FA)',
            description: 'Lapisan keamanan kedua memastikan peretas tidak bisa masuk meskipun mengetahui sandi kamu. Prioritaskan aplikasi autentikator (Google Authenticator / Authy) atau Passkey dibanding SMS OTP bila tersedia.',
          },
          {
            title: 'Aktifkan Verifikasi Dua Langkah di WhatsApp',
            description: 'Masuk ke Setelan > Akun > Verifikasi dua langkah dan buat PIN 6 digit plus email pemulihan untuk mencegah pembajakan nomor.',
          },
          {
            title: 'Kunci Rahasia OTP & Perbarui Aplikasi',
            description: 'Anggap kode OTP seperti kunci brankas pribadi. Unduh aplikasi hanya dari toko resmi (Google Play Store atau Apple App Store) dan selalu perbarui sistem operasi secara berkala.',
          },
        ],
      },
      {
        heading: 'Langkah Darurat Jika Telanjur Mengklik / Memasang File .apk',
        caseStudy: {
          title: "STUDI KASUS MINI: Telanjur Mengklik dan Menginstal 'Resi_Paket.apk' dari WhatsApp",
          situation: "Saat sedang menunggu paket belanja daring, seorang pengguna tanpa sadar mengunduh dan menekan 'Install' pada file 'Resi_Paket.apk' yang dikirim nomor tidak dikenal.",
          analysisLabel: 'Analisis & Langkah Tepat:',
          points: [
            {
              label: 'Langkah 1 — Putuskan Koneksi Segera',
              text: 'Aktifkan Mode Pesawat (matikan data seluler dan Wi-Fi) agar aplikasi jahat berhenti mengirim data SMS/OTP ke server pelaku.',
            },
            {
              label: 'Langkah 2 — Hapus Aplikasi Mencurigakan',
              text: 'Buka Pengaturan > Aplikasi, cari aplikasi tanpa nama/ikon aneh atau yang baru terpasang, lalu tekan Hapus Instalan (Uninstall). Jika tidak bisa dihapus, cabut hak aksesibilitas/admin perangkat atau lakukan Reset Pabrik (Factory Reset) setelah membackup foto penting.',
            },
            {
              label: 'Langkah 3 — Amankan Rekening & Sandi dari HP Lain',
              text: 'Gunakan perangkat lain yang bersih untuk mengganti kata sandi email utama, media sosial, dan mobile banking. Segera hubungi call center resmi bank untuk pemblokiran sementara bila ada akses mencurigakan.',
            },
            {
              label: 'Langkah 4 — Laporkan ke Kanal Resmi',
              text: 'Laporkan rekening penipu melalui cekrekening.id dan laporkan tautan/konten penipuan ke aduankonten.id (Komdigi) serta lapor kepolisian bila terjadi kerugian finansial.',
            },
          ],
        },
      },
    ],
    quizzes: [
      {
        question: "Sebuah nomor tidak dikenal di WhatsApp mengirim file bernama 'Foto_Resi_Pengiriman.apk' dan meminta Anda membukanya. Apa tindakan paling tepat?",
        options: [
          'Membuka file sebentar untuk melihat apakah paket sudah tiba',
          'Meneruskan file ke grup keluarga untuk menanyakan keasliannya',
          'Mengabaikan, tidak mengunduh/memasang file tersebut, serta memblokir nomor pengirim',
          'Mematikan layar HP lalu membukanya lewat laptop',
        ],
        correctIndex: 2,
        explanation: 'Abaikan & Blokir: Dokumen foto/resi tidak pernah berekstensi .apk; file .apk dari pengirim asing berpotensi besar berisi malware pencuri SMS OTP.',
      },
      {
        question: 'Dari alamat tautan berikut, manakah yang paling patut dicurigai sebagai situs phishing?',
        options: [
          'https://www.komdigi.go.id',
          'https://layanan-verifikasi-bank-gratis.xyz/login',
          'https://cekrekening.id',
          'https://accounts.google.com',
        ],
        correctIndex: 1,
        explanation: 'Domain Mencurigakan: Penggunaan domain generik murah (.xyz) yang meniru layanan resmi perbankan merupakan ciri khas tautan phishing.',
      },
      {
        question: 'Mengapa mengaktifkan Autentikasi Dua Faktor (2FA) sangat penting untuk keamanan akun?',
        options: [
          'Agar kuota internet menjadi lebih hemat',
          'Agar aplikasi bisa terbuka lebih cepat tanpa sandi',
          'Agar akun tetap terlindungi lapisan verifikasi kedua meskipun kata sandi bocor',
          'Agar pesan spam otomatis terhapus selamanya',
        ],
        correctIndex: 2,
        explanation: 'Perlindungan Berlapis: 2FA mewajibkan bukti tambahan (kode autentikator/PIN/passkey) selain kata sandi sebelum akses login diberikan.',
      },
    ],
  },
  {
    id: 'dig-03',
    number: 3,
    title: 'Verifikasi Informasi dan Anti-Hoaks',
    subtitle: 'Metode praktis menyaring berita palsu, klaim kesehatan, dan foto daur ulang.',
    readMinutes: 6,
    xpReward: 30,
    labRoute: '/ruang/literasi-digital/simulasi?tab=hoaks',
    labLabel: 'Cek Fakta di Simulasi',
    learningObjectives: [
      'Memahami karakteristik pesan hoaks dan alasan emosi menjadi pemicu utama penyebaran berita palsu.',
      'Membedakan ragam gangguan informasi (misinformasi, disinformasi, malinformasi, foto daur ulang).',
      'Menguasai checklist verifikasi cepat, metode SIFT, pelacakan foto, dan kanal cek fakta resmi di Indonesia.',
    ],
    sections: [
      {
        heading: 'Saring Sebelum Sharing',
        paragraphs: [
          'Informasi palsu atau hoaks sering dirancang dengan judul provokatif, huruf kapital berlebihan, dan tanda seru berulang untuk memancing emosi. Tujuannya agar pembaca langsung menekan tombol bagikan tanpa membaca isi berita secara utuh.',
          "Selalu terapkan jeda verifikasi sebelum meneruskan pesan ke grup keluarga atau kelas, terutama jika informasi tersebut berkaitan dengan kesehatan, bencana alam, kebijakan sekolah, atau isu kriminal. Ingat: pesan yang sudah dipercaya oleh anggota grup sering kali dianggap 'pasti benar' hanya karena dikirim oleh orang yang mereka kenal.",
        ],
        callout: {
          title: 'CHECKLIST VERIFIKASI CEPAT (30 DETIK SEBELUM MEMBAGIKAN)',
          points: [
            {
              label: 'Cek Emosi & Judul',
              text: "Apakah judulnya terlalu bombastis, memicu panik/marah, atau diakhiri kalimat 'Sebarkan segera!'?",
            },
            {
              label: 'Baca Sampai Tuntas',
              text: 'Banyak berita bohong menyisipkan judul menakutkan padahal isi beritanya tidak sesuai atau sekadar opini.',
            },
            {
              label: 'Periksa Sumber & Domain',
              text: 'Apakah jelas siapa penulis dan media yang menerbitkan? Waspadai situs tak dikenal yang tidak mencantumkan alamat redaksi.',
            },
            {
              label: 'Cek Tanggal & Lokasi',
              text: 'Pastikan peristiwa benar-benar terjadi saat ini, bukan berita beberapa tahun lalu yang diunggah ulang seolah-olah baru.',
            },
            {
              label: 'Bandingkan dengan Media Kredibel',
              text: 'Cari kata kunci inti berita di mesin pencari; bila peristiwa besar benar terjadi, media arus utama atau instansi resmi pasti memberitakannya.',
            },
          ],
        },
      },
      {
        heading: 'Mengenal Jenis-Jenis Gangguan Informasi',
        table: {
          headers: ['Istilah', 'Niat Pembuat', 'Contoh Umum'],
          rows: [
            [
              'Misinformasi',
              'Tidak sengaja salah (keliru paham)',
              'Seseorang meneruskan pesan jadwal libur sekolah yang salah karena mengira pengumuman tahun lalu masih berlaku.',
            ],
            [
              'Disinformasi',
              'Sengaja menipu / memanipulasi',
              'Membuat video editan atau artikel palsu tentang obat ajaib penyembuh semua penyakit untuk mengeruk keuntungan.',
            ],
            [
              'Malinformasi',
              'Fakta asli, dipakai untuk merugikan',
              'Menyebarkan alamat rumah pribadi, nilai rapor, atau tangkapan layar chat privat seseorang tanpa izin untuk mempermalukannya.',
            ],
            [
              'Foto / Video Daur Ulang',
              'Konteks palsu (False Context)',
              'Mengambil foto banjir atau gempa tahun 2018 dari luar negeri, lalu memberi keterangan seolah-olah terjadi hari ini di kota setempat.',
            ],
            [
              'Konten AI / Deepfake',
              'Manipulasi visual atau suara',
              'Video tiruan wajah/suara tokoh publik yang mempromosikan investasi atau pengobatan tertentu padahal aslinya rekayasa AI.',
            ],
          ],
        },
      },
      {
        heading: 'Metode Praktis: Teknik SIFT & Verifikasi Foto/Kesehatan',
        stepsIntro: 'Untuk informasi yang meragukan, terapkan langkah sistematis SIFT:',
        numberedSteps: [
          {
            title: 'Stop (Berhenti)',
            description: 'Jangan langsung bereaksi atau menekan tombol forward. Tahan 10 detik.',
          },
          {
            title: 'Investigate the Source (Periksa Sumber)',
            description: 'Cari tahu siapa pembuat klaim dan apakah mereka kompeten di bidang tersebut (misalnya klaim obat harus dari Kemenkes, BPOM, atau dokter kredibel—bukan akun anonim).',
          },
          {
            title: 'Find Better Coverage (Cari Liputan Pembanding)',
            description: 'Bandingkan klaim dengan pemberitaan beberapa media terpercaya atau rilis pers resmi.',
          },
          {
            title: 'Trace Claims (Lacak Konteks Asli)',
            description: 'Untuk foto/tangkapan layar yang mencurigakan, lakukan pencarian gambar terbalik (Reverse Image Search) menggunakan Google Lens untuk menemukan kapan dan di mana foto itu pertama kali terbit.',
          },
        ],
        secondaryCallout: {
          title: 'Kanal Resmi Cek Fakta di Indonesia',
          points: [
            {
              label: 'CekFakta (cekfakta.com)',
              text: 'Proyek kolaboratif pengecekan fakta yang diinisiasi oleh Mafindo (Masyarakat Antifitnah Indonesia), AJI (Aliansi Jurnalis Independen), dan AMSI (Asosiasi Media Siber Indonesia).',
            },
            {
              label: 'TurnBackHoax (turnbackhoax.id)',
              text: 'Basis data klarifikasi dan pelaporan hoaks yang dikelola oleh komunitas Mafindo.',
            },
            {
              label: 'Sumber Otoritas Resmi',
              text: 'Cek informasi bencana langsung ke BMKG/BNPB, klaim obat dan makanan ke BPOM/Kemenkes, serta klarifikasi isu digital ke Komdigi.',
            },
          ],
        },
        caseStudy: {
          title: "STUDI KASUS MINI: Pesan Berantai 'Minum Air Garam Panas Sembuhkan Penyakit Parah dalam 24 Jam!'",
          situation: "Di grup WhatsApp keluarga beredar pesan bertuliskan huruf kapital 'PENTING!! RESEP DOKTER LUAR NEGERI: Minum air garam + lemon mendidih terbukti 100% menyembuhkan penyakit kronis, sebarkan agar banyak nyawa tertolong!' tanpa menyebut nama jurnal atau rumah sakit jelas.",
          analysisLabel: 'Analisis & Langkah Tepat:',
          points: [
            {
              label: 'Ciri Hoaks Kesehatan',
              text: "Menggunakan klaim absolut ('100% sembuh'), merujuk 'dokter luar negeri' secara anonim, memakai huruf kapital + tanda seru berulang, dan memaksa pembaca menyebarkan.",
            },
            {
              label: 'Langkah Verifikasi',
              text: "Ketik kata kunci 'air garam lemon sembuhkan penyakit cek fakta' di mesin pencari atau periksa langsung di cekfakta.com dan situs resmi Kemenkes.",
            },
            {
              label: 'Sikap Bijak di Grup',
              text: 'Bila terbukti keliru, sampaikan klarifikasi dengan santun tanpa menyalahkan anggota keluarga yang telanjur meneruskan pesan.',
            },
          ],
        },
      },
    ],
    quizzes: [
      {
        question: 'Seseorang menyebarkan foto banjir lama tahun 2019 dan menulis keterangan bahwa banjir tersebut baru saja terjadi pagi ini di kota Anda. Jenis gangguan informasi ini disebut:',
        options: [
          'Konteks palsu (foto daur ulang)',
          'Peretasan akun',
          'Lisensi Creative Commons',
          'Sandi lemah',
        ],
        correctIndex: 0,
        explanation: 'Foto Daur Ulang / False Context: Gambar aslinya mungkin nyata, tetapi ditempelkan pada waktu atau lokasi yang salah sehingga menyesatkan pembaca.',
      },
      {
        question: 'Alat paling efektif untuk mengecek asal-usul pertama kali sebuah foto atau tangkapan layar yang viral di media sosial adalah:',
        options: [
          'Mengubah ukuran font di ponsel',
          'Reverse Image Search (misalnya melalui Google Lens)',
          'Mengunggah ulang foto tersebut ke story pribadi',
          'Menghapus riwayat browser',
        ],
        correctIndex: 1,
        explanation: 'Reverse Image Search: Pencarian gambar terbalik membantu melacak sumber, tanggal terbit asli, serta konteks sesungguhnya dari foto tersebut.',
      },
      {
        question: "Arti huruf 'S' pada metode verifikasi informasi SIFT adalah:",
        options: [
          'Share (Bagikan secepatnya)',
          'Screenshot (Simpan sebagai bukti viral)',
          'Stop (Berhenti sejenak sebelum percaya atau menyebarkan)',
          'Search (Cari komentar paling lucu)',
        ],
        correctIndex: 2,
        explanation: 'Stop: Memberi jeda emosi sebelum membaca lebih lanjut atau menekan tombol share adalah benteng pertama melawan hoaks.',
      },
    ],
  },
  {
    id: 'dig-04',
    number: 4,
    title: 'Jejak Digital dan Etika Berinternet',
    subtitle: 'Menjaga reputasi jangka panjang dan menerapkan netiket di ruang publik.',
    readMinutes: 5,
    xpReward: 30,
    labRoute: '/ruang/literasi-digital/simulasi?tab=hoaks',
    labLabel: 'Latihan Misi Netiket',
    learningObjectives: [
      'Memahami pengertian jejak digital serta perbedaan jejak digital aktif dan pasif.',
      'Menyadari dampak jangka panjang unggahan daring terhadap reputasi, karier, dan keamanan pribadi.',
      'Menerapkan prinsip netiket (etika berinternet) dalam berkomunikasi dan berdiskusi di ruang publik.',
    ],
    sections: [
      {
        heading: 'Apa Itu Jejak Digital?',
        paragraphs: [
          'Setiap komentar, unggahan, foto, riwayat pencarian, dan interaksi yang kita lakukan di internet meninggalkan rekam jejak. Kumpulan rekam jejak inilah yang disebut jejak digital (digital footprint).',
          'Prinsip utamanya adalah permanensi digital: sesuatu yang diunggah ke internet sangat sulit dihapus sepenuhnya. Meskipun postingan asli sudah kamu hapus lima menit kemudian, orang lain mungkin sudah mengambil tangkapan layar (screenshot), menyimpannya, atau mesin pencari telah mengindeksnya. Oleh karena itu, apa yang kamu bagikan hari ini bisa dilihat kembali oleh pihak kampus, pemberi beasiswa, atau tim rekrutmen kerja bertahun-tahun mendatang.',
        ],
      },
      {
        heading: 'Perbandingan Jejak Digital Aktif vs Pasif',
        table: {
          headers: ['Jenis Jejak Digital', 'Cara Terbentuk', 'Contoh Sehari-hari'],
          rows: [
            [
              'Jejak Digital Aktif',
              'Ditinggalkan secara sadar dan sengaja oleh pengguna saat membagikan atau mengirim sesuatu.',
              'Status/unggahan media sosial, komentar publik, email terkirim, ulasan toko daring, formulir pendaftaran.',
            ],
            [
              'Jejak Digital Pasif',
              'Terekam otomatis oleh situs web, aplikasi, atau perangkat tanpa interaksi pengetikan langsung.',
              'Alamat IP, cookie pelacak iklan, riwayat pencarian, waktu/durasi menonton video, dan riwayat lokasi GPS.',
            ],
          ],
        },
      },
      {
        heading: 'Waspadai Oversharing di Media Sosial',
        paragraphs: [
          'Oversharing adalah kebiasaan membagikan informasi pribadi secara berlebihan di ruang publik. Beberapa jenis data yang sebaiknya TIDAK pernah diunggah secara terbuka meliputi:',
        ],
        bullets: [
          {
            label: 'Dokumen Identitas & Keuangan',
            text: 'Foto KTP, SIM, Kartu Pelajar, nomor rekening, kode QR tiket pesawat/konser, dan kartu debit/kredit.',
          },
          {
            label: 'Lokasi Real-Time & Rutinitas Harian',
            text: 'Mengumumkan rumah sedang kosong saat liburan atau menandai lokasi tepat tempat tinggal/sekolah setiap saat.',
          },
          {
            label: 'Konflik Pribadi & Informasi Sensitif Orang Lain',
            text: 'Curhatan yang menyerang pihak tertentu atau mengunggah foto/data orang lain tanpa persetujuan (consent).',
          },
        ],
        callout: {
          title: 'PRINSIP NETIKET (ETIKA BERINTERNET) DI RUANG PUBLIK',
          points: [
            {
              label: 'Ingat Ada Manusia di Balik Layar',
              text: "Sebelum menekan 'Kirim', tanyakan pada diri sendiri: apakah saya berani mengatakan kalimat ini langsung di depan wajah orang tersebut?",
            },
            {
              label: 'Kritik Gagasannya, Bukan Orangnya',
              text: 'Berbeda pendapat sangat wajar dalam diskusi daring. Fokuslah pada argumen atau data, hindari hinaan fisik, kata kasar, maupun serangan pribadi.',
            },
            {
              label: 'Hindari Cyberbullying & Ujaran Kebencian',
              text: 'Ikut menertawakan, mengejek, atau menyebarkan aib seseorang di kolom komentar termasuk tindakan perundungan digital yang menyakiti korban.',
            },
            {
              label: 'Gunakan Bahasa & Waktu yang Tepat',
              text: 'Jangan mengetik seluruh pesan dengan HURUF KAPITAL (terkesan berteriak). Saat menghubungi guru/dosen/rekan kerja, sapa dengan sopan dan perhatikan jam istirahat.',
            },
            {
              label: 'Hormati Privasi Bersama',
              text: 'Selalu minta izin sebelum menandai (tag) atau memposting foto/video yang menampilkan wajah teman atau keluarga.',
            },
          ],
        },
      },
      {
        heading: 'Langkah Merawat Reputasi Digital (Digital Hygiene)',
        caseStudy: {
          title: 'STUDI KASUS MINI: Persiapan Seleksi Beasiswa & Magang Pertama',
          situation: 'Raka akan mendaftar program magang perusahaan teknologi. Sebelum mengirim CV, ia menyadari akun media sosialnya bersifat publik dan masih menyimpan komentar emosional dari beberapa tahun lalu.',
          analysisLabel: 'Analisis & Langkah Tepat:',
          points: [
            {
              label: '1. Audit Nama Sendiri',
              text: 'Cari nama lengkap sendiri di mesin pencari untuk mengetahui informasi apa saja yang muncul ke publik tentang diri kita.',
            },
            {
              label: '2. Atur Privasi & Bersihkan Arsip',
              text: 'Tinjau ulang pengaturan privasi akun, arsipkan atau hapus unggahan lama yang kurang pantas, dan nonaktifkan tag otomatis dari orang lain.',
            },
            {
              label: '3. Bangun Jejak Digital Positif',
              text: 'Mulailah mengisi ruang publik dengan portofolio karya, catatan belajar, partisipasi kegiatan positif, serta diskusi yang santun dan konstruktif.',
            },
          ],
        },
      },
    ],
    quizzes: [
      {
        question: 'Manakah di bawah ini yang merupakan contoh jejak digital PASIF?',
        options: [
          'Mengunggah foto wisuda ke Instagram',
          'Menuliskan ulasan bintang lima di toko daring',
          'Riwayat lokasi dan data cookie iklan yang tercatat otomatis saat membuka situs web',
          'Membalas pesan di kolom komentar berita',
        ],
        correctIndex: 2,
        explanation: 'Cookie & Lokasi Otomatis: Jejak digital pasif direkam oleh sistem secara otomatis tanpa kita sengaja mengetik atau memposting sesuatu.',
      },
      {
        question: 'Mengapa kita sebaiknya tidak mengunggah foto boarding pass pesawat yang jelas memperlihatkan barcode ke media sosial?',
        options: [
          'Karena warnanya tidak estetik',
          'Karena barcode menyimpan data pribadi/kode pemesanan yang bisa disalahgunakan pihak tak bertanggung jawab',
          'Karena dilarang menggunakan kamera di bandara',
          'Karena akan menghabiskan penyimpanan cloud',
        ],
        correctIndex: 1,
        explanation: 'Data Pribadi pada Barcode: Kode QR/barcode pada tiket maupun kartu identitas dapat dipindai ulang untuk mengakses data sensitif atau mengubah pesanan.',
      },
      {
        question: 'Sikap paling tepat saat menemukan komentar yang berbeda pendapat dengan kita di forum publik adalah:',
        options: [
          'Membalas dengan huruf kapital dan sindiran pribadi',
          'Menanggapi argumennya secara santun berdasarkan fakta tanpa menyerang pribadi',
          'Menyebarkan foto profilnya ke grup lain untuk diejek ramai-ramai',
          'Membuat akun palsu untuk melaporkannya terus-menerus',
        ],
        correctIndex: 1,
        explanation: 'Diskusi Santun Berbasis Fakta: Netiket menekankan menghormati manusia di balik layar serta fokus mengkritik gagasan, bukan merendahkan orangnya.',
      },
    ],
  },
  {
    id: 'dig-05',
    number: 5,
    title: 'Hak Cipta, Lisensi, dan Anti-Plagiarisme',
    subtitle: 'Menggunakan foto, musik, dan karya tulis orang lain secara legal dan etis.',
    readMinutes: 5,
    xpReward: 30,
    labRoute: '/ruang/literasi-digital/simulasi?tab=hoaks',
    labLabel: 'Coba Misi Lisensi',
    learningObjectives: [
      'Memahami bahwa setiap karya kreatif di internet dilindungi hak cipta secara otomatis.',
      'Membedakan lisensi All Rights Reserved, Public Domain (CC0), dan varian Creative Commons (CC).',
      'Menerapkan cara atribusi yang benar serta teknik parafrase untuk menghindari plagiarisme.',
    ],
    sections: [
      {
        heading: 'Menghargai Karya di Era Digital',
        paragraphs: [
          'Tidak semua gambar, musik, atau artikel yang mudah ditemukan di mesin pencari bebas dipakai begitu saja. Setiap karya kreatif secara otomatis dilindungi hak cipta oleh pembuatnya sejak pertama kali diwujudkan—meskipun tidak tercantum simbol © di halaman tersebut.',
          'Mengambil gambar ber-watermark tanpa membeli lisensi, menggunakan lagu komersial tanpa izin untuk video publik, atau menyalin utuh artikel blog (copy-paste) tanpa mencantumkan sumber merupakan pelanggaran etika dan hak cipta. Selain melanggar integritas akademik atau profesional, pelanggaran hak cipta dapat memicu penghapusan konten (copyright takedown) hingga konsekuensi hukum.',
        ],
        callout: {
          title: 'MENGENAL JENIS LISENSI UMUM',
          points: [
            {
              label: 'All Rights Reserved',
              text: 'Semua hak dilindungi. Tidak boleh dipakai ulang tanpa izin tertulis atau membeli lisensi dari pemilik hak cipta.',
            },
            {
              label: 'Public Domain / CC0',
              text: 'Karya bebas digunakan, diubah, dan dibagikan untuk tujuan apa pun (pribadi maupun komersial) tanpa wajib meminta izin, meskipun mencantumkan kredit tetap dihargai.',
            },
            {
              label: 'Creative Commons (CC)',
              text: 'Lisensi terbuka dari kreator yang mengizinkan penggunaan ulang secara legal dengan syarat tertentu (seperti wajib menyebut nama pencipta atau melarang penggunaan komersial).',
            },
            {
              label: 'Royalty-Free (Bebas Royalti)',
              text: "Berbeda dengan 'gratis selamanya'. Artinya pengguna cukup membayar sekali (atau sesuai syarat langganan) tanpa membayar royalti berulang kali setiap kali karya ditayangkan.",
            },
          ],
        },
      },
      {
        heading: 'Panduan Membaca Kode Lisensi Creative Commons (CC)',
        table: {
          headers: ['Kode Lisensi', 'Arti Syarat Utama', 'Boleh Diedit?', 'Boleh Komersial?', 'Wajib Kredit?'],
          rows: [
            ['CC BY', 'Atribusi saja (Attribution).', 'Ya', 'Ya', 'Ya'],
            ['CC BY-SA', 'Atribusi + Berbagi Serupa (ShareAlike: karya turunan wajib pakai lisensi sama).', 'Ya', 'Ya', 'Ya'],
            ['CC BY-NC', 'Atribusi + Non-Komersial (bukan untuk mencari untung/jualan).', 'Ya', 'Tidak', 'Ya'],
            ['CC BY-ND', 'Atribusi + Tanpa Turunan (NoDerivatives: harus dipakai utuh).', 'Tidak', 'Ya', 'Ya'],
            ['CC0', 'Dedikasi Domain Publik (bebas tanpa syarat).', 'Ya', 'Ya', 'Tidak (dianjurkan)'],
          ],
        },
      },
      {
        heading: 'Anti-Plagiarisme & Format Atribusi Praktis (TASL)',
        paragraphs: [
          'Plagiarisme adalah tindakan mengakui tulisan, ide, desain, kode program, atau data milik orang lain sebagai karya sendiri tanpa memberikan pengakuan yang layak. Hati-hati: menyalin paragraf lalu hanya mengganti beberapa kata dengan sinonim (parafrase dangkal) tanpa sumber tetap tergolong plagiarisme!',
        ],
        numberedSteps: [
          {
            title: 'Kutip Langsung dengan Benar',
            description: 'Gunakan tanda kutip ("...") untuk kalimat asli yang dikutip persis dan cantumkan nama penulis serta tahun/tautannya.',
          },
          {
            title: 'Parafrase yang Sah',
            description: 'Baca dan pahami maknanya, tutup sumber asli, tulis ulang dengan struktur kalimat dan gaya bahasamu sendiri, lalu tetap cantumkan sumber rujukan.',
          },
          {
            title: 'Atribusi Gambar/Aset (Aturan TASL)',
            description: 'Saat memakai karya berlisensi CC, tuliskan empat elemen: Title (judul karya), Author (nama kreator), Source (tautan sumber asli), dan License (jenis lisensi, mis. CC BY 4.0).',
          },
        ],
        secondaryCallout: {
          title: 'Contoh Sumber Aset Legal untuk Tugas & Konten',
          points: [
            {
              label: 'Foto & Video Stok Gratis',
              text: 'Unsplash, Pexels, Pixabay, dan Wikimedia Commons (selalu periksa halaman syarat lisensi tiap aset).',
            },
            {
              label: 'Musik & Efek Suara Aman Kreator',
              text: 'YouTube Audio Library dan Free Music Archive (perhatikan filter CC BY / tanpa atribusi).',
            },
            {
              label: 'Ikon & Huruf (Font)',
              text: 'Google Fonts, Material Symbols, atau Lucide Icons.',
            },
          ],
        },
        caseStudy: {
          title: 'STUDI KASUS MINI: Membuat Presentasi & Video Tugas Sekolah',
          situation: 'Dina sedang menyiapkan presentasi publik untuk lomba poster lingkungan dan ingin memasukkan foto hutan dari mesin pencari serta musik latar lagu pop terkenal.',
          analysisLabel: 'Analisis & Langkah Tepat:',
          points: [
            {
              label: 'Risiko Jika Asal Ambil',
              text: 'Foto dari pencarian acak berisiko berlisensi All Rights Reserved (bahkan ber-watermark), dan lagu pop komersial bisa membuat video presentasi terkena klaim hak cipta atau didiskualifikasi.',
            },
            {
              label: 'Solusi Legal & Etis',
              text: 'Unduh foto berlisensi CC BY atau domain publik dari Wikimedia Commons / Pexels lalu cantumkan kredit nama fotografer + tautan sumber. Untuk musik latar, pilih trek bebas klaim dari YouTube Audio Library sesuai ketentuan atribusi.',
            },
          ],
        },
      },
    ],
    quizzes: [
      {
        question: "Sebuah foto di blog mencantumkan label lisensi 'CC BY-NC'. Artinya foto tersebut:",
        options: [
          'Bebas dipakai untuk poster iklan produk jualan tanpa mencantumkan nama pemilik',
          'Boleh digunakan dan dimodifikasi untuk kebutuhan non-komersial asalkan mencantumkan kredit pencipta',
          'Sama sekali dilarang diunduh walaupun untuk tugas sekolah',
          'Merupakan karya tanpa pemilik (All Rights Reserved)',
        ],
        correctIndex: 1,
        explanation: 'Non-Komersial + Atribusi: BY berarti wajib menyebut nama kreator, sedangkan NC (NonCommercial) melarang pemakaian untuk mencari keuntungan komersial.',
      },
      {
        question: 'Menyalin satu paragraf artikel dari internet lalu mengganti tiga kata dengan sinonimnya tanpa mencantumkan sumber termasuk:',
        options: [
          'Riset mendalam',
          'Domain Publik',
          'Plagiarisme',
          'Atribusi TASL',
        ],
        correctIndex: 2,
        explanation: 'Plagiarisme: Mengganti sedikit kata tanpa mengubah struktur atau menyebut sumber asli tetap merupakan penjiplakan ide/tulisan orang lain.',
      },
      {
        question: 'Empat informasi penting dalam aturan atribusi praktis TASL adalah:',
        options: [
          'Time, Area, Speed, Link',
          'Title, Author, Source, License',
          'Type, Account, Share, Login',
          'Text, Audio, Sound, Logo',
        ],
        correctIndex: 1,
        explanation: 'Title, Author, Source, License: Keempat elemen ini memastikan pembaca tahu judul, pencipta, lokasi asal, serta izin pemakaian karya.',
      },
    ],
  },
  {
    id: 'dig-06',
    number: 6,
    title: 'Manajemen Izin Aplikasi dan Privasi Perangkat',
    subtitle: 'Memeriksa izin kamera, mikrofon, kontak, dan lokasi agar data HP tetap aman.',
    readMinutes: 5,
    xpReward: 30,
    labRoute: '/ruang/literasi-digital/simulasi?tab=hoaks',
    labLabel: 'Coba Misi Izin App',
    learningObjectives: [
      'Memahami prinsip izin minimum (least privilege) saat memasang dan menggunakan aplikasi ponsel.',
      'Mengevaluasi kewajaran permintaan izin kamera, mikrofon, kontak, lokasi, SMS, dan aksesibilitas.',
      'Melakukan audit izin aplikasi secara mandiri pada perangkat Android maupun iOS.',
    ],
    sections: [
      {
        heading: 'Prinsip Izin Minimum',
        paragraphs: [
          'Saat pertama kali memasang aplikasi baru di ponsel, sistem operasi akan menanyakan izin akses terhadap fitur perangkat seperti kamera, mikrofon, daftar kontak, galeri foto, hingga lokasi GPS.',
          'Gunakan prinsip izin minimum (principle of least privilege): hanya berikan izin yang benar-benar relevan dengan fungsi utama aplikasi tersebut. Jika sebuah aplikasi meminta izin yang tidak masuk akal atau tidak dibutuhkan agar fitur utamanya berjalan, segera tekan Tolak.',
        ],
        callout: {
          title: 'CONTOH EVALUASI IZIN APLIKASI',
          points: [
            {
              label: 'Aplikasi Senter',
              text: 'Wajar meminta akses lampu flash/kamera, tetapi tidak masuk akal jika meminta daftar kontak, SMS, atau lokasi GPS.',
            },
            {
              label: 'Aplikasi Peta / Ojek Daring',
              text: "Wajar meminta akses lokasi GPS saat aplikasi digunakan (bukan 'Selalu Izinkan' di latar belakang jika tidak diperlukan).",
            },
            {
              label: 'Aplikasi Kamera / Edit Foto',
              text: 'Wajar meminta akses kamera dan galeri foto yang dipilih, namun tidak perlu membaca riwayat panggilan atau kontak.',
            },
            {
              label: 'Aplikasi Kalkulator / Catatan Offline',
              text: 'Tidak memerlukan izin kamera, mikrofon, kontak, maupun lokasi untuk berfungsi normal.',
            },
            {
              label: 'Aplikasi Pinjaman Online Ilegal / .apk Asing',
              text: 'Sangat berbahaya bila meminta akses penuh ke daftar kontak, galeri foto, SMS OTP, atau Layanan Aksesibilitas (Accessibility Service).',
            },
          ],
        },
      },
      {
        heading: 'Mengenal Jenis Izin Sensitif dan Risikonya',
        table: {
          headers: ['Jenis Izin', 'Kegunaan Wajar', 'Potensi Penyalahgunaan Jika Disetujui Sembarangan'],
          rows: [
            [
              'Kamera & Mikrofon',
              'Panggilan video, merekam pesan suara, memindai QR Code.',
              'Pengintaian visual/suara diam-diam tanpa sepengetahuan pemilik perangkat.',
            ],
            [
              'Lokasi (GPS)',
              'Navigasi peta, pesan makanan, cuaca lokal.',
              'Pelacakan rutinitas harian, alamat rumah, dan kebiasaan pergerakan.',
            ],
            [
              'Kontak',
              'Aplikasi perpesanan untuk mencari teman yang terdaftar.',
              'Panen nomor keluarga/rekan untuk teror penagihan atau pesan penipuan berantai.',
            ],
            [
              'Foto & Media',
              'Mengunggah foto profil atau mengedit gambar.',
              'Pencurian foto dokumen penting (KTP, tangkapan layar bank, foto pribadi).',
            ],
            [
              'SMS & Log Panggilan',
              'Hanya wajar untuk aplikasi telepon/SMS bawaan sistem.',
              'Pencurian otomatis kode OTP perbankan dan akses riwayat komunikasi.',
            ],
            [
              'Layanan Aksesibilitas',
              'Membantu pengguna disabilitas (pembaca layar/suara).',
              'Sering disalahgunakan malware .apk untuk mengendalikan layar HP dan menyalin sandi.',
            ],
          ],
        },
      },
      {
        heading: 'Cara Mengatur & Mencabut Izin di Android dan iOS',
        stepGroups: [
          {
            title: 'Di Perangkat Android:',
            steps: [
              {
                title: 'Buka Pengaturan (Settings)',
                description: 'Pilih menu Keamanan & Privasi > Pengelola Izin (Permission Manager) atau Aplikasi > pilih aplikasi tertentu > Izin.',
              },
              {
                title: 'Pilih Opsi Paling Ketat',
                description: "Utamakan pilihan 'Izinkan hanya saat aplikasi digunakan' atau 'Tanya setiap kali'. Untuk lokasi, matikan opsi 'Gunakan lokasi akurat' bila hanya butuh info kota/cuaca.",
              },
              {
                title: 'Gunakan Fitur Pilih Foto',
                description: "Pada Android versi modern, berikan akses hanya ke foto tertentu ('Pilih foto dan video') ketimbang seluruh galeri.",
              },
            ],
          },
          {
            title: 'Di Perangkat iPhone / iOS:',
            steps: [
              {
                title: 'Buka Pengaturan > Privasi & Keamanan',
                description: 'Pilih kategori izin (Kamera, Mikrofon, Lokasi, Foto, Kontak) untuk melihat aplikasi mana saja yang memiliki akses.',
              },
              {
                title: 'Batasi Akses & Indikator',
                description: "Atur Layanan Lokasi ke 'Saat Menggunakan Aplikasi', Foto ke 'Akses Terbatas', dan perhatikan titik hijau (kamera aktif) atau oranye (mikrofon aktif) di bagian atas layar.",
              },
            ],
          },
        ],
        caseStudy: {
          title: 'STUDI KASUS MINI: Audit Bulanan di Ponsel Sebelum Menyalakan Wi-Fi Publik',
          situation: 'Setelah beberapa bulan menginstal berbagai game gratis, aplikasi diskon, dan editor foto, Rina merasa ponselnya melambat dan sering muncul iklan pop-up.',
          analysisLabel: 'Analisis & Langkah Tepat:',
          points: [
            {
              label: 'Langkah 1 — Hapus Aplikasi Jarang Dipakai',
              text: 'Uninstal aplikasi yang sudah tidak digunakan lebih dari 3 bulan agar permukaan risiko kebocoran data berkurang.',
            },
            {
              label: 'Langkah 2 — Tinjau Pengelola Izin',
              text: 'Cabut izin lokasi latar belakang, mikrofon, dan kontak pada game/aplikasi yang tidak memerlukannya.',
            },
            {
              label: 'Langkah 3 — Aktifkan Proteksi Sistem',
              text: 'Pastikan Google Play Protect aktif (Android), pembaruan keamanan sistem terpasang, dan hindari mengunduh aplikasi di luar toko resmi.',
            },
          ],
        },
      },
    ],
    quizzes: [
      {
        question: 'Apa yang dimaksud dengan prinsip izin minimum (least privilege) pada ponsel?',
        options: [
          'Memberikan semua izin kepada semua aplikasi agar tidak muncul notifikasi',
          'Hanya memberikan izin akses yang benar-benar relevan dengan fungsi utama aplikasi',
          'Mematikan seluruh aplikasi selama seminggu penuh',
          'Memasang aplikasi hanya dari file .apk yang dikirim teman',
        ],
        correctIndex: 1,
        explanation: 'Izin Sesuai Fungsi Utama: Semakin sedikit izin yang diberikan tanpa mengorbankan fungsi inti, semakin kecil risiko penyalahgunaan data pribadi.',
      },
      {
        question: "Anda memasang aplikasi 'Catatan Belanja' sederhana, tetapi aplikasi itu meminta izin akses ke Daftar Kontak, Mikrofon, dan SMS. Apa yang sebaiknya dilakukan?",
        options: [
          'Menekan Izinkan Semua agar langsung bisa dipakai',
          'Menolak izin yang tidak relevan atau menghapus aplikasi tersebut jika tetap memaksa',
          'Mengirimkan kata sandi email ke pengembang aplikasi',
          'Mematikan mode suara HP',
        ],
        correctIndex: 1,
        explanation: 'Tolak / Hapus Aplikasi: Aplikasi catatan belanja tidak memerlukan SMS, kontak, maupun mikrofon; permintaan yang berlebihan adalah sinyal bahaya privasi.',
      },
      {
        question: 'Opsi izin lokasi yang paling disarankan untuk aplikasi peta atau ojek daring sehari-hari adalah:',
        options: [
          'Selalu izinkan sepanjang waktu meski aplikasi ditutup',
          'Izinkan hanya saat aplikasi digunakan',
          'Bagikan lokasi langsung ke semua grup chat',
          'Nonaktifkan kata sandi layar HP',
        ],
        correctIndex: 1,
        explanation: 'Saat Aplikasi Digunakan: Opsi ini tetap memungkinkan navigasi akurat tanpa membiarkan aplikasi melacak posisi perangkat terus-menerus di latar belakang.',
      },
    ],
  },
];