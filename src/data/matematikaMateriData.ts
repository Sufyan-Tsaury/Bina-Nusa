export interface MatematikaMateriQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MatematikaMateriChapter {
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
  quiz: MatematikaMateriQuiz;
}

export const MATEMATIKA_MATERI: MatematikaMateriChapter[] = [
  {
    id: 'mat-01',
    number: 1,
    title: 'Teorema Pythagoras dan Geometri Segitiga',
    subtitle: 'Menghitung panjang sisi segitiga siku-siku dan penerapannya dalam kehidupan nyata.',
    readMinutes: 4,
    xpReward: 30,
    labRoute: '/ruang/matematika/simulasi',
    labLabel: 'Buka Simulator Matematika',
    sections: [
      {
        heading: 'Konsep Dasar Segitiga Siku-Siku',
        paragraphs: [
          'Pada setiap segitiga siku-siku, terdapat dua sisi tegak lurus yang mengapit sudut 90 derajat (misalnya sisi a dan sisi b) serta satu sisi terpanjang di hadapan sudut siku-siku yang disebut hipotenusa atau sisi miring (sisi c).',
          'Teorema Pythagoras menyatakan bahwa kuadrat panjang sisi miring sama dengan jumlah kuadrat panjang kedua sisi siku-sikunya: a² + b² = c².',
        ],
        callout: {
          title: 'Trio Pythagoras yang Sering Dipakai',
          points: [
            '3, 4, 5 (dan kelipatannya: 6, 8, 10 atau 9, 12, 15).',
            '5, 12, 13 (sering muncul pada soal tangga bersandar di dinding).',
            '8, 15, 17 dan 7, 24, 25 untuk variasi bangun datar.',
            'Rumus mencari sisi tegak: a = √(c² - b²) atau b = √(c² - a²).',
          ],
        },
      },
      {
        heading: 'Contoh Penerapan',
        paragraphs: [
          'Sebuah tangga bersandar pada dinding. Jarak kaki tangga ke dinding adalah 6 meter dan tinggi dinding yang dicapai adalah 8 meter. Maka panjang tangga tersebut adalah √(6² + 8²) = √(36 + 64) = √100 = 10 meter.',
        ],
      },
    ],
    quiz: {
      question: 'Sebuah segitiga siku-siku memiliki alas 5 cm dan tinggi 12 cm. Panjang sisi miringnya adalah...',
      options: ['13 cm', '14 cm', '15 cm', '17 cm'],
      correctIndex: 0,
      explanation: 'c = √(5² + 12²) = √(25 + 144) = √169 = 13 cm.',
    },
  },
  {
    id: 'mat-02',
    number: 2,
    title: 'Persamaan Kuadrat dan Rumus ABC',
    subtitle: 'Menentukan akar-akar persamaan kuadrat menggunakan pemfaktoran dan rumus kuadratik.',
    readMinutes: 5,
    xpReward: 30,
    labRoute: '/ruang/matematika/simulasi',
    labLabel: 'Coba di Papan Simulator',
    sections: [
      {
        heading: 'Bentuk Umum Persamaan Kuadrat',
        paragraphs: [
          'Persamaan kuadrat memiliki bentuk umum ax² + bx + c = 0, dengan a, b, dan c adalah bilangan real serta a ≠ 0. Nilai x yang membuat persamaan ini bernilai nol disebut akar-akar persamaan kuadrat.',
          'Jika persamaan sulit difaktorkan secara langsung, kita selalu dapat menggunakan rumus kuadratik (Rumus ABC): x = (-b ± √(b² - 4ac)) / 2a.',
        ],
        callout: {
          title: 'Makna Diskriminan (D = b² - 4ac)',
          points: [
            'D > 0: Memiliki dua akar real yang berbeda.',
            'D = 0: Memiliki satu akar real kembar (grafik menyinggung sumbu x).',
            'D < 0: Tidak memiliki akar real (grafik tidak memotong sumbu x).',
          ],
        },
      },
      {
        heading: 'Tips Memilih Metode',
        paragraphs: [
          'Gunakan pemfaktoran jika koefisien a = 1 dan pasangan angka penjumlah b serta pengali c mudah ditemukan. Jika angka-angkanya pecahan atau tidak bulat, langsung gunakan Rumus ABC agar lebih cepat dan akurat.',
        ],
      },
    ],
    quiz: {
      question: 'Jika nilai diskriminan (D = b² - 4ac) suatu persamaan kuadrat adalah 0, maka sifat akarnya adalah...',
      options: [
        'Dua akar real berbeda',
        'Satu akar real kembar',
        'Tidak memiliki akar real',
        'Selalu bernilai negatif',
      ],
      correctIndex: 1,
      explanation: 'Saat D = 0, bagian ±√D menjadi 0 sehingga hanya menghasilkan satu nilai akar real kembar.',
    },
  },
  {
    id: 'mat-03',
    number: 3,
    title: 'Fungsi Linear dan Gradien Garis',
    subtitle: 'Memahami kemiringan grafik y = mx + c dan perpotongan sumbu.',
    readMinutes: 4,
    xpReward: 30,
    labRoute: '/ruang/matematika/simulasi',
    labLabel: 'Eksplorasi Grafik',
    sections: [
      {
        heading: 'Anatomi Persamaan Garis Lurus',
        paragraphs: [
          'Bentuk umum fungsi linear pada bidang Kartesius adalah y = mx + c. Huruf m menunjukkan gradien atau tingkat kemiringan garis, sedangkan c menunjukkan titik potong garis pada sumbu y (koordinat (0, c)).',
          'Gradien positif (m > 0) berarti garis menanjak dari kiri ke kanan, gradien negatif (m < 0) berarti garis menurun, dan gradien nol (m = 0) berarti garis mendatar.',
        ],
        callout: {
          title: 'Hubungan Dua Garis Lurus',
          points: [
            'Rumus gradien melalui dua titik: m = (y₂ - y₁) / (x₂ - x₁).',
            'Dua garis sejajar jika memiliki gradien sama (m₁ = m₂).',
            'Dua garis saling tegak lurus jika hasil kali gradiennya -1 (m₁ × m₂ = -1).',
          ],
        },
      },
    ],
    quiz: {
      question: 'Pada persamaan garis y = 3x - 5, nilai gradien (m) dan titik potong sumbu y adalah...',
      options: [
        'm = 3 dan (0, -5)',
        'm = -5 dan (0, 3)',
        'm = 3 dan (0, 5)',
        'm = -3 dan (0, -5)',
      ],
      correctIndex: 0,
      explanation: 'Sesuai bentuk y = mx + c, koefisien x adalah m = 3 dan konstanta c = -5 sehingga memotong sumbu y di (0, -5).',
    },
  },
  {
    id: 'mat-04',
    number: 4,
    title: 'Statistika Dasar dan Peluang',
    subtitle: 'Membaca rata-rata, median, modus, serta menghitung kemungkinan suatu kejadian.',
    readMinutes: 4,
    xpReward: 30,
    labRoute: '/ruang/matematika/simulasi',
    labLabel: 'Kembali ke Lab Matematika',
    sections: [
      {
        heading: 'Ukuran Pemusatan Data',
        paragraphs: [
          'Statistika membantu kita merangkum kumpulan data menjadi satu angka yang mudah dipahami. Tiga ukuran utama yang paling sering digunakan adalah mean (rata-rata), median (nilai tengah setelah data diurutkan), dan modus (nilai yang paling sering muncul).',
        ],
        callout: {
          title: 'Dasar Perhitungan Peluang',
          points: [
            'Rumus peluang kejadian A: P(A) = n(A) / n(S).',
            'n(A) adalah banyak kejadian yang diharapkan, n(S) adalah seluruh kemungkinan (ruang sampel).',
            'Nilai peluang selalu berada di antara 0 (mustahil terjadi) hingga 1 (pasti terjadi).',
          ],
        },
      },
      {
        heading: 'Contoh Kasus Dadu',
        paragraphs: [
          'Saat melempar sebuah dadu bersisi enam, ruang sampelnya adalah {1, 2, 3, 4, 5, 6} sehingga n(S) = 6. Peluang muncul mata dadu genap {2, 4, 6} adalah 3/6 = 1/2 atau 50%.',
        ],
      },
    ],
    quiz: {
      question: 'Sebuah dadu dilempar satu kali. Peluang munculnya mata dadu lebih dari 4 adalah...',
      options: ['1/6', '1/3', '1/2', '2/3'],
      correctIndex: 1,
      explanation: 'Mata dadu lebih dari 4 adalah {5, 6} sehingga n(A) = 2. Peluangnya adalah 2/6 yang disederhanakan menjadi 1/3.',
    },
  },
];