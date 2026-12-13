export type CodingStageKey = 'html' | 'css' | 'js' | 'project';

export interface CodingLesson {
  id: string;
  number: number;
  stage: 'html' | 'css' | 'js';
  title: string;
  summary: string;
  points: string[];
  exampleCode: string;
  pieces: string[];
  previewHtml?: string;
  previewCss?: string;
  consoleOutput?: string[];
  successNote: string;
}

export interface LandingProjectStep {
  id: string;
  number: number;
  title: string;
  roleTag: 'HTML' | 'CSS' | 'JS';
  summary: string;
  points: string[];
  exampleCode: string;
  pieces: string[];
  successNote: string;
}

export function shufflePiecesDeterministic(pieces: string[]): string[] {
  if (pieces.length <= 1) return [...pieces];
  const odd = pieces.filter((_, idx) => idx % 2 === 1);
  const even = pieces.filter((_, idx) => idx % 2 === 0).reverse();
  const mixed = [...odd, ...even];
  if (mixed.join('||') === pieces.join('||')) {
    return [...pieces.slice(1), pieces[0]];
  }
  return mixed;
}

export const HTML_LESSONS: CodingLesson[] = [
  {
    id: 'html-1',
    number: 1,
    stage: 'html',
    title: 'Apa itu HTML',
    summary:
      'HTML (HyperText Markup Language) adalah bahasa markah standar yang diciptakan Tim Berners-Lee pada tahun 1991 untuk menyusun kerangka dan isi halaman web.',
    points: [
      'HTML bukan bahasa pemrograman penghitung logika, melainkan penanda struktur konten web.',
      'Peramban seperti Chrome membaca kode HTML lalu mengubahnya menjadi tampilan visual di layar.',
      'Setiap bagian konten dibungkus memakai tanda kurung sudut seperti <p> untuk paragraf.',
    ],
    exampleCode: `<p>Selamat datang di halaman web pertama saya.</p>`,
    pieces: [
      '<!-- Kerangka Halaman Web -->',
      '<h1>Halo Dunia Web</h1>',
      '<p>HTML menyusun struktur utama konten.</p>',
    ],
    previewHtml: `<h1>Halo Dunia Web</h1><p>HTML menyusun struktur utama konten.</p>`,
    successNote: 'Kamu berhasil menyusun elemen HTML pertama yang langsung dibaca peramban.',
  },
  {
    id: 'html-2',
    number: 2,
    stage: 'html',
    title: 'Instalasi dan Persiapan',
    summary:
      'Sebelum menulis kode HTML, pengembang menyiapkan folder proyek, editor kode Visual Studio Code, ekstensi Live Server, dan berkas utama bernama index.html.',
    points: [
      'Visual Studio Code memudahkan penulisan kode karena punya pewarnaan sintaks otomatis.',
      'Ekstensi Live Server memutar halaman web secara langsung tiap kali berkas disimpan.',
      'Berkas halaman utama website selalu diberi nama index.html.',
    ],
    exampleCode: `<!-- Berkas: index.html -->\n<!DOCTYPE html>\n<html lang="id"></html>`,
    pieces: [
      '<!DOCTYPE html>',
      '<html lang="id">',
      '<body>Siap ngoding di VS Code!</body>',
      '</html>',
    ],
    previewHtml: `<p style="font-family:sans-serif;font-weight:bold;color:#0B1741;">Siap ngoding di VS Code!</p>`,
    successNote: 'Kerangka berkas index.html sudah siap dijalankan di editor kode.',
  },
  {
    id: 'html-3',
    number: 3,
    stage: 'html',
    title: 'Struktur HTML',
    summary:
      'Setiap dokumen HTML wajib memiliki deklarasi tipe dokumen di baris pertama, lalu wadah <html> yang terbagi menjadi <head> untuk informasi tab dan <body> untuk isi layar.',
    points: [
      '<!DOCTYPE html> memberi tahu peramban agar memakai standar HTML5 modern.',
      '<head> menyimpan judul tab (<title>) dan metadata di balik layar.',
      '<body> menampung semua elemen yang tampil di layar pengunjung.',
    ],
    exampleCode: `<!DOCTYPE html>\n<html>\n  <head><title>Judul Tab</title></head>\n  <body>Isi Halaman</body>\n</html>`,
    pieces: [
      '<!DOCTYPE html>',
      '<html>',
      '<head><title>Bina Nusa</title></head>',
      '<body><p>Isi tampil di layar</p></body>',
      '</html>',
    ],
    previewHtml: `<p>Isi tampil di layar</p>`,
    successNote: 'Susunan hierarki head dan body dokumen HTML sudah valid.',
  },
  {
    id: 'html-4',
    number: 4,
    stage: 'html',
    title: 'Heading dan Paragraph',
    summary:
      'HTML menyediakan enam tingkat judul dari <h1> (paling besar dan utama) sampai <h6>, serta tag <p> untuk menulis paragraf bacaan.',
    points: [
      'Gunakan <h1> satu kali sebagai judul utama halaman agar struktur topik jelas.',
      'Gunakan <h2> dan <h3> untuk memecah bagian subjudul di bawahnya.',
      'Setiap tag <p> otomatis memberi jarak baris baru antarparagraf.',
    ],
    exampleCode: `<h1>Judul Utama</h1>\n<h2>Subjudul Materi</h2>\n<p>Ini adalah isi paragraf penjelasan.</p>`,
    pieces: [
      '<h1>Belajar Web Dasar</h1>',
      '<h2>Bab 1: Pengenalan</h2>',
      '<p>Paragraf membantu bacaan tersusun rapi.</p>',
    ],
    previewHtml: `<h1>Belajar Web Dasar</h1><h2>Bab 1: Pengenalan</h2><p>Paragraf membantu bacaan tersusun rapi.</p>`,
    successNote: 'Tingkatan judul h1, h2, dan paragraf p sudah tersusun berurutan.',
  },
  {
    id: 'html-5',
    number: 5,
    stage: 'html',
    title: 'Underline, Subscript dan Superscript',
    summary:
      'Untuk keperluan penulisan istilah khusus, rumus kimia, maupun pangkat matematika, HTML menyediakan tag <u>, <sub>, dan <sup>.',
    points: [
      '<u> memberi garis bawah pada teks tertentu.',
      '<sub> menurunkan posisi huruf ke bawah seperti penulisan rumus air H₂O.',
      '<sup> menaikkan posisi huruf ke atas seperti pangkat kuadrat m².',
    ],
    exampleCode: `<p>Rumus air adalah H<sub>2</sub>O dan luas 25 m<sup>2</sup>.</p>`,
    pieces: [
      '<p>',
      '<u>Catatan Sains:</u> ',
      'Air ditulis H<sub>2</sub>O, ',
      'sedangkan kuadrat ditulis 10<sup>2</sup>.',
      '</p>',
    ],
    previewHtml: `<p><u>Catatan Sains:</u> Air ditulis H<sub>2</sub>O, sedangkan kuadrat ditulis 10<sup>2</sup>.</p>`,
    successNote: 'Pemformatan garis bawah, pangkat bawah, dan pangkat atas berhasil ditampilkan.',
  },
  {
    id: 'html-6',
    number: 6,
    stage: 'html',
    title: 'Line Break dan Horizontal Rule',
    summary:
      'Tag tunggal tanpa penutup seperti <br> dipakai untuk memutus baris dalam satu paragraf, sedangkan <hr> menggambar garis pemisah mendatar.',
    points: [
      '<br> (line break) berguna untuk penulisan alamat atau bait puisi.',
      '<hr> (horizontal rule) memisahkan dua topik bahasan yang berbeda.',
      'Keduanya termasuk tag kosong (void tag) yang tidak butuh tag penutup.',
    ],
    exampleCode: `<p>Jalan Merdeka No. 10<br>Kota Bandung</p>\n<hr>`,
    pieces: [
      '<p>SMK Nusantara<br>Kabupaten Karawang</p>',
      '<hr>',
      '<p>Jurusan Rekayasa Perangkat Lunak</p>',
    ],
    previewHtml: `<p>SMK Nusantara<br>Kabupaten Karawang</p><hr><p>Jurusan Rekayasa Perangkat Lunak</p>`,
    successNote: 'Perpindahan baris <br> dan garis pemisah <hr> tampil rapi.',
  },
  {
    id: 'html-7',
    number: 7,
    stage: 'html',
    title: 'Strong, Emphasis, Blockquote dan Quote',
    summary:
      'Penekanan makna teks dilakukan dengan <strong> untuk kata penting dan <em> untuk tekanan intonasi miring, sedangkan kutipan memakai <blockquote> dan <q>.',
    points: [
      '<strong> menebalkan teks sekaligus menandainya sebagai informasi krusial.',
      '<em> memiringkan teks untuk penekanan kata.',
      '<blockquote> membuat blok kutipan panjang, sedangkan <q> untuk kutipan pendek di dalam kalimat.',
    ],
    exampleCode: `<p><strong>Penting:</strong> Simpan kode secara berkala.</p>\n<blockquote>Ilmu tanpa amal bagaikan pohon tak berbuah.</blockquote>`,
    pieces: [
      '<p><strong>Kaidah Utama:</strong> Kode harus <em>rapi</em> dan mudah dibaca.</p>',
      '<blockquote>Belajar dari dasar membangun fondasi yang kuat.</blockquote>',
      '<p>Mentor berkata, <q>Praktik setiap hari!</q></p>',
    ],
    previewHtml: `<p><strong>Kaidah Utama:</strong> Kode harus <em>rapi</em> dan mudah dibaca.</p><blockquote style="border-left:3px solid #1554B8;padding-left:10px;color:#334155;">Belajar dari dasar membangun fondasi yang kuat.</blockquote><p>Mentor berkata, <q>Praktik setiap hari!</q></p>`,
    successNote: 'Penekanan teks dan format kutipan panjang maupun pendek sudah sesuai kaidah.',
  },
  {
    id: 'html-8',
    number: 8,
    stage: 'html',
    title: 'Extra Tag',
    summary:
      'HTML juga memiliki tag semantik pelengkap seperti <abbr> untuk menjelaskan kepanjangan singkatan saat disorot kursor dan <cite> untuk menandai judul karya.',
    points: [
      '<abbr title="..."> menampilkan kepanjangan singkatan ketika kursor diarahkan ke teks.',
      '<cite> menandai judul buku, jurnal, atau karya referensi.',
      'Tag pelengkap membantu mesin pencari memahami konteks istilah teknis.',
    ],
    exampleCode: `<p><abbr title="World Wide Web">WWW</abbr> dibahas dalam buku <cite>Arsitektur Web</cite>.</p>`,
    pieces: [
      '<p>',
      'Standar <abbr title="HyperText Markup Language">HTML</abbr> ',
      'dijelaskan pada panduan <cite>Dokumentasi Web Modern</cite>.',
      '</p>',
    ],
    previewHtml: `<p>Standar <abbr title="HyperText Markup Language">HTML</abbr> dijelaskan pada panduan <cite>Dokumentasi Web Modern</cite>.</p>`,
    successNote: 'Arahkan kursor ke tulisan HTML di layar pratinjau untuk melihat kepanjangannya.',
  },
  {
    id: 'html-9',
    number: 9,
    stage: 'html',
    title: 'List',
    summary:
      'Daftar item di HTML dibagi menjadi tiga jenis: daftar berurutan angka (<ol>), daftar poin simbol (<ul>), dan daftar istilah beserta definisinya (<dl>).',
    points: [
      '<ol> (ordered list) membungkus item <li> yang butuh urutan langkah.',
      '<ul> (unordered list) membungkus item <li> yang tidak terikat urutan.',
      '<dl> memakai <dt> untuk istilah dan <dd> untuk penjelasannya.',
    ],
    exampleCode: `<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>`,
    pieces: [
      '<ol>',
      '<li>Siapkan Kerangka HTML</li>',
      '<li>Atur Tampilan CSS</li>',
      '</ol>',
    ],
    previewHtml: `<ol><li>Siapkan Kerangka HTML</li><li>Atur Tampilan CSS</li></ol>`,
    successNote: 'Daftar berurutan dengan <ol> dan <li> berhasil dibuat.',
  },
  {
    id: 'html-10',
    number: 10,
    stage: 'html',
    title: 'Link dan Multipage',
    summary:
      'Tag anchor <a> menghubungkan satu halaman web ke halaman lain dalam satu proyek (multipage), ke situs luar, maupun melompat ke bagian tertentu di halaman yang sama.',
    points: [
      'Atribut href menentukan alamat tujuan tautan.',
      'Menulis href="tentang.html" berpindah ke berkas halaman lain di folder yang sama.',
      'Menulis href="#bagian-bawah" melompat ke elemen dengan id="bagian-bawah".',
    ],
    exampleCode: `<nav>\n  <a href="index.html">Beranda</a> | <a href="kontak.html">Kontak</a>\n</nav>`,
    pieces: [
      '<nav>',
      '<a href="#beranda">Beranda</a> | ',
      '<a href="#materi">Materi Belajar</a>',
      '</nav>',
    ],
    previewHtml: `<nav style="font-weight:bold;"><a href="#beranda" style="color:#1554B8;">Beranda</a> | <a href="#materi" style="color:#1554B8;">Materi Belajar</a></nav>`,
    successNote: 'Menu navigasi tautan antarmenu sudah terpasang.',
  },
  {
    id: 'html-11',
    number: 11,
    stage: 'html',
    title: 'HTML Attributes',
    summary:
      'Atribut ditulis di dalam tag pembuka dengan format nama="nilai" untuk memberikan identitas, kelas gaya, atau perilaku tambahan pada suatu elemen.',
    points: [
      'Atribut id memberi nama unik bagi satu elemen tertentu.',
      'Atribut class mengelompokkan beberapa elemen agar bisa diberi gaya seragam.',
      'Atribut title memunculkan keterangan teks saat elemen disorot.',
    ],
    exampleCode: `<div id="kartu-utama" class="kotak-info" title="Info Kelas">Halo</div>`,
    pieces: [
      '<button ',
      'id="tombol-daftar" ',
      'class="btn-utama" ',
      'title="Klik untuk mendaftar">',
      'Daftar Kelas</button>',
    ],
    previewHtml: `<button id="tombol-daftar" class="btn-utama" title="Klik untuk mendaftar" style="padding:8px 14px;background:#0B1741;color:white;border:none;border-radius:6px;">Daftar Kelas</button>`,
    successNote: 'Penulisan atribut id, class, dan title di dalam tag pembuka sudah tepat.',
  },
  {
    id: 'html-12',
    number: 12,
    stage: 'html',
    title: 'Tabel',
    summary:
      'Data terstruktur dalam baris dan kolom disusun memakai <table>, baris <tr>, judul kolom <th>, dan sel isi data <td>.',
    points: [
      'Setiap baris horizontal wajib dibungkus tag <tr> (table row).',
      'Gunakan <th> pada baris pertama untuk judul kolom yang otomatis tercetak tebal.',
      'Gunakan <td> (table data) pada baris berikutnya untuk mengisi nilai.',
    ],
    exampleCode: `<table border="1">\n  <tr><th>Nama</th><th>Kelas</th></tr>\n  <tr><td>Raka</td><td>XI RPL</td></tr>\n</table>`,
    pieces: [
      '<table border="1" cellpadding="6">',
      '<tr><th>Bahasa</th><th>Fungsi</th></tr>',
      '<tr><td>HTML</td><td>Kerangka Web</td></tr>',
      '</table>',
    ],
    previewHtml: `<table border="1" cellpadding="6" style="border-collapse:collapse;font-size:13px;"><tr><th>Bahasa</th><th>Fungsi</th></tr><tr><td>HTML</td><td>Kerangka Web</td></tr></table>`,
    successNote: 'Struktur baris <tr>, judul kolom <th>, dan isi sel <td> valid.',
  },
  {
    id: 'html-13',
    number: 13,
    stage: 'html',
    title: 'Form',
    summary:
      'Formulir HTML memakai wadah <form> yang berisi <label>, kolom masukan <input>, pilihan <select>, dan tombol kirim <button type="submit">.',
    points: [
      'Atribut type pada <input> menentukan jenis masukan seperti text, email, atau password.',
      'Atribut placeholder menampilkan contoh isian samar di dalam kolom.',
      'Tag <label> menjelaskan fungsi tiap kolom masukan bagi pengguna.',
    ],
    exampleCode: `<form>\n  <label>Nama:</label>\n  <input type="text" placeholder="Ketik nama">\n  <button type="submit">Kirim</button>\n</form>`,
    pieces: [
      '<form>',
      '<label>Nama Lengkap: </label>',
      '<input type="text" placeholder="Contoh: Budi Santoso" /> ',
      '<button type="submit">Kirim Data</button>',
      '</form>',
    ],
    previewHtml: `<form onsubmit="event.preventDefault()" style="font-size:13px;"><label>Nama Lengkap: </label><input type="text" placeholder="Contoh: Budi Santoso" style="padding:4px 8px;border:1px solid #94a3b8;border-radius:4px;" /> <button type="submit" style="padding:5px 10px;background:#1DB954;color:white;border:none;border-radius:4px;">Kirim Data</button></form>`,
    successNote: 'Formulir masukan teks dan tombol kirim berhasil dirakit.',
  },
  {
    id: 'html-14',
    number: 14,
    stage: 'html',
    title: 'Gambar / Images',
    summary:
      'Gambar disisipkan memakai tag tunggal <img> dengan dua atribut wajib: src untuk alamat lokasi gambar dan alt untuk deskripsi teks pengganti.',
    points: [
      'Atribut alt dibaca oleh pembaca layar tunanetra dan tampil jika gambar gagal dimuat.',
      'Atribut width dan height mengatur lebar dan tinggi gambar dalam piksel.',
      'Gunakan format ringan seperti .webp atau .jpg agar halaman cepat terbuka.',
    ],
    exampleCode: `<img src="/logo-bina-nusa.webp" alt="Logo Bina Nusa" width="120" />`,
    pieces: [
      '<figure>',
      '<img src="/logo-bina-nusa.webp" alt="Logo Resmi Bina Nusa" width="90" />',
      '<figcaption>Logo Platform Bina Nusa</figcaption>',
      '</figure>',
    ],
    previewHtml: `<figure style="margin:0;text-align:center;"><img src="/logo-bina-nusa.webp" alt="Logo Resmi Bina Nusa" width="90" /><figcaption style="font-size:12px;color:#475569;">Logo Platform Bina Nusa</figcaption></figure>`,
    successNote: 'Elemen gambar lengkap dengan atribut src, alt, dan keterangan tampil rapi.',
  },
  {
    id: 'html-15',
    number: 15,
    stage: 'html',
    title: 'Video',
    summary:
      'HTML5 mampu memutar berkas video secara langsung tanpa aplikasi tambahan memakai tag <video> dan atribut controls.',
    points: [
      'Atribut controls memunculkan tombol putar, jeda, pengatur volume, dan layar penuh.',
      'Tag <source> di dalamnya menentukan alamat berkas video dan formatnya seperti video/mp4.',
      'Teks di dalam <video> menjadi pesan cadangan bagi peramban lama.',
    ],
    exampleCode: `<video width="280" controls>\n  <source src="demo.mp4" type="video/mp4">\n</video>`,
    pieces: [
      '<video width="260" controls poster="/logo-bina-nusa.webp">',
      '<source src="/demo-belajar.mp4" type="video/mp4" />',
      'Peramban Anda mendukung pemutar video HTML5.',
      '</video>',
    ],
    previewHtml: `<video width="240" controls poster="/logo-bina-nusa.webp" style="border-radius:8px;border:1px solid #cbd5e1;"><source src="/demo-belajar.mp4" type="video/mp4" /></video>`,
    successNote: 'Pemutar video HTML5 lengkap dengan tombol kontrol berhasil dibuat.',
  },
  {
    id: 'html-16',
    number: 16,
    stage: 'html',
    title: 'Suara dan Musik',
    summary:
      'Berkas rekaman suara, musik daerah, atau narasi materi dapat disematkan ke halaman web menggunakan tag <audio controls>.',
    points: [
      'Tanpa atribut controls, pemutar audio tidak akan terlihat oleh pengunjung.',
      'Format audio yang paling luas didukung peramban adalah MP3 (audio/mpeg) dan OGG.',
      'Tag <source> membantu menyediakan sumber berkas suara.',
    ],
    exampleCode: `<audio controls>\n  <source src="musik.mp3" type="audio/mpeg">\n</audio>`,
    pieces: [
      '<p>Putar Instrumen Nusantara:</p>',
      '<audio controls>',
      '<source src="/audio-nusantara.mp3" type="audio/mpeg" />',
      '</audio>',
    ],
    previewHtml: `<p style="margin-bottom:6px;font-size:13px;font-weight:bold;">Putar Instrumen Nusantara:</p><audio controls><source src="/audio-nusantara.mp3" type="audio/mpeg" /></audio>`,
    successNote: 'Pemutar audio HTML5 sudah tampil di layar pratinjau.',
  },
  {
    id: 'html-17',
    number: 17,
    stage: 'html',
    title: 'Latihan Akhir HTML',
    summary:
      'Menggabungkan seluruh fondasi HTML mulai dari judul utama, daftar materi, tautan, hingga tombol aksi dalam satu struktur halaman profil belajar.',
    points: [
      'Susun berurutan mulai dari <header>, daftar kompetensi <ul>, hingga bagian <form>.',
      'Pastikan setiap tag pembuka memiliki pasangan tag penutup yang sesuai.',
      'Struktur yang rapi memudahkan pemberian gaya pada tahap CSS berikutnya.',
    ],
    exampleCode: `<header><h1>Profil Siswa</h1></header>\n<main><p>Siap lanjut ke CSS!</p></main>`,
    pieces: [
      '<header><h2>Portofolio Web Siswa</h2></header>',
      '<ul><li>Menguasai Tag Teks & List</li><li>Menguasai Tabel & Form</li></ul>',
      '<form><input type="text" placeholder="Tulis pesan..." /> <button>Simpan</button></form>',
    ],
    previewHtml: `<header><h2 style="margin:0 0 6px;">Portofolio Web Siswa</h2></header><ul style="margin:0 0 8px;padding-left:18px;font-size:13px;"><li>Menguasai Tag Teks & List</li><li>Menguasai Tabel & Form</li></ul><form onsubmit="event.preventDefault()"><input type="text" placeholder="Tulis pesan..." style="padding:4px 8px;border:1px solid #94a3b8;border-radius:4px;" /> <button style="padding:5px 10px;background:#0B1741;color:white;border:none;border-radius:4px;">Simpan</button></form>`,
    successNote: 'Seluruh fondasi HTML Dasar telah kamu rangkai menjadi satu halaman utuh.',
  },
];

