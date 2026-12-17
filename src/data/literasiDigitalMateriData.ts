export interface DigitalMateriQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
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
  sections: {
    heading: string;
    paragraphs: string[];
    callout?: {
      title: string;
      points: string[];
    };
  }[];
  quiz: DigitalMateriQuiz;
}

export const LITERASI_DIGITAL_MATERI: DigitalMateriChapter[] = [
  {
    id: 'dig-01',
    number: 1,
    title: 'Empat Pilar Literasi Digital',
    subtitle: 'Fondasi kecakapan, keamanan, etika, dan budaya di ruang daring.',
    readMinutes: 4,
    xpReward: 30,
    labRoute: '/ruang/literasi-digital/simulasi?tab=phishing',
    labLabel: 'Coba Simulasi Phishing',
    sections: [
      {
        heading: 'Mengapa Literasi Digital Penting?',
        paragraphs: [
          'Literasi digital bukan sekadar kemampuan mengoperasikan gawai atau berselancar di internet. Ini adalah kecakapan memahami, mengevaluasi, memanfaatkan, serta menyebarkan informasi secara bijak, aman, dan bertanggung jawab.',
          'Di Indonesia, kerangka literasi digital dibangun di atas empat pilar utama yang saling melengkapi agar pengguna internet tidak hanya aktif secara teknis, tetapi juga aman dan beretika.',
        ],
        callout: {
          title: 'Empat Pilar Utama',
          points: [
            'Digital Skills (Cakap Digital): Memahami cara kerja perangkat, mesin pencari, dan aplikasi produktivitas.',
            'Digital Safety (Aman Digital): Melindungi data pribadi, kata sandi, dan mengenali penipuan daring.',
            'Digital Ethics (Etis Digital): Menjaga sopan santun, menghormati hak cipta, dan tidak menyebarkan hoaks.',
            'Digital Culture (Budaya Digital): Mengamalkan nilai Pancasila, kebhinekaan, dan wawasan kebangsaan di ruang maya.',
          ],
        },
      },
      {
        heading: 'Langkah Praktis Sehari-hari',
        paragraphs: [
          'Sebelum mengunduh aplikasi atau membagikan tautan ke grup kelas, biasakan memeriksa sumber resmi dan memahami izin akses yang diminta. Kebiasaan kecil ini mencegah kebocoran data sekaligus menjaga lingkungan digital tetap sehat.',
        ],
      },
    ],
    quiz: {
      question: 'Pilar literasi digital yang berfokus pada perlindungan data pribadi dan pengenalan tautan penipuan adalah...',
      options: ['Digital Culture', 'Digital Safety', 'Digital Skills', 'Digital Ethics'],
      correctIndex: 1,
      explanation: 'Digital Safety berfokus pada keamanan pengguna, mulai dari manajemen kata sandi, privasi akun, hingga mendeteksi upaya phishing.',
    },
  },
  {
    id: 'dig-02',
    number: 2,
    title: 'Deteksi Phishing dan Keamanan Akun',
    subtitle: 'Cara mengenali pesan jebakan dan mengamankan akun dari peretasan.',
    readMinutes: 5,
    xpReward: 30,
    labRoute: '/ruang/literasi-digital/simulasi?tab=phishing',
    labLabel: 'Latihan Deteksi Phishing',
    sections: [
      {
        heading: 'Apa Itu Phishing?',
        paragraphs: [
          'Phishing adalah teknik penipuan digital di mana pelaku menyamar sebagai pihak resmi (bank, sekolah, layanan kurir, atau platform media sosial) untuk mencuri data sensitif seperti kata sandi, kode OTP, atau nomor kartu.',
          'Modus ini biasanya memanfaatkan rasa panik atau urgensi, misalnya ancaman pemblokiran akun dalam 24 jam atau iming-iming hadiah besar.',
        ],
        callout: {
          title: 'Ciri-Ciri Pesan Phishing',
          points: [
            'Alamat domain mirip tetapi ejaannya janggal (contoh: login-bank-resmi.xyz).',
            'Bahasa tergesa-gesa yang memaksa korban segera mengeklik tautan.',
            'Meminta kode OTP, PIN, atau kata sandi melalui pesan singkat atau formulir luar.',
            'Lampiran file mencurigakan seperti ekstensi .apk atau arsip tak dikenal dari pengirim asing.',
          ],
        },
      },
      {
        heading: 'Benteng Pertahanan Akun',
        paragraphs: [
          'Gunakan kombinasi kata sandi unik sepanjang minimal 12 karakter untuk setiap layanan penting. Aktifkan Autentikasi Dua Faktor (2FA) agar meskipun kata sandi bocor, akun tetap terlindungi oleh kode verifikasi kedua.',
        ],
      },
    ],
    quiz: {
      question: 'Tindakan paling aman saat menerima pesan ancaman pemblokiran akun disertai tautan login adalah...',
      options: [
        'Segera login melalui tautan agar akun tidak terblokir',
        'Membalas pesan dengan menanyakan identitas pengirim',
        'Mengabaikan tautan dan mengecek langsung lewat aplikasi atau situs resmi',
        'Meneruskan pesan ke grup teman untuk dicek bersama',
      ],
      correctIndex: 2,
      explanation: 'Jangan pernah mengeklik tautan dari pesan mencurigakan. Selalu akses layanan melalui aplikasi atau alamat situs resmi secara langsung.',
    },
  },
  {
    id: 'dig-03',
    number: 3,
    title: 'Verifikasi Informasi dan Anti-Hoaks',
    subtitle: 'Metode praktis menyaring berita palsu dan manipulasi visual.',
    readMinutes: 5,
    xpReward: 30,
    labRoute: '/ruang/literasi-digital/simulasi?tab=hoaks',
    labLabel: 'Cek Fakta & Hoaks',
    sections: [
      {
        heading: 'Saring Sebelum Sharing',
        paragraphs: [
          'Informasi palsu atau hoaks sering dirancang dengan judul provokatif untuk memancing emosi sehingga pembaca langsung membagikannya tanpa membaca isi secara utuh.',
          'Selalu terapkan jeda verifikasi sebelum menekan tombol bagikan, terutama jika informasi tersebut berkaitan dengan kesehatan, bencana, kebijakan publik, atau isu sensitif.',
        ],
        callout: {
          title: 'Checklist Verifikasi Cepat',
          points: [
            'Periksa sumber: Apakah diterbitkan media tepercaya atau akun resmi lembaga?',
            'Cek tanggal dan konteks: Foto lama sering dipakai ulang untuk kejadian baru.',
            'Bandingkan informasi: Cari minimal dua sumber independen yang membahas fakta serupa.',
            'Gunakan pencarian gambar terbalik (reverse image search) untuk mengecek keaslian foto.',
          ],
        },
      },
      {
        heading: 'Mengenali Perbedaan Fakta dan Opini',
        paragraphs: [
          'Fakta dapat dibuktikan dengan data, waktu, tempat, atau dokumen resmi. Opini berisi sudut pandang pribadi yang belum tentu mewakili keseluruhan realitas.',
        ],
      },
    ],
    quiz: {
      question: 'Langkah pertama yang paling tepat untuk memastikan keaslian sebuah foto viral yang memicu kepanikan adalah...',
      options: [
        'Langsung membagikannya agar orang lain waspada',
        'Mengecek jumlah komentar dan tanda suka',
        'Melakukan pencarian gambar terbalik dan memeriksa sumber resminya',
        'Memercayai foto jika dikirim oleh keluarga',
      ],
      correctIndex: 2,
      explanation: 'Pencarian gambar terbalik membantu melacak kapan dan di mana foto tersebut pertama kali diunggah beserta konteks aslinya.',
    },
  },
  {
    id: 'dig-04',
    number: 4,
    title: 'Jejak Digital dan Etika Berinternet',
    subtitle: 'Menjaga reputasi jangka panjang dan menghormati sesama pengguna.',
    readMinutes: 4,
    xpReward: 30,
    labRoute: '/ruang/literasi-digital/simulasi?tab=hoaks',
    labLabel: 'Kembali ke Lab Digital',
    sections: [
      {
        heading: 'Apa Itu Jejak Digital?',
        paragraphs: [
          'Setiap komentar, unggahan, foto, riwayat pencarian, dan interaksi yang kita lakukan di internet meninggalkan rekam jejak digital yang sulit dihapus sepenuhnya.',
          'Jejak digital yang positif dapat membantu membangun portofolio dan reputasi baik saat melamar beasiswa atau pekerjaan, sedangkan jejak negatif berisiko merugikan diri sendiri di masa depan.',
        ],
        callout: {
          title: 'Prinsip Etika Daring',
          points: [
            'Ingat bahwa di balik layar selalu ada manusia nyata dengan perasaan.',
            'Hindari menyebarkan data pribadi orang lain tanpa izin (doxing).',
            'Cantumkan sumber asli saat mengutip karya tulis, gambar, atau video orang lain.',
            'Sampaikan kritik secara objektif tanpa menyerang fisik atau latar belakang pribadi.',
          ],
        },
      },
    ],
    quiz: {
      question: 'Mengapa penting menjaga kesopanan di kolom komentar media sosial?',
      options: [
        'Agar akun cepat mendapat banyak pengikut',
        'Karena jejak digital bersifat persisten dan memengaruhi reputasi jangka panjang',
        'Supaya tidak pernah terkena batas kuota internet',
        'Karena komentar lama otomatis terhapus setiap minggu',
      ],
      correctIndex: 1,
      explanation: 'Komentar dan unggahan dapat disimpan, di-screenshot, atau ditelusuri kembali di masa depan sehingga memengaruhi citra diri kita.',
    },
  },
];