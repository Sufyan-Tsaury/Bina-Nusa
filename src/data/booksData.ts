export type ArticleBlock =
  | {
      type: 'heading';
      text: string;
    }
  | {
      type: 'paragraph';
      text: string;
    }
  | {
      type: 'image';
      src: string;
      alt: string;
      caption: string;
      visualGuide: string;
    }
  | {
      type: 'code';
      language: string;
      filename: string;
      snippet: string;
      explanation: string;
    }
  | {
      type: 'callout';
      title: string;
      points: string[];
    };

export interface ChapterQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BookChapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  readMinutes: number;
  xpReward: number;
  labLabel: string;
  labRoute: string;
  blocks: ArticleBlock[];
  quiz: ChapterQuiz;
}

export interface RoomBook {
  roomSlug: string;
  roomTitle: string;
  bookTitle: string;
  description: string;
  chapters: BookChapter[];
}

export const BOOKS_DATA: Record<string, RoomBook> = {
  teknologi: {
    roomSlug: 'teknologi',
    roomTitle: 'Ruang Teknologi',
    bookTitle: 'Pustaka Fundamental Kode, Web & 3D',
    description:
      'Pelajari cara kerja halaman web dari nol—mulai dari kerangka HTML, tata gaya CSS, logika JavaScript, hingga koordinat ruang tiga dimensi sebelum masuk ke lab praktik.',
    chapters: [
      {
        id: 'tek-html-dasar',
        number: 1,
        title: 'Mengenal HTML & Kerangka Dasar Web',
        subtitle: 'Sejarah web, deklarasi dokumen, serta fungsi head, body, header, dan main',
        readMinutes: 5,
        xpReward: 30,
        labLabel: 'Praktik di Web Puzzle Studio',
        labRoute: '/ruang/teknologi/coding',
        blocks: [
          {
            type: 'heading',
            text: 'Apa Itu HTML dan Sejak Kapan Digunakan?',
          },
          {
            type: 'paragraph',
            text: 'HTML adalah singkatan dari HyperText Markup Language, yaitu bahasa markah standar untuk menyusun kerangka dan isi halaman web. Bahasa ini pertama kali diciptakan oleh ilmuwan komputer Tim Berners-Lee pada tahun 1991 agar dokumen penelitian antaruniversitas dapat saling terhubung melalui tautan hiperteks di internet.',
          },
          {
            type: 'paragraph',
            text: 'Berbeda dari bahasa pemrograman yang menghitung logika, HTML bertugas memberi makna pada setiap bagian konten—mana yang menjadi judul utama, paragraf bacaan, gambar ilustrasi, hingga tombol navigasi.',
          },
          {
            type: 'image',
            src: '/images/books/html-struktur-dasar.webp',
            alt: 'Bagan Struktur Dasar Dokumen HTML',
            caption: 'Gambar 1.1 — Susunan kerangka dokumen HTML dari deklarasi teratas hingga bagian isi halaman.',
            visualGuide:
              'Bagan kotak bertingkat yang menampilkan <!DOCTYPE html> di paling atas, membungkus <html>, lalu terbagi menjadi kotak <head> dan <body> yang di dalamnya berisi <header>, <main>, dan <footer>.',
          },
          {
            type: 'heading',
            text: 'Mengapa Dokumen Harus Diawali <!DOCTYPE html>?',
          },
          {
            type: 'paragraph',
            text: 'Baris pertama setiap halaman web modern wajib dimulai dengan deklarasi <!DOCTYPE html>. Perintah singkat ini memberi tahu peramban seperti Chrome atau Edge bahwa dokumen tersebut memakai standar HTML5 terbaru sehingga tata letaknya ditampilkan secara seragam dan tidak masuk ke mode tampilan lawas.',
          },
          {
            type: 'callout',
            title: 'Fungsi Bagian Utama di Dalam Kerangka HTML',
            points: [
              '<html> — Wadah induk paling luar yang membungkus seluruh kode halaman web.',
              '<head> — Ruang informasi di balik layar, seperti judul tab peramban, pengaturan karakter huruf, dan tautan berkas gaya CSS.',
              '<body> — Seluruh area visual yang tampil langsung di layar pengguna.',
              '<header> — Bagian kepala halaman di dalam body yang umumnya memuat logo dan menu navigasi atas.',
              '<main> — Area inti yang menampung konten utama halaman agar mudah dikenali mesin pencari dan pembaca layar.',
              '<footer> — Bagian kaki halaman di paling bawah untuk informasi hak cipta dan tautan pendukung.',
            ],
          },
          {
            type: 'heading',
            text: 'Cara Kerja Tag Pembuka, Atribut, dan Tag Penutup',
          },
          {
            type: 'paragraph',
            text: 'Sebagian besar elemen HTML ditulis berpasangan: diawali tag pembuka seperti <h1>, diisi konten di tengahnya, lalu ditutup dengan garis miring seperti </h1>. Pada tag pembuka, kita bisa menyisipkan atribut sebagai informasi tambahan, misalnya atribut class untuk memberi nama kelompok gaya atau src untuk menentukan alamat gambar.',
          },
          {
            type: 'image',
            src: '/images/books/html-anatomi-tag.webp',
            alt: 'Anatomi Elemen dan Tag HTML',
            caption: 'Gambar 1.2 — Bagian penyusun satu elemen HTML lengkap beserta atributnya.',
            visualGuide:
              'Ilustrasi membedah baris <h1 class="judul-utama">Halo Nusantara</h1> dengan panah penunjuk ke tag pembuka, nama atribut, nilai atribut, isi teks, dan tag penutup.',
          },
          {
            type: 'code',
            language: 'html',
            filename: 'index.html',
            snippet: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Profil Bina Nusa</title>
</head>
<body>
  <header>
    <h1>Bina Nusa</h1>
  </header>

  <main>
    <p>Belajar membangun halaman web dari kerangka dasarnya.</p>
  </main>

  <footer>
    <small>Hak Cipta 2026 Bina Nusa</small>
  </footer>
</body>
</html>`,
            explanation:
              'Perhatikan bagaimana elemen <header>, <main>, dan <footer> berada rapi di dalam <body>, sedangkan <title> berada di dalam <head>.',
          },
        ],
        quiz: {
          question:
            'Bagian manakah dalam dokumen HTML yang berfungsi menampung logo, judul situs, dan bilah menu navigasi bagian atas di dalam body?',
          options: ['<head>', '<header>', '<!DOCTYPE html>', '<footer>'],
          correctIndex: 1,
          explanation:
            'Elemen <header> diletakkan di dalam <body> untuk menyusun bagian kepala halaman yang terlihat pengguna, sedangkan <head> menyimpan metadata di balik layar.',
        },
      },
      {
        id: 'tek-css-dasar',
        number: 2,
        title: 'CSS Dasar untuk Mengatur Tampilan',
        subtitle: 'Selektor, pewarnaan, tipografi, dan konsep jarak kotak Box Model',
        readMinutes: 4,
        xpReward: 30,
        labLabel: 'Terapkan Gaya di Web Puzzle Studio',
        labRoute: '/ruang/teknologi/coding',
        blocks: [
          {
            type: 'heading',
            text: 'Peran CSS sebagai Penata Gaya Halaman',
          },
          {
            type: 'paragraph',
            text: 'Jika HTML adalah kerangka bangunan, maka CSS atau Cascading Style Sheets adalah cat dinding, ukuran ruangan, dan pencahayaannya. Tanpa CSS, seluruh teks dan gambar pada halaman HTML hanya tampil berurutan ke bawah dengan latar putih polos.',
          },
          {
            type: 'paragraph',
            text: 'Aturan CSS bekerja dengan memilih elemen HTML terlebih dahulu menggunakan selektor, lalu menetapkan pasangan properti dan nilai di dalam tanda kurung kurawal.',
          },
          {
            type: 'image',
            src: '/images/books/css-box-model.webp',
            alt: 'Diagram CSS Box Model',
            caption: 'Gambar 2.1 — Empat lapisan kotak pada setiap elemen HTML: konten, padding, border, dan margin.',
            visualGuide:
              'Diagram empat kotak bersarang dengan warna berbeda: kotak terdalam untuk isi teks, lapisan kedua untuk padding, garis tepi untuk border, dan ruang luar untuk margin.',
          },
          {
            type: 'callout',
            title: 'Tiga Jenis Selektor yang Paling Sering Dipakai',
            points: [
              'Selektor Elemen — Menulis langsung nama tag seperti h1 atau p untuk mengatur semua tag sejenis sekaligus.',
              'Selektor Kelas — Diawali tanda titik seperti .kartu-materi untuk memberi gaya pada beberapa elemen pilihan.',
              'Selektor Identitas — Diawali tanda pagar seperti #tombol-mulai untuk satu elemen khusus yang unik di halaman.',
            ],
          },
          {
            type: 'code',
            language: 'css',
            filename: 'gaya.css',
            snippet: `.kartu-materi {
  background-color: #0B1741;
  color: #FFFFFF;
  padding: 20px;
  border: 2px solid #1DB954;
  border-radius: 12px;
  margin-bottom: 16px;
}`,
            explanation:
              'Properti padding memberi ruang napas di dalam bingkai kartu, sedangkan margin-bottom mendorong elemen lain di bawahnya sejauh 16 piksel.',
          },
        ],
        quiz: {
          question:
            'Properti CSS manakah yang digunakan untuk menambah ruang jarak di bagian dalam antara teks dan garis tepi kotak?',
          options: ['margin', 'padding', 'border-radius', 'color'],
          correctIndex: 1,
          explanation:
            'Properti padding mengatur jarak di bagian dalam kotak antara konten dan garis tepi, sedangkan margin mengatur jarak di luar garis tepi.',
        },
      },
      {
        id: 'tek-js-dasar',
        number: 3,
        title: 'JavaScript Dasar & Interaktivitas',
        subtitle: 'Variabel, fungsi, logika percabangan, dan merespons klik pengguna',
        readMinutes: 5,
        xpReward: 35,
        labLabel: 'Uji Logika di Web Puzzle Studio',
        labRoute: '/ruang/teknologi/coding',
        blocks: [
          {
            type: 'heading',
            text: 'Menghidupkan Halaman Web dengan JavaScript',
          },
          {
            type: 'paragraph',
            text: 'JavaScript adalah bahasa pemrograman yang berjalan langsung di dalam peramban untuk membuat halaman web bereaksi terhadap tindakan pengguna. Saat kamu menekan tombol kuis, membuka menu navigasi, atau menghitung skor otomatis, JavaScript yang bekerja di balik layar.',
          },
          {
            type: 'image',
            src: '/images/books/js-alur-interaksi.webp',
            alt: 'Alur Interaksi JavaScript pada Halaman Web',
            caption: 'Gambar 3.1 — Alur kejadian klik tombol diproses fungsi JavaScript hingga mengubah tampilan layar.',
            visualGuide:
              'Diagram tiga langkah berurutan: ikon kursor mengklik tombol, kotak mesin fungsi JavaScript mengecek kondisi, lalu teks skor di layar berubah.',
          },
          {
            type: 'callout',
            title: 'Tiga Pondasi Dasar JavaScript',
            points: [
              'Variabel — Wadah penyimpan data memakai kata kunci const untuk nilai tetap dan let untuk nilai yang bisa berubah seperti skor.',
              'Fungsi — Kumpulan perintah terbungkus yang baru dijalankan ketika dipanggil atau dipicu oleh kejadian klik.',
              'Percabangan Logika — Keputusan if dan else untuk membedakan tindakan saat kondisi benar atau salah.',
            ],
          },
          {
            type: 'code',
            language: 'javascript',
            filename: 'interaksi.js',
            snippet: `let skorBelajar = 0;

function tambahPoin() {
  skorBelajar = skorBelajar + 10;
  const labelSkor = document.getElementById('tampilan-skor');
  labelSkor.textContent = 'Poin Kamu: ' + skorBelajar;
}`,
            explanation:
              'Setiap kali fungsi tambahPoin dijalankan, nilai variabel skorBelajar bertambah 10 lalu teks pada elemen HTML diperbarui seketika.',
          },
        ],
        quiz: {
          question:
            'Kata kunci manakah di JavaScript yang tepat dipakai untuk menyimpan data skor yang nilainya akan terus bertambah?',
          options: ['const', 'let', 'html', 'style'],
          correctIndex: 1,
          explanation:
            'Kata kunci let digunakan untuk variabel yang nilainya dapat diubah kembali selama program berjalan, seperti penghitung skor.',
        },
      },
      {
        id: 'tek-ai-3d',
        number: 4,
        title: 'Merancang Perintah AI & Koordinat 3D',
        subtitle: 'Struktur instruksi AI yang presisi dan sistem tiga sumbu X, Y, Z',
        readMinutes: 4,
        xpReward: 30,
        labLabel: 'Masuk ke Studio AI & Cetak 3D',
        labRoute: '/ruang/teknologi/ai-3d',
        blocks: [
          {
            type: 'heading',
            text: 'Menyusun Instruksi Terstruktur untuk Kecerdasan Buatan',
          },
          {
            type: 'paragraph',
            text: 'Model kecerdasan buatan menghasilkan keluaran yang jauh lebih akurat apabila diberi instruksi spesifik. Daripada menulis perintah singkat yang kabur, susun perintah dengan empat unsur: objek utama, gaya visual, material permukaan, dan tujuan penggunaannya.',
          },
          {
            type: 'heading',
            text: 'Memahami Tiga Sumbu Ruang X, Y, dan Z',
          },
          {
            type: 'paragraph',
            text: 'Pada pemodelan benda tiga dimensi dan mesin cetak 3D, setiap titik sudut objek ditentukan oleh tiga garis sumbu yang saling tegak lurus. Menguasai arah ketiga sumbu ini mencegah benda melayang atau bertabrakan saat dicetak.',
          },
          {
            type: 'image',
            src: '/images/books/koordinat-3d-xyz.webp',
            alt: 'Sistem Koordinat Tiga Sumbu X Y Z',
            caption: 'Gambar 4.1 — Arah pergerakan lebar X, tinggi Y, dan kedalaman Z pada ruang pemodelan 3D.',
            visualGuide:
              'Ilustrasi kubus 3D di tengah bidang grid dengan panah merah sumbu X mendatar, panah hijau sumbu Y tegak ke atas, dan panah biru sumbu Z ke arah depan-belakang.',
          },
          {
            type: 'callout',
            title: 'Rumus Cepat Mengingat Arah Sumbu',
            points: [
              'Sumbu X — Mengatur posisi dan ukuran mendatar ke kiri dan ke kanan.',
              'Sumbu Y — Mengatur ketinggian objek dari alas ke puncak.',
              'Sumbu Z — Mengatur kedalaman objek dari depan ke belakang.',
            ],
          },
        ],
        quiz: {
          question:
            'Jika sebuah model bangun 3D tampak melayang di atas meja cetak, sumbu koordinat manakah yang perlu diturunkan nilainya?',
          options: ['Sumbu X', 'Sumbu Y', 'Sumbu Z', 'Warna Tekstur'],
          correctIndex: 1,
          explanation:
            'Sumbu Y mengatur posisi vertikal ketinggian objek sehingga menurunkan nilai Y akan menempelkan alas objek ke permukaan meja.',
        },
      },
    ],
  },
};

const READ_CHAPTERS_KEY = 'bina_nusa_read_chapters_v1';

export function getBookByRoomSlug(roomSlug: string): RoomBook | null {
  return BOOKS_DATA[roomSlug] ?? null;
}

export function getReadChapterIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(READ_CHAPTERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function markChapterAsRead(chapterId: string): string[] {
  if (typeof window === 'undefined') return [];
  const current = getReadChapterIds();
  if (current.includes(chapterId)) return current;
  const updated = [...current, chapterId];
  try {
    window.localStorage.setItem(READ_CHAPTERS_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('bina-nusa-book-updated'));
  } catch {
    // Abaikan jika penyimpanan lokal penuh
  }
  return updated;
}