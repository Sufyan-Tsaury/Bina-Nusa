export type CodingTrack = 'html' | 'css' | 'js';

export interface MateriCodeSnippet {
  filename: string;
  language: string;
  code: string;
}

export interface MateriChapterItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
  tableHeaders?: string[];
  tableRows?: string[][];
  codeBlocks?: MateriCodeSnippet[];
  tip?: string;
}

export interface CodingMateriItem extends MateriChapterItem {
  track: CodingTrack;
}

export const CODING_MATERI_LIST: CodingMateriItem[] = [
  // =========================================================================
  // BAGIAN 1: MODUL LENGKAP HTML DASAR (BAB 01 - 17)
  // =========================================================================
  {
    id: 'html-01',
    track: 'html',
    number: '01',
    title: 'Apa Itu HTML?',
    summary: 'Memahami fondasi utama pembentuk seluruh halaman web di internet serta anatomi dasar tag.',
    paragraphs: [
      'HTML adalah singkatan dari HyperText Markup Language. HTML bukanlah bahasa pemrograman (karena tidak memiliki logika percabangan seperti if-else atau perulangan), melainkan bahasa markah (markup language) yang berfungsi menyusun struktur dan kerangka konten sebuah halaman web.',
      'Sebagian besar elemen HTML ditulis menggunakan pasangan tag pembuka dan tag penutup yang mengapit konten di tengahnya. Tag penutup selalu diawali dengan garis miring (/).',
    ],
    bullets: [
      'HTML (Kerangka & Struktur): Menentukan bagian mana yang menjadi judul, paragraf, gambar, tautan, tabel, atau formulir—ibarat pondasi, dinding, dan atap rumah.',
      'CSS (Tampilan & Tata Letak): Mengatur warna, ukuran huruf, jarak antar-elemen, serta posisi tata letak—ibarat cat dinding, keramik, dan dekorasi interior.',
      'JavaScript (Interaktivitas & Logika): Membuat halaman web merespons tindakan pengguna secara dinamis—ibarat saklar lampu, bel pintu, dan peralatan elektronik.',
    ],
    codeBlocks: [
      {
        filename: 'anatomi-tag.html',
        language: 'html',
        code: `<!-- Format Umum Elemen HTML -->
<namatag>Konten yang akan ditampilkan oleh browser</namatag>

<!-- Contoh Nyata -->
<h1>Selamat Datang di Website Pertama Saya</h1>
<p>Ini adalah paragraf pengenalan belajar HTML dasar.</p>`,
      },
    ],
    tip: 'Teks di dalam tanda <!-- ... --> adalah komentar HTML yang tidak tampil di layar peramban dan berguna untuk catatan programmer.',
  },
  {
    id: 'html-02',
    track: 'html',
    number: '02',
    title: 'Instalasi dan Persiapan Lingkungan Kerja',
    summary: 'Menyiapkan web browser, Visual Studio Code, ekstensi pendukung, dan struktur folder proyek yang rapi.',
    paragraphs: [
      'Untuk mulai belajar HTML, hanya dibutuhkan dua perangkat lunak utama yang gratis dan ringan: Web Browser Modern (Chrome, Firefox, Edge) untuk menerjemahkan kode HTML menjadi tampilan visual, dan Code Editor (Visual Studio Code) untuk menulis kode.',
      'Biasakan membuat satu folder khusus untuk setiap proyek web dan menamai halaman utama dengan index.html.',
    ],
    bullets: [
      'Live Server (Ritwick Dey): Menjalankan halaman HTML di server lokal dengan fitur auto-refresh setiap kali file disimpan (Ctrl + S).',
      'Auto Rename Tag: Mengubah nama tag penutup secara otomatis saat kamu mengedit nama tag pembukanya.',
      'Prettier - Code Formatter: Merapikan indentasi dan susunan kode HTML secara otomatis agar mudah dibaca.',
    ],
    codeBlocks: [
      {
        filename: 'struktur-folder-proyek.txt',
        language: 'text',
        code: `belajar-html/
├── index.html          <-- Halaman utama website (wajib bernama index.html)
├── profil.html         <-- Halaman kedua untuk latihan multipage
└── assets/
    ├── gambar/
    │   └── logo.png    <-- Folder penyimpanan file gambar
    └── media/
        ├── intro.mp4   <-- Folder penyimpanan file video
        └── musik.mp3   <-- Folder penyimpanan file audio`,
      },
    ],
  },
  {
    id: 'html-03',
    track: 'html',
    number: '03',
    title: 'Struktur Dasar Dokumen HTML5',
    summary: 'Mengenal susunan kerangka wajib pada setiap dokumen HTML5 dari DOCTYPE hingga head dan body.',
    paragraphs: [
      'Setiap file HTML yang valid memiliki kerangka standar yang terdiri dari deklarasi tipe dokumen dan dua bagian utama, yaitu <head> (informasi metadata untuk browser) dan <body> (seluruh konten yang terlihat oleh pengunjung).',
    ],
    tableHeaders: ['Tag / Deklarasi', 'Fungsi Utama'],
    tableRows: [
      ['<!DOCTYPE html>', 'Memberi tahu browser bahwa dokumen ini menggunakan standar HTML5 terbaru.'],
      ['<html lang="id">', 'Elemen akar pembungkus seluruh kode HTML; lang="id" menandakan bahasa Indonesia.'],
      ['<head>', 'Menyimpan metadata seperti pengkodean karakter, pengaturan layar mobile, dan judul tab browser.'],
      ['<meta charset="UTF-8">', 'Memastikan semua karakter huruf, angka, dan simbol tampil dengan benar tanpa rusak.'],
      ['<title>', 'Menentukan teks judul yang muncul pada tab browser dan hasil pencarian.'],
      ['<body>', 'Wadah utama berisi semua elemen visual yang tampil di layar (teks, gambar, tabel, form).'],
    ],
    codeBlocks: [
      {
        filename: 'index.html',
        language: 'html',
        code: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Halaman Web Pertama Saya</title>
</head>
<body>
    <!-- Seluruh konten yang tampil di layar browser ditulis di sini -->
    <h1>Halo, Dunia!</h1>
    <p>Ini adalah kerangka dasar dokumen HTML5 yang valid.</p>
</body>
</html>`,
      },
    ],
    tip: 'Di dalam file .html yang kosong di VS Code, ketik tanda seru ! lalu tekan Enter atau Tab untuk membuat kerangka HTML5 otomatis.',
  },
  {
    id: 'html-04',
    track: 'html',
    number: '04',
    title: 'Heading dan Paragraph',
    summary: 'Menyusun hierarki judul artikel <h1> sampai <h6> dan menulis isi paragraf <p> dengan rapi.',
    paragraphs: [
      'HTML menyediakan enam tingkatan judul mulai dari <h1> hingga <h6>. Angka 1 menunjukkan tingkat kepentingan tertinggi (judul utama halaman), sedangkan angka 6 menunjukkan subjudul terkecil. Sementara itu, tag <p> digunakan untuk membuat paragraf.',
      'Browser menerapkan sifat white-space collapsing: spasi berlebih atau tombol Enter yang ditekan berkali-kali di dalam kode editor akan dianggap sebagai satu spasi biasa.',
    ],
    codeBlocks: [
      {
        filename: 'heading-paragraph.html',
        language: 'html',
        code: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Heading dan Paragraph</title>
</head>
<body>
    <h1>Panduan Belajar Pemrograman Web</h1>
    <p>Pemrograman web adalah keterampilan membangun aplikasi berbasis browser.</p>

    <h2>1. Frontend Development</h2>
    <p>Bagian yang berinteraksi langsung dengan pengguna di layar.</p>

    <h3>1.1 Mengenal HTML</h3>
    <p>HTML bertugas menyusun kerangka konten halaman web.</p>

    <h4>Contoh Sub-bagian Level 4</h4>
    <h5>Contoh Sub-bagian Level 5</h5>
    <h6>Contoh Sub-bagian Level 6</h6>
</body>
</html>`,
      },
    ],
    tip: 'Gunakan <h1> hanya satu kali per halaman untuk judul utama dan hindari melompati tingkatan judul agar struktur dokumen mudah dipahami.',
  },
  {
    id: 'html-05',
    track: 'html',
    number: '05',
    title: 'Underline, Subscript, dan Superscript',
    summary: 'Memformat teks khusus untuk garis bawah <u>, rumus kimia <sub>, dan pangkat matematika <sup>.',
    paragraphs: [
      'Dalam penulisan artikel ilmiah maupun catatan edukasi, kita sering membutuhkan format karakter khusus di tengah kalimat seperti garis bawah, indeks kimia, atau bilangan berpangkat.',
    ],
    bullets: [
      '<u> (Underline): Memberikan garis bawah pada teks untuk menandai istilah khusus atau anotasi.',
      '<sub> (Subscript): Menampilkan teks lebih kecil dengan posisi agak ke bawah (seperti rumus air H₂O).',
      '<sup> (Superscript): Menampilkan teks lebih kecil dengan posisi agak ke atas (seperti pangkat matematika 5²).',
    ],
    codeBlocks: [
      {
        filename: 'format-teks-khusus.html',
        language: 'html',
        code: `<!-- Underline -->
<p>Dalam dokumen ini, istilah <u>HyperText</u> berarti teks yang saling terhubung.</p>

<!-- Subscript (Rumus Kimia) -->
<p>Rumus kimia air adalah H<sub>2</sub>O, sedangkan karbon dioksida adalah CO<sub>2</sub>.</p>

<!-- Superscript (Pangkat Matematika & Tanggal) -->
<p>Hasil dari 5<sup>2</sup> + 3<sup>3</sup> adalah 25 + 27 = 52.</p>
<p>Indonesia merdeka pada tanggal 17<sup> Agustus</sup> 1945.</p>`,
      },
    ],
  },
  {
    id: 'html-06',
    track: 'html',
    number: '06',
    title: 'Line Break dan Horizontal Rule',
    summary: 'Mengatur perpindahan baris baru <br> dan garis pemisah bagian <hr> menggunakan empty tag.',
    paragraphs: [
      'Berbeda dari tag pada umumnya, <br> dan <hr> termasuk kategori void element (empty tag) yang tidak memiliki isi konten dan tidak membutuhkan tag penutup.',
    ],
    bullets: [
      '<br> (Line Break): Memaksa teks berpindah ke baris baru tanpa membuat paragraf baru. Cocok untuk alamat, lirik lagu, atau bait puisi.',
      '<hr> (Horizontal Rule): Membuat garis lurus mendatar selebar layar untuk memisahkan dua topik berbeda.',
    ],
    codeBlocks: [
      {
        filename: 'br-dan-hr.html',
        language: 'html',
        code: `<h2>Alamat Kantor Pusat</h2>
<p>
    Gedung Inovasi Digital Lantai 3<br>
    Jl. Merdeka Belajar No. 45<br>
    Bandung, Jawa Barat 40115
</p>

<!-- Garis pemisah topik -->
<hr>

<h2>Bait Puisi Singkat</h2>
<p>
    Baris demi baris kode dituliskan,<br>
    Menyusun kerangka halaman masa depan,<br>
    Dari layar sederhana menjadi karya nyata.
</p>`,
      },
    ],
  },
  {
    id: 'html-07',
    track: 'html',
    number: '07',
    title: 'Strong, Emphasis, Blockquote, dan Quote',
    summary: 'Memberikan makna semantik penekanan kata serta menampilkan kutipan panjang maupun pendek.',
    paragraphs: [
      'HTML modern mengutamakan makna semantik (arti di balik teks), bukan sekadar tampilan visual. Tag <strong> dan <em> memberi tahu browser dan pembaca layar bahwa kata tersebut memiliki bobot penting.',
    ],
    tableHeaders: ['Tag', 'Tampilan Visual', 'Makna Semantik & Kegunaan'],
    tableRows: [
      ['<strong>', 'Tebal (Bold)', 'Menandai kata/kalimat yang sangat penting, mendesak, atau peringatan serius.'],
      ['<em>', 'Miring (Italic)', 'Memberikan penekanan intonasi bicara pada kata tertentu di dalam kalimat.'],
      ['<blockquote>', 'Paragraf menjorok ke dalam', 'Menampilkan kutipan panjang dari sumber eksternal (bisa diberi atribut cite).'],
      ['<q>', 'Otomatis diapit tanda kutip ("...")', 'Menampilkan kutipan pendek yang menyatu di tengah paragraf.'],
    ],
    codeBlocks: [
      {
        filename: 'semantik-kutipan.html',
        language: 'html',
        code: `<p>
    <strong>Peringatan:</strong> Jangan pernah membagikan kata sandi akun Anda 
    kepada <em>siapa pun</em>, termasuk pihak yang mengaku admin.
</p>

<blockquote cite="https://www.w3.org">
    "Kekuatan Web terletak pada universalitasnya. Akses oleh semua orang tanpa 
    memandang keterbatasan adalah aspek yang paling mendasar."
</blockquote>

<p>
    Seperti pepatah lama dalam dunia pemrograman, 
    <q>Jangan ulangi kode yang sama jika bisa dibuat lebih sederhana</q>.
</p>`,
      },
    ],
  },
  {
    id: 'html-08',
    track: 'html',
    number: '08',
    title: 'Extra Tag (Tag Semantik Pelengkap)',
    summary: 'Mengenal tag tambahan untuk singkatan, rujukan judul karya, definisi istilah, dan revisi teks.',
    paragraphs: [
      'Selain tag pemformatan teks utama, HTML memiliki beberapa tag pelengkap yang memperkaya informasi dokumen artikel dan dokumentasi teknis.',
    ],
    bullets: [
      '<abbr title="...">: Menandai singkatan atau akronim; kepanjangannya muncul sebagai tooltip saat kursor diarahkan.',
      '<cite>: Menandai judul sebuah karya kreatif seperti buku, film, atau artikel jurnal.',
      '<dfn>: Menandai istilah baru yang sedang didefinisikan untuk pertama kalinya dalam paragraf.',
      '<del> dan <ins>: Menandai teks yang dicoret (<del>) dan teks pengganti yang baru disisipkan (<ins>), sering dipakai pada promo diskon.',
    ],
    codeBlocks: [
      {
        filename: 'extra-tag.html',
        language: 'html',
        code: `<p>
    Standar web global dikelola oleh organisasi 
    <abbr title="World Wide Web Consortium">W3C</abbr>.
</p>

<p>
    Buku <cite>Clean Code</cite> karya Robert C. Martin membahas prinsip 
    <dfn>Refactoring</dfn>, yaitu proses memperbaiki struktur internal kode tanpa mengubah perilakunya.
</p>

<p>
    Harga Kelas Web Dasar: <del>Rp 250.000</del> 
    <ins>Rp 99.000</ins> (Promo Minggu Ini!)
</p>`,
      },
    ],
  },
  {
    id: 'html-09',
    track: 'html',
    number: '09',
    title: 'List (Daftar Berurutan, Tidak Berurutan & Definisi)',
    summary: 'Menyusun poin informasi menggunakan Ordered List <ol>, Unordered List <ul>, dan Definition List <dl>.',
    paragraphs: [
      'Daftar sangat sering digunakan di halaman web, mulai dari langkah tutorial, daftar fitur, menu navigasi, hingga glosarium istilah.',
    ],
    bullets: [
      'Ordered List (<ol>): Daftar berurutan menggunakan angka (1, 2, 3) atau huruf (A, B, C) dengan setiap item di dalam <li>.',
      'Unordered List (<ul>): Daftar tidak berurutan yang menggunakan simbol bullet dengan setiap item memakai <li>.',
      'Definition List (<dl>): Daftar pasangan istilah (<dt>) dan uraian penjelasannya (<dd>).',
    ],
    codeBlocks: [
      {
        filename: 'list-html.html',
        language: 'html',
        code: `<h3>Langkah Membuat Halaman Web:</h3>
<ol type="1">
    <li>Buat folder proyek baru</li>
    <li>Buka folder menggunakan Visual Studio Code</li>
    <li>Buat file bernama index.html</li>
</ol>

<h3>Materi Kurikulum Frontend:</h3>
<ul>
    <li>HTML Dasar
        <ul>
            <li>Struktur Dokumen</li>
            <li>Tabel dan Formulir</li>
        </ul>
    </li>
    <li>CSS Dasar</li>
    <li>JavaScript Dasar</li>
</ul>

<h3>Glosarium Web:</h3>
<dl>
    <dt><strong>Browser</strong></dt>
    <dd>Aplikasi untuk membuka dan menampilkan halaman web, seperti Chrome.</dd>
</dl>`,
      },
    ],
  },
  {
    id: 'html-10',
    track: 'html',
    number: '10',
    title: 'Link dan Multipage',
    summary: 'Menghubungkan halaman web dengan situs luar, bagian tertentu (#id), maupun antarhalaman lokal.',
    paragraphs: [
      'Huruf H pada HTML adalah HyperText, yaitu teks yang dapat diklik untuk berpindah ke dokumen lain menggunakan tag <a> (anchor) dengan atribut wajib href.',
    ],
    tableHeaders: ['Jenis Tautan', 'Contoh Penulisan href', 'Keterangan'],
    tableRows: [
      ['Link Eksternal', 'href="https://google.com"', 'Menuju website luar. Tambahkan target="_blank" untuk membuka di tab baru.'],
      ['Link Multipage', 'href="tentang.html"', 'Menghubungkan antarfile HTML dalam satu folder proyek website.'],
      ['Link Subfolder', 'href="pages/artikel.html"', 'Menuju file HTML yang berada di dalam folder lain (relative path).'],
      ['Link Internal (Anchor)', 'href="#kontak-bawah"', 'Melompat ke elemen di halaman yang sama yang memiliki id="kontak-bawah".'],
      ['Link Email / Telepon', 'href="mailto:halo@web.id"', 'Membuka aplikasi email atau panggilan telepon secara langsung.'],
    ],
    codeBlocks: [
      {
        filename: 'navigasi-multipage.html',
        language: 'html',
        code: `<nav>
    <a href="index.html">Beranda</a> |
    <a href="tentang.html">Tentang Kami</a> |
    <a href="#kontak-bawah">Lompat ke Kontak</a> |
    <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">
        Dokumentasi MDN (Tab Baru)
    </a>
</nav>

<h2 id="kontak-bawah">Hubungi Kami</h2>
<p>Email: <a href="mailto:admin@belajarkode.id">admin@belajarkode.id</a></p>`,
      },
    ],
  },
  {
    id: 'html-11',
    track: 'html',
    number: '11',
    title: 'HTML Attributes (Global & Khusus)',
    summary: 'Memberikan identitas unik (id), pengelompokan (class), tooltip, dan pengaturan tambahan pada elemen HTML.',
    paragraphs: [
      'Atribut selalu ditulis di dalam tag pembuka dengan format nama_atribut="nilai_atribut". Selain atribut khusus elemen (seperti href dan src), terdapat Global Attributes yang bisa dipasang pada hampir semua tag HTML.',
    ],
    tableHeaders: ['Atribut Global', 'Fungsi & Kegunaan Utama'],
    tableRows: [
      ['id', 'Memberikan identitas unik pada satu elemen (tidak boleh ada dua id yang sama dalam satu halaman).'],
      ['class', 'Memberikan nama kelompok/kelas pada satu atau banyak elemen agar mudah diatur bersama di CSS/JS.'],
      ['title', 'Menampilkan teks keterangan kecil (tooltip) saat kursor mouse diarahkan ke atas elemen.'],
      ['style', 'Menyisipkan aturan gaya CSS secara langsung ke elemen tersebut (inline style).'],
      ['hidden', 'Menyembunyikan elemen agar tidak ditampilkan oleh browser.'],
    ],
    codeBlocks: [
      {
        filename: 'atribut-html.html',
        language: 'html',
        code: `<h1 id="judul-utama" title="Judul Halaman Utama">Selamat Datang Peserta</h1>

<p class="teks-pengantar">Paragraf pertama dengan kelas teks-pengantar.</p>
<p class="teks-pengantar">Paragraf kedua dengan kelas yang sama.</p>

<p style="color: navy; font-weight: bold;">
    Teks ini diberi warna biru tua langsung lewat atribut style.
</p>

<p hidden>Paragraf ini disembunyikan oleh atribut hidden.</p>`,
      },
    ],
  },
  {
    id: 'html-12',
    track: 'html',
    number: '12',
    title: 'Tabel (Table, Colspan & Rowspan)',
    summary: 'Menyajikan data terstruktur dalam baris dan kolom serta penggabungan sel menyamping maupun ke bawah.',
    paragraphs: [
      'Tabel dibangun secara baris demi baris menggunakan <table>, dikelompokkan memakai <thead>, <tbody>, dan <tfoot>, dengan sel judul kolom <th> dan sel data <td>.',
    ],
    bullets: [
      '<tr> (Table Row): Membuat satu baris mendatar di dalam tabel.',
      '<th> & <td>: Sel judul kolom (tebal & rata tengah otomatis) dan sel data biasa.',
      'colspan & rowspan: Menggabungkan beberapa kolom ke samping (colspan) atau beberapa baris ke bawah (rowspan).',
    ],
    codeBlocks: [
      {
        filename: 'tabel-lengkap.html',
        language: 'html',
        code: `<table border="1" cellpadding="8" cellspacing="0">
    <thead>
        <tr>
            <th>Hari</th>
            <th>Waktu</th>
            <th>Materi</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td rowspan="2">Senin</td>
            <td>09:00 - 10:30</td>
            <td>HTML Struktur &amp; Teks</td>
        </tr>
        <tr>
            <td>13:00 - 14:30</td>
            <td>HTML Tabel &amp; Form</td>
        </tr>
    </tbody>
    <tfoot>
        <tr>
            <td colspan="3" align="center"><strong>Total: 2 Sesi Praktik</strong></td>
        </tr>
    </tfoot>
</table>`,
      },
    ],
  },
  {
    id: 'html-13',
    track: 'html',
    number: '13',
    title: 'Form (Formulir Interaktif)',
    summary: 'Menerima berbagai jenis masukan pengguna seperti teks, email, kata sandi, radio, checkbox, select, dan textarea.',
    paragraphs: [
      'Formulir adalah jembatan interaksi utama antara pengguna dan website. Semua elemen input dibungkus di dalam tag <form> dan dipasangkan dengan <label for="id">.',
    ],
    tableHeaders: ['Elemen / Tipe Input', 'Fungsi Utama'],
    tableRows: [
      ['<input type="text">', 'Kotak masukan teks satu baris (nama lengkap, username).'],
      ['<input type="email">', 'Kotak masukan alamat email dengan validasi format @ otomatis.'],
      ['<input type="password">', 'Kotak masukan kata sandi yang menyembunyikan karakter menjadi titik.'],
      ['<input type="radio">', 'Pilihan ganda di mana pengguna hanya boleh memilih satu opsi (atribut name sama).'],
      ['<input type="checkbox">', 'Kotak centang di mana pengguna boleh memilih lebih dari satu opsi.'],
      ['<select> & <option>', 'Menu pilihan turun (dropdown) yang hemat ruang.'],
      ['<textarea>', 'Kotak masukan teks panjang multi-baris (alamat lengkap, catatan).'],
    ],
    codeBlocks: [
      {
        filename: 'formulir-pendaftaran.html',
        language: 'html',
        code: `<form action="#" method="post">
    <label for="nama">Nama Lengkap:</label><br>
    <input type="text" id="nama" name="nama" placeholder="Masukkan nama" required><br><br>

    <label for="email">Alamat Email:</label><br>
    <input type="email" id="email" name="email" placeholder="nama@email.com" required><br><br>

    <label for="sandi">Kata Sandi:</label><br>
    <input type="password" id="sandi" name="sandi" required><br><br>

    <input type="checkbox" id="m-html" name="minat" value="html" checked>
    <label for="m-html">HTML5</label><br><br>

    <button type="submit">Daftar Sekarang</button>
    <button type="reset">Ulangi Isian</button>
</form>`,
      },
    ],
  },
  {
    id: 'html-14',
    track: 'html',
    number: '14',
    title: 'Gambar / Images & Figure',
    summary: 'Menyisipkan aset visual foto, ilustrasi, teks alternatif alt, dan pembungkus semantik <figure>.',
    paragraphs: [
      'Gambar ditampilkan menggunakan empty tag <img>. Dua atribut wajib pada setiap tag <img> adalah src (lokasi file gambar) dan alt (teks alternatif deskriptif jika gambar gagal dimuat atau dibaca oleh screen reader).',
    ],
    codeBlocks: [
      {
        filename: 'gambar-html.html',
        language: 'html',
        code: `<!-- 1. Gambar Lokal dari Folder Proyek -->
<img src="assets/gambar/logo-html5.png" alt="Logo Resmi HTML5" width="150" title="Logo HTML5">

<!-- 2. Gambar dengan Keterangan Semantik (Figure) -->
<figure>
    <img src="assets/gambar/kelas-coding.jpg" alt="Suasana belajar pemrograman web" width="400">
    <figcaption>Gambar 1.1 — Lingkungan kerja pengembangan web modern.</figcaption>
</figure>`,
      },
    ],
    tip: 'Atur cukup salah satu dimensi saja (misalnya width="300" tanpa height) agar proporsi gambar tetap terjaga dan tidak gepeng.',
  },
  {
    id: 'html-15',
    track: 'html',
    number: '15',
    title: 'Video HTML5',
    summary: 'Menampilkan pemutar video <video> langsung di halaman web dengan atribut controls dan poster.',
    paragraphs: [
      'HTML5 menyediakan tag <video> untuk memutar berkas MP4 atau WebM secara langsung tanpa plugin tambahan.',
    ],
    bullets: [
      'controls: Menampilkan tombol Play, Pause, Volume, Timeline, dan Fullscreen. Wajib dipasang agar pengunjung bisa mengontrol video.',
      'poster: Menentukan gambar sampul (thumbnail) sebelum tombol Play ditekan.',
      'autoplay, muted, loop: Memutar otomatis saat halaman dibuka (wajib disertai muted di browser modern).',
    ],
    codeBlocks: [
      {
        filename: 'video-html.html',
        language: 'html',
        code: `<video width="560" controls poster="assets/gambar/thumbnail-video.jpg">
    <source src="assets/media/intro-html.mp4" type="video/mp4">
    <source src="assets/media/intro-html.webm" type="video/webm">
    Browser Anda tidak mendukung pemutaran video HTML5.
</video>`,
      },
    ],
  },
  {
    id: 'html-16',
    track: 'html',
    number: '16',
    title: 'Suara dan Musik (Audio)',
    summary: 'Menyematkan pemutar audio, podcast, atau musik latar ke dalam dokumen HTML memakai tag <audio>.',
    paragraphs: [
      'Tag <audio> memutar berkas suara MP3, OGG, atau WAV langsung di peramban dengan bilah kontrol bawaan.',
    ],
    codeBlocks: [
      {
        filename: 'audio-html.html',
        language: 'html',
        code: `<audio controls loop>
    <source src="assets/media/podcast-ep01.mp3" type="audio/mpeg">
    <source src="assets/media/podcast-ep01.ogg" type="audio/ogg">
    Browser Anda tidak mendukung elemen audio HTML5.
</audio>`,
      },
    ],
  },
  {
    id: 'html-17',
    track: 'html',
    number: '17',
    title: 'Latihan Akhir HTML: Proyek Terpadu Multi-Halaman',
    summary: 'Menggabungkan seluruh 16 materi HTML Dasar ke dalam proyek website Nusantara Kode Academy (index.html & pendaftaran.html).',
    paragraphs: [
      'Proyek akhir bagian HTML Dasar ini membangun website profil & pendaftaran kursus Nusantara Kode Academy yang terdiri atas dua halaman saling terhubung: index.html (Beranda & Tabel Jadwal) serta pendaftaran.html (Multimedia & Formulir Lengkap).',
    ],
    codeBlocks: [
      {
        filename: 'index.html',
        language: 'html',
        code: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nusantara Kode Academy — Beranda</title>
</head>
<body>
    <header>
        <h1 id="atas">Nusantara Kode Academy</h1>
        <p><em>Platform Belajar Pemrograman Web dari Nol Hingga Mahir</em></p>
        <nav>
            <a href="index.html"><strong>Beranda</strong></a> |
            <a href="#jadwal-kelas">Jadwal &amp; Biaya</a> |
            <a href="pendaftaran.html">Formulir Pendaftaran &amp; Media</a>
        </nav>
    </header>
    <hr>
    <section id="jadwal-kelas">
        <h2>Jadwal &amp; Biaya Kelas Batch 2026</h2>
        <p>Promo Spesial: <del>Rp 500.000</del> <ins><strong>Rp 199.000</strong></ins></p>
        <table border="1" cellpadding="8" cellspacing="0">
            <thead>
                <tr><th>Hari</th><th>Sesi Waktu</th><th>Topik Pembahasan</th></tr>
            </thead>
            <tbody>
                <tr><td rowspan="2">Sabtu</td><td>09:00 - 11:00 WIB</td><td>HTML5 Semantik, Tabel, &amp; Form</td></tr>
                <tr><td>13:30 - 15:30 WIB</td><td>Praktik Website Multi-Halaman</td></tr>
            </tbody>
        </table>
    </section>
</body>
</html>`,
      },
      {
        filename: 'pendaftaran.html',
        language: 'html',
        code: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pendaftaran &amp; Preview Materi — Nusantara Kode Academy</title>
</head>
<body>
    <header>
        <h1>Pendaftaran Peserta Baru</h1>
        <nav><a href="index.html">&larr; Kembali ke Beranda</a></nav>
    </header>
    <hr>
    <section>
        <h2>Isi Data Pendaftaran Anda</h2>
        <form action="#" method="post">
            <label for="nama-lengkap">Nama Lengkap:</label><br>
            <input type="text" id="nama-lengkap" name="nama_lengkap" required><br><br>
            <label for="email-peserta">Email Aktif:</label><br>
            <input type="email" id="email-peserta" name="email" required><br><br>
            <button type="submit">Kirim Pendaftaran</button>
        </form>
    </section>
</body>
</html>`,
      },
    ],
  },

  // =========================================================================
  // BAGIAN 2: MODUL LENGKAP CSS DASAR (BAB 01 - 17)
  // =========================================================================
  {
    id: 'css-01',
    track: 'css',
    number: '01',
    title: 'Apa Itu CSS & Anatomi Aturan CSS?',
    summary: 'Memahami konsep Cascading Style Sheets dan struktur Selector serta Declaration Block.',
    paragraphs: [
      'CSS adalah singkatan dari Cascading Style Sheets. CSS bertugas mengatur seluruh presentasi visual elemen HTML: warna, jenis huruf, ukuran, jarak antar-kotak, bayangan, hingga tata letak multi-kolom.',
      'Setiap aturan CSS terdiri dari Selector (target elemen HTML) dan Declaration Block (daftar pasangan property: value; di dalam kurung kurawal { }).',
    ],
    codeBlocks: [
      {
        filename: 'anatomi-css.css',
        language: 'css',
        code: `/* Format Umum Aturan CSS */
selector {
    property: value;
    property-kedua: value-kedua;
}

/* Contoh Nyata */
h1 {
    color: #2563eb;
    font-size: 32px;
    text-align: center;
}`,
      },
    ],
    tip: 'Setiap deklarasi wajib dipisah titik dua (:) dan diakhiri titik koma (;). Komentar CSS ditulis memakai /* komentar */.',
  },
  {
    id: 'css-02',
    track: 'css',
    number: '02',
    title: 'Cara Menghubungkan CSS ke HTML',
    summary: 'Perbedaan External CSS (<link>), Internal CSS (<style>), dan Inline CSS beserta urutan prioritasnya.',
    paragraphs: [
      'Terdapat tiga cara menerapkan CSS ke dokumen HTML: External CSS di berkas .css terpisah (paling direkomendasikan), Internal CSS di dalam tag <style> pada <head>, dan Inline CSS langsung pada atribut style="..." elemen.',
    ],
    codeBlocks: [
      {
        filename: 'index.html',
        language: 'html',
        code: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Menghubungkan CSS</title>
    <!-- 1. External CSS (Paling Direkomendasikan) -->
    <link rel="stylesheet" href="style.css">

    <!-- 2. Internal CSS -->
    <style>
        p { color: #334155; line-height: 1.6; }
    </style>
</head>
<body>
    <h1>Judul Diatur oleh External CSS</h1>
    <!-- 3. Inline CSS (Prioritas Tertinggi) -->
    <p style="color: #dc2626; font-weight: bold;">Paragraf dengan Inline CSS.</p>
</body>
</html>`,
      },
    ],
    tip: 'Urutan pemenang jika aturan bertabrakan: Inline CSS > Internal/External CSS (yang ditulis paling akhir menang) > Gaya bawaan browser.',
  },
  {
    id: 'css-03',
    track: 'css',
    number: '03',
    title: 'CSS Selector Dasar',
    summary: 'Menargetkan elemen menggunakan Universal (*), Element, Class (.), ID (#), dan Grouping Selector.',
    paragraphs: [
      'Selector adalah pola yang digunakan CSS untuk menemukan elemen HTML yang ingin dimodifikasi.',
    ],
    tableHeaders: ['Jenis Selector', 'Contoh Sintaks', 'Target Elemen yang Dipilih'],
    tableRows: [
      ['Universal Selector', '* { margin: 0; }', 'Memilih seluruh elemen HTML yang ada di dalam halaman (untuk CSS Reset).'],
      ['Element / Tag Selector', 'p { color: black; }', 'Memilih semua elemen dengan nama tag tersebut (misalnya semua <p>).'],
      ['Class Selector', '.kartu { padding: 16px; }', 'Memilih semua elemen yang memiliki atribut class="kartu" (diawali titik .).'],
      ['ID Selector', '#header-utama { ... }', 'Memilih satu elemen unik yang memiliki atribut id="header-utama" (diawali #).'],
      ['Grouping Selector', 'h1, h2, h3 { ... }', 'Memberikan aturan gaya yang sama ke beberapa selektor sekaligus.'],
    ],
    codeBlocks: [
      {
        filename: 'selector-dasar.css',
        language: 'css',
        code: `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', sans-serif; background-color: #f8fafc; }
#banner-utama { background-color: #1e1b4b; color: white; padding: 24px; }
.tombol-biru { background-color: #2563eb; color: white; padding: 10px 18px; }
h1, h2, h3 { color: #1e1b4b; }`,
      },
    ],
  },
  {
    id: 'css-04',
    track: 'css',
    number: '04',
    title: 'CSS Combinator & Pseudo-Class',
    summary: 'Menargetkan elemen berdasarkan hubungan hierarki serta status interaksi :hover, :focus, dan :nth-child.',
    paragraphs: [
      'Combinator memanfaatkan hubungan induk-anak, sementara Pseudo-Class mendeteksi kondisi interaksi pengguna secara otomatis.',
    ],
    bullets: [
      'Descendant Selector (spasi): nav a memilih semua tag <a> di dalam <nav>.',
      'Child Selector (>): ul > li hanya memilih <li> anak langsung dari <ul>.',
      ':hover: Aktif ketika kursor mouse diarahkan ke atas tombol atau tautan.',
      ':focus: Aktif ketika kolom input formulir sedang diklik atau diketik.',
      ':nth-child(even/odd): Memilih elemen anak urutan genap atau ganjil untuk warna baris tabel selang-seling.',
    ],
    codeBlocks: [
      {
        filename: 'combinator-pseudoclass.css',
        language: 'css',
        code: `nav a { color: #1e1b4b; text-decoration: none; padding: 8px 12px; }
nav a:hover { background-color: #2563eb; color: #ffffff; border-radius: 6px; }
input:focus { outline: none; border: 2px solid #2563eb; background-color: #eff6ff; }
tr:nth-child(even) { background-color: #f1f5f9; }`,
      },
    ],
  },
  {
    id: 'css-05',
    track: 'css',
    number: '05',
    title: 'Warna dan Background',
    summary: 'Menguasai kode warna HEX, RGB, RGBA, HSL serta gambar dan gradasi latar belakang.',
    paragraphs: [
      'Selain nama warna standar, CSS menyediakan kode HEX (#2563eb), RGB, serta RGBA/HSLA untuk mengatur transparansi latar belakang.',
    ],
    tableHeaders: ['Format Warna', 'Contoh Penulisan', 'Keterangan'],
    tableRows: [
      ['HEX', '#2563eb', 'Kombinasi 6 digit heksadesimal (RRGGBB). Paling populer untuk palet desain.'],
      ['RGB', 'rgb(37, 99, 235)', 'Komposisi intensitas Red, Green, Blue dengan rentang 0 hingga 255.'],
      ['RGBA', 'rgba(37, 99, 235, 0.2)', 'Sama seperti RGB ditambah nilai Alpha (0.0 transparan penuh sampai 1.0 pekat).'],
      ['HSL', 'hsl(221, 83%, 53%)', 'Hue (derajat warna 0-360), Saturation (%), dan Lightness (%).'],
    ],
    codeBlocks: [
      {
        filename: 'warna-background.css',
        language: 'css',
        code: `.kartu-info {
    background-color: #eff6ff;
    color: #1e1b4b;
    border-left: 5px solid #2563eb;
}

.hero-banner {
    background-image: linear-gradient(rgba(30, 27, 75, 0.85), rgba(37, 99, 235, 0.85));
    color: #ffffff;
    padding: 60px 24px;
}`,
      },
    ],
  },
  {
    id: 'css-06',
    track: 'css',
    number: '06',
    title: 'Tipografi & Styling Teks',
    summary: 'Mengatur jenis font, ukuran, ketebalan, jarak antarbaris (line-height), dan perataan teks.',
    paragraphs: [
      'Pengaturan tipografi yang baik membuat artikel nyaman dibaca. Selalu sertakan fallback font (misalnya sans-serif di akhir daftar) sebagai cadangan.',
    ],
    codeBlocks: [
      {
        filename: 'tipografi.css',
        language: 'css',
        code: `body {
    font-family: 'Inter', 'Segoe UI', Roboto, Arial, sans-serif;
    font-size: 16px;
    line-height: 1.65;
    color: #334155;
}

.judul-artikel {
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.5px;
    margin-bottom: 12px;
}`,
      },
    ],
  },
  {
    id: 'css-07',
    track: 'css',
    number: '07',
    title: 'Satuan Ukuran di CSS (px, %, rem, em, vw, vh)',
    summary: 'Memilih satuan ukuran tetap maupun relatif agar tampilan fleksibel di berbagai ukuran layar.',
    paragraphs: [
      'Satuan ukuran CSS dibagi menjadi kategori Absolut (px) dan Relatif (%, rem, em, vw, vh) yang menyesuaikan ukuran elemen induk atau layar perangkat.',
    ],
    tableHeaders: ['Satuan', 'Kategori', 'Penjelasan & Kapan Menggunakannya'],
    tableRows: [
      ['px', 'Absolut', 'Pixel layar. Cocok untuk garis border (1px) atau sudut melengkung (8px).'],
      ['%', 'Relatif', 'Persentase terhadap ukuran elemen induknya (misalnya width: 100%).'],
      ['rem', 'Relatif', 'Relatif terhadap ukuran font elemen akar <html> (default 1rem = 16px).'],
      ['em', 'Relatif', 'Relatif terhadap ukuran font elemen induk terdekatnya.'],
      ['vw / vh', 'Relatif', '100vw = 100% lebar layar browser; 100vh = 100% tinggi layar browser.'],
    ],
    codeBlocks: [
      {
        filename: 'satuan-ukuran.css',
        language: 'css',
        code: `.wadah-utama {
    width: 90%;
    max-width: 1100px;
    margin: 0 auto;
}
h1 { font-size: 2.25rem; }`,
      },
    ],
  },
  {
    id: 'css-08',
    track: 'css',
    number: '08',
    title: 'CSS Box Model (Content, Padding, Border, Margin)',
    summary: 'Memahami empat lapisan kotak CSS serta pentingnya aturan box-sizing: border-box.',
    paragraphs: [
      'Browser memandang setiap elemen HTML sebagai kotak persegi panjang dengan empat lapisan dari dalam ke luar: Content, Padding (ruang dalam), Border (garis tepi), dan Margin (jarak luar antar-elemen).',
    ],
    codeBlocks: [
      {
        filename: 'box-model.css',
        language: 'css',
        code: `/* WAJIB: Agar padding dan border tidak menambah lebar total kotak */
* {
    box-sizing: border-box;
}

.kartu-materi {
    width: 320px;
    background-color: #ffffff;
    padding: 20px 24px;
    border: 2px solid #cbd5e1;
    border-radius: 12px;
    margin: 16px;
}`,
      },
    ],
    tip: 'Tanpa box-sizing: border-box, kotak width: 300px dengan padding: 20px akan membengkak menjadi 340px.',
  },
  {
    id: 'css-09',
    track: 'css',
    number: '09',
    title: 'Display & Visibility',
    summary: 'Mengendalikan perilaku elemen block, inline, inline-block, display: none, dan visibility: hidden.',
    paragraphs: [
      'Properti display mengubah cara elemen berbaris di layar serta cara mengatur ukuran lebar dan tingginya.',
    ],
    tableHeaders: ['Nilai Properti', 'Perilaku di Halaman Web'],
    tableRows: [
      ['display: block', 'Memulai baris baru dan mengambil 100% lebar yang tersedia (<div>, <p>, <h1>).'],
      ['display: inline', 'Berbaris menyamping mengikuti panjang kontennya (<span>, <a>). Tidak bisa diatur width/height.'],
      ['display: inline-block', 'Berbaris menyamping seperti inline, tetapi bisa diatur width, height, margin, dan padding.'],
      ['display: none', 'Menghilangkan elemen sepenuhnya dari layar beserta ruang kosongnya.'],
      ['visibility: hidden', 'Menyembunyikan elemen secara visual, tetapi ruang kosongnya tetap dipertahankan.'],
    ],
    codeBlocks: [
      {
        filename: 'display-visibility.css',
        language: 'css',
        code: `.tombol-aksi {
    display: inline-block;
    width: 180px;
    padding: 12px 0;
    text-align: center;
    background-color: #2563eb;
    color: white;
    border-radius: 8px;
}`,
      },
    ],
  },
  {
    id: 'css-10',
    track: 'css',
    number: '10',
    title: 'Overflow & Float',
    summary: 'Mengelola konten yang meluap keluar kotak (hidden, auto) serta teknik perataan mengambang.',
    paragraphs: [
      'Ketika isi kotak melebihi tinggi tetapnya, properti overflow mengatur apakah luapan dipotong (hidden) atau diberi bilah gulir otomatis (auto).',
    ],
    codeBlocks: [
      {
        filename: 'overflow-float.css',
        language: 'css',
        code: `.kotak-scroll {
    width: 100%;
    height: 150px;
    padding: 12px;
    border: 1px solid #cbd5e1;
    overflow: auto;
}

.gambar-artikel {
    float: left;
    width: 220px;
    margin-right: 16px;
}
.bersihkan-float { clear: both; }`,
      },
    ],
  },
  {
    id: 'css-11',
    track: 'css',
    number: '11',
    title: 'Position & Z-Index',
    summary: 'Menempatkan elemen dengan static, relative, absolute, fixed, sticky, dan lapisan z-index.',
    paragraphs: [
      'Properti position bersama koordinat top, right, bottom, dan left mengunci posisi navbar menempel atau tombol melayang di layar.',
    ],
    tableHeaders: ['Nilai Position', 'Cara Kerja & Contoh Penggunaan'],
    tableRows: [
      ['static', 'Nilai default semua elemen HTML; mengikuti aliran dokumen normal dari atas ke bawah.'],
      ['relative', 'Bergeser relatif terhadap posisi normalnya sendiri tanpa mengganggu elemen tetangga.'],
      ['absolute', 'Bergeser presisi berdasarkan induk terdekatnya yang memiliki position selain static.'],
      ['fixed', 'Menempel terkunci di layar browser meskipun halaman digulir (tombol melayang).'],
      ['sticky', 'Bergulir normal lalu menempel di atas saat menyentuh batas layar (navbar).'],
    ],
    codeBlocks: [
      {
        filename: 'position-zindex.css',
        language: 'css',
        code: `.navbar-sticky {
    position: sticky;
    top: 0;
    z-index: 100;
    background-color: #ffffff;
    border-bottom: 1px solid #e2e8f0;
}`,
      },
    ],
  },
  {
    id: 'css-12',
    track: 'css',
    number: '12',
    title: 'Styling List, Link, dan Tabel Modern',
    summary: 'Menghilangkan bullet list menu serta membuat tabel bersih dengan border-collapse dan zebra-striping.',
    paragraphs: [
      'Dengan border-collapse: collapse dan :nth-child(even), tabel HTML standar berubah menjadi tabel data profesional yang mudah dibaca.',
    ],
    codeBlocks: [
      {
        filename: 'list-link-tabel.css',
        language: 'css',
        code: `.menu-list { list-style: none; padding: 0; }

.tabel-jadwal { width: 100%; border-collapse: collapse; }
.tabel-jadwal th { background-color: #1e1b4b; color: #ffffff; text-align: left; padding: 12px 16px; }
.tabel-jadwal td { padding: 12px 16px; border-bottom: 1px solid #cbd5e1; }
.tabel-jadwal tbody tr:nth-child(even) { background-color: #f8fafc; }`,
      },
    ],
  },
  {
    id: 'css-13',
    track: 'css',
    number: '13',
    title: 'Styling Form Modern',
    summary: 'Mendesain kotak input lebar penuh, efek fokus biru lembut, dropdown, dan tombol interaktif.',
    paragraphs: [
      'Gunakan width: 100%, padding yang lega, dan sorotan :focus agar formulir pendaftaran terasa nyaman di komputer maupun ponsel.',
    ],
    codeBlocks: [
      {
        filename: 'form-modern.css',
        language: 'css',
        code: `input[type="text"], input[type="email"], input[type="password"], select, textarea {
    width: 100%;
    padding: 10px 14px;
    border: 1.5px solid #cbd5e1;
    border-radius: 8px;
    font-size: 15px;
}

input:focus, select:focus, textarea:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}`,
      },
    ],
  },
  {
    id: 'css-14',
    track: 'css',
    number: '14',
    title: 'Flexbox (Flexible Box Layout)',
    summary: 'Tata letak 1 dimensi fleksibel dengan display: flex, justify-content, align-items, dan gap.',
    paragraphs: [
      'Flexbox menyusun elemen dalam satu arah (baris atau kolom) dan membagi ruang kosong otomatis, sangat ideal untuk navbar dan deretan kartu.',
    ],
    codeBlocks: [
      {
        filename: 'flexbox-layout.css',
        language: 'css',
        code: `.header-flex {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 32px;
}

.wadah-kartu {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
}`,
      },
    ],
  },
  {
    id: 'css-15',
    track: 'css',
    number: '15',
    title: 'CSS Grid Layout',
    summary: 'Tata letak 2 dimensi berbasis baris dan kolom menggunakan repeat() dan satuan proporsional fr.',
    paragraphs: [
      'CSS Grid mengatur baris dan kolom secara bersamaan untuk galeri kartu atau tata letak artikel dengan sidebar.',
    ],
    codeBlocks: [
      {
        filename: 'grid-layout.css',
        language: 'css',
        code: `/* Tata letak 3 kolom sama besar */
.galeri-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
}

/* Grid Responsif Otomatis Tanpa Media Query */
.grid-otomatis {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 20px;
}`,
      },
    ],
  },
  {
    id: 'css-16',
    track: 'css',
    number: '16',
    title: 'Responsive Web Design & Media Queries',
    summary: 'Menyesuaikan tampilan untuk layar HP, tablet, dan desktop menggunakan @media query.',
    paragraphs: [
      'Gunakan tag viewport di HTML, gambar fleksibel max-width: 100%, dan aturan @media (max-width: 768px) agar susunan multi-kolom otomatis bertumpuk rapi di layar smartphone.',
    ],
    codeBlocks: [
      {
        filename: 'responsif.css',
        language: 'css',
        code: `img, video { max-width: 100%; height: auto; }

@media (max-width: 768px) {
    .header-flex { flex-direction: column; gap: 12px; text-align: center; }
    .grid-program { grid-template-columns: 1fr; }
    h1 { font-size: 1.75rem; }
}`,
      },
    ],
  },
  {
    id: 'css-17',
    track: 'css',
    number: '17',
    title: 'Latihan Akhir CSS: Mempercantik Nusantara Kode Academy',
    summary: 'Menerapkan seluruh materi CSS3 pada website multi-halaman memakai satu berkas eksternal style.css.',
    paragraphs: [
      'Proyek penutup bagian CSS ini menyulap halaman index.html dan pendaftaran.html menjadi tampilan modern lengkap dengan variabel warna, navbar sticky, hero gradasi, grid kartu, tabel zebra-striping, dan desain responsif ponsel.',
    ],
    codeBlocks: [
      {
        filename: 'style.css',
        language: 'css',
        code: `:root {
    --primary: #1e1b4b;
    --accent: #2563eb;
    --bg-body: #f8fafc;
    --text-main: #334155;
    --border: #cbd5e1;
}

* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', Roboto, Arial, sans-serif; background: var(--bg-body); color: var(--text-main); }
.container { width: 90%; max-width: 1080px; margin: 0 auto; }

.site-header { position: sticky; top: 0; z-index: 100; background: #fff; border-bottom: 1px solid #e2e8f0; padding: 14px 0; }
.header-inner { display: flex; justify-content: space-between; align-items: center; }

.hero { background: linear-gradient(135deg, #1e1b4b 0%, #2563eb 100%); color: #fff; padding: 56px 24px; text-align: center; border-radius: 0 0 18px 18px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 16px; }

@media (max-width: 768px) {
    .header-inner { flex-direction: column; }
    .grid-3 { grid-template-columns: 1fr; }
}`,
      },
    ],
  },

  // =========================================================================
  // BAGIAN 3: MODUL LENGKAP JAVASCRIPT DASAR ES6+ (BAB 01 - 17)
  // =========================================================================
  {
    id: 'js-01',
    track: 'js',
    number: '01',
    title: 'Apa Itu JavaScript & Browser Console?',
    summary: 'Mengenal bahasa pemrograman yang menghidupkan halaman web dan perintah console.log().',
    paragraphs: [
      'JavaScript (JS) adalah bahasa pemrograman utama di browser yang memungkinkan website berpikir, menghitung data, memvalidasi formulir, dan merespons tindakan pengguna tanpa memuat ulang halaman.',
    ],
    codeBlocks: [
      {
        filename: 'halo-javascript.js',
        language: 'javascript',
        code: `// Menampilkan teks ke tab Console di browser
console.log("Halo, Selamat Belajar JavaScript!");

// Melakukan perhitungan matematika sederhana
console.log(15 + 25);

// Menampilkan pesan peringatan atau error di console
console.warn("Ini adalah pesan peringatan.");
console.error("Ini adalah contoh pesan error.");`,
      },
    ],
    tip: 'JavaScript dan Java adalah dua bahasa pemrograman yang sepenuhnya berbeda. Tekan F12 di browser lalu buka tab Console untuk melihat output console.log().',
  },
  {
    id: 'js-02',
    track: 'js',
    number: '02',
    title: 'Cara Menghubungkan JavaScript ke HTML',
    summary: 'Menempatkan tag <script src="script.js" defer></script> agar tidak gagal menemukan elemen HTML.',
    paragraphs: [
      'Browser membaca file HTML dari atas ke bawah. Menulis <script src="script.js" defer></script> di dalam <head> adalah standar modern terbaik karena skrip baru dieksekusi tepat setelah seluruh elemen HTML selesai dimuat.',
    ],
    codeBlocks: [
      {
        filename: 'index.html',
        language: 'html',
        code: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Menghubungkan JavaScript</title>
    <script src="script.js" defer></script>
</head>
<body>
    <h1 id="sapaan">Selamat Datang</h1>
    <button onclick="alert('Tombol diklik!')">Klik Saya</button>
</body>
</html>`,
      },
    ],
  },
  {
    id: 'js-03',
    track: 'js',
    number: '03',
    title: 'Variabel (let, const, dan var)',
    summary: 'Menyimpan data memakai const untuk nilai tetap, let untuk nilai berubah, dan aturan penamaan camelCase.',
    paragraphs: [
      'Di JavaScript modern (ES6+), gunakan const secara default untuk nilai konstan yang tidak akan diisi ulang, dan gunakan let untuk nilai yang berubah seperti skor atau penghitung loop. Hindari var karena rawan bug cakupan (scope).',
    ],
    codeBlocks: [
      {
        filename: 'variabel.js',
        language: 'javascript',
        code: `// 1. Menggunakan const (nilai tetap)
const namaAkademi = "Nusantara Kode Academy";
const tahunBerdiri = 2026;

// 2. Menggunakan let (nilai boleh diubah)
let jumlahPeserta = 25;
jumlahPeserta = 26;

// 3. Penamaan camelCase
let namaLengkapPeserta = "Budi Santoso";
console.log(namaAkademi, jumlahPeserta, namaLengkapPeserta);`,
      },
    ],
  },
  {
    id: 'js-04',
    track: 'js',
    number: '04',
    title: 'Tipe Data Dasar (String, Number, Boolean, Undefined, Null)',
    summary: 'Mengenal jenis nilai dalam JavaScript dan cara memeriksanya menggunakan operator typeof.',
    paragraphs: [
      'JavaScript otomatis mengenali tipe data dari nilai yang diberikan pada variabel.',
    ],
    tableHeaders: ['Tipe Data', 'Contoh Nilai', 'Penjelasan Singkat'],
    tableRows: [
      ['String', '"Halo Dunia", \'HTML5\'', 'Kumpulan karakter teks yang diapit tanda kutip ganda, tunggal, atau backtick.'],
      ['Number', '42, 3.14, -10', 'Semua jenis angka, baik bilangan bulat (integer) maupun desimal (float).'],
      ['Boolean', 'true atau false', 'Nilai kebenaran logika, sangat penting untuk percabangan if.'],
      ['Undefined', 'let x;', 'Variabel yang sudah dibuat tetapi belum diberi nilai apa pun.'],
      ['Null', 'let data = null;', 'Nilai kosong yang sengaja diisi programmer untuk menandakan tidak ada data.'],
    ],
    codeBlocks: [
      {
        filename: 'tipe-data.js',
        language: 'javascript',
        code: `const judulMateri = "JavaScript Dasar"; // String
const hargaKelas = 199000;              // Number
const diskonTersedia = true;            // Boolean
let sertifikat;                         // Undefined
let catatanTambahan = null;             // Null

console.log(typeof judulMateri); // "string"
console.log(typeof hargaKelas);  // "number"`,
      },
    ],
  },
  {
    id: 'js-05',
    track: 'js',
    number: '05',
    title: 'Operator Aritmetika, Perbandingan Ketat (===) & Logika',
    summary: 'Melakukan perhitungan matematika, perbandingan nilai & tipe data, serta penggabungan syarat logika.',
    paragraphs: [
      'Selalu utamakan operator perbandingan ketat === dan !== dibandingkan == agar tidak terkena konversi tipe otomatis yang membingungkan.',
    ],
    codeBlocks: [
      {
        filename: 'operator.js',
        language: 'javascript',
        code: `// Aritmetika & Penugasan
let poin = 10;
poin += 5; // 15

// Perbandingan Ketat (===)
console.log(10 === 10);   // true
console.log(10 === "10"); // false (berbeda tipe: Number vs String)

// Logika (&& AND, || OR, ! NOT)
const umur = 20;
const punyaKTP = true;
console.log(umur >= 17 && punyaKTP); // true`,
      },
    ],
  },
  {
    id: 'js-06',
    track: 'js',
    number: '06',
    title: 'String & Template Literals',
    summary: 'Mengolah teks dan menyisipkan variabel ke dalam kalimat secara bersih memakai backtick (`).',
    paragraphs: [
      'Template Literals menggunakan tanda backtick (` ... `) dan sintaks ${namaVariabel} sehingga penggabungan teks jauh lebih rapi daripada tanda tambah (+).',
    ],
    codeBlocks: [
      {
        filename: 'string-template.js',
        language: 'javascript',
        code: `const peserta = "Siti Aminah";
const biaya = 199000;

const pesan = \`Halo \${peserta}, biaya kelas Anda Rp \${biaya.toLocaleString('id-ID')}.\`;
console.log(pesan);

const kalimat = "  Belajar JavaScript Itu Seru  ";
console.log(kalimat.trim().toUpperCase());
console.log(kalimat.includes("JavaScript")); // true`,
      },
    ],
  },
  {
    id: 'js-07',
    track: 'js',
    number: '07',
    title: 'Percabangan (If, Else If, Else, Ternary & Switch)',
    summary: 'Membuat program mengambil keputusan berbeda berdasarkan syarat logika tertentu.',
    paragraphs: [
      'Gunakan if-else untuk rentang kondisi bertingkat, operator ternary (? :) untuk pilihan singkat satu baris, dan switch untuk mencocokkan nilai pasti.',
    ],
    codeBlocks: [
      {
        filename: 'percabangan.js',
        language: 'javascript',
        code: `const nilaiUjian = 85;
let predikat;

if (nilaiUjian >= 90) {
    predikat = "A (Sangat Memuaskan)";
} else if (nilaiUjian >= 75) {
    predikat = "B (Lulus Baik)";
} else {
    predikat = "C (Perlu Mengulang)";
}

// Ternary Operator
const status = nilaiUjian >= 75 ? "LULUS" : "REMEDIAL";
console.log(predikat, status);`,
      },
    ],
  },
  {
    id: 'js-08',
    track: 'js',
    number: '08',
    title: 'Perulangan (For, While, Break & Continue)',
    summary: 'Menjalankan proses berulang secara otomatis serta mengontrol alur putaran loop.',
    paragraphs: [
      'Gunakan perulangan for saat jumlah putaran sudah diketahui, while selama syarat masih bernilai true, continue untuk melompati satu putaran, dan break untuk menghentikan loop sepenuhnya.',
    ],
    codeBlocks: [
      {
        filename: 'perulangan.js',
        language: 'javascript',
        code: `for (let i = 1; i <= 5; i++) {
    console.log(\`Latihan soal ke-\${i}\`);
}

for (let angka = 1; angka <= 6; angka++) {
    if (angka === 3) continue; // Lewati angka 3
    if (angka === 5) break;    // Berhenti saat angka 5
    console.log("Angka:", angka); // 1, 2, 4
}`,
      },
    ],
  },
  {
    id: 'js-09',
    track: 'js',
    number: '09',
    title: 'Function & Arrow Function (ES6)',
    summary: 'Membungkus logika program ke dalam blok kode reusable dengan parameter dan return value.',
    paragraphs: [
      'Fungsi menerima data masukan melalui parameter dan mengembalikan hasil olahan menggunakan return. JavaScript modern juga menyediakan sintaks ringkas Arrow Function (=>).',
    ],
    codeBlocks: [
      {
        filename: 'function.js',
        language: 'javascript',
        code: `// Function Declaration
function hitungHargaDiskon(hargaAsli, persenDiskon) {
    const potongan = hargaAsli * (persenDiskon / 100);
    return hargaAsli - potongan;
}

// Arrow Function dengan parameter default
const sapaPeserta = (nama, sesi = "Pagi") => \`Halo \${nama}, selamat belajar sesi \${sesi}!\`;

console.log(hitungHargaDiskon(500000, 60)); // 200000
console.log(sapaPeserta("Rina"));`,
      },
    ],
  },
  {
    id: 'js-10',
    track: 'js',
    number: '10',
    title: 'Array & Method Modern (push, pop, forEach, map, filter)',
    summary: 'Menyimpan daftar data berurutan mulai dari indeks 0 dan mengolahnya secara fungsional.',
    paragraphs: [
      'Array menampung banyak elemen di dalam tanda kurung siku [ ] dengan nomor indeks dimulai dari 0.',
    ],
    tableHeaders: ['Method Array', 'Kegunaan Utama'],
    tableRows: [
      ['push(item)', 'Menambahkan satu elemen baru ke posisi paling akhir array.'],
      ['pop()', 'Menghapus elemen paling akhir dari array.'],
      ['forEach(fn)', 'Menjalankan fungsi untuk setiap elemen di dalam array.'],
      ['map(fn)', 'Membuat array baru dari hasil pengolahan setiap elemen array lama.'],
      ['filter(fn)', 'Membuat array baru berisi elemen-elemen yang lolos syarat tertentu.'],
    ],
    codeBlocks: [
      {
        filename: 'array.js',
        language: 'javascript',
        code: `const daftarMateri = ["HTML5", "CSS3", "JavaScript"];
daftarMateri.push("React JS");

const daftarNilai = [65, 80, 92, 70, 88];
const nilaiLulus = daftarNilai.filter((nilai) => nilai >= 75);
console.log("Nilai lulus:", nilaiLulus); // [80, 92, 88]`,
      },
    ],
  },
  {
    id: 'js-11',
    track: 'js',
    number: '11',
    title: 'Object (Struktur Data Key-Value)',
    summary: 'Merepresentasikan entitas nyata dengan pasangan properti dan method di dalam tanda kurung kurawal { }.',
    paragraphs: [
      'Object menyimpan data detail dari satu entitas (seperti profil peserta) yang diakses menggunakan titik (dot notation).',
    ],
    codeBlocks: [
      {
        filename: 'object.js',
        language: 'javascript',
        code: `const pesertaKursus = {
    nama: "Budi Santoso",
    umur: 21,
    minat: ["HTML5", "CSS3", "JavaScript"],
    perkenalan() {
        return \`Halo, saya \${this.nama} (\${this.umur} tahun).\`;
    }
};

console.log(pesertaKursus.nama);
console.log(pesertaKursus.perkenalan());`,
      },
    ],
  },
  {
    id: 'js-12',
    track: 'js',
    number: '12',
    title: 'Mengenal DOM & Seleksi Elemen',
    summary: 'Menangkap elemen HTML lewat getElementById, querySelector, dan querySelectorAll.',
    paragraphs: [
      'Saat memuat dokumen HTML, browser membangun pohon objek bernama DOM (Document Object Model) yang dapat diakses lewat objek document.',
    ],
    codeBlocks: [
      {
        filename: 'seleksi-dom.js',
        language: 'javascript',
        code: `const judulUtama = document.getElementById("judul-halaman");
const tombolDaftar = document.querySelector(".btn-utama");
const semuaKartu = document.querySelectorAll(".card-tahap");
console.log(\`Jumlah kartu: \${semuaKartu.length}\`);`,
      },
    ],
  },
  {
    id: 'js-13',
    track: 'js',
    number: '13',
    title: 'Manipulasi DOM & ClassList',
    summary: 'Mengubah isi teks (textContent), HTML (innerHTML), dan kelas CSS secara real-time.',
    paragraphs: [
      'Gunakan textContent untuk teks murni yang aman dan classList (.add, .remove, .toggle) untuk mengatur gaya elemen secara dinamis.',
    ],
    codeBlocks: [
      {
        filename: 'manipulasi-dom.js',
        language: 'javascript',
        code: `const statusBox = document.querySelector("#status-pendaftaran");
const kartu = document.querySelector(".card-tahap");

statusBox.textContent = "Pendaftaran Batch 2026 Masih Dibuka!";
kartu.classList.add("kartu-sorotan");
kartu.classList.toggle("mode-gelap");`,
      },
    ],
  },
  {
    id: 'js-14',
    track: 'js',
    number: '14',
    title: 'Event Listener (Merespons Interaksi Pengguna)',
    summary: 'Menjalankan fungsi otomatis saat tombol diklik (click) atau kolom input diketik (input).',
    paragraphs: [
      'Event adalah peristiwa di halaman web yang dipasang menggunakan addEventListener().',
    ],
    codeBlocks: [
      {
        filename: 'event-listener.js',
        language: 'javascript',
        code: `const tombolHitung = document.querySelector("#btn-tambah");
const teksAngka = document.querySelector("#angka-counter");
let jumlah = 0;

tombolHitung.addEventListener("click", () => {
    jumlah++;
    teksAngka.textContent = jumlah;
});`,
      },
    ],
  },
  {
    id: 'js-15',
    track: 'js',
    number: '15',
    title: 'Validasi Form & Penyimpanan localStorage',
    summary: 'Mencegah halaman refresh dengan preventDefault() serta menyimpan data permanen di browser.',
    paragraphs: [
      'Data objek harus diubah menjadi teks JSON memakai JSON.stringify() sebelum disimpan ke localStorage, dan dibaca kembali memakai JSON.parse().',
    ],
    codeBlocks: [
      {
        filename: 'form-localstorage.js',
        language: 'javascript',
        code: `const formDaftar = document.querySelector("#form-pendaftaran");

formDaftar.addEventListener("submit", (event) => {
    event.preventDefault();
    const nama = document.querySelector("#nama").value.trim();
    if (nama.length < 3) {
        alert("Nama minimal 3 karakter!");
        return;
    }
    localStorage.setItem("pesertaTerakhir", JSON.stringify({ nama }));
});`,
      },
    ],
  },
  {
    id: 'js-16',
    track: 'js',
    number: '16',
    title: 'Fetch API & Asynchronous JS (async / await)',
    summary: 'Mengambil data JSON dari server atau REST API eksternal secara asinkron tanpa memblokir layar.',
    paragraphs: [
      'Gunakan fetch() bersama async / await dan blok try...catch untuk menangani pengambilan data dari server serta gangguan jaringan.',
    ],
    codeBlocks: [
      {
        filename: 'fetch-api.js',
        language: 'javascript',
        code: `async function ambilDataPengguna() {
    try {
        const respons = await fetch("https://jsonplaceholder.typicode.com/users/1");
        if (!respons.ok) throw new Error(\`Status: \${respons.status}\`);
        const data = await respons.json();
        console.log("Nama dari API:", data.name);
    } catch (error) {
        console.error("Kesalahan jaringan:", error.message);
    }
}

ambilDataPengguna();`,
      },
    ],
  },
  {
    id: 'js-17',
    track: 'js',
    number: '17',
    title: 'Latihan Akhir JavaScript: Website Interaktif Lengkap',
    summary: 'Menghidupkan proyek Nusantara Kode Academy dengan filter jadwal, kalkulator promo, dan penyimpanan peserta.',
    paragraphs: [
      'Sebagai puncak trilogi HTML + CSS + JavaScript, skrip ini menambahkan filter hari pada tabel jadwal, kalkulator kode promo KODEHEMAT, serta validasi formulir yang langsung menyimpan daftar peserta ke localStorage.',
    ],
    codeBlocks: [
      {
        filename: 'script.js',
        language: 'javascript',
        code: `// Filter Jadwal Kelas
const tombolFilter = document.querySelectorAll(".btn-filter");
const barisJadwal = document.querySelectorAll("#tabel-body tr");

tombolFilter.forEach((btn) => {
    btn.addEventListener("click", () => {
        const hariDipilih = btn.dataset.hari;
        barisJadwal.forEach((baris) => {
            baris.style.display =
                hariDipilih === "semua" || baris.dataset.hari === hariDipilih ? "" : "none";
        });
    });
});

// Kalkulator Kode Promo
const btnCekPromo = document.querySelector("#btn-cek-promo");
if (btnCekPromo) {
    btnCekPromo.addEventListener("click", () => {
        const kode = document.querySelector("#input-promo").value.trim().toUpperCase();
        const hasil = document.querySelector("#hasil-promo");
        hasil.textContent =
            kode === "KODEHEMAT"
                ? "Kode valid! Harga spesial menjadi Rp 149.000."
                : "Kode promo tidak ditemukan. Coba gunakan: KODEHEMAT";
    });
}`,
      },
    ],
  },
];

// =========================================================================
// BAGIAN 4: MODUL TEKNIK KOMPUTER & JARINGAN / TKJ (BAB 01 - 08)
// =========================================================================
export const TKJ_MATERI_LIST: MateriChapterItem[] = [
  {
    id: 'tkj-01',
    number: '01',
    title: 'Konsep Dasar Jaringan Komputer & Klasifikasi Area',
    summary: 'Memahami tujuan jaringan komputer serta perbedaan PAN, LAN, MAN, dan WAN.',
    paragraphs: [
      'Jaringan komputer adalah sistem yang menghubungkan dua atau lebih perangkat komputasi agar dapat bertukar data, berbagi sumber daya (printer, server, penyimpanan), dan mengakses layanan internet secara bersamaan.',
    ],
    tableHeaders: ['Jenis Jaringan', 'Jangkauan Wilayah', 'Contoh Penerapan'],
    tableRows: [
      ['PAN (Personal Area Network)', '1 – 10 meter', 'Koneksi Bluetooth antara ponsel, TWS, dan laptop.'],
      ['LAN (Local Area Network)', 'Satu ruangan / gedung', 'Jaringan laboratorium komputer sekolah atau kantor.'],
      ['MAN (Metropolitan Area Network)', 'Satu kota (10 – 50 km)', 'Koneksi antar-kantor cabang pemerintah dalam satu kota.'],
      ['WAN (Wide Area Network)', 'Antar-negara / benua', 'Jaringan internet global yang menghubungkan seluruh dunia.'],
    ],
  },
  {
    id: 'tkj-02',
    number: '02',
    title: 'Perangkat Keras Jaringan Komputer',
    summary: 'Mengenal fungsi NIC, Switch, Router, Access Point, Modem, dan Server dalam infrastruktur jaringan.',
    paragraphs: [
      'Setiap perangkat jaringan bekerja pada lapisan dan tugas yang berbeda untuk memastikan paket data sampai ke tujuan yang tepat.',
    ],
    bullets: [
      'NIC (Network Interface Card): Kartu antarmuka jaringan pada komputer/laptop (port RJ-45 maupun modul Wi-Fi) yang memiliki alamat fisik unik (MAC Address).',
      'Switch: Menghubungkan banyak perangkat dalam satu jaringan LAN dan meneruskan frame data secara cerdas berdasarkan tabel MAC Address.',
      'Router: Menghubungkan dua atau lebih jaringan berbeda (misalnya jaringan LAN lokal ke jaringan internet WAN) serta menentukan jalur terbaik (routing) berdasarkan IP Address.',
      'Access Point (AP): Memancarkan sinyal nirkabel (Wi-Fi) agar perangkat mobile dapat terhubung ke jaringan kabel LAN.',
      'Modem (Modulator-Demodulator): Mengubah sinyal digital komputer menjadi sinyal analog/optik penyedia layanan internet (ISP) dan sebaliknya.',
    ],
  },
  {
    id: 'tkj-03',
    number: '03',
    title: 'Topologi Jaringan Komputer',
    summary: 'Perbandingan bentuk susunan fisik maupun logis jaringan: Star, Bus, Ring, Mesh, dan Hybrid.',
    paragraphs: [
      'Topologi jaringan menggambarkan pola hubungan antar-perangkat komputer. Pemilihan topologi memengaruhi biaya kabel, kecepatan transfer, dan kemudahan perbaikan saat terjadi gangguan.',
    ],
    tableHeaders: ['Topologi', 'Karakteristik Utama', 'Kelebihan & Kekurangan'],
    tableRows: [
      ['Star (Bintang)', 'Semua komputer terhubung ke satu perangkat pusat (Switch).', 'Mudah mendeteksi kerusakan kabel; jika Switch pusat mati maka seluruh jaringan terputus.'],
      ['Bus', 'Menggunakan satu kabel tulang punggung utama dengan terminator di kedua ujung.', 'Hemat kabel; tabrakan data (collision) tinggi dan sulit melacak titik putus.'],
      ['Ring (Cincin)', 'Setiap komputer terhubung membentuk lingkaran tertutup.', 'Aliran data satu arah teratur; gangguan pada satu titik memengaruhi seluruh cincin.'],
      ['Mesh', 'Setiap perangkat terhubung langsung ke banyak perangkat lainnya.', 'Sangat andal karena memiliki jalur cadangan; biaya kabel dan konfigurasi paling mahal.'],
    ],
  },
  {
    id: 'tkj-04',
    number: '04',
    title: 'Media Transmisi & Pengkabelan UTP (T568A & T568B)',
    summary: 'Urutan warna kabel Straight-Through dan Cross-Over pada konektor RJ-45 serta karakteristik Fiber Optik.',
    paragraphs: [
      'Kabel UTP (Unshielded Twisted Pair) kategori Cat5e dan Cat6 memiliki 8 helai kabel berpasangan yang dipilin untuk mengurangi interferensi elektromagnetik, dipasang pada konektor RJ-45.',
    ],
    tableHeaders: ['Pin RJ-45', 'Standar T568B (Ujung A & B Straight)', 'Standar T568A (Untuk Ujung Cross-Over)'],
    tableRows: [
      ['Pin 1', 'Putih Oranye', 'Putih Hijau'],
      ['Pin 2', 'Oranye', 'Hijau'],
      ['Pin 3', 'Putih Hijau', 'Putih Oranye'],
      ['Pin 4', 'Biru', 'Biru'],
      ['Pin 5', 'Putih Biru', 'Putih Biru'],
      ['Pin 6', 'Hijau', 'Oranye'],
      ['Pin 7', 'Putih Cokelat', 'Putih Cokelat'],
      ['Pin 8', 'Cokelat', 'Cokelat'],
    ],
    bullets: [
      'Kabel Straight-Through (T568B – T568B): Dipakai untuk menghubungkan perangkat berbeda jenis, seperti PC ke Switch atau Switch ke Router.',
      'Kabel Cross-Over (T568A – T568B): Dipakai untuk menghubungkan perangkat sejenis secara langsung, seperti PC ke PC atau Switch lama ke Switch.',
      'Kabel Fiber Optik: Menggunakan pulsa cahaya di dalam inti kaca/plastik sehingga mampu mengirim data berkecepatan gigabit hingga puluhan kilometer tanpa gangguan elektromagnetik.',
    ],
  },
  {
    id: 'tkj-05',
    number: '05',
    title: 'Model Referensi OSI 7 Layer & TCP/IP',
    summary: 'Memahami alur enkapsulasi data dari lapisan aplikasi hingga sinyal fisik di media transmisi.',
    paragraphs: [
      'Model OSI (Open Systems Interconnection) membagi proses komunikasi jaringan menjadi 7 lapisan standar agar perangkat dari berbagai produsen dapat saling berkomunikasi.',
    ],
    tableHeaders: ['Layer OSI', 'Nama Lapisan', 'Fungsi & Protokol / Perangkat Terkait'],
    tableRows: [
      ['Layer 7', 'Application', 'Antarmuka langsung dengan aplikasi pengguna (HTTP, HTTPS, DNS, FTP, SMTP).'],
      ['Layer 6', 'Presentation', 'Penerjemahan format data, kompresi, dan enkripsi (SSL/TLS, JPEG, JSON).'],
      ['Layer 5', 'Session', 'Membuka, mengelola, dan menutup sesi komunikasi antar-aplikasi.'],
      ['Layer 4', 'Transport', 'Pengiriman data ujung-ke-ujung yang andal (TCP) atau cepat tanpa koneksi (UDP) memakai nomor Port.'],
      ['Layer 3', 'Network', 'Pengalamatan logis IP Address dan penentuan rute paket data (Router).'],
      ['Layer 2', 'Data Link', 'Pengalamatan fisik MAC Address, deteksi kesalahan frame, dan kerja Switch.'],
      ['Layer 1', 'Physical', 'Transmisi bit biner (0 dan 1) melalui sinyal listrik kabel UTP, cahaya optik, atau gelombang radio.'],
    ],
  },
  {
    id: 'tkj-06',
    number: '06',
    title: 'Pengalamatan IPv4 & Subnetting Dasar',
    summary: 'Struktur alamat IP 32-bit, pembagian kelas IP, IP Private, dan perhitungan subnet mask /24 hingga /26.',
    paragraphs: [
      'Alamat IPv4 terdiri atas 32 bit yang dibagi menjadi 4 oktet desimal (masing-masing bernilai 0–255), contohnya 192.168.1.10. Setiap alamat IP terbagi menjadi bagian Network ID (identitas jaringan) dan Host ID (identitas perangkat).',
    ],
    tableHeaders: ['Prefix CIDR', 'Subnet Mask', 'Total IP', 'Host Valid Dipakai'],
    tableRows: [
      ['/24', '255.255.255.0', '256', '254 host (1 jaringan utuh)'],
      ['/25', '255.255.255.128', '128', '126 host (terbagi 2 subnet)'],
      ['/26', '255.255.255.192', '64', '62 host (terbagi 4 subnet)'],
      ['/27', '255.255.255.224', '32', '30 host (terbagi 8 subnet)'],
      ['/30', '255.255.255.252', '4', '2 host (khusus link point-to-point antar-router)'],
    ],
    tip: 'Alamat IP pertama dalam sebuah subnet selalu menjadi Network ID, sedangkan alamat terakhir menjadi Broadcast Address sehingga tidak boleh dipasang ke komputer klien.',
  },
  {
    id: 'tkj-07',
    number: '07',
    title: 'Layanan Jaringan (DHCP, DNS) & Perintah Diagnostik CLI',
    summary: 'Cara kerja pemberian IP otomatis, penerjemahan domain, dan perintah pengecekan konektivitas.',
    paragraphs: [
      'Dalam operasional jaringan sehari-hari, administrator mengandalkan layanan DHCP dan DNS serta perintah Command Prompt / Terminal untuk mendiagnosis gangguan koneksi.',
    ],
    bullets: [
      'DHCP (Dynamic Host Configuration Protocol): Membagikan IP Address, Subnet Mask, Default Gateway, dan DNS secara otomatis kepada perangkat klien.',
      'DNS (Domain Name System): Menerjemahkan nama domain yang mudah diingat manusia (misalnya kemdikbud.go.id) menjadi alamat IP server.',
    ],
    codeBlocks: [
      {
        filename: 'diagnostik-jaringan.cmd',
        language: 'bash',
        code: `# 1. Melihat konfigurasi IP Address, Subnet Mask, dan Gateway perangkat
ipconfig /all

# 2. Menguji konektivitas ke gateway atau server tujuan
ping 192.168.1.1

# 3. Melacak rute hop router yang dilewati paket menuju tujuan
tracert google.com

# 4. Memeriksa resolusi nama domain menjadi alamat IP
nslookup wikipedia.org`,
      },
    ],
  },
  {
    id: 'tkj-08',
    number: '08',
    title: 'Keamanan Jaringan Komputer Dasar',
    summary: 'Melindungi jaringan lokal dan nirkabel memakai Firewall, enkripsi WPA2/WPA3, dan segmentasi VLAN.',
    paragraphs: [
      'Keamanan jaringan bertujuan menjaga kerahasiaan (Confidentiality), keutuhan (Integrity), dan ketersediaan (Availability) data dari akses tidak sah.',
    ],
    bullets: [
      'Firewall: Menyaring lalu lintas paket data masuk dan keluar berdasarkan aturan port, alamat IP, maupun protokol yang diizinkan.',
      'Enkripsi Wi-Fi WPA2-AES / WPA3: Mengamankan komunikasi nirkabel agar kata sandi dan data tidak mudah disadap di udara.',
      'MAC Address Filtering & VLAN: Membatasi perangkat yang boleh terhubung serta memisahkan lalu lintas jaringan tamu dengan jaringan server utama.',
    ],
  },
];