export type CourseCategory = 'Teknologi' | 'Literasi Digital' | 'Kreatif';

export interface CourseItem {
  slug: string;
  title: string;
  category: CourseCategory;
  totalLessons: number;
  duration: string;
  bannerGradient: string;
  categoryColor: string;
  buttonVariant: 'blue' | 'green';
  description: string;
  lessons: {
    id: string;
    title: string;
    summary: string;
    interactivePrompt: string;
  }[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export const COURSES_DATA: CourseItem[] = [
  {
    slug: 'dasar-ai-pemula',
    title: 'Dasar AI untuk Pemula',
    category: 'Teknologi',
    totalLessons: 6,
    duration: '1,5 jam',
    bannerGradient: 'from-[#0D47A1] via-[#1565C0] to-[#1E88E5]',
    categoryColor: 'text-[#1565C0]',
    buttonVariant: 'blue',
    description: 'Pahami cara kerja kecerdasan buatan, machine learning, dan penerapannya dalam kehidupan sehari-hari di Indonesia.',
    lessons: [
      { id: 'l1', title: 'Apa itu Kecerdasan Buatan (AI)?', summary: 'Mengenal konsep dasar AI dan perbedaannya dengan program biasa.', interactivePrompt: 'Coba klasifikasikan contoh aplikasi AI di sekitar kita.' },
      { id: 'l2', title: 'Cara Mesin Belajar dari Data', summary: 'Bagaimana pola data melatih model AI mengenali gambar dan teks.', interactivePrompt: 'Simulasi pelabelan data sederhana.' },
      { id: 'l3', title: 'AI Generatif & Etika Penggunaan', summary: 'Menggunakan asisten AI secara bijak, kritis, dan anti-plagiarisme.', interactivePrompt: 'Uji cara menulis prompt yang efektif.' },
      { id: 'l4', title: 'AI untuk Pertanian & Lingkungan Nusantara', summary: 'Studi kasus pemanfaatan AI mendeteksi hama dan cuaca.', interactivePrompt: 'Analisis studi kasus sensor pintar.' },
      { id: 'l5', title: 'Mengenali Bias & Halusinasi AI', summary: 'Mengapa AI bisa salah dan cara memverifikasi jawabannya.', interactivePrompt: 'Temukan kekeliruan pada contoh output AI.' },
      { id: 'l6', title: 'Proyek Mini: Merancang Ide Solusi AI Lokal', summary: 'Menyusun konsep aplikasi AI untuk masalah di sekolah/daerahmu.', interactivePrompt: 'Lengkapi kanvas ide proyek.' },
    ],
    quiz: [
      {
        question: 'Apa kepanjangan dari "AI"?',
        options: ['Artificial Intelligence', 'Automatic Internet', 'Advanced Input', 'Analog Interface'],
        correctIndex: 0,
        explanation: 'AI adalah singkatan dari Artificial Intelligence atau Kecerdasan Buatan.',
      },
    ],
  },
  {
    slug: 'coding-python-pertama',
    title: 'Coding Pertamamu dengan Python',
    category: 'Teknologi',
    totalLessons: 8,
    duration: '2 jam',
    bannerGradient: 'from-[#0B1741] via-[#132968] to-[#1D3E8F]',
    categoryColor: 'text-[#132968]',
    buttonVariant: 'blue',
    description: 'Belajar logika pemrograman dari nol menggunakan bahasa Python yang ramah pemula.',
    lessons: [
      { id: 'l1', title: 'Menulis Baris Kode Pertama (print)', summary: 'Menampilkan teks dan angka di layar.', interactivePrompt: 'Jalankan kode Halo Nusantara!' },
      { id: 'l2', title: 'Variabel & Tipe Data', summary: 'Menyimpan teks, angka bulat, dan desimal.', interactivePrompt: 'Buat variabel nama dan umur.' },
    ],
    quiz: [
      {
        question: 'Fungsi Python mana yang digunakan untuk menampilkan teks ke layar?',
        options: ['echo()', 'print()', 'show()', 'write()'],
        correctIndex: 1,
        explanation: 'Fungsi print() digunakan untuk mencetak output ke konsol di Python.',
      },
    ],
  },
  {
    slug: 'aman-di-dunia-maya',
    title: 'Aman di Dunia Maya',
    category: 'Literasi Digital',
    totalLessons: 5,
    duration: '45 mnt',
    bannerGradient: 'from-[#169C53] via-[#1EB362] to-[#2BC471]',
    categoryColor: 'text-[#169C53]',
    buttonVariant: 'green',
    description: 'Lindungi akun, data pribadi, dan identitas digitalmu dari penipuan siber dan phishing.',
    lessons: [
      { id: 'l1', title: 'Membuat Kata Sandi Kuat & 2FA', summary: 'Mengamankan akun media sosial dan email.', interactivePrompt: 'Uji kekuatan kombinasi kata sandi.' },
      { id: 'l2', title: 'Mendeteksi Link Phishing & Penipuan', summary: 'Ciri-ciri tautan palsu berkedok undian atau kurir.', interactivePrompt: 'Periksa 3 contoh pesan mencurigakan.' },
      { id: 'l3', title: 'Jejak Digital & Privasi Data', summary: 'Mengatur informasi apa saja yang aman dibagikan ke publik.', interactivePrompt: 'Audit pengaturan privasi akun.' },
      { id: 'l4', title: 'Etika Berkomunikasi & Anti-Cyberbullying', summary: 'Membangun ruang digital yang sehat dan saling menghormati.', interactivePrompt: 'Pilih respons terbaik menghadapi komentar negatif.' },
      { id: 'l5', title: 'Simulasi Pertahanan Siber Harian', summary: 'Evaluasi akhir kesiapan keamanan digital.', interactivePrompt: 'Selesaikan skenario keamanan akun.' },
    ],
    quiz: [
      {
        question: 'Apa langkah paling efektif jika menerima tautan mencurigakan mengatasnamakan bank?',
        options: [
          'Langsung klik dan isi data untuk memastikan',
          'Abaikan tautan dan hubungi kanal resmi bank tersebut',
          'Sebarkan ke grup agar teman ikut mengecek',
          'Balas pesan dengan mengirimkan PIN',
        ],
        correctIndex: 1,
        explanation: 'Jangan pernah mengeklik tautan mencurigakan; selalu verifikasi lewat aplikasi atau call center resmi.',
      },
    ],
  },
  {
    slug: 'menyaring-hoaks-fakta',
    title: 'Menyaring Hoaks dan Fakta',
    category: 'Literasi Digital',
    totalLessons: 4,
    duration: '1 jam',
    bannerGradient: 'from-[#0F5288] via-[#1972A4] to-[#2393B8]',
    categoryColor: 'text-[#0F5288]',
    buttonVariant: 'blue',
    description: 'Kuasai teknik cek fakta, verifikasi sumber berita, dan penelusuran gambar balik sebelum membagikan informasi.',
    lessons: [
      { id: 'l1', title: 'Mengenali Ciri Judul Clickbait & Provokatif', summary: 'Membedakan berita faktual dan opini sensasional.', interactivePrompt: 'Bandingkan dua judul berita.' },
      { id: 'l2', title: 'Teknik Cek Sumber & Tanggal Terbit', summary: 'Memastikan kredibilitas situs dan konteks waktu kejadian.', interactivePrompt: 'Periksa keaslian kutipan berita.' },
    ],
    quiz: [
      {
        question: 'Apa hal pertama yang harus dilakukan sebelum meneruskan pesan berantai?',
        options: [
          'Segera kirim ke semua kontak',
          'Cek kebenaran informasi melalui sumber resmi/cek fakta',
          'Tambahkan kata "katanya" di awal pesan',
          'Hapus nama pengirim sebelumnya',
        ],
        correctIndex: 1,
        explanation: 'Verifikasi sumber resmi mencegah penyebaran hoaks di masyarakat.',
      },
    ],
  },
  {
    slug: 'desain-poster-canva',
    title: 'Desain Poster dengan Canva',
    category: 'Kreatif',
    totalLessons: 6,
    duration: '1,5 jam',
    bannerGradient: 'from-[#4A148C] via-[#6A1B9A] to-[#8E24AA]',
    categoryColor: 'text-[#6A1B9A]',
    buttonVariant: 'blue',
    description: 'Pelajari hierarki visual, perpaduan warna, dan tipografi untuk membuat poster kampanye edukasi yang menarik.',
    lessons: [
      { id: 'l1', title: 'Prinsip Dasar Tata Letak & Kontras', summary: 'Membuat pesan utama poster langsung terbaca dalam 3 detik.', interactivePrompt: 'Pilih kombinasi warna dengan kontras terbaik.' },
    ],
    quiz: [
      {
        question: 'Mengapa kontras warna penting dalam desain poster edukasi?',
        options: [
          'Agar ukuran file menjadi lebih kecil',
          'Agar teks mudah dibaca dan pesan utama menonjol',
          'Supaya semua warna terlihat sama',
          'Agar tidak perlu menggunakan judul',
        ],
        correctIndex: 1,
        explanation: 'Kontras warna yang baik membuat hierarki informasi jelas dan nyaman dibaca.',
      },
    ],
  },
  {
    slug: 'bercerita-video-pendek',
    title: 'Bercerita Lewat Video Pendek',
    category: 'Kreatif',
    totalLessons: 5,
    duration: '2 jam',
    bannerGradient: 'from-[#0D5C91] via-[#18889E] to-[#24B47E]',
    categoryColor: 'text-[#0D5C91]',
    buttonVariant: 'blue',
    description: 'Rancang naskah singkat, teknik pengambilan gambar dengan ponsel, dan penyuntingan video edukatif.',
    lessons: [
      { id: 'l1', title: 'Menulis Hook 3 Detik Pertama', summary: 'Menarik perhatian penonton sejak awal video.', interactivePrompt: 'Pilih kalimat pembuka paling menarik.' },
      { id: 'l2', title: 'Komposisi & Pencahayaan Natural', summary: 'Memanfaatkan cahaya sekitar agar video jernih.', interactivePrompt: 'Atur posisi sumber cahaya.' },
      { id: 'l3', title: 'Perekaman Audio yang Jernih', summary: 'Mengurangi kebisingan latar saat merekam suara.', interactivePrompt: 'Bandingkan kualitas audio.' },
      { id: 'l4', title: 'Alur Cerita & Ajakan Bertindak (CTA)', summary: 'Menutup video dengan pesan bermakna.', interactivePrompt: 'Susun urutan klip video.' },
      { id: 'l5', title: 'Publikasi Karya Edukasi Nusantara', summary: 'Ekspor video dengan resolusi optimal.', interactivePrompt: 'Finalisasi proyek video.' },
    ],
    quiz: [
      {
        question: 'Apa fungsi "Hook" pada 3 detik pertama video pendek?',
        options: [
          'Menampilkan daftar pustaka',
          'Menarik perhatian penonton agar terus menyimak hingga selesai',
          'Memperpanjang durasi video',
          'Menutup video dengan kredit',
        ],
        correctIndex: 1,
        explanation: 'Hook yang kuat membuat penonton tertarik menyimak isi edukasi hingga akhir.',
      },
    ],
  },
];
