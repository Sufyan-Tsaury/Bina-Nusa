export type SainsTrack = 'biologi' | 'listrik';

export interface SainsMateriItem {
  id: string;
  track: SainsTrack;
  number: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
  tableHeaders?: string[];
  tableRows?: string[][];
  tip?: string;
}

export const SAINS_MATERI_LIST: SainsMateriItem[] = [
  // =========================================================================
  // MODUL 1: BIOLOGI SEL & MIKROSKOP (BAB 01 - 04)
  // =========================================================================
  {
    id: 'sains-bio-01',
    track: 'biologi',
    number: '01',
    title: 'Mengenal Sel dan Cara Kerja Mikroskop',
    summary:
      'Memahami pengertian sel sebagai unit terkecil makhluk hidup serta fungsi lensa, lampu kondensor, dan sekrup fokus pada mikroskop.',
    paragraphs: [
      'Bayangkan sebuah rumah yang tersusun dari ribuan batu bata. Tubuh tumbuhan, hewan, dan manusia juga tersusun dari unit penyusun terkecil yang disebut sel. Karena ukuran rata-rata sel hanya sekitar 1 hingga 100 mikrometer, kita memerlukan mikroskop cahaya untuk mengamatinya.',
      'Mikroskop menggabungkan dua lensa pembesar—lensa objektif di dekat kaca preparat dan lensa okuler di dekat mata—untuk memperbesar bayangan sel hingga 400 kali.',
    ],
    bullets: [
      'Lensa Objektif & Okuler: Lensa objektif 4x, 10x, atau 40x dikalikan dengan lensa okuler 10x menghasilkan perbesaran total 40x, 100x, dan 400x.',
      'Lampu Kondensor: Menyinari spesimen dari bawah meja benda agar struktur di dalam sel tampak jernih dan terang.',
      'Sekrup Fokus: Menggeser jarak lensa terhadap preparat secara halus hingga bayangan sel terlihat tajam dan tidak buram.',
      'Pewarnaan & Kontras Fase: Pewarna Metilen Biru memperjelas inti sel yang bening, sedangkan filter kontras fase menonjolkan tepian membran sel.',
    ],
    tableHeaders: ['Pilihan Perbesaran', 'Gabungan Lensa', 'Apa yang Dapat Diamati?'],
    tableRows: [
      [
        '40x (Rendah)',
        'Okuler 10x × Objektif 4x',
        'Melihat area preparat secara luas untuk mencari letak sel dan menggesernya ke tengah.',
      ],
      [
        '100x (Sedang)',
        'Okuler 10x × Objektif 10x',
        'Mengamati susunan antarsel dan bentuk keseluruhan organisme bersel satu.',
      ],
      [
        '400x (Tinggi)',
        'Okuler 10x × Objektif 40x',
        'Melihat organel di dalam sel secara rinci, seperti kloroplas, nukleus, dan vakuola.',
      ],
    ],
    tip: 'Praktik di Lab Mikroskop: Pilih spesimen Daun Elodea, atur perbesaran ke 400x, nyalakan lampu kondensor, lalu geser fokus sampai butiran hijau kloroplas terlihat jelas.',
  },
  {
    id: 'sains-bio-02',
    track: 'biologi',
    number: '02',
    title: 'Sel Prokariotik dan Sel Eukariotik',
    summary:
      'Membedakan sel yang belum memiliki membran inti dengan sel yang sudah memiliki inti sejati.',
    paragraphs: [
      'Perbedaan paling mendasar antara sel bakteri dengan sel tumbuhan maupun sel hewan terletak pada ada tidaknya selubung membran yang membungkus inti sel.',
      'Sel prokariotik belum memiliki membran inti sehingga materi genetiknya berkumpul bebas di area nukleoid, sedangkan sel eukariotik sudah memiliki nukleus sejati dan organel yang lengkap.',
    ],
    bullets: [
      'Sel Prokariotik: Tidak memiliki membran inti, berukuran sangat kecil sekitar 0,5 hingga 5 mikrometer, dan sering memiliki ekor cambuk flagela untuk bergerak, contohnya bakteri Bacillus subtilis.',
      'Sel Eukariotik: Memiliki inti sel nukleus yang terlindungi membran inti ganda serta organel dengan tugas khusus, contohnya Daun Elodea, Sel Epitel Pipi, dan Paramecium.',
    ],
    tableHeaders: ['Ciri Pembanding', 'Sel Prokariotik', 'Sel Eukariotik'],
    tableRows: [
      [
        'Selubung Inti Sel',
        'Tidak ada, DNA berkumpul di daerah nukleoid',
        'Ada, inti sel terbungkus membran nukleus',
      ],
      ['Ukuran Sel', 'Sangat kecil (0,5 – 5 µm)', 'Lebih besar (10 – 100 µm)'],
      [
        'Kelengkapan Organel',
        'Sederhana tanpa mitokondria dan kloroplas',
        'Lengkap dengan mitokondria, vakuola, serta kloroplas pada tumbuhan',
      ],
      [
        'Contoh Spesimen',
        'Bakteri Bacillus subtilis',
        'Daun Elodea, Sel Epitel Pipi, Paramecium caudatum',
      ],
    ],
  },
  {
    id: 'sains-bio-03',
    track: 'biologi',
    number: '03',
    title: 'Bagian-Bagian Sel (Organel) dan Fungsinya',
    summary:
      'Mengenal fungsi dinding sel, kloroplas, vakuola, nukleus, mitokondria, silia, dan vakuola kontraktil.',
    paragraphs: [
      'Setiap organel di dalam sel menjalankan fungsi khusus layaknya bagian-bagian di dalam pabrik agar sel tetap hidup dan bekerja.',
      'Bentuk sel tumbuhan tampak kaku seperti kotak karena dilindungi dinding sel selulosa, sedangkan sel hewan tampak lentur karena hanya dibungkus membran plasma.',
    ],
    bullets: [
      'Dinding Sel & Kloroplas pada Sel Tumbuhan: Dinding sel menjaga bentuk sel tetap kokoh, sedangkan kloroplas berwarna hijau menangkap cahaya matahari untuk fotosintesis.',
      'Vakuola Tengah pada Sel Tumbuhan: Kantung penyimpanan air dan cadangan nutrisi berukuran besar yang menjaga daun tetap segar dan tegak.',
      'Membran Plasma, Nukleus & Mitokondria pada Sel Hewan: Membran plasma mengatur zat keluar-masuk sel, nukleus menjadi pusat kendali genetik, dan mitokondria menghasilkan energi ATP.',
      'Silia & Vakuola Kontraktil pada Paramecium caudatum: Silia adalah rambut getar untuk berenang, sedangkan vakuola kontraktil memompa kelebihan air keluar agar sel air tawar tidak pecah.',
    ],
    tableHeaders: ['Nama Organel', 'Ditemukan Pada', 'Fungsi Utama'],
    tableRows: [
      ['Dinding Sel Selulosa', 'Sel Tumbuhan', 'Memberi bentuk kaku dan melindungi bagian dalam sel.'],
      ['Kloroplas', 'Sel Tumbuhan', 'Tempat berlangsungnya fotosintesis menggunakan klorofil.'],
      ['Nukleus', 'Sel Tumbuhan & Hewan', 'Pusat kendali seluruh aktivitas sel dan penyimpan DNA.'],
      ['Mitokondria', 'Sel Tumbuhan & Hewan', 'Mengubah sari makanan menjadi energi siap pakai ATP.'],
      ['Vakuola Kontraktil', 'Paramecium caudatum', 'Memompa kelebihan air keluar dari tubuh sel air tawar.'],
    ],
    tip: 'Sel epitel pipi berbentuk lentur karena tidak memiliki dinding sel, sedangkan Paramecium memakai vakuola kontraktil agar tidak menggembung di air tawar.',
  },
  {
    id: 'sains-bio-04',
    track: 'biologi',
    number: '04',
    title: 'Kamus Mini Istilah Biologi Sel',
    summary:
      'Ringkasan arti istilah penting yang sering muncul saat mengamati spesimen di mikroskop.',
    paragraphs: [
      'Gunakan glosarium ringkas berikut untuk mengingat kembali fungsi bagian-bagian sel dan perlengkapan pengamatan mikroskopis.',
    ],
    tableHeaders: ['Istilah Biologi', 'Arti Sederhana'],
    tableRows: [
      ['ATP', 'Molekul pembawa energi siap pakai yang dihasilkan oleh mitokondria.'],
      ['Flagela', 'Alat gerak berbentuk cambuk panjang pada sel bakteri tertentu.'],
      ['Kloroplas', 'Bagian sel tumbuhan berwarna hijau tempat berlangsungnya fotosintesis.'],
      ['Metilen Biru', 'Larutan pewarna untuk memperjelas bagian inti sel yang bening di bawah mikroskop.'],
      ['Nukleoid', 'Daerah tempat berkumpulnya DNA pada sel bakteri yang tidak memiliki membran inti.'],
      ['Vakuola Kontraktil', 'Organel pada protista air tawar yang memompa kelebihan air keluar dari sel.'],
    ],
  },

  // =========================================================================
  // MODUL 2: LISTRIK DINAMIS & ENERGI (BAB 01 - 04)
  // =========================================================================
  {
    id: 'sains-lis-01',
    track: 'listrik',
    number: '01',
    title: 'Rangkaian Listrik Dasar, Seri, dan Paralel',
    summary:
      'Memahami syarat mengalirnya arus listrik serta perbedaan nyala lampu dan kendali sakelar pada rangkaian seri dan paralel.',
    paragraphs: [
      'Arus listrik adalah aliran muatan listrik dari kutub positif baterai menuju kutub negatif melalui kabel penghantar. Lampu hanya menyala apabila kabel membentuk jalur tertutup tanpa terputus.',
      'Sakelar berperan sebagai jembatan penyambung atau pemutus jalur aliran listrik pada rangkaian.',
    ],
    bullets: [
      'Rangkaian Tertutup: Jalur kabel tersambung utuh dari kutub positif ke kutub negatif sehingga arus mengalir.',
      'Rangkaian Terbuka: Terdapat bagian sakelar atau kabel yang terputus sehingga arus berhenti dan lampu padam.',
      'Susunan Seri: Hanya memiliki satu jalur kabel tanpa percabangan sehingga tegangan terbagi ke setiap beban.',
      'Susunan Paralel: Memiliki jalur bercabang dan tiap cabang menerima tegangan penuh dari baterai.',
    ],
    tableHeaders: ['Aspek Perbandingan', 'Rangkaian Seri', 'Rangkaian Paralel'],
    tableRows: [
      [
        'Bentuk Jalur Kabel',
        'Hanya memiliki satu jalur kabel tanpa persimpangan.',
        'Memiliki dua atau lebih jalur kabel yang bercabang.',
      ],
      [
        'Pembagian Tegangan',
        'Tegangan baterai terbagi ke setiap lampu sehingga nyala lampu lebih redup.',
        'Setiap cabang menerima tegangan penuh baterai sehingga semua lampu menyala terang.',
      ],
      [
        'Pengaruh Sakelar',
        'Satu sakelar mengendalikan seluruh lampu sekaligus.',
        'Setiap cabang dapat memiliki sakelar sendiri yang bekerja secara terpisah.',
      ],
      [
        'Penerapan Sehari-hari',
        'Lampu hias sederhana atau senter satu jalur.',
        'Instalasi listrik rumah agar tiap ruangan bisa dinyalakan dan dimatikan terpisah.',
      ],
    ],
    tip: 'Praktik di Lab Listrik: Pilih Rangkaian Paralel, lalu tutup sakelar cabang atas saja—Lampu A menyala terang sementara Lampu B tetap padam.',
  },
  {
    id: 'sains-lis-02',
    track: 'listrik',
    number: '02',
    title: 'Hubungan Tegangan, Arus, dan Hambatan (Hukum Ohm)',
    summary:
      'Memahami rumus kuat arus listrik, daya listrik, serta batas aman arus agar komponen tidak mengalami overload.',
    paragraphs: [
      'Di dalam rangkaian listrik terdapat tiga besaran utama yang saling memengaruhi: Tegangan dalam satuan Volt, Hambatan dalam satuan Ohm, dan Kuat Arus dalam satuan Ampere. Menurut Hukum Ohm, kuat arus berbanding lurus dengan tegangan dan berbanding terbalik dengan hambatan.',
      'Apabila tegangan terlalu besar dan hambatan terlalu kecil, kuat arus akan melampaui batas aman komponen atau overload sehingga komponen panas lalu putus.',
    ],
    bullets: [
      'Tegangan Listrik (V): Dorongan listrik dari sumber baterai yang menggerakkan elektron dalam satuan Volt.',
      'Hambatan Listrik (R): Penahan laju aliran arus; resistor dipasang untuk membatasi arus agar tetap aman dalam satuan Ohm.',
      'Kuat Arus Listrik (I): Banyaknya muatan listrik yang mengalir setiap detik dihitung lewat rumus I = V / R dalam satuan Ampere.',
      'Daya Listrik (P): Besar energi listrik per detik yang dihitung dengan rumus P = V × I dalam satuan Watt.',
    ],
    tableHeaders: ['Komponen Beban', 'Hambatan Dalam', 'Batas Arus Aman', 'Kondisi Jika Overload'],
    tableRows: [
      ['Bohlam Pijar', '10 Ω', 'Maksimal 1,5 A', 'Filamen terlalu panas lalu putus sehingga lampu padam.'],
      ['Motor Kipas DC', '10 Ω', 'Maksimal 2,0 A', 'Kumparan motor kelebihan beban dan berhenti berputar.'],
      ['Buzzer Alarm', '10 Ω', 'Maksimal 1,1 A', 'Komponen suara rusak akibat arus berlebih.'],
    ],
    tip: 'Contoh Hitungan: Baterai 12 V yang dihubungkan ke hambatan total 20 Ω menghasilkan kuat arus I = 12 V / 20 Ω = 0,60 A sehingga aman untuk bohlam pijar.',
  },
  {
    id: 'sains-lis-03',
    track: 'listrik',
    number: '03',
    title: 'Konduktor, Konduktor Lemah, dan Isolator',
    summary:
      'Mengelompokkan benda di sekitar kita berdasarkan kemampuannya menghantarkan arus listrik.',
    paragraphs: [
      'Setiap bahan memiliki nilai hambatan listrik yang berbeda. Bahan dengan banyak elektron bebas atau ion terlarut dapat menghantarkan listrik, sedangkan bahan dengan elektron terikat kuat menahan aliran listrik.',
    ],
    bullets: [
      'Konduktor Baik: Koin Tembaga 0,5 Ω dan Kunci Besi 2 Ω memiliki elektron bebas yang mudah bergerak sehingga arus mengalir lancar dan lampu menyala terang.',
      'Konduktor Lemah & Elektrolit: Isi Pensil Grafit 18 Ω dan Air Garam 25 Ω mampu menghantarkan listrik lewat grafit atau ion garam, tetapi hambatannya cukup besar sehingga lampu redup.',
      'Isolator: Air Murni 5 kΩ, Karet Penghapus 100 kΩ, dan Penggaris Plastik 100 kΩ hampir tidak dapat dilalui arus listrik sehingga dipakai sebagai pelapis kabel agar aman disentuh.',
    ],
    tableHeaders: ['Kelompok Bahan', 'Contoh Benda Uji', 'Nyala Lampu Indikator'],
    tableRows: [
      ['Konduktor Baik', 'Koin Tembaga, Kunci Besi', 'Menyala Terang karena hambatan sangat kecil'],
      ['Konduktor Lemah', 'Isi Pensil Grafit, Air Garam', 'Menyala Redup karena hambatan sedang'],
      ['Isolator', 'Air Murni, Karet Penghapus, Penggaris Plastik', 'Mati atau Padam karena hambatan sangat besar'],
    ],
  },
  {
    id: 'sains-lis-04',
    track: 'listrik',
    number: '04',
    title: 'Pembangkit Energi Terbarukan dan Baterai Buah Jeruk',
    summary:
      'Mengenal cara kerja panel surya, turbin angin, dan sel volta sederhana dari buah jeruk.',
    paragraphs: [
      'Energi listrik dapat dibangkitkan dari sumber energi terbarukan di alam seperti cahaya matahari dan angin, maupun dari reaksi kimia sederhana menggunakan buah-buahan yang mengandung asam.',
      'Pada baterai buah jeruk, cairan asam sitrat bertindak sebagai larutan elektrolit yang bereaksi dengan lempeng seng sebagai kutub negatif dan tembaga sebagai kutub positif.',
    ],
    bullets: [
      'Panel Surya: Mengubah cahaya matahari langsung menjadi listrik melalui sel fotovoltaik. Saat langit mendung, tegangan keluarannya menurun.',
      'Turbin Angin: Tiupan angin memutar baling-baling yang menggerakkan generator dinamo untuk menghasilkan listrik.',
      'Baterai Buah Jeruk: Satu buah jeruk menghasilkan tegangan sekitar 0,9 V. Untuk menyalakan LED hijau minimal 2,5 V, dibutuhkan sedikitnya 3 jeruk yang disusun seri menghasilkan 2,7 V.',
    ],
    tableHeaders: ['Jumlah Jeruk (Seri)', 'Tegangan Total', 'Status Lampu LED Hijau (2,5 V)'],
    tableRows: [
      ['1 Buah Jeruk', '0,9 V', 'Belum menyala karena tegangan belum cukup'],
      ['2 Buah Jeruk', '1,8 V', 'Belum menyala karena kurang dari 2,5 V'],
      ['3 Buah Jeruk', '2,7 V', 'Menyala terang setelah melewati ambang 2,5 V'],
      ['4 Buah Jeruk', '3,6 V', 'Menyala lebih terang'],
    ],
  },
];