export const CSS_LESSONS: CodingLesson[] = [
  {
    id: 'css-1',
    number: 1,
    stage: 'css',
    title: 'Apa Itu CSS',
    summary:
      'CSS (Cascading Style Sheets) adalah bahasa untuk mengatur tampilan visual elemen HTML—mulai dari warna, jenis huruf, ukuran, hingga tata letak.',
    points: [
      'Aturan CSS terdiri dari selector (elemen yang dipilih) dan blok deklarasi { properti: nilai; }.',
      'Setiap baris properti diakhiri tanda titik koma (;).',
      'CSS memisahkan urusan struktur konten (HTML) dengan urusan desain visual.',
    ],
    exampleCode: `h1 {\n  color: #0B1741;\n  font-size: 24px;\n}`,
    pieces: ['h1 {', '  color: #1554B8;', '  text-align: center;', '}'],
    previewHtml: `<h1>Judul Berwarna dengan CSS</h1>`,
    previewCss: `h1 { color: #1554B8; text-align: center; font-family: sans-serif; }`,
    successNote: 'Aturan sintaks dasar CSS berhasil mengubah warna dan perataan judul.',
  },
  {
    id: 'css-2',
    number: 2,
    stage: 'css',
    title: 'Inline CSS',
    summary:
      'Inline CSS ditulis langsung di dalam atribut style pada tag pembuka elemen HTML tertentu.',
    points: [
      'Cocok untuk menguji gaya cepat pada satu elemen tunggal.',
      'Memiliki prioritas sangat tinggi dibanding aturan CSS eksternal.',
      'Kurang efisien jika dipakai berulang pada puluhan elemen.',
    ],
    exampleCode: `<p style="color: green; font-weight: bold;">Teks Hijau</p>`,
    pieces: [
      '<p style="',
      'background-color: #0B1741; ',
      'color: #FFFFFF; ',
      'padding: 10px;">',
      'Kotak dengan Inline CSS</p>',
    ],
    previewHtml: `<p style="background-color: #0B1741; color: #FFFFFF; padding: 10px; border-radius: 6px; font-family: sans-serif;">Kotak dengan Inline CSS</p>`,
    successNote: 'Gaya langsung di dalam atribut style berhasil diterapkan.',
  },
  {
    id: 'css-3',
    number: 3,
    stage: 'css',
    title: 'Internal CSS',
    summary:
      'Internal CSS diletakkan di dalam bagian <head> dokumen HTML menggunakan pasangan tag <style>...</style>.',
    points: [
      'Mengatur gaya untuk satu halaman HTML utuh sekaligus.',
      'Semua aturan dikumpulkan rapi di dalam tag <style>.',
      'Lebih mudah dikelola daripada menulis atribut style di tiap tag.',
    ],
    exampleCode: `<head>\n  <style>\n    p { color: navy; }\n  </style>\n</head>`,
    pieces: ['<style>', '  .info { color: #1DB954; font-weight: bold; }', '</style>', '<p class="info">Teks dari Internal CSS</p>'],
    previewHtml: `<p class="info" style="font-family:sans-serif;">Teks dari Internal CSS</p>`,
    previewCss: `.info { color: #1DB954; font-weight: bold; }`,
    successNote: 'Blok <style> internal berhasil memberi warna hijau pada elemen target.',
  },
  {
    id: 'css-4',
    number: 4,
    stage: 'css',
    title: 'Eksternal CSS',
    summary:
      'Eksternal CSS memisahkan seluruh kode gaya ke berkas khusus berekstensi .css lalu menghubungkannya memakai tag <link> di dalam <head>.',
    points: [
      'Satu berkas style.css bisa dipakai bersama oleh puluhan halaman HTML.',
      'Atribut rel="stylesheet" wajib ditulis agar peramban mengenalinya sebagai lembar gaya.',
      'Atribut href menunjuk nama berkas CSS seperti href="style.css".',
    ],
    exampleCode: `<link rel="stylesheet" href="style.css" />`,
    pieces: ['<link ', 'rel="stylesheet" ', 'href="style.css" ', '/>'],
    previewHtml: `<div style="padding:10px;border-left:4px solid #1554B8;background:#eff6ff;font-family:sans-serif;font-size:13px;">Terhubung ke berkas eksternal <strong>style.css</strong></div>`,
    successNote: 'Tag <link rel="stylesheet"> siap menghubungkan halaman ke berkas CSS eksternal.',
  },
  {
    id: 'css-5',
    number: 5,
    stage: 'css',
    title: 'CSS Selector',
    summary:
      'Selector menentukan elemen HTML mana yang akan diberi gaya—bisa memakai nama tag, tanda titik (.) untuk class, atau tanda pagar (#) untuk id.',
    points: [
      'Selector tag (misal p) menargetkan semua tag paragraf.',
      'Selector class (.kartu) menargetkan elemen dengan atribut class="kartu".',
      'Selector id (#utama) menargetkan satu elemen unik dengan id="utama".',
    ],
    exampleCode: `#judul-utama { color: navy; }\n.kartu { background: #f8fafc; }`,
    pieces: ['#banner {', '  background: #0B1741;', '  color: white;', '}'],
    previewHtml: `<div id="banner" style="padding:12px;border-radius:8px;font-family:sans-serif;">Elemen terpilih lewat ID #banner</div>`,
    previewCss: `#banner { background: #0B1741; color: white; }`,
    successNote: 'Selector identitas #banner berhasil menargetkan kotak banner.',
  },
  {
    id: 'css-6',
    number: 6,
    stage: 'css',
    title: 'Aturan Cascade',
    summary:
      'Cascade adalah aturan prioritas CSS ketika beberapa gaya menargetkan elemen yang sama. Selector yang lebih spesifik atau ditulis lebih akhir akan menang.',
    points: [
      'Urutan kekuatan prioritas: Inline CSS > ID (#) > Class (.) > Tag.',
      'Jika tingkat kekuatannya sama, aturan yang ditulis paling bawah akan menimpa yang atas.',
      'Memahami cascade mencegah kebingungan saat gaya tidak berubah.',
    ],
    exampleCode: `p { color: gray; }\n.khusus { color: green; } /* Menang karena lebih spesifik */`,
    pieces: ['p { color: gray; }', '.prioritas { color: #1DB954; font-weight: bold; }'],
    previewHtml: `<p class="prioritas" style="font-family:sans-serif;">Class .prioritas mengalahkan aturan tag p biasa</p>`,
    previewCss: `p { color: gray; } .prioritas { color: #1DB954; font-weight: bold; }`,
    successNote: 'Selector class terbukti memiliki prioritas lebih tinggi daripada selector tag.',
  },
  {
    id: 'css-7',
    number: 7,
    stage: 'css',
    title: 'Inheritance',
    summary:
      'Inheritance adalah pewarisan properti gaya (seperti warna teks dan jenis huruf) dari elemen induk ke elemen anak di dalamnya.',
    points: [
      'Properti teks seperti color dan font-family otomatis diwariskan ke elemen anak.',
      'Properti kotak seperti border dan margin tidak diwariskan secara otomatis.',
      'Pewarisan menghemat penulisan kode berulang.',
    ],
    exampleCode: `div {\n  color: #0B1741;\n  font-family: sans-serif;\n}`,
    pieces: ['.induk {', '  color: #1554B8;', '  font-family: sans-serif;', '}'],
    previewHtml: `<div class="induk"><p>Paragraf anak mewarisi warna biru dari div induk.</p></div>`,
    previewCss: `.induk { color: #1554B8; font-family: sans-serif; }`,
    successNote: 'Paragraf anak otomatis mewarisi gaya huruf dan warna dari induknya.',
  },
  {
    id: 'css-8',
    number: 8,
    stage: 'css',
    title: 'Color',
    summary:
      'Warna di CSS dapat ditulis menggunakan nama warna bahasa Inggris, kode heksadesimal (#0B1741), maupun fungsi rgb(11, 23, 65).',
    points: [
      'Kode hex diawali tanda # diikuti 6 digit kombinasi angka 0–9 dan huruf A–F.',
      'Format rgb(red, green, blue) memakai rentang angka 0 sampai 255.',
      'Gunakan kontras warna teks dan latar yang jelas agar nyaman dibaca.',
    ],
    exampleCode: `.kotak {\n  background-color: #0B1741;\n  color: #38BDF8;\n}`,
    pieces: ['.kotak-warna {', '  background-color: #0B1741;', '  color: #38BDF8;', '}'],
    previewHtml: `<div class="kotak-warna" style="padding:12px;border-radius:8px;font-family:sans-serif;font-weight:bold;">Kombinasi Hex #0B1741 & #38BDF8</div>`,
    previewCss: `.kotak-warna { background-color: #0B1741; color: #38BDF8; }`,
    successNote: 'Pewarnaan latar dan teks dengan kode heksadesimal berhasil diterapkan.',
  },
  {
    id: 'css-9',
    number: 9,
    stage: 'css',
    title: 'Color Alpha',
    summary:
      'Nilai alpha mengatur tingkat transparansi warna dari 0 (bening total) hingga 1 (pekat penuh) menggunakan format rgba() atau hsla().',
    points: [
      'Angka keempat pada rgba(29, 185, 84, 0.25) berarti tingkat kepekatan 25%.',
      'Transparansi sering dipakai untuk lapisan sorotan kartu atau bayangan halus.',
      'Berbeda dengan opacity, rgba hanya membuat latar transparan tanpa memudarkan teks.',
    ],
    exampleCode: `.lapisan {\n  background-color: rgba(29, 185, 84, 0.2);\n}`,
    pieces: ['.sorotan-alpha {', '  background-color: rgba(29, 185, 84, 0.2);', '  color: #065f46;', '}'],
    previewHtml: `<div class="sorotan-alpha" style="padding:12px;border-radius:8px;font-family:sans-serif;font-weight:bold;">Latar Hijau Transparan Alpha 0.2</div>`,
    previewCss: `.sorotan-alpha { background-color: rgba(29, 185, 84, 0.2); color: #065f46; }`,
    successNote: 'Efek transparansi RGBA berhasil diterapkan pada latar kotak.',
  },
  {
    id: 'css-10',
    number: 10,
    stage: 'css',
    title: 'Text & Font',
    summary:
      'Tipografi web diatur melalui font-family untuk jenis huruf, font-size untuk ukuran, font-weight untuk ketebalan, dan line-height untuk jarak antarbaris.',
    points: [
      'Selalu sertakan jenis huruf cadangan seperti sans-serif di akhir font-family.',
      'Ketebalan huruf bold atau angka 700 menonjolkan judul.',
      'line-height: 1.6 membuat paragraf panjang terasa lega saat dibaca.',
    ],
    exampleCode: `p {\n  font-family: Arial, sans-serif;\n  font-size: 16px;\n  line-height: 1.6;\n}`,
    pieces: ['.tipografi {', '  font-family: sans-serif;', '  font-size: 18px;', '  font-weight: bold;', '}'],
    previewHtml: `<p class="tipografi">Tipografi Rapi dan Mudah Dibaca</p>`,
    previewCss: `.tipografi { font-family: sans-serif; font-size: 18px; font-weight: bold; color: #0B1741; }`,
    successNote: 'Pengaturan jenis, ukuran, dan ketebalan huruf sudah aktif.',
  },
  {
    id: 'css-11',
    number: 11,
    stage: 'css',
    title: 'Text & Link Styling',
    summary:
      'Tautan dapat dihilangkan garis bawahnya memakai text-decoration: none, lalu diberi efek perubahan warna saat disorot kursor dengan pseudo-class :hover.',
    points: [
      'text-transform: uppercase mengubah huruf menjadi kapital semua.',
      ':hover aktif ketika kursor diarahkan ke atas tombol atau tautan.',
      ':active aktif tepat pada saat tombol ditekan.',
    ],
    exampleCode: `a { text-decoration: none; }\na:hover { color: #1DB954; }`,
    pieces: [
      '.tautan { text-decoration: none; color: #1554B8; font-weight: bold; }',
      '.tautan:hover { color: #1DB954; }',
    ],
    previewHtml: `<a href="#uji" onclick="event.preventDefault()" class="tautan" style="font-family:sans-serif;">Arahkan Kursor ke Tautan Ini</a>`,
    previewCss: `.tautan { text-decoration: none; color: #1554B8; font-weight: bold; } .tautan:hover { color: #1DB954; }`,
    successNote: 'Coba arahkan kursor ke teks tautan di atas untuk melihat efek :hover.',
  },
  {
    id: 'css-12',
    number: 12,
    stage: 'css',
    title: 'Box, Height, dan Width',
    summary:
      'Wadah <div> dapat diatur ukurannya memakai width dan height, dibatasi dengan max-width, serta dikontrol luapan isinya memakai overflow.',
    points: [
      'max-width menjaga kotak tidak melebar berlebihan di layar komputer.',
      'overflow: auto memunculkan bilah gulir jika teks melebihi tinggi kotak.',
      'Persentase seperti width: 100% membuat kotak menyesuaikan lebar layar.',
    ],
    exampleCode: `.wadah {\n  width: 100%;\n  max-width: 320px;\n  height: 70px;\n}`,
    pieces: ['.wadah-dimensi {', '  width: 260px;', '  height: 64px;', '  overflow: auto;', '}'],
    previewHtml: `<div class="wadah-dimensi" style="background:#e2e8f0;padding:8px;border-radius:6px;font-family:sans-serif;font-size:12px;">Kotak berukuran lebar 260px dan tinggi 64px dengan pengaturan overflow otomatis apabila konten di dalamnya memanjang ke bawah.</div>`,
    previewCss: `.wadah-dimensi { width: 260px; height: 64px; overflow: auto; }`,
    successNote: 'Dimensi kotak dan kontrol luapan konten overflow berjalan sesuai ukuran.',
  },
  {
    id: 'css-13',
    number: 13,
    stage: 'css',
    title: 'Pengenalan Box Model',
    summary:
      'Setiap elemen HTML diperlakukan CSS sebagai kotak berlapis empat dari dalam ke luar: Content (isi), Padding (jarak dalam), Border (garis tepi), dan Margin (jarak luar).',
    points: [
      'box-sizing: border-box menjaga ukuran total kotak tidak membengkak saat ditambah padding.',
      'Keempat lapisan dapat diatur ketebalannya secara terpisah.',
      'Box Model adalah kunci utama mengatur jarak rapi antarbagian website.',
    ],
    exampleCode: `.kartu {\n  box-sizing: border-box;\n  padding: 16px;\n  border: 2px solid #0B1741;\n  margin: 12px;\n}`,
    pieces: [
      '.box-lengkap {',
      '  padding: 14px;',
      '  border: 2px solid #1554B8;',
      '  margin: 10px;',
      '}',
    ],
    previewHtml: `<div class="box-lengkap" style="background:#f8fafc;font-family:sans-serif;font-size:13px;">Lapisan Content + Padding + Border + Margin</div>`,
    previewCss: `.box-lengkap { padding: 14px; border: 2px solid #1554B8; margin: 10px; }`,
    successNote: 'Keempat lapisan Box Model telah diterapkan pada elemen kotak.',
  },
  {
    id: 'css-14',
    number: 14,
    stage: 'css',
    title: 'Border',
    summary:
      'Properti border menggambar garis tepi mengelilingi elemen, sementara border-radius melengkungkan keempat sudut kotak.',
    points: [
      'Penulisan singkat border memuat ketebalan, jenis garis (solid/dashed), dan warna.',
      'border-radius: 12px membuat sudut kotak tampak modern.',
      'border-radius: 999px mengubah tombol menjadi bentuk kapsul penuh.',
    ],
    exampleCode: `.bingkai {\n  border: 2px dashed #1DB954;\n  border-radius: 12px;\n}`,
    pieces: ['.bingkai-kapsul {', '  border: 2px solid #1DB954;', '  border-radius: 999px;', '}'],
    previewHtml: `<span class="bingkai-kapsul" style="display:inline-block;padding:6px 16px;font-family:sans-serif;font-size:13px;font-weight:bold;">Lencana Sudut Kapsul</span>`,
    previewCss: `.bingkai-kapsul { border: 2px solid #1DB954; border-radius: 999px; }`,
    successNote: 'Garis tepi solid dan kelengkungan sudut border-radius tampil rapi.',
  },
  {
    id: 'css-15',
    number: 15,
    stage: 'css',
    title: 'Padding',
    summary:
      'Padding menciptakan ruang napas di bagian dalam antara teks konten dan garis tepi kotak.',
    points: [
      'Satu nilai (padding: 16px) berlaku sama untuk atas, kanan, bawah, dan kiri.',
      'Dua nilai (padding: 10px 20px) mengatur atas-bawah 10px dan kiri-kanan 20px.',
      'Tombol terlihat jauh lebih nyaman diklik jika diberi padding memadai.',
    ],
    exampleCode: `button {\n  padding: 10px 22px;\n}`,
    pieces: ['.tombol-lega {', '  padding: 10px 24px;', '  background: #1DB954;', '  color: white;', '}'],
    previewHtml: `<button class="tombol-lega" style="border:none;border-radius:8px;font-weight:bold;">Tombol dengan Padding Lega</button>`,
    previewCss: `.tombol-lega { padding: 10px 24px; background: #1DB954; color: white; }`,
    successNote: 'Ruang dalam tombol terasa proporsional berkat padding vertikal dan horizontal.',
  },
  {
    id: 'css-16',
    number: 16,
    stage: 'css',
    title: 'Margin',
    summary:
      'Margin memberi ruang kosong di bagian luar garis tepi untuk mendorong elemen lain agar tidak saling berhimpitan.',
    points: [
      'margin-bottom memberi jarak ke elemen di bawahnya.',
      'margin: 0 auto memposisikan kotak berukuran tertentu tepat di tengah layar.',
      'Margin selalu transparan dan tidak ikut terwarnai background elemen.',
    ],
    exampleCode: `.blok {\n  margin-bottom: 16px;\n}`,
    pieces: ['.blok-atas { margin-bottom: 16px; background: #0B1741; color: white; padding: 8px; }', '.blok-bawah { background: #1554B8; color: white; padding: 8px; }'],
    previewHtml: `<div class="blok-atas" style="font-family:sans-serif;font-size:12px;">Blok Pertama (margin-bottom: 16px)</div><div class="blok-bawah" style="font-family:sans-serif;font-size:12px;">Blok Kedua Terpisah Jarak</div>`,
    previewCss: `.blok-atas { margin-bottom: 16px; background: #0B1741; color: white; padding: 8px; } .blok-bawah { background: #1554B8; color: white; padding: 8px; }`,
    successNote: 'Jarak pemisah di luar kotak berhasil mendorong blok kedua ke bawah.',
  },
  {
    id: 'css-17',
    number: 17,
    stage: 'css',
    title: 'Display Element',
    summary:
      'Properti display menentukan perilaku tata letak elemen—apakah memenuhi satu baris penuh (block), mengalir sejajar (inline/inline-block), atau disembunyikan (none).',
    points: [
      'display: inline-block memungkinkan beberapa kotak berjejer ke samping namun tetap bisa diatur tinggi dan padding-nya.',
      'display: flex menyusun elemen anak sejajar secara fleksibel dan rapi.',
      'display: none menyembunyikan elemen sepenuhnya dari layar.',
    ],
    exampleCode: `.lencana {\n  display: inline-block;\n  padding: 6px 12px;\n}`,
    pieces: ['.item-sejajar {', '  display: inline-block;', '  padding: 6px 12px;', '  margin-right: 8px;', '}'],
    previewHtml: `<span class="item-sejajar" style="background:#0B1741;color:white;border-radius:6px;font-family:sans-serif;font-size:12px;">HTML</span><span class="item-sejajar" style="background:#1554B8;color:white;border-radius:6px;font-family:sans-serif;font-size:12px;">CSS</span><span class="item-sejajar" style="background:#1DB954;color:white;border-radius:6px;font-family:sans-serif;font-size:12px;">JS</span>`,
    previewCss: `.item-sejajar { display: inline-block; padding: 6px 12px; margin-right: 8px; }`,
    successNote: 'Ketiga lencana tampil sejajar mendatar berkat display: inline-block.',
  },
  {
    id: 'css-18',
    number: 18,
    stage: 'css',
    title: 'Lists Style',
    summary:
      'Tampilan daftar HTML dapat disesuaikan memakai list-style-type untuk mengganti bentuk penanda (square, circle, none) serta jarak antarpoin.',
    points: [
      'list-style-type: none menghapus titik bawaan saat membuat menu navigasi.',
      'list-style-type: square mengganti bulat standar menjadi kotak.',
      'Padding kiri pada <ul> bisa disesuaikan agar sejajar dengan teks di atasnya.',
    ],
    exampleCode: `ul {\n  list-style-type: square;\n}`,
    pieces: ['.daftar-rapi {', '  list-style-type: square;', '  color: #0B1741;', '}'],
    previewHtml: `<ul class="daftar-rapi" style="font-family:sans-serif;font-size:13px;"><li>Poin Kotak Pertama</li><li>Poin Kotak Kedua</li></ul>`,
    previewCss: `.daftar-rapi { list-style-type: square; color: #0B1741; }`,
    successNote: 'Penanda daftar berhasil diubah menjadi bentuk kotak square.',
  },
  {
    id: 'css-19',
    number: 19,
    stage: 'css',
    title: 'Table Style',
    summary:
      'Tabel HTML tampak jauh lebih profesional setelah diberi border-collapse: collapse agar garis ganda menyatu, ditambah padding sel dan warna kepala tabel.',
    points: [
      'border-collapse: collapse menggabungkan garis batas antar sel menjadi satu garis tipis.',
      'Memberi background gelap pada <th> memperjelas bagian kepala tabel.',
      'Padding pada <th> dan <td> mencegah teks menempel ke garis sel.',
    ],
    exampleCode: `table { border-collapse: collapse; }\nth { background: #0B1741; color: white; }`,
    pieces: [
      'table { border-collapse: collapse; width: 100%; }',
      'th { background: #0B1741; color: white; padding: 6px; }',
      'td { border: 1px solid #cbd5e1; padding: 6px; }',
    ],
    previewHtml: `<table style="font-family:sans-serif;font-size:12px;"><tr><th>Topik</th><th>Status</th></tr><tr><td>Table Style</td><td>Tersusun Rapi</td></tr></table>`,
    previewCss: `table { border-collapse: collapse; width: 100%; } th { background: #0B1741; color: white; padding: 6px; } td { border: 1px solid #cbd5e1; padding: 6px; }`,
    successNote: 'Garis sel menyatu rapi dan kepala tabel tampil kontras.',
  },
  {
    id: 'css-20',
    number: 20,
    stage: 'css',
    title: 'Forms Style',
    summary:
      'Kolom masukan formulir standar tampak kaku jika tidak ditata. CSS mengatur padding dalam, border halus, border-radius, dan efek :focus saat kolom diklik.',
    points: [
      'Atur width: 100% dan box-sizing: border-box agar kolom sejajar dengan wadahnya.',
      'Pseudo-class :focus menandai kolom yang sedang aktif diketik pengguna.',
      'Tombol submit diberi warna kontras dan cursor: pointer.',
    ],
    exampleCode: `input {\n  padding: 8px 12px;\n  border: 1px solid #94a3b8;\n  border-radius: 8px;\n}`,
    pieces: [
      '.input-modern {',
      '  padding: 8px 12px;',
      '  border: 2px solid #1554B8;',
      '  border-radius: 8px;',
      '}',
    ],
    previewHtml: `<input class="input-modern" type="text" value="Kolom Input Modern" />`,
    previewCss: `.input-modern { padding: 8px 12px; border: 2px solid #1554B8; border-radius: 8px; }`,
    successNote: 'Tampilan kolom formulir sudah ditata dengan bingkai dan sudut membulat.',
  },
  {
    id: 'css-21',
    number: 21,
    stage: 'css',
    title: 'Images Style',
    summary:
      'Gambar di website dijaga agar tetap proporsional memakai max-width: 100%, dipercantik dengan border-radius, serta diberi bayangan lembut box-shadow.',
    points: [
      'max-width: 100% dan height: auto mencegah gambar gepeng atau melebar keluar layar.',
      'object-fit: cover memotong gambar secara rapi sesuai bingkai.',
      'box-shadow memberi kesan kedalaman pada kartu foto.',
    ],
    exampleCode: `img {\n  max-width: 100%;\n  border-radius: 12px;\n}`,
    pieces: [
      '.foto-kartu {',
      '  border-radius: 12px;',
      '  border: 2px solid #e2e8f0;',
      '  box-shadow: 0 4px 12px rgba(0,0,0,0.12);',
      '}',
    ],
    previewHtml: `<img class="foto-kartu" src="/logo-bina-nusa.webp" alt="Logo" width="88" style="padding:8px;background:#081236;" />`,
    previewCss: `.foto-kartu { border-radius: 12px; border: 2px solid #e2e8f0; box-shadow: 0 4px 12px rgba(0,0,0,0.12); }`,
    successNote: 'Bingkai membulat dan bayangan kartu gambar berhasil diterapkan.',
  },
  {
    id: 'css-22',
    number: 22,
    stage: 'css',
    title: 'Latihan & Studi Kasus Akhir CSS',
    summary:
      'Merancang kartu profil belajar lengkap yang menggabungkan pewarnaan tema, tipografi, jarak Box Model, sudut membulat, dan tombol aksi.',
    points: [
      'Padukan warna latar gelap #0B1741 dengan aksen hijau #1DB954.',
      'Pastikan padding kartu mencukupi agar isi tidak sesak.',
      'Gunakan border-radius untuk menyelaraskan sudut kartu dan tombol.',
    ],
    exampleCode: `.kartu-akhir {\n  background: #0B1741;\n  color: white;\n  padding: 20px;\n  border-radius: 12px;\n}`,
    pieces: [
      '.kartu-akhir { background: #0B1741; color: white; padding: 16px; border-radius: 12px; }',
      '.tombol-aksi { background: #1DB954; color: white; padding: 8px 14px; border: none; border-radius: 8px; }',
    ],
    previewHtml: `<div class="kartu-akhir" style="font-family:sans-serif;"><h3 style="margin:0 0 6px;">Desain Kartu Selesai</h3><p style="margin:0 0 10px;font-size:12px;color:#cbd5e1;">Seluruh materi CSS Dasar telah berhasil dipraktikkan.</p><button class="tombol-aksi">Lanjut ke JavaScript</button></div>`,
    previewCss: `.kartu-akhir { background: #0B1741; color: white; padding: 16px; border-radius: 12px; } .tombol-aksi { background: #1DB954; color: white; padding: 8px 14px; border: none; border-radius: 8px; }`,
    successNote: 'Studi kasus akhir CSS Dasar selesai dengan tampilan kartu yang solid.',
  },
];

export const JS_LESSONS: CodingLesson[] = [
  {
    id: 'js-1',
    number: 1,
    stage: 'js',
    title: 'Apa itu JavaScript?',
    summary:
      'JavaScript adalah bahasa pemrograman web yang diciptakan Brendan Eich pada tahun 1995 agar halaman web bisa berpikir, menghitung, dan merespons pengguna.',
    points: [
      'HTML menyusun kerangka, CSS mengatur tampilan, dan JavaScript menggerakkan interaksi.',
      'JavaScript berjalan langsung di dalam mesin peramban tanpa perlu kompilasi manual.',
      'Perintah console.log() dipakai untuk mencetak pesan hasil kerja program ke konsol.',
    ],
    exampleCode: `console.log("Halo dari JavaScript!");`,
    pieces: [
      '// Program pertama JavaScript',
      'console.log("Mesin JavaScript aktif!");',
    ],
    consoleOutput: ['> Mesin JavaScript aktif!'],
    successNote: 'Perintah JavaScript pertama berhasil dijalankan di konsol.',
  },
  {
    id: 'js-2',
    number: 2,
    stage: 'js',
    title: 'Instalasi Chrome dan VS Code',
    summary:
      'Lingkungan kerja JavaScript membutuhkan editor VS Code untuk menulis skrip serta Google Chrome yang dilengkapi DevTools Console untuk menguji kode.',
    points: [
      'Tekan Ctrl + Shift + J (atau F12) di Chrome untuk membuka tab Console.',
      'Simpan berkas skrip dengan ekstensi .js seperti script.js.',
      'Gunakan komentar // untuk menulis catatan penjelasan di dalam kode.',
    ],
    exampleCode: `// Berkas: script.js\nconsole.log("Siap uji di Chrome DevTools");`,
    pieces: [
      '// Persiapan Lingkungan Kerja',
      'const editor = "VS Code";',
      'console.log("Menulis JS di " + editor);',
    ],
    consoleOutput: ['> Menulis JS di VS Code'],
    successNote: 'Lingkungan kerja editor dan konsol siap digunakan.',
  },
  {
    id: 'js-3',
    number: 3,
    stage: 'js',
    title: 'Menjalankan JavaScript',
    summary:
      'Kode JavaScript dapat disisipkan ke dokumen HTML memakai tag <script> atau dihubungkan dari berkas eksternal melalui <script src="app.js"></script>.',
    points: [
      'Tag <script> umumnya diletakkan tepat sebelum penutup </body> agar elemen HTML termuat lebih dulu.',
      'Atribut src menunjuk ke berkas JavaScript terpisah.',
      'Setiap baris pernyataan diakhiri titik koma (;).',
    ],
    exampleCode: `<script src="app.js"></script>`,
    pieces: ['<script>', '  console.log("Skrip HTML berhasil dijalankan");', '</script>'],
    consoleOutput: ['> Skrip HTML berhasil dijalankan'],
    successNote: 'Blok <script> berhasil dieksekusi oleh mesin peramban.',
  },
  {
    id: 'js-4',
    number: 4,
    stage: 'js',
    title: 'Variabel (let, var, const)',
    summary:
      'Variabel adalah wadah penyimpan data di memori. Gunakan const untuk nilai tetap, let untuk nilai yang dapat berubah, dan hindari var pada kode modern.',
    points: [
      'const (konstanta) mencegah nilai diubah ulang secara tidak sengaja.',
      'let dipakai untuk data dinamis seperti skor atau penghitung langkah.',
      'Nama variabel tidak boleh diawali angka atau mengandung spasi.',
    ],
    exampleCode: `const sekolah = "SMA Nusantara";\nlet skor = 10;\nskor = 20;`,
    pieces: [
      'const platform = "Bina Nusa";',
      'let babSelesai = 4;',
      'console.log(platform, babSelesai);',
    ],
    consoleOutput: ['> Bina Nusa 4'],
    successNote: 'Deklarasi nilai tetap const dan nilai dinamis let sudah tepat.',
  },
  {
    id: 'js-5',
    number: 5,
    stage: 'js',
    title: 'Tipe Data',
    summary:
      'Setiap nilai di JavaScript memiliki tipe data dasar: String (teks), Number (angka), Boolean (true/false), Null, Undefined, dan Object.',
    points: [
      'Operator typeof mengecek jenis tipe data dari suatu variabel.',
      'Teks selalu diapit tanda kutip, sedangkan angka ditulis tanpa kutip.',
      'Memahami tipe data mencegah kesalahan perhitungan.',
    ],
    exampleCode: `console.log(typeof "Halo"); // string\nconsole.log(typeof 100);    // number`,
    pieces: [
      'const nama = "Rani";',
      'const umur = 16;',
      'console.log(typeof nama, typeof umur);',
    ],
    consoleOutput: ['> string number'],
    successNote: 'Pengecekan tipe data string dan number berhasil.',
  },
  {
    id: 'js-6',
    number: 6,
    stage: 'js',
    title: 'String (Escaping & Template Literal)',
    summary:
      'String menampung teks. Template literal memakai tanda backtick (` `) untuk menyisipkan variabel langsung lewat ${namaVariabel}, sedangkan \\n membuat baris baru.',
    points: [
      'Backtick memudahkan penggabungan teks dan variabel tanpa banyak tanda +.',
      'Karakter escape \\n memecah teks menjadi baris baru di konsol.',
      'Karakter \\" dipakai jika ingin menulis tanda kutip di dalam string.',
    ],
    exampleCode: `const kota = "Bandung";\nconsole.log(\`Halo dari \${kota}!\`);`,
    pieces: [
      'const siswa = "Dimas";',
      'const pesan = `Selamat belajar, ${siswa}!`;',
      'console.log(pesan);',
    ],
    consoleOutput: ['> Selamat belajar, Dimas!'],
    successNote: 'Penyisipan variabel ke dalam template literal berhasil.',
  },
  {
    id: 'js-7',
    number: 7,
    stage: 'js',
    title: 'Operasi String',
    summary:
      'String memiliki properti .length untuk menghitung jumlah karakter serta method bawaan seperti .toUpperCase() dan .slice() untuk mengolah teks.',
    points: [
      '.length mengembalikan total huruf termasuk spasi.',
      '.toUpperCase() mengubah seluruh huruf menjadi kapital.',
      '.toLowerCase() mengubah seluruh huruf menjadi kecil.',
    ],
    exampleCode: `const kata = "nusantara";\nconsole.log(kata.toUpperCase());`,
    pieces: [
      'const judul = "bina nusa";',
      'console.log(judul.toUpperCase());',
      'console.log("Panjang karakter:", judul.length);',
    ],
    consoleOutput: ['> BINA NUSA', '> Panjang karakter: 9'],
    successNote: 'Operasi pengubahan huruf kapital dan hitung panjang teks berhasil.',
  },
  {
    id: 'js-8',
    number: 8,
    stage: 'js',
    title: 'Tipe Data Number',
    summary:
      'JavaScript menggabungkan bilangan bulat maupun desimal ke dalam satu tipe Number, serta menyediakan Number() atau parseInt() untuk mengubah teks angka menjadi bilangan.',
    points: [
      'Angka desimal ditulis memakai tanda titik seperti 3.14.',
      'Fungsi Number("25") mengubah string "25" menjadi angka 25 agar bisa dijumlahkan.',
      'Tanpa konversi, "10" + "5" akan digabung menjadi "105" bukan 15.',
    ],
    exampleCode: `const teksAngka = "45";\nconst angkaAsli = Number(teksAngka) + 5;`,
    pieces: [
      'const hargaTeks = "15000";',
      'const total = Number(hargaTeks) * 2;',
      'console.log("Total bayar:", total);',
    ],
    consoleOutput: ['> Total bayar: 30000'],
    successNote: 'Konversi string menjadi Number dan perkalian berjalan akurat.',
  },
  {
    id: 'js-9',
    number: 9,
    stage: 'js',
    title: 'Boolean',
    summary:
      'Boolean hanya memiliki dua kemungkinan nilai: true (benar) atau false (salah) sebagai fondasi logika pengambilan keputusan program.',
    points: [
      'Ditulis huruf kecil semua tanpa tanda kutip: true atau false.',
      'Sering dipakai untuk status seperti sudahLogin atau lulusUjian.',
      'Hasil setiap perbandingan angka selalu menghasilkan nilai Boolean.',
    ],
    exampleCode: `const sudahLogin = true;\nconsole.log(sudahLogin);`,
    pieces: [
      'const koneksiAktif = true;',
      'const modeGelap = false;',
      'console.log("Status:", koneksiAktif, modeGelap);',
    ],
    consoleOutput: ['> Status: true false'],
    successNote: 'Nilai logika Boolean true dan false berhasil disimpan.',
  },
  {
    id: 'js-10',
    number: 10,
    stage: 'js',
    title: 'NaN dan Undefined',
    summary:
      'undefined muncul ketika variabel dideklarasikan tanpa diberi nilai awal, sedangkan NaN (Not a Number) muncul saat operasi matematika gagal menghasilkan angka sah.',
    points: [
      'Membagi teks dengan angka seperti "halo" / 2 menghasilkan NaN.',
      'Variabel let skor; tanpa tanda sama dengan otomatis bernilai undefined.',
      'Fungsi Number.isNaN() mengecek apakah suatu hasil perhitungan bernilai NaN.',
    ],
    exampleCode: `let nilaiKosong;\nconst salahHitung = "abc" * 3;\nconsole.log(nilaiKosong, salahHitung);`,
    pieces: [
      'let dataBaru;',
      'const gagal = Number("bukanAngka");',
      'console.log(dataBaru, gagal);',
    ],
    consoleOutput: ['> undefined NaN'],
    successNote: 'Perbedaan antara variabel belum bernilai (undefined) dan gagal angka (NaN) jelas.',
  },
  {
    id: 'js-11',
    number: 11,
    stage: 'js',
    title: 'Operasi Aritmatika',
    summary:
      'Operator matematika meliputi + (tambah), - (kurang), * (kali), / (bagi), % (sisa bagi / modulus), serta ++ untuk menambah 1.',
    points: [
      'Operator modulus % mengembalikan sisa pembagian, misalnya 10 % 3 = 1.',
      'Operator ++ menaikkan nilai variabel sebesar 1.',
      'Perkalian dan pembagian dikerjakan lebih dulu daripada penjumlahan.',
    ],
    exampleCode: `let poin = 10;\npoin += 5;\nconsole.log(poin, 10 % 3);`,
    pieces: [
      'let nilai = 20;',
      'nilai++;',
      'const sisa = 17 % 5;',
      'console.log("Nilai:", nilai, "Sisa:", sisa);',
    ],
    consoleOutput: ['> Nilai: 21 Sisa: 2'],
    successNote: 'Operasi increment ++ dan sisa bagi modulus % menghasilkan nilai tepat.',
  },
  {
    id: 'js-12',
    number: 12,
    stage: 'js',
    title: 'Operasi Logika',
    summary:
      'Operator logika menggabungkan dua atau lebih syarat: && (AND, keduanya harus benar), || (OR, salah satu benar), dan ! (NOT, membalik nilai).',
    points: [
      'true && false menghasilkan false karena tidak semua syarat terpenuhi.',
      'true || false menghasilkan true karena minimal satu syarat benar.',
      '!true membalik nilai menjadi false.',
    ],
    exampleCode: `const punyaTiket = true;\nconst bawaKartu = true;\nconsole.log(punyaTiket && bawaKartu);`,
    pieces: [
      'const tugasSelesai = true;',
      'const hadirKelas = true;',
      'console.log("Boleh Ujian:", tugasSelesai && hadirKelas);',
    ],
    consoleOutput: ['> Boleh Ujian: true'],
    successNote: 'Penggabungan dua kondisi dengan operator AND (&&) berhasil.',
  },
  {
    id: 'js-13',
    number: 13,
    stage: 'js',
    title: 'Operasi Komparasi',
    summary:
      'Operator perbandingan membandingkan dua nilai dan menghasilkan true atau false. Gunakan === untuk membandingkan nilai sekaligus tipe datanya secara ketat.',
    points: [
      '=== (strict equal) membandingkan isi dan tipe data, jauh lebih aman daripada ==.',
      '!== berarti tidak sama dengan.',
      'Operator >, <, >=, dan <= dipakai untuk membandingkan besaran angka.',
    ],
    exampleCode: `console.log(10 === 10);   // true\nconsole.log(10 === "10"); // false`,
    pieces: [
      'const nilaiUjian = 85;',
      'const kkm = 75;',
      'console.log("Lulus KKM:", nilaiUjian >= kkm);',
    ],
    consoleOutput: ['> Lulus KKM: true'],
    successNote: 'Perbandingan nilai ujian terhadap KKM menghasilkan true.',
  },
  {
    id: 'js-14',
    number: 14,
    stage: 'js',
    title: 'IF Statement',
    summary:
      'Pernyataan if menjalankan blok perintah di dalam kurung kurawal hanya apabila syarat di dalam tanda kurung bernilai true.',
    points: [
      'Struktur dasar: if (kondisi) { perintah }.',
      'Jika kondisi bernilai false, baris kode di dalam blok if dilewati.',
      'Gunakan indentasi spasi agar isi blok if mudah dibaca.',
    ],
    exampleCode: `const suhu = 34;\nif (suhu > 30) {\n  console.log("Cuaca panas");\n}`,
    pieces: [
      'const baterai = 15;',
      'if (baterai < 20) {',
      '  console.log("Peringatan: Baterai lemah!");',
      '}',
    ],
    consoleOutput: ['> Peringatan: Baterai lemah!'],
    successNote: 'Blok percabangan if berhasil mendeteksi kondisi baterai di bawah 20%.',
  },
  {
    id: 'js-15',
    number: 15,
    stage: 'js',
    title: 'Else IF & Switch Case',
    summary:
      'Ketika pilihan kondisi lebih dari dua, gunakan rantai else if atau struktur switch case untuk mencocokkan nilai yang pasti.',
    points: [
      'else dijalankan sebagai jalan terakhir jika semua syarat di atasnya salah.',
      'switch case cocok untuk pencocokan kode tetap seperti hari atau peran pengguna.',
      'Perintah break di dalam switch mencegah eksekusi merembet ke case berikutnya.',
    ],
    exampleCode: `const nilai = 82;\nif (nilai >= 90) console.log("A");\nelse if (nilai >= 80) console.log("B");\nelse console.log("C");`,
    pieces: [
      'const skor = 84;',
      'if (skor >= 90) { console.log("Predikat A"); }',
      'else if (skor >= 80) { console.log("Predikat B"); }',
      'else { console.log("Predikat C"); }',
    ],
    consoleOutput: ['> Predikat B'],
    successNote: 'Percabangan bertingkat else if menentukan predikat B dengan akurat.',
  },
  {
    id: 'js-16',
    number: 16,
    stage: 'js',
    title: 'Ternary Operator',
    summary:
      'Ternary operator adalah bentuk singkat dari if-else dalam satu baris dengan pola: kondisi ? hasilJikaBenar : hasilJikaSalah.',
    points: [
      'Sangat ringkas untuk menentukan teks label atau status variabel.',
      'Tanda ? memisahkan syarat dengan hasil benar.',
      'Tanda : memisahkan hasil benar dengan hasil salah.',
    ],
    exampleCode: `const umur = 17;\nconst status = umur >= 17 ? "Dewasa" : "Pelajar";`,
    pieces: [
      'const poin = 90;',
      'const hasil = poin >= 75 ? "Lulus" : "Remedial";',
      'console.log("Hasil:", hasil);',
    ],
    consoleOutput: ['> Hasil: Lulus'],
    successNote: 'Percabangan satu baris dengan operator ? : berhasil dijalankan.',
  },
  {
    id: 'js-17',
    number: 17,
    stage: 'js',
    title: 'Array Part 1',
    summary:
      'Array adalah struktur data berbentuk daftar berurutan yang menyimpan banyak nilai di dalam satu variabel menggunakan kurung siku [ ].',
    points: [
      'Nomor indeks array selalu dimulai dari 0 untuk elemen pertama.',
      'Gunakan namaArray[0] untuk mengambil item paling awal.',
      'Properti .length menghitung total seluruh item di dalam array.',
    ],
    exampleCode: `const pulau = ["Sumatra", "Jawa", "Kalimantan"];\nconsole.log(pulau[0]);`,
    pieces: [
      'const materi = ["HTML", "CSS", "JavaScript"];',
      'console.log("Materi pertama:", materi[0]);',
      'console.log("Total materi:", materi.length);',
    ],
    consoleOutput: ['> Materi pertama: HTML', '> Total materi: 3'],
    successNote: 'Pengaksesan indeks ke-0 dan panjang array berhasil.',
  },
  {
    id: 'js-18',
    number: 18,
    stage: 'js',
    title: 'Array Part 2 (join, slice, splice)',
    summary:
      'Isi array dapat digabung menjadi teks memakai .join(), disalin sebagian memakai .slice(), serta disisipkan atau dihapus di tengah memakai .splice().',
    points: [
      '.join(", ") menggabungkan seluruh elemen array dengan pemisah koma.',
      '.slice(0, 2) mengambil salinan elemen dari indeks 0 sampai sebelum indeks 2.',
      '.splice(indeks, jumlahHapus, itemBaru) mengubah isi array asli secara langsung.',
    ],
    exampleCode: `const warna = ["Merah", "Putih"];\nconsole.log(warna.join(" - "));`,
    pieces: [
      'const alat = ["VS Code", "Chrome", "Git"];',
      'alat.splice(2, 1, "Terminal");',
      'console.log(alat.join(" | "));',
    ],
    consoleOutput: ['> VS Code | Chrome | Terminal'],
    successNote: 'Pengubahan elemen dengan splice dan penggabungan teks join berhasil.',
  },
  {
    id: 'js-19',
    number: 19,
    stage: 'js',
    title: 'Array Part 3 (Method Lanjutan)',
    summary:
      'Method lanjutan seperti .push(), .includes(), dan .filter() memudahkan penambahan item baru di akhir daftar, pencarian data, dan penyaringan array.',
    points: [
      '.push(item) menambah data baru ke urutan paling belakang array.',
      '.includes(nilai) mengembalikan true jika data ditemukan di dalam array.',
      '.filter() membentuk array baru berisi elemen yang lolos syarat.',
    ],
    exampleCode: `const nilai = [60, 80, 95];\nconst lulus = nilai.filter(n => n >= 75);`,
    pieces: [
      'const nilaiKelas = [65, 82, 90, 74];',
      'const yangLulus = nilaiKelas.filter((n) => n >= 75);',
      'console.log("Nilai Lulus:", yangLulus.join(", "));',
    ],
    consoleOutput: ['> Nilai Lulus: 82, 90'],
    successNote: 'Penyaringan nilai yang memenuhi KKM memakai .filter() berhasil.',
  },
  {
    id: 'js-20',
    number: 20,
    stage: 'js',
    title: 'Pengenalan Perulangan (For Loop)',
    summary:
      'For loop menjalankan blok kode berulang kali dengan jumlah putaran terukur menggunakan nilai awal, batas kondisi, dan kenaikan langkah.',
    points: [
      'Struktur: for (let i = 1; i <= 5; i++) { ... }.',
      'Variabel i bertindak sebagai penghitung nomor putaran.',
      'Menghemat penulisan baris kode yang sama berulang kali.',
    ],
    exampleCode: `for (let i = 1; i <= 3; i++) {\n  console.log("Putaran ke-" + i);\n}`,
    pieces: [
      'for (let i = 1; i <= 3; i++) {',
      '  console.log("Langkah belajar ke-" + i);',
      '}',
    ],
    consoleOutput: ['> Langkah belajar ke-1', '> Langkah belajar ke-2', '> Langkah belajar ke-3'],
    successNote: 'Perulangan for berhasil mengeksekusi 3 putaran secara otomatis.',
  },
  {
    id: 'js-21',
    number: 21,
    stage: 'js',
    title: 'While Loop',
    summary:
      'While loop terus mengulang eksekusi selama kondisi di dalam kurung bernilai true. Pastikan variabel kondisi berubah agar tidak terjadi perulangan tanpa henti.',
    points: [
      'Syarat dicek terlebih dahulu sebelum masuk ke blok perintah.',
      'Cocok ketika jumlah perulangan bergantung pada perubahan status variabel.',
      'Jangan lupa menaikkan atau menurunkan penghitung di dalam blok while.',
    ],
    exampleCode: `let hitung = 1;\nwhile (hitung <= 2) {\n  console.log(hitung);\n  hitung++;\n}`,
    pieces: [
      'let sisa = 3;',
      'while (sisa > 0) {',
      '  console.log("Hitung mundur:", sisa);',
      '  sisa--;',
      '}',
    ],
    consoleOutput: ['> Hitung mundur: 3', '> Hitung mundur: 2', '> Hitung mundur: 1'],
    successNote: 'Hitung mundur dengan struktur while loop selesai tanpa terjebak loop tak terbatas.',
  },
  {
    id: 'js-22',
    number: 22,
    stage: 'js',
    title: 'Do While Loop',
    summary:
      'Berbeda dengan while biasa, do...while menjalankan isi blok minimal satu kali terlebih dahulu, baru kemudian memeriksa syarat perulangannya di bagian bawah.',
    points: [
      'Blok do { ... } pasti dieksekusi satu kali walaupun syarat awalnya false.',
      'Syarat while (kondisi); ditulis setelah kurung kurawal penutup.',
      'Sering dipakai untuk validasi input atau menu yang wajib tampil minimal sekali.',
    ],
    exampleCode: `let x = 5;\ndo {\n  console.log("Jalan sekali:", x);\n} while (x < 3);`,
    pieces: [
      'let percobaan = 1;',
      'do {',
      '  console.log("Menjalankan uji ke-" + percobaan);',
      '  percobaan++;',
      '} while (percobaan <= 2);',
    ],
    consoleOutput: ['> Menjalankan uji ke-1', '> Menjalankan uji ke-2'],
    successNote: 'Struktur do...while berhasil mengeksekusi blok uji dan mengecek kondisi.',
  },
  {
    id: 'js-23',
    number: 23,
    stage: 'js',
    title: 'Looping Array, Break & Continue',
    summary:
      'Perulangan menelusuri setiap isi array secara otomatis. Perintah continue melompati satu putaran tertentu, sedangkan break menghentikan perulangan seketika.',
    points: [
      'Gunakan i < namaArray.length sebagai batas perulangan array.',
      'continue melewati sisa baris pada putaran saat ini dan lanjut ke putaran berikutnya.',
      'break langsung keluar dari perulangan saat target ditemukan.',
    ],
    exampleCode: `const angka = [10, 20, 30];\nfor (let i = 0; i < angka.length; i++) {\n  if (angka[i] === 20) continue;\n  console.log(angka[i]);\n}`,
    pieces: [
      'const daftar = ["A", "SKIP", "B"];',
      'for (let i = 0; i < daftar.length; i++) {',
      '  if (daftar[i] === "SKIP") continue;',
      '  console.log("Item:", daftar[i]);',
      '}',
    ],
    consoleOutput: ['> Item: A', '> Item: B'],
    successNote: 'Item "SKIP" berhasil dilewati memakai continue selama menelusuri array.',
  },
  {
    id: 'js-24',
    number: 24,
    stage: 'js',
    title: 'Pengenalan Fungsi',
    summary:
      'Function adalah blok kode terbungkus dengan nama tertentu yang dapat dipanggil berkali-kali kapan pun dibutuhkan.',
    points: [
      'Gunakan kata kunci function diikuti nama fungsi dan tanda kurung ().',
      'Kode di dalam fungsi baru berjalan saat fungsi dipanggil, misalnya sapaSiswa().',
      'Fungsi mencegah duplikasi kode di berbagai bagian program.',
    ],
    exampleCode: `function sapa() {\n  console.log("Halo Pelajar!");\n}\nsapa();`,
    pieces: [
      'function tampilkanSalam() {',
      '  console.log("Selamat datang di Kelas JS!");',
      '}',
      'tampilkanSalam();',
    ],
    consoleOutput: ['> Selamat datang di Kelas JS!'],
    successNote: 'Pendefinisian dan pemanggilan fungsi tampilkanSalam() berhasil.',
  },
  {
    id: 'js-25',
    number: 25,
    stage: 'js',
    title: 'Argumen Fungsi',
    summary:
      'Parameter adalah variabel masukan di dalam tanda kurung definisi fungsi, sedangkan argumen adalah nilai nyata yang dikirim saat fungsi dipanggil.',
    points: [
      'Satu fungsi bisa menerima lebih dari satu parameter dipisahkan koma.',
      'Membuat fungsi menjadi fleksibel mengolah data yang berbeda-beda.',
      'Urutan argumen menyesuaikan urutan parameter.',
    ],
    exampleCode: `function sapaNama(nama) {\n  console.log("Halo " + nama);\n}\nsapaNama("Ayu");`,
    pieces: [
      'function sapaPeserta(nama, kelas) {',
      '  console.log(`Halo ${nama} dari kelas ${kelas}`);',
      '}',
      'sapaPeserta("Nadia", "XI-A");',
    ],
    consoleOutput: ['> Halo Nadia dari kelas XI-A'],
    successNote: 'Pengiriman dua argumen ke dalam parameter fungsi berhasil.',
  },
  {
    id: 'js-26',
    number: 26,
    stage: 'js',
    title: 'Return Value',
    summary:
      'Kata kunci return mengembalikan hasil perhitungan dari dalam fungsi agar nilainya bisa disimpan ke variabel atau dipakai dalam operasi lain.',
    points: [
      'Baris kode di bawah perintah return di dalam fungsi tidak akan dijalankan.',
      'Tanpa return, fungsi mengembalikan nilai undefined.',
      'Memudahkan pemisahan antara proses hitung dan tampilan hasil.',
    ],
    exampleCode: `function luasPersegi(sisi) {\n  return sisi * sisi;\n}\nconsole.log(luasPersegi(5));`,
    pieces: [
      'function hitungLuas(panjang, lebar) {',
      '  return panjang * lebar;',
      '}',
      'const hasilLuas = hitungLuas(8, 5);',
      'console.log("Luas:", hasilLuas);',
    ],
    consoleOutput: ['> Luas: 40'],
    successNote: 'Nilai kembalian return dari fungsi hitungLuas berhasil disimpan dan dicetak.',
  },
  {
    id: 'js-27',
    number: 27,
    stage: 'js',
    title: 'Variable Scope',
    summary:
      'Scope mengatur wilayah akses variabel: variabel global di luar fungsi dapat diakses dari mana saja, sedangkan variabel lokal hanya hidup di dalam fungsinya.',
    points: [
      'Variabel yang dibuat di dalam kurung kurawal fungsi tidak bisa dipanggil dari luar.',
      'Menjaga variabel lokal terisolasi mencegah bentrok nama antarbagian kode.',
      'Fungsi di dalam tetap bisa membaca variabel global di luarnya.',
    ],
    exampleCode: `const globalApp = "Bina Nusa";\nfunction cekScope() {\n  const lokal = "Rahasia Fungsi";\n  console.log(globalApp, lokal);\n}`,
    pieces: [
      'const namaAplikasi = "Bina Nusa";',
      'function jalankan() {',
      '  const pesanLokal = "Aktif di dalam fungsi";',
      '  console.log(namaAplikasi, "-", pesanLokal);',
      '}',
      'jalankan();',
    ],
    consoleOutput: ['> Bina Nusa - Aktif di dalam fungsi'],
    successNote: 'Fungsi berhasil menggabungkan akses variabel global dan variabel lokal.',
  },
  {
    id: 'js-28',
    number: 28,
    stage: 'js',
    title: 'Fungsi Declarative vs Expression',
    summary:
      'Function declaration ditulis langsung memakai function nama() {}, sedangkan function expression menyimpan fungsi ke dalam variabel seperti const hitung = function() {}.',
    points: [
      'Function declaration dapat dipanggil bahkan sebelum baris definisinya ditulis (hoisting).',
      'Function expression baru bisa dipanggil setelah baris variabelnya didefinisikan.',
      'Keduanya merupakan pondasi penulisan arrow function modern.',
    ],
    exampleCode: `const kaliDua = function(angka) {\n  return angka * 2;\n};`,
    pieces: [
      'const hitungDiskon = function(harga) {',
      '  return harga - 5000;',
      '};',
      'console.log("Harga Akhir:", hitungDiskon(25000));',
    ],
    consoleOutput: ['> Harga Akhir: 20000'],
    successNote: 'Penulisan function expression di dalam variabel const berjalan lancar.',
  },
  {
    id: 'js-29',
    number: 29,
    stage: 'js',
    title: 'Latihan & Project Akhir JavaScript',
    summary:
      'Menggabungkan array daftar tugas, perulangan, percabangan, dan fungsi untuk membangun logika aplikasi penghitung daftar belajar.',
    points: [
      'Gunakan array untuk menyimpan daftar tugas.',
      'Gunakan fungsi dengan return value untuk menghitung total item.',
      'Seluruh fondasi JavaScript Dasar siap dibawa ke Mini Project Landing Page.',
    ],
    exampleCode: `const tugas = ["HTML", "CSS", "JS"];\nfunction ringkasan(list) {\n  return \`Selesai \${list.length} modul!\`;\n}`,
    pieces: [
      'const modul = ["HTML", "CSS", "JavaScript"];',
      'function buatLaporan(daftar) {',
      '  return `Total ${daftar.length} modul dasar siap dipakai!`;',
      '}',
      'console.log(buatLaporan(modul));',
    ],
    consoleOutput: ['> Total 3 modul dasar siap dipakai!'],
    successNote: 'Seluruh kurikulum JavaScript Dasar telah selesai kamu praktikkan.',
  },
];

export const LANDING_PROJECT_STEPS: LandingProjectStep[] = [
  {
    id: 'proj-1',
    number: 1,
    title: 'Bagian 1: Navbar & Hero Section',
    roleTag: 'HTML',
    summary:
      'Membangun bagian atas Landing Page Wisata Nusantara berupa bilah navigasi <nav> dan bagian pembuka <header> berisi judul utama, deskripsi singkat, serta tombol ajakan.',
    points: [
      'Gunakan tag semantik <nav> untuk menu navigasi situs wisata.',
      'Gunakan <h1> untuk judul utama landing page dan <p> untuk subjudul.',
      'Sertakan tombol tautan menuju bagian paket wisata di bawahnya.',
    ],
    exampleCode: `<nav>Jelajah Nusantara</nav>\n<header><h1>Wisata Kepulauan</h1></header>`,
    pieces: [
      '<nav class="navbar"><strong>Jelajah Nusantara</strong><span>Paket • Jadwal • Pesan</span></nav>',
      '<header class="hero">',
      '  <h1>Eksplorasi Keindahan Raja Ampat &amp; Bromo</h1>',
      '  <p>Paket perjalanan edukasi dan budaya Nusantara langsung bersama pemandu lokal.</p>',
      '</header>',
    ],
    successNote: 'Bagian Navbar dan Hero Section sudah muncul di pratinjau Landing Page.',
  },
  {
    id: 'proj-2',
    number: 2,
    title: 'Bagian 2: Kartu Destinasi & Tabel Jadwal',
    roleTag: 'HTML',
    summary:
      'Menambahkan bagian utama <main> berisi daftar keunggulan paket memakai <ul> serta tabel jadwal keberangkatan memakai <table>.',
    points: [
      'Daftar keunggulan memakai <ul> dan <li>.',
      'Jadwal perjalanan tersusun rapi memakai <table>, <tr>, <th>, dan <td>.',
      'Seluruh konten inti dibungkus di dalam elemen <main>.',
    ],
    exampleCode: `<main>\n  <ul><li>Pemandu Lokal</li></ul>\n  <table><tr><th>Tujuan</th></tr></table>\n</main>`,
    pieces: [
      '<section class="konten">',
      '  <h2>Fasilitas &amp; Jadwal Keberangkatan</h2>',
      '  <ul><li>Transportasi Lokal &amp; Penginapan</li><li>Dokumentasi Perjalanan</li></ul>',
      '  <table><tr><th>Destinasi</th><th>Durasi</th><th>Biaya/Orang</th></tr><tr><td>Raja Ampat</td><td>4 Hari</td><td>Rp 1.500.000</td></tr></table>',
      '</section>',
    ],
    successNote: 'Daftar fasilitas dan tabel jadwal sudah terpasang di Landing Page.',
  },
  {
    id: 'proj-3',
    number: 3,
    title: 'Bagian 3: Formulir Pemesanan Paket',
    roleTag: 'HTML',
    summary:
      'Menyediakan formulir interaktif <form> agar pengunjung dapat mengisi nama pemesan, memilih jumlah tiket, dan menekan tombol hitung & pesan.',
    points: [
      'Gunakan input teks untuk nama pengunjung dan input number untuk jumlah peserta.',
      'Beri atribut id pada input dan tombol agar mudah dihubungkan dengan JavaScript.',
      'Tambahkan elemen <footer> di paling bawah halaman.',
    ],
    exampleCode: `<form>\n  <input id="nama" type="text">\n  <button id="pesan">Pesan</button>\n</form>`,
    pieces: [
      '<section class="form-box">',
      '  <h2>Formulir Reservasi Wisata</h2>',
      '  <input id="input-nama" type="text" placeholder="Nama Pemesan" />',
      '  <input id="input-tiket" type="number" value="2" min="1" />',
      '  <button id="btn-pesan" type="button">Hitung &amp; Pesan Sekarang</button>',
      '</section>',
    ],
    successNote: 'Formulir reservasi siap ditata tampilannya dengan CSS.',
  },
  {
    id: 'proj-4',
    number: 4,
    title: 'Bagian 4: Desain Tema & Tata Letak',
    roleTag: 'CSS',
    summary:
      'Menerapkan tema warna biru laut Nusantara (#0B1741), aksen tombol hijau (#1DB954), jarak Box Model, serta perataan flexbox pada navbar.',
    points: [
      'display: flex dan justify-content: space-between merapikan kiri-kanan navbar.',
      'Padding dan border-radius membuat kartu formulir serta tabel tampak modern.',
      'Pewarnaan kontras memperjelas hierarki judul dan tombol aksi.',
    ],
    exampleCode: `.hero { background: #0B1741; color: white; padding: 24px; }\nbutton { background: #1DB954; color: white; }`,
    pieces: [
      '.navbar { display: flex; justify-content: space-between; background: #081236; color: white; padding: 12px 18px; }',
      '.hero { background: #0B1741; color: white; padding: 24px 18px; }',
      '.konten, .form-box { padding: 16px 18px; margin: 12px; background: white; border-radius: 10px; border: 1px solid #cbd5e1; }',
      '#btn-pesan { background: #1DB954; color: white; border: none; padding: 9px 14px; border-radius: 8px; font-weight: bold; cursor: pointer; }',
    ],
    successNote: 'Seluruh bagian Landing Page berubah menjadi tampilan web modern dan rapi.',
  },
  {
    id: 'proj-5',
    number: 5,
    title: 'Bagian 5: Kalkulator Tiket & Konfirmasi',
    roleTag: 'JS',
    summary:
      'Menghidupkan tombol pemesanan memakai JavaScript agar otomatis menghitung total biaya berdasarkan jumlah tiket dan menampilkan ringkasan pesanan.',
    points: [
      'Ambil nilai nama dan jumlah tiket memakai document.getElementById().',
      'Kalikan jumlah tiket dengan harga paket Rp 1.500.000.',
      'Tampilkan pesan konfirmasi langsung di bawah tombol pesan.',
    ],
    exampleCode: `btn.addEventListener("click", () => {\n  const total = tiket * 1500000;\n});`,
    pieces: [
      'const tombolPesan = document.getElementById("btn-pesan");',
      'tombolPesan.addEventListener("click", () => {',
      '  const nama = document.getElementById("input-nama").value || "Tamu Nusantara";',
      '  const jumlah = Number(document.getElementById("input-tiket").value) || 1;',
      '  document.getElementById("hasil-pesanan").textContent = `Terima kasih ${nama}! Total ${jumlah} tiket: Rp ${(jumlah * 1500000).toLocaleString("id-ID")}`;',
      '});',
    ],
    successNote: 'Landing Page selesai 100%! Coba isi nama & jumlah tiket di layar atas lalu klik tombol hijaunya.',
  },
];