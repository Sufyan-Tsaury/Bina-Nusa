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
    bookTitle: 'Pustaka Lengkap Fundamental Web & Mini Project',
    description:
      'Referensi lengkap dan terstruktur mulai dari seluruh elemen HTML5, tata gaya CSS modern, logika pemrograman JavaScript, hingga perakitan Landing Page utuh.',
    chapters: [
      {
        id: 'tek-html-dasar',
        number: 1,
        title: 'HTML Dasar: Struktur Dokumen, Teks, Data, Form & Multimedia',
        subtitle:
          'Pembahasan rinci seluruh 17 topik HTML dari kerangka dasar hingga penyematan audio, video, dan tag semantik',
        readMinutes: 12,
        xpReward: 30,
        labLabel: 'Praktik HTML di Akademi Web',
        labRoute: '/ruang/teknologi/coding',
        blocks: [
          {
            type: 'heading',
            text: '1. Pengenalan HTML, Persiapan Lingkungan & Kerangka Wajib',
          },
          {
            type: 'paragraph',
            text: 'HTML (HyperText Markup Language) pertama kali dirancang oleh Tim Berners-Lee pada tahun 1991 sebagai bahasa penanda standar untuk menyusun struktur halaman web. HTML bukan bahasa pemrograman yang melakukan perhitungan logika, melainkan bahasa markup yang memberi tahu peramban bagian mana yang berfungsi sebagai judul, paragraf, tabel, tautan, formulir, maupun media.',
          },
          {
            type: 'paragraph',
            text: 'Untuk mulai menulis kode HTML, kamu hanya memerlukan penyunting kode (seperti Visual Studio Code) dan peramban web modern. Berkas utama halaman web selalu dinamai `index.html` karena server web secara otomatis mencari nama berkas tersebut pertama kali saat alamat situs dibuka.',
          },
          {
            type: 'image',
            src: '/images/books/html-struktur-dasar.webp',
            alt: 'Bagan Struktur Dasar Dokumen HTML',
            caption:
              'Gambar 1.1 — Susunan kerangka wajib HTML dari <!DOCTYPE html> hingga <head> dan <body>.',
            visualGuide:
              'Bagan kotak bertingkat menampilkan <!DOCTYPE html> di paling atas, membungkus <html>, lalu terbagi menjadi <head> (judul tab) dan <body> (<header>, <main>, <footer>).',
          },
          {
            type: 'callout',
            title: 'Fungsi Setiap Bagian Kerangka Utama HTML5',
            points: [
              '`<!DOCTYPE html>` — Deklarasi di baris pertama agar peramban merender halaman memakai standar HTML5 terbaru tanpa mode kompatibilitas lama.',
              '`<html lang="id">` — Elemen akar (root) pembungkus seluruh dokumen; atribut `lang="id"` membantu mesin pencari dan pembaca layar mengenali bahasa Indonesia.',
              '`<head>` — Ruang metadata di balik layar: memuat `<meta charset="UTF-8" />` agar simbol dan aksara tampil normal, `<meta name="viewport" ...>` untuk layar ponsel, serta `<title>` untuk nama tab peramban.',
              '`<body>` — Kanvas utama tempat seluruh konten visual diletakkan agar tampil di layar pengunjung.',
            ],
          },
          {
            type: 'heading',
            text: '2. Anatomi Tag, Atribut, dan Elemen Kosong (Void Elements)',
          },
          {
            type: 'paragraph',
            text: 'Sebagian besar elemen HTML terdiri atas tag pembuka, isi konten, dan tag penutup yang diawali garis miring (`/`). Di dalam tag pembuka dapat ditambahkan atribut berpasangan `nama="nilai"` seperti `id` (identitas unik satu elemen) atau `class` (penanda kelompok elemen). Namun, beberapa tag seperti `<br>` (pindah baris), `<hr>` (garis pemisah horizontal), dan `<img>` (gambar) bersifat tunggal tanpa tag penutup karena tidak membungkus teks.',
          },
          {
            type: 'image',
            src: '/images/books/html-anatomi-tag.webp',
            alt: 'Anatomi Tag Pembuka, Atribut, dan Tag Penutup',
            caption:
              'Gambar 1.2 — Bagian penyusun elemen HTML lengkap dengan atribut id dan class.',
            visualGuide:
              'Ilustrasi membedah baris <h1 id="judul" class="utama">Halo Nusantara</h1> dengan panah penunjuk tag pembuka, atribut, isi konten, dan tag penutup.',
          },
          {
            type: 'heading',
            text: '3. Hirarki Heading, Paragraf, dan Pemformatan Teks Lengkap',
          },
          {
            type: 'paragraph',
            text: 'HTML menyediakan enam tingkat judul dari `<h1>` (judul utama paling penting, idealnya hanya satu per halaman) hingga `<h6>` (subjudul terkecil), sementara teks isi dibungkus dalam `<p>`. Peramban otomatis menggabungkan spasi atau baris kosong berlebih di dalam kode menjadi satu spasi tunggal, sehingga perpindahan baris paksa di dalam paragraf memakai `<br>` dan pemisah antar-bagian memakai `<hr>`.',
          },
          {
            type: 'callout',
            title: 'Panduan Lengkap Tag Pemformatan & Kutipan Teks',
            points: [
              'Penekanan & Gaya: `<strong>` menebalkan teks yang bermakna penting, `<em>` memiringkan teks untuk penekanan intonasi, dan `<u>` memberi garis bawah.',
              'Notasi Ilmiah & Matematika: `<sub>` menurunkan teks ke bawah (subscript) seperti pada rumus air `H<sub>2</sub>O`, sedangkan `<sup>` menaikkan teks ke atas (superscript) seperti `10 m<sup>2</sup>`.',
              'Kutipan & Referensi: `<blockquote>` digunakan untuk blok kutipan panjang yang menjorok ke dalam, `<q>` untuk kutipan pendek di dalam kalimat, dan `<cite>` untuk menandai judul buku, artikel, atau karya.',
              'Istilah & Revisi Dokumen: `<abbr title="...">` menampilkan kepanjangan singkatan saat kursor diarahkan, `<dfn>` menandai istilah baru yang sedang dijelaskan, `<del>` mencoret teks yang dihapus, dan `<ins>` menandai teks sisipan baru.',
            ],
          },
          {
            type: 'heading',
            text: '4. Daftar (List), Tautan (Link), dan Jalur Berkas (Path)',
          },
          {
            type: 'paragraph',
            text: 'Untuk menyusun daftar, gunakan `<ol>` (Ordered List) jika urutan langkahnya berpengaruh (otomatis bernomor 1, 2, 3), atau `<ul>` (Unordered List) jika berupa poin tanpa urutan; setiap butir di dalamnya wajib dibungkus `<li>`. Untuk daftar istilah beserta penjelasannya, gunakan `<dl>` (Description List) yang berisi pasangan `<dt>` (istilah) dan `<dd>` (uraian definisi).',
          },
          {
            type: 'paragraph',
            text: 'Navigasi antarhalaman dibuat dengan tag `<a href="tujuan">Teks Tautan</a>`. Jalur tujuan bisa berupa URL penuh (`https://...`), jalur relatif menuju berkas di folder proyek (`./profil.html` untuk folder yang sama atau `../index.html` untuk naik satu tingkat folder), maupun lompatan ke bagian tertentu di halaman yang sama memakai tanda pagar (`href="#kontak"`). Tambahkan `target="_blank" rel="noopener noreferrer"` bila tautan eksternal ingin dibuka di tab baru secara aman.',
          },
          {
            type: 'heading',
            text: '5. Gambar, Tabel Data, Formulir Interaktif, Semantik & Multimedia',
          },
          {
            type: 'callout',
            title: 'Rincian Elemen Gambar, Tabel, Form, Semantik & Media',
            points: [
              'Gambar (`<img>`): Wajib menyertakan `src` (lokasi berkas gambar) dan `alt` (deskripsi teks apabila gambar gagal dimuat atau dibaca oleh tunanetra melalui screen reader).',
              'Tabel Data (`<table>`): Dibangun per baris menggunakan `<tr>`, berisi sel kepala kolom `<th>` (tebal & rata tengah otomatis) dan sel isi data `<td>`. Atribut `colspan` menggabungkan kolom ke samping, sedangkan `rowspan` menggabungkan baris ke bawah.',
              'Formulir (`<form>`): Menghimpun masukan pengguna lewat `<label>` yang terhubung dengan `<input>` berbagai tipe (`text`, `email`, `password`, `number`, `radio`, `checkbox`), pilihan dropdown `<select>` + `<option>`, teks panjang `<textarea>`, serta tombol kirim `<button type="submit">`.',
              'HTML Semantik: Menggantikan kotak generik `<div>` dengan tag bermakna jelas seperti `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, dan `<footer>` agar struktur kode mudah dibaca manusia maupun mesin pencari.',
              'Suara & Video: `<audio controls>` memutar berkas MP3/OGG dan `<video controls poster="...">` memutar video MP4/WebM. Atribut `controls` wajib ditulis agar tombol putar, jeda, dan volume muncul di layar; di dalamnya dapat diletakkan tag `<source src="..." type="...">`.',
            ],
          },
          {
            type: 'code',
            language: 'html',
            filename: 'struktur-lengkap.html',
            snippet: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Modul HTML5 Lengkap</title>
</head>
<body>
  <header>
    <h1>Portal Edukasi Web</h1>
    <nav>
      <a href="#materi">Materi</a> | <a href="#jadwal">Jadwal</a> | <a href="#daftar">Daftar</a>
    </nav>
  </header>

  <main>
    <article id="materi">
      <h2>Ringkasan Kimia &amp; Kutipan</h2>
      <p>Rumus molekul air adalah <strong>H<sub>2</sub>O</strong> dengan luas 100 m<sup>2</sup>.</p>
      <p>Standar web dikelola oleh <abbr title="World Wide Web Consortium">W3C</abbr>.</p>
      <blockquote>"Struktur dokumen yang baik adalah fondasi utama aksesibilitas web."</blockquote>
    </article>

    <section id="jadwal">
      <h2>Jadwal Kelas</h2>
      <table border="1">
        <tr>
          <th>Hari</th>
          <th>Topik</th>
        </tr>
        <tr>
          <td>Senin</td>
          <td>HTML5 &amp; Semantik</td>
        </tr>
      </table>
    </section>

    <section id="daftar">
      <h2>Formulir Pendaftaran</h2>
      <form>
        <label for="nama">Nama Lengkap:</label>
        <input id="nama" type="text" placeholder="Tulis nama..." required />
        <button type="submit">Kirim Data</button>
      </form>
    </section>

    <section>
      <h2>Media Pembelajaran</h2>
      <audio controls>
        <source src="narasi-materi.mp3" type="audio/mpeg" />
      </audio>
    </section>
  </main>

  <footer>
    <p>&copy; 2026 Akademi Web Nusantara</p>
  </footer>
</body>
</html>`,
            explanation:
              'Contoh dokumen HTML5 utuh yang menggabungkan kerangka kepala, navigasi anchor, pemformatan teks ilmiah, tabel, formulir, tag semantik, dan pemutar audio.',
          },
        ],
        quiz: {
          question:
            'Tag HTML manakah yang wajib ditambahkan pada elemen <audio> atau <video> agar tombol putar, jeda, dan pengatur volume terlihat oleh pengunjung?',
          options: ['autoplay', 'controls', 'source', 'poster'],
          correctIndex: 1,
          explanation:
            'Tanpa atribut controls, pemutar audio atau video akan tersembunyi di halaman web sehingga pengguna tidak memiliki tombol untuk menjalankannya.',
        },
      },
      {
        id: 'tek-css-dasar',
        number: 2,
        title: 'CSS Dasar: Selector, Cascade, Box Model, Flexbox & Responsif',
        subtitle:
          'Pembahasan lengkap seluruh 22 topik CSS dari sistem warna, prioritas selector, tata letak modern, hingga media query',
        readMinutes: 13,
        xpReward: 30,
        labLabel: 'Praktik CSS di Akademi Web',
        labRoute: '/ruang/teknologi/coding',
        blocks: [
          {
            type: 'heading',
            text: '1. Cara Menghubungkan CSS, Anatomi Aturan & Sistem Selector',
          },
          {
            type: 'paragraph',
            text: 'CSS (Cascading Style Sheets) mengatur seluruh tampilan visual halaman web: mulai dari palet warna, jenis huruf, jarak antar-elemen, hingga penyusunan kolom di layar komputer maupun ponsel. Satu aturan CSS selalu terdiri atas Selector (target elemen HTML) dan blok deklarasi `{ property: value; }`.',
          },
          {
            type: 'callout',
            title: 'Tiga Metode Penulisan & Ragam Selector CSS',
            points: [
              'Metode Penulisan: (1) Inline CSS langsung di atribut `style="..."` pada tag HTML; (2) Internal CSS di dalam tag `<style>` pada bagian `<head>`; dan (3) External CSS di berkas `.css` terpisah yang ditautkan memakai `<link rel="stylesheet" href="style.css" />` (paling rapi untuk proyek besar).',
              'Selector Dasar: Tag (`p`) menargetkan semua elemen sejenis; Class (`.kartu`) menargetkan banyak elemen yang memakai atribut `class="kartu"`; ID (`#utama`) menargetkan satu elemen unik dengan `id="utama"`; Universal (`*`) memilih seluruh elemen.',
              'Selector Kombinasi: Grouping (`h1, h2`) memberi gaya sama ke beberapa target; Descendant (`nav a`) memilih semua `<a>` di dalam `<nav>`; Child (`ul > li`) memilih anak langsung; Adjacent (`h2 + p`) memilih `<p>` tepat setelah `<h2>`.',
              'Urutan Prioritas Cascade: Jika dua aturan bertabrakan pada elemen yang sama, prioritas tertinggi dimenangkan oleh Inline CSS, diikuti ID (`#`), lalu Class/Pseudo-class (`.`), kemudian Tag biasa, dan terakhir sifat warisan (inheritance) dari induknya.',
            ],
          },
          {
            type: 'heading',
            text: '2. Pewarnaan, Gradien, Tipografi & Satuan Ukuran',
          },
          {
            type: 'paragraph',
            text: 'Warna dalam CSS dapat ditulis menggunakan nama standar (`navy`, `white`), kode Heksadesimal 6 digit (`#0B1741`), format `rgb(11, 23, 65)`, atau `rgba(11, 23, 65, 0.85)` serta `hsla()` ketika membutuhkan tingkat transparansi (nilai alpha dari `0` bening hingga `1` pekat). Untuk latar belakang modern, properti `background: linear-gradient(135deg, #081236, #1554B8)` menciptakan gradasi mulus tanpa memerlukan berkas gambar.',
          },
          {
            type: 'paragraph',
            text: 'Pada pengaturan tipografi, `font-family` selalu ditulis berurutan sebagai cadangan (misalnya `\'Inter\', system-ui, sans-serif`). Gunakan satuan tetap `px` untuk garis tepi tipis, dan satuan relatif `rem` (mengacu ukuran huruf akar dokumen, default `16px`), `%`, `vw` (lebar layar), atau `vh` (tinggi layar) agar ukuran teks dan tata letak mudah menyesuaikan berbagai perangkat.',
          },
          {
            type: 'heading',
            text: '3. CSS Box Model, Display, Position & Interaksi Pseudo-Class',
          },
          {
            type: 'paragraph',
            text: 'Peramban memperlakukan setiap elemen HTML sebagai kotak persegi panjang yang tersusun atas empat lapisan konsentris dari dalam ke luar. Menambahkan aturan global `* { box-sizing: border-box; }` sangat dianjurkan agar nilai `padding` dan `border` dihitung di dalam total `width`, sehingga kotak tidak melebar melebihi batas layar.',
          },
          {
            type: 'image',
            src: '/images/books/css-box-model.webp',
            alt: 'Diagram Empat Lapisan CSS Box Model',
            caption:
              'Gambar 2.1 — Susunan lapisan kotak CSS dari dalam ke luar: Content, Padding, Border, dan Margin.',
            visualGuide:
              'Diagram empat kotak bersarang dengan warna berbeda: kotak terdalam untuk isi konten, lapisan kedua padding, garis tepi border, dan ruang luar margin.',
          },
          {
            type: 'callout',
            title: 'Kontrol Perilaku Kotak, Posisi & Interaksi Pengguna',
            points: [
              'Display: `block` memenuhi satu baris penuh ke samping (`div`, `p`, `h1`); `inline` hanya selebar isinya dan tidak bisa diatur tingginya (`span`, `a`); `inline-block` sejajar ke samping tetapi tetap menerima `width`, `height`, dan `padding`; `none` menyembunyikan elemen sepenuhnya.',
              'Border & Bayangan: `border: 2px solid #1DB954` memberi garis tepi, `border-radius: 12px` melengkungkan sudut kartu (`50%` menghasilkan lingkaran), dan `box-shadow` memberi efek kedalaman.',
              'Position & Z-Index: `static` adalah posisi normal; `relative` menggeser elemen dari posisi asalnya sekaligus menjadi patokan bagi elemen anak `absolute`; `fixed` menempel tetap di layar meski digulir; `sticky` menempel saat mencapai batas gulir tertentu; `z-index` mengatur urutan tumpukan depan-belakang.',
              'Pseudo-Class Interaktif: `:hover` aktif saat kursor melintas di atas tombol/tautan, `:active` saat tombol sedang ditekan, `:focus` saat kolom formulir sedang diketik, dan `:nth-child(even)` berguna mewarnai baris tabel selang-seling.',
            ],
          },
          {
            type: 'heading',
            text: '4. Tata Letak Modern: Flexbox, CSS Grid, Transisi & Media Query',
          },
          {
            type: 'paragraph',
            text: 'Untuk menyusun komponen satu arah (baris atau kolom) seperti bilah navigasi, gunakan `display: flex` bersama `justify-content: space-between` (merenggangkan item ke ujung kiri dan kanan), `align-items: center` (meratakan vertikal di tengah), serta `gap` untuk jarak antar-item. Sementara untuk kisi dua dimensi (baris dan kolom sekaligus) seperti galeri kartu, gunakan `display: grid` dengan `grid-template-columns: repeat(3, 1fr)`.',
          },
          {
            type: 'paragraph',
            text: 'Agar perubahan warna atau gerakan kartu terasa halus, tambahkan `transition: all 0.25s ease` dan `transform: translateY(-3px)`. Terakhir, gunakan `@media (max-width: 768px)` (Media Query) untuk mengubah susunan kolom berdampingan menjadi satu kolom vertikal saat halaman dibuka di layar ponsel.',
          },
          {
            type: 'code',
            language: 'css',
            filename: 'style.css',
            snippet: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  background-color: #f4f7fc;
  color: #0b1741;
  line-height: 1.6;
}

.navbar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 24px;
  background: #081236;
  color: #ffffff;
}

.grid-kartu {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  padding: 24px;
}

.kartu {
  background: #ffffff;
  padding: 20px;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  box-shadow: 0 4px 12px rgba(8, 18, 54, 0.06);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.kartu:hover {
  transform: translateY(-3px);
  border-color: #1db954;
}

@media (max-width: 640px) {
  .grid-kartu {
    grid-template-columns: 1fr;
  }
}`,
            explanation:
              'Lembar gaya lengkap yang menggabungkan reset box-sizing, navbar sticky dengan Flexbox, tata letak kartu CSS Grid, efek hover halus, dan aturan responsif ponsel.',
          },
        ],
        quiz: {
          question:
            'Properti CSS manakah yang memastikan nilai padding dan border ikut dihitung di dalam total lebar (width) elemen sehingga kotak tidak melebar keluar batas?',
          options: [
            'display: inline-block;',
            'box-sizing: border-box;',
            'overflow: hidden;',
            'position: relative;',
          ],
          correctIndex: 1,
          explanation:
            'box-sizing: border-box menjaga lebar total elemen tetap sesuai nilai width yang ditetapkan meskipun diberi padding dan border.',
        },
      },
      {
        id: 'tek-js-dasar',
        number: 3,
        title: 'JavaScript Dasar: Variabel, Logika, Array, Fungsi & DOM',
        subtitle:
          'Pembahasan menyeluruh seluruh 29 topik JavaScript dari tipe data, percabangan, perulangan, hingga manipulasi halaman langsung',
        readMinutes: 14,
        xpReward: 35,
        labLabel: 'Praktik JS di Akademi Web',
        labRoute: '/ruang/teknologi/coding',
        blocks: [
          {
            type: 'heading',
            text: '1. Menghubungkan JavaScript, Variabel & Tipe Data Dasar',
          },
          {
            type: 'paragraph',
            text: 'JavaScript adalah bahasa pemrograman yang berjalan langsung di peramban untuk mengolah data, memeriksa validitas formulir, dan memperbarui tampilan halaman secara real-time tanpa memuat ulang halaman. Skrip eksternal ditautkan lewat `<script src="app.js" defer></script>`—atribut `defer` memastikan skrip dijalankan tepat setelah seluruh kerangka HTML selesai dimuat.',
          },
          {
            type: 'paragraph',
            text: 'Gunakan `const` untuk menyimpan nilai tetap yang tidak akan ditimpa ulang (pilihan utama secara default), dan gunakan `let` hanya untuk variabel yang nilainya memang berubah seperti penghitung skor. Hindari `var` karena cakupan bloknya rawan menimbulkan bug.',
          },
          {
            type: 'image',
            src: '/images/books/js-alur-interaksi.webp',
            alt: 'Alur Eksekusi Logika JavaScript',
            caption:
              'Gambar 3.1 — Alur data masukan diproses fungsi JavaScript lalu mengubah tampilan halaman.',
            visualGuide:
              'Diagram tiga langkah berurutan: kejadian klik atau input data, kotak fungsi JavaScript mengecek percabangan if-else, lalu hasil tampil di konsol dan layar.',
          },
          {
            type: 'callout',
            title: 'Tipe Data & Operator Penting dalam JavaScript',
            points: [
              'Tipe Data Primitif: `String` (teks dalam tanda kutip atau backtick `` `Halo ${nama}` `` untuk template literal), `Number` (bilangan bulat maupun desimal), `Boolean` (`true` atau `false`), `undefined` (variabel belum diisi nilai), dan `null` (nilai kosong yang disengaja). Jika operasi matematika gagal (misalnya teks dikali angka), hasilnya adalah `NaN` (Not a Number).',
              'Operator Aritmetika & Penugasan: `+`, `-`, `*`, `/`, sisa bagi modulus `%`, pangkat `**`, serta penyingkat seperti `skor += 10` atau `hitung++`.',
              'Perbandingan Ketat: Selalu gunakan `===` (sama nilai sekaligus sama tipe data) dan `!==`, bukan `==` yang dapat memicu konversi tipe otomatis yang membingungkan.',
              'Operator Logika: `&&` (DAN — bernilai benar hanya jika kedua syarat terpenuhi), `||` (ATAU — bernilai benar jika salah satu syarat terpenuhi), dan `!` (NOT — membalik nilai boolean).',
            ],
          },
          {
            type: 'heading',
            text: '2. Percabangan Keputusan & Perulangan Otomatis',
          },
          {
            type: 'paragraph',
            text: 'Untuk membuat program mengambil keputusan berdasarkan kondisi tertentu, gunakan struktur `if (syarat) { ... } else if (syaratLain) { ... } else { ... }`. Jika memeriksa banyak nilai pasti dari satu variabel yang sama (seperti kode hari atau status menu), `switch (nilai) { case ...: break; default: ... }` membuat kode lebih terstruktur. Untuk pilihan singkat dua cabang, gunakan operator ternary: `const status = nilai >= 75 ? "Lulus" : "Remedial";`.',
          },
          {
            type: 'paragraph',
            text: 'Perulangan mengeksekusi blok kode berkali-kali secara otomatis: `for (let i = 0; i < 5; i++)` dipakai saat jumlah putarannya sudah diketahui, `while (kondisi)` berjalan selama syarat bernilai benar, dan `do...while` menjamin kode dijalankan minimal satu kali sebelum memeriksa syarat. Di dalam perulangan, `break` menghentikan loop sepenuhnya, sedangkan `continue` melompati satu putaran saat ini dan langsung lanjut ke putaran berikutnya.',
          },
          {
            type: 'heading',
            text: '3. Array, Objek & Fungsi Modular',
          },
          {
            type: 'callout',
            title: 'Mengolah Kumpulan Data & Membungkus Logika',
            points: [
              'Array & Indeks Nol: `const daftar = ["HTML", "CSS", "JS"]` menyimpan daftar berurutan dengan indeks pertama selalu `0` (`daftar[0]` bernilai `"HTML"`). Method `.push()` menambah item di akhir, `.pop()` menghapus item terakhir, `.join(", ")` menggabungkan array menjadi string, `.slice()` menyalin sebagian irisan array, dan `.splice()` menyisipkan atau menghapus item di posisi tertentu.',
              'Method Array Modern: `.map()` mengubah setiap item menjadi array baru, `.filter()` menyaring item yang lolos syarat tertentu, dan `.find()` mencari satu item pertama yang cocok.',
              'Objek (`{ key: value }`): Menyimpan data terstruktur berpasangan kunci-nilai, misalnya `const peserta = { nama: "Budi", skor: 90 }`, yang diakses memakai titik (`peserta.nama`).',
              'Fungsi & Scope: Fungsi dapat ditulis dengan deklarasi `function hitungTotal(harga, qty) { return harga * qty; }` maupun arrow function `const hitungTotal = (harga, qty) => harga * qty;`. Variabel yang dibuat di dalam fungsi atau blok `{ }` bersifat lokal dan tidak mencemari variabel global di luarnya.',
            ],
          },
          {
            type: 'heading',
            text: '4. Manipulasi DOM & Event Listener pada Halaman Web',
          },
          {
            type: 'paragraph',
            text: 'DOM (Document Object Model) adalah representasi pohon elemen HTML yang dapat dikendalikan JavaScript. Gunakan `document.getElementById("id-elemen")` atau `document.querySelector(".class-elemen")` untuk memilih elemen, ubah teksnya lewat `.textContent`, baca isian kotak input lewat `.value`, ubah kelas gayanya lewat `.classList.toggle("aktif")`, dan dengarkan aksi pengguna dengan `tombol.addEventListener("click", () => { ... })`.',
          },
          {
            type: 'code',
            language: 'javascript',
            filename: 'app.js',
            snippet: `const pesertaKelas = [
  { nama: 'Ayu', nilai: 88 },
  { nama: 'Bagas', nilai: 70 },
  { nama: 'Citra', nilai: 94 },
];

function ringkasKelulusan(daftar, kkm = 75) {
  const yangLulus = daftar.filter((siswa) => siswa.nilai >= kkm);
  const daftarNama = yangLulus.map((siswa) => siswa.nama).join(', ');
  return \`Lulus (\${yangLulus.length}/\${daftar.length}): \${daftarNama}\`;
}

console.log(ringkasKelulusan(pesertaKelas));

// Contoh koneksi ke elemen DOM saat tombol diklik
const tombolCek = document.querySelector('#btn-cek');
const outputTeks = document.querySelector('#hasil-cek');

if (tombolCek && outputTeks) {
  tombolCek.addEventListener('click', () => {
    outputTeks.textContent = ringkasKelulusan(pesertaKelas);
  });
}`,
            explanation:
              'Skrip lengkap yang memadukan array of objects, fungsi dengan parameter default, method filter dan map, template literal, serta DOM event listener.',
          },
        ],
        quiz: {
          question:
            'Method array JavaScript manakah yang digunakan untuk menyaring elemen-elemen yang memenuhi syarat tertentu dan mengembalikannya sebagai array baru?',
          options: ['.join()', '.filter()', '.pop()', '.slice()'],
          correctIndex: 1,
          explanation:
            'Method .filter() mengevaluasi setiap elemen terhadap fungsi kondisi dan mengembalikan array baru berisi elemen yang bernilai true.',
        },
      },
      {
        id: 'tek-landing-project',
        number: 4,
        title: 'Mini Project: Merakit Landing Page Website Utuh',
        subtitle:
          'Panduan arsitektur penuh menggabungkan struktur HTML, tata gaya CSS, dan interaksi JavaScript menjadi satu halaman siap pakai',
        readMinutes: 10,
        xpReward: 40,
        labLabel: 'Buka Mini Project di Akademi Web',
        labRoute: '/ruang/teknologi/coding',
        blocks: [
          {
            type: 'heading',
            text: '1. Arsitektur Tiga Lapisan dalam Satu Halaman Web',
          },
          {
            type: 'paragraph',
            text: 'Sebuah halaman web utuh selalu bekerja melalui kolaborasi tiga berkas terpisah dengan tanggung jawab jelas: HTML menyusun kerangka dan konten semantik, CSS membentuk identitas visual dan tata letak responsif, sedangkan JavaScript menghidupkan kalkulasi dan respons interaktif saat pengguna menekan tombol.',
          },
          {
            type: 'image',
            src: '/images/books/landing-page-wireframe.webp',
            alt: 'Struktur Tata Letak Landing Page Website',
            caption:
              'Gambar 4.1 — Susunan bagian Landing Page dari Navbar, Hero Section, Konten & Tabel, hingga Formulir Reservasi.',
            visualGuide:
              'Skema kerangka halaman web vertikal dari atas ke bawah: bilah Navbar, kotak Hero Banner lebar, kartu daftar & tabel jadwal, serta kotak formulir reservasi dengan tombol hijau.',
          },
          {
            type: 'callout',
            title: 'Lima Tahap Perakitan Landing Page Jelajah Nusantara',
            points: [
              'Tahap 1 — Bilah Navigasi & Hero Section (HTML): Membuat `<nav class="navbar">` berisi merek dan menu, diikuti `<header class="hero">` dengan judul utama `<h1>` serta kalimat penawaran singkat.',
              'Tahap 2 — Daftar Fasilitas & Tabel Paket (HTML): Menyajikan keunggulan layanan dengan `<ul>` dan rincian harga destinasi menggunakan `<table>`, `<th>`, dan `<td>`.',
              'Tahap 3 — Formulir Reservasi Wisata (HTML): Menyediakan kolom `<input id="input-nama">`, `<input id="input-tiket" type="number">`, tombol aksi `<button id="btn-pesan">`, dan wadah keluaran `<div id="hasil-pesanan">`.',
              'Tahap 4 — Tata Gaya Visual & Responsif (CSS): Menerapkan `display: flex` pada navbar, gradasi biru laut pada hero, kartu putih ber-`border-radius`, serta tombol hijau kontras.',
              'Tahap 5 — Logika Kalkulasi Otomatis (JavaScript): Membaca nilai masukan nama dan jumlah tiket saat tombol diklik, mengalikan dengan harga satuan Rp 1.500.000, lalu menampilkan konfirmasi total biaya ke layar.',
            ],
          },
          {
            type: 'heading',
            text: '2. Kode Sumber Lengkap & Terintegrasi',
          },
          {
            type: 'code',
            language: 'html',
            filename: 'landing-page-utuh.html',
            snippet: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Jelajah Nusantara — Paket Wisata Edukasi</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, sans-serif; background: #f1f5f9; color: #0f172a; }
    .navbar { display: flex; justify-content: space-between; align-items: center; background: #081236; color: #fff; padding: 14px 20px; }
    .hero { background: linear-gradient(135deg, #0b1741, #1554b8); color: #fff; padding: 32px 20px; }
    .hero h1 { font-size: 24px; margin-bottom: 8px; }
    .kartu { background: #fff; margin: 16px; padding: 20px; border-radius: 12px; border: 1px solid #cbd5e1; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; }
    th { background: #0b1741; color: #fff; padding: 8px; text-align: left; }
    td { border: 1px solid #cbd5e1; padding: 8px; }
    input { padding: 8px 12px; border: 1px solid #94a3b8; border-radius: 8px; margin-right: 8px; }
    #btn-pesan { background: #1db954; color: #fff; border: none; padding: 9px 16px; border-radius: 8px; font-weight: bold; cursor: pointer; }
    #hasil-pesanan { margin-top: 12px; font-weight: bold; color: #065f46; }
  </style>
</head>
<body>
  <nav class="navbar">
    <strong>Jelajah Nusantara</strong>
    <span>Paket • Jadwal • Reservasi</span>
  </nav>

  <header class="hero">
    <h1>Eksplorasi Keindahan Raja Ampat &amp; Bromo</h1>
    <p>Paket perjalanan edukasi dan budaya Nusantara bersama pemandu lokal berpengalaman.</p>
  </header>

  <main>
    <section class="kartu">
      <h2>Fasilitas &amp; Jadwal Keberangkatan</h2>
      <ul>
        <li>Transportasi Lokal &amp; Penginapan Nyaman</li>
        <li>Dokumentasi Perjalanan &amp; Pemandu Budaya</li>
      </ul>
      <table>
        <tr>
          <th>Destinasi</th>
          <th>Durasi</th>
          <th>Biaya / Orang</th>
        </tr>
        <tr>
          <td>Raja Ampat</td>
          <td>4 Hari 3 Malam</td>
          <td>Rp 1.500.000</td>
        </tr>
      </table>
    </section>

    <section class="kartu">
      <h2>Formulir Reservasi Wisata</h2>
      <input id="input-nama" type="text" placeholder="Nama Pemesan" />
      <input id="input-tiket" type="number" value="2" min="1" style="width: 75px;" />
      <button id="btn-pesan" type="button">Hitung &amp; Pesan</button>
      <div id="hasil-pesanan"></div>
    </section>
  </main>

  <script>
    const tombolPesan = document.getElementById('btn-pesan');
    tombolPesan.addEventListener('click', () => {
      const nama = document.getElementById('input-nama').value.trim() || 'Tamu Nusantara';
      const jumlah = Math.max(1, Number(document.getElementById('input-tiket').value) || 1);
      const total = jumlah * 1500000;
      document.getElementById('hasil-pesanan').textContent =
        \`Terima kasih \${nama}! Total \${jumlah} tiket: Rp \${total.toLocaleString('id-ID')}\`;
    });
  </script>
</body>
</html>`,
            explanation:
              'Berkas HTML mandiri yang sudah menggabungkan seluruh komponen struktur HTML5, gaya CSS, dan logika JavaScript sehingga langsung berjalan saat dibuka di peramban.',
          },
        ],
        quiz: {
          question:
            'Saat membangun interaksi tombol pesan di JavaScript, pasangan perintah DOM manakah yang digunakan untuk menangkap aksi klik dan menampilkan teks total biaya ke layar?',
          options: [
            'querySelectorAll dan console.log',
            'addEventListener("click", ...) dan textContent',
            'classList.remove dan border-collapse',
            'Math.random dan display: flex',
          ],
          correctIndex: 1,
          explanation:
            'addEventListener("click", ...) menjalankan fungsi ketika tombol ditekan, sedangkan properti textContent memperbarui isi teks pada elemen hasil di layar.',
        },
      },
    ],
  },

  sains: {
    roomSlug: 'sains',
    roomTitle: 'Ruang Sains',
    bookTitle: 'Pustaka Lengkap Biologi Sel & Listrik Dinamis',
    description:
      'Panduan lengkap mengamati struktur sel dengan mikroskop cahaya serta memahami rangkaian listrik seri-paralel, Hukum Ohm, konduktor-isolator, dan energi terbarukan.',
    chapters: [
      {
        id: 'sains-biologi-sel',
        number: 1,
        title: 'Mikroskop Cahaya, Sel Prokariotik-Eukariotik & Organel Sel',
        subtitle:
          'Mengenal cara kerja lensa mikroskop serta membedakan struktur sel tumbuhan, sel hewan, bakteri, dan protista',
        readMinutes: 10,
        xpReward: 30,
        labLabel: 'Praktik di Lab Mikroskop Sel',
        labRoute: '/ruang/sains',
        blocks: [
          {
            type: 'heading',
            text: '1. Mengenal Sel dan Cara Kerja Mikroskop Cahaya',
          },
          {
            type: 'paragraph',
            text: 'Bayangkan sebuah rumah yang tersusun dari ribuan batu bata. Tubuh tumbuhan, hewan, dan manusia juga tersusun dari unit penyusun terkecil yang disebut `sel`. Karena ukuran rata-rata sel hanya sekitar 1 hingga 100 mikrometer, kita membutuhkan mikroskop cahaya yang menggabungkan `lensa objektif` di dekat kaca preparat dan `lensa okuler` di dekat mata untuk memperbesar bayangan hingga 400 kali.',
          },
          {
            type: 'callout',
            title: 'Bagian Utama Mikroskop & Tingkat Perbesaran',
            points: [
              'Perbesaran `40x` (Okuler 10x × Objektif 4x) — Melihat area preparat secara luas untuk mencari posisi sel dan menggesernya ke tengah bidang pandang.',
              'Perbesaran `100x` (Okuler 10x × Objektif 10x) — Mengamati susunan antarsel serta bentuk keseluruhan organisme bersel satu.',
              'Perbesaran `400x` (Okuler 10x × Objektif 40x) — Melihat organel di dalam sel secara rinci seperti butiran hijau kloroplas, nukleus, dan vakuola.',
              'Lampu Kondensor & Sekrup Fokus — Kondensor menyinari spesimen dari bawah agar tampak terang, sedangkan sekrup fokus menggeser jarak lensa hingga bayangan sel terlihat tajam.',
              'Pewarnaan & Kontras Fase — Pewarna `Metilen Biru` memperjelas inti sel yang bening, sedangkan filter kontras fase menonjolkan tepian membran sel.',
            ],
          },
          {
            type: 'heading',
            text: '2. Perbedaan Sel Prokariotik dan Sel Eukariotik',
          },
          {
            type: 'paragraph',
            text: 'Perbedaan paling mendasar antara sel bakteri dengan sel tumbuhan maupun hewan terletak pada ada tidaknya selubung membran yang membungkus inti sel. Sel `prokariotik` belum memiliki membran inti sehingga materi genetiknya berkumpul bebas di daerah `nukleoid`, sedangkan sel `eukariotik` sudah memiliki inti sejati (`nukleus`) dan organel bermembran yang lengkap.',
          },
          {
            type: 'heading',
            text: '3. Bagian-Bagian Sel (Organel) dan Fungsinya',
          },
          {
            type: 'callout',
            title: 'Perbandingan Organel Pada Setiap Spesimen Uji',
            points: [
              'Sel Tumbuhan (`Daun Elodea`) — Berbentuk kaku seperti kotak karena dilindungi `Dinding Sel` selulosa, memiliki `Kloroplas` hijau untuk fotosintesis, serta `Vakuola Tengah` besar penyimpan cadangan air.',
              'Sel Hewan (`Sel Epitel Pipi`) — Berbentuk lentur karena tidak memiliki dinding sel dan hanya dibungkus `Membran Plasma`; memiliki `Nukleus` sebagai pusat kendali genetik dan `Mitokondria` penghasil energi ATP.',
              'Sel Prokariotik (`Bakteri Bacillus subtilis`) — Berukuran sangat kecil (0,5 – 5 µm), tidak memiliki membran inti maupun mitokondria, dan memakai `Flagela` untuk bergerak.',
              'Protista Air Tawar (`Paramecium caudatum`) — Bergerak memakai rambut getar `Silia` dan memiliki `Vakuola Kontraktil` yang memompa kelebihan air keluar agar sel tidak pecah di air tawar.',
            ],
          },
        ],
        quiz: {
          question:
            'Organel pada Paramecium caudatum yang berfungsi memompa kelebihan air keluar dari tubuh sel agar tidak pecah di lingkungan air tawar adalah...',
          options: [
            'Kloroplas',
            'Vakuola kontraktil',
            'Dinding sel selulosa',
            'Nukleoid',
          ],
          correctIndex: 1,
          explanation:
            'Vakuola kontraktil bekerja seperti pompa air otomatis pada protista air tawar untuk menjaga keseimbangan tekanan osmosis di dalam sel.',
        },
      },
      {
        id: 'sains-rangkaian-listrik',
        number: 2,
        title: 'Rangkaian Listrik Dasar, Seri & Paralel',
        subtitle:
          'Memahami syarat mengalirnya arus listrik, fungsi sakelar, serta perbedaan pembagian tegangan pada rangkaian seri dan paralel',
        readMinutes: 9,
        xpReward: 30,
        labLabel: 'Praktik di Lab Listrik & Energi',
        labRoute: '/ruang/sains',
        blocks: [
          {
            type: 'heading',
            text: '1. Syarat Mengalirnya Arus Listrik & Peran Sakelar',
          },
          {
            type: 'paragraph',
            text: 'Arus listrik adalah aliran muatan listrik dari kutub positif baterai (`+`) menuju kutub negatif (`-`) melalui kabel penghantar. Lampu indikator hanya akan menyala apabila seluruh kabel dan komponen terhubung membentuk `rangkaian tertutup` tanpa ada jalur yang terputus.',
          },
          {
            type: 'paragraph',
            text: '`Sakelar` berperan sebagai jembatan penghubung dan pemutus aliran arus. Ketika sakelar ditutup (`ON`), rangkaian menjadi tertutup sehingga arus mengalir dan lampu menyala; ketika sakelar dibuka (`OFF`), aliran terputus dan lampu padam.',
          },
          {
            type: 'heading',
            text: '2. Perbandingan Rangkaian Seri dan Rangkaian Paralel',
          },
          {
            type: 'callout',
            title: 'Ciri Utama Susunan Seri vs Susunan Paralel',
            points: [
              'Jalur Kabel — Rangkaian `Seri` hanya memiliki satu jalur tunggal tanpa cabang, sedangkan rangkaian `Paralel` memiliki dua atau lebih jalur bercabang.',
              'Nyala Lampu & Pembagian Tegangan — Pada rangkaian seri, tegangan baterai terbagi ke setiap lampu sehingga nyalanya lebih redup. Pada rangkaian paralel, setiap cabang menerima tegangan penuh baterai sehingga semua lampu menyala terang.',
              'Pengaruh Sakelar & Komponen Putus — Pada susunan seri, satu sakelar mengendalikan seluruh lampu sekaligus dan jika satu lampu putus maka semua lampu ikut padam. Pada susunan paralel, tiap cabang dapat memakai sakelar sendiri sehingga instalasi listrik rumah dipasang secara paralel.',
            ],
          },
        ],
        quiz: {
          question:
            'Mengapa instalasi lampu di setiap ruangan rumah dipasang menggunakan rangkaian paralel dibandingkan rangkaian seri?',
          options: [
            'Agar tegangan listrik turun setengahnya di setiap ruangan',
            'Agar setiap lampu menyala terang dan dapat dinyalakan atau dimatikan secara terpisah',
            'Karena rangkaian paralel hanya memakai satu jalur kabel tanpa cabang',
            'Supaya semua lampu rumah padam bersamaan saat satu bohlam putus',
          ],
          correctIndex: 1,
          explanation:
            'Pada rangkaian paralel, setiap cabang memperoleh tegangan penuh dari sumber listrik dan memiliki jalur masing-masing sehingga sakelar tiap ruangan bekerja mandiri.',
        },
      },
      {
        id: 'sains-hukum-ohm',
        number: 3,
        title: 'Hukum Ohm, Daya Listrik & Batas Aman Arus (Overload)',
        subtitle:
          'Menghitung kuat arus I = V / R dan daya P = V × I serta mencegah kerusakan komponen akibat arus berlebih',
        readMinutes: 11,
        xpReward: 35,
        labLabel: 'Uji Hukum Ohm di Lab Listrik',
        labRoute: '/ruang/sains',
        blocks: [
          {
            type: 'heading',
            text: '1. Hubungan Tegangan (V), Hambatan (R) dan Kuat Arus (I)',
          },
          {
            type: 'paragraph',
            text: 'Di dalam rangkaian listrik terdapat tiga besaran utama yang saling berkaitan: `Tegangan Listrik (V)` dalam satuan Volt sebagai dorongan dari sumber baterai, `Hambatan Listrik (R)` dalam satuan Ohm (`Ω`) sebagai penahan laju elektron, dan `Kuat Arus Listrik (I)` dalam satuan Ampere (`A`).',
          },
          {
            type: 'paragraph',
            text: 'Sesuai `Hukum Ohm`, kuat arus berbanding lurus dengan tegangan dan berbanding terbalik dengan hambatan: `I = V / R`. Sebagai contoh, baterai `12 V` yang dihubungkan ke hambatan total `20 Ω` menghasilkan kuat arus `I = 12 / 20 = 0,60 A`. Sementara besar daya listrik dihitung memakai rumus `P = V × I` (satuan Watt).',
          },
          {
            type: 'heading',
            text: '2. Fungsi Resistor & Bahaya Arus Berlebih (Overload)',
          },
          {
            type: 'callout',
            title: 'Batas Arus Aman Komponen Beban (Hambatan Dalam 10 Ω)',
            points: [
              'Bohlam Pijar — Batas arus aman maksimal `1,5 A`; jika melebihi batas, filamen kawat terlalu panas lalu putus sehingga lampu padam.',
              'Motor Kipas DC — Batas arus aman maksimal `2,0 A`; jika kelebihan beban, kumparan motor panas dan berhenti berputar.',
              'Buzzer Alarm — Batas arus aman maksimal `1,1 A`; arus berlebih merusak elemen penghasil suara.',
              'Peran Resistor — Pemasangan `resistor` memperbesar hambatan total rangkaian sehingga kuat arus `I` turun ke zona aman.',
            ],
          },
        ],
        quiz: {
          question:
            'Sebuah sumber baterai 12 Volt dihubungkan ke rangkaian dengan hambatan total 24 Ohm. Berapakah kuat arus listrik yang mengalir menurut Hukum Ohm?',
          options: ['0,5 Ampere', '2,0 Ampere', '12 Ampere', '288 Ampere'],
          correctIndex: 0,
          explanation:
            'Menggunakan rumus Hukum Ohm I = V / R, diperoleh I = 12 V / 24 Ω = 0,5 Ampere.',
        },
      },
      {
        id: 'sains-konduktor-energi',
        number: 4,
        title: 'Konduktor-Isolator, Energi Terbarukan & Sel Volta Jeruk',
        subtitle:
          'Menguji daya hantar listrik berbagai benda di sekitar kita serta membangkitkan listrik dari surya, angin, dan buah jeruk',
        readMinutes: 10,
        xpReward: 35,
        labLabel: 'Eksperimen Bahan & Energi di Lab',
        labRoute: '/ruang/sains',
        blocks: [
          {
            type: 'heading',
            text: '1. Konduktor Baik, Konduktor Lemah, dan Isolator',
          },
          {
            type: 'paragraph',
            text: 'Kemampuan suatu benda menghantarkan arus listrik bergantung pada susunan partikel di dalamnya. Logam memiliki banyak elektron bebas sehingga mudah dialiri arus, sedangkan plastik dan karet mengikat elektronnya dengan kuat sehingga menghambat arus.',
          },
          {
            type: 'callout',
            title: 'Hasil Pengujian Daya Hantar Bahan Sehari-hari',
            points: [
              'Konduktor Baik (`Koin Tembaga 0,5 Ω` & `Kunci Besi 2 Ω`) — Hambatan sangat kecil sehingga arus mengalir deras dan lampu indikator menyala terang.',
              'Konduktor Lemah / Elektrolit (`Isi Pensil Grafit 18 Ω` & `Air Garam 25 Ω`) — Mampu menghantarkan listrik lewat karbon grafit atau ion garam terlarut, tetapi hambatannya cukup besar sehingga lampu menyala redup.',
              'Isolator (`Air Murni 5 kΩ`, `Karet Penghapus 100 kΩ` & `Penggaris Plastik 100 kΩ`) — Hambatan sangat besar sehingga arus tertahan dan lampu tetap padam; dipakai sebagai pembungkus kabel agar aman disentuh.',
            ],
          },
          {
            type: 'heading',
            text: '2. Pembangkit Energi Terbarukan & Baterai Buah Jeruk (Sel Volta)',
          },
          {
            type: 'paragraph',
            text: 'Energi listrik dapat dibangkitkan secara bersih dari alam memakai `Panel Surya` (sel fotovoltaik yang mengubah cahaya matahari langsung menjadi listrik) maupun `Turbin Angin` (tiupan angin memutar baling-baling untuk menggerakkan generator).',
          },
          {
            type: 'paragraph',
            text: 'Kita juga dapat merakit `Sel Volta` sederhana dari buah jeruk: cairan asam sitrat bertindak sebagai larutan `elektrolit` yang bereaksi dengan lempeng seng (`-`) dan tembaga (`+`). Satu buah jeruk menghasilkan tegangan sekitar `0,9 V`, sehingga untuk menyalakan lampu LED hijau yang membutuhkan minimal `2,5 V`, diperlukan sedikitnya `3 buah jeruk` yang dirangkai seri (`3 × 0,9 V = 2,7 V`).',
          },
        ],
        quiz: {
          question:
            'Satu sel baterai buah jeruk menghasilkan tegangan 0,9 Volt. Berapa jumlah minimal buah jeruk yang harus dirangkai seri agar mampu menyalakan lampu LED hijau yang membutuhkan tegangan minimal 2,5 Volt?',
          options: ['1 buah jeruk', '2 buah jeruk', '3 buah jeruk', '5 buah jeruk'],
          correctIndex: 2,
          explanation:
            'Dengan 3 buah jeruk dirangkai seri, tegangan totalnya menjadi 3 × 0,9 V = 2,7 Volt, sehingga sudah melampaui ambang minimal 2,5 Volt untuk menyalakan LED hijau.',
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