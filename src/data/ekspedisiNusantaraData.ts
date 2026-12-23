export type RegionSlug =
  | 'sumatra'
  | 'jawa-madura'
  | 'kalimantan'
  | 'sulawesi'
  | 'bali-nusa-tenggara'
  | 'maluku-papua';

export interface ExpeditionRegion {
  slug: RegionSlug;
  order: number;
  name: string;
  shortName: string;
  provinces: string;
  focusBadge: string;
  missionTitle: string;
  missionTagline: string;
  imageSrc: string;
  lat: number;
  lng: number;
  focusZoom: number;
  researchNote: string;
}

export const EKSPEDISI_STORAGE_KEY = 'bina-nusa-ekspedisi-nusantara-v2';

export const EXPEDITION_REGIONS: ExpeditionRegion[] = [
  {
    slug: 'sumatra',
    order: 1,
    name: 'Sumatra & Kepulauan Sekitarnya',
    shortName: 'Sumatra',
    provinces: 'Aceh, Sumut, Sumbar, Riau, Kepri, Jambi, Sumsel, Babel, Bengkulu, Lampung',
    focusBadge: 'Bahasa & Sastra Melayu',
    missionTitle: 'Bengkel Pantun Nusantara',
    missionTagline: 'Susun 4 baris pantun Melayu dengan rima berselang a-b-a-b.',
    imageSrc: '/images/nusantara/sumatra.webp',
    lat: -0.5,
    lng: 101.5,
    focusZoom: 6,
    researchNote:
      'Jalur rempah Selat Malaka melahirkan tradisi sastra Melayu klasik dan pantun empat baris (2 sampiran + 2 isi) yang diakui UNESCO sebagai Warisan Budaya Takbenda.',
  },
  {
    slug: 'jawa-madura',
    order: 2,
    name: 'Jawa & Madura',
    shortName: 'Jawa & Madura',
    provinces: 'Banten, DKI Jakarta, Jawa Barat, Jawa Tengah, DI Yogyakarta, Jawa Timur',
    focusBadge: 'Kurator Artefak & Aksara',
    missionTitle: 'Kurator Museum Budaya Jawa',
    missionTagline: 'Cocokkan senjata tradisional, alat musik, rumah adat, dan Kakawin Sutasoma.',
    imageSrc: '/images/nusantara/jawa-madura.webp',
    lat: -7.25,
    lng: 110.0,
    focusZoom: 7,
    researchNote:
      'Jawa dan Madura mewariskan kekayaan aksara Hanacaraka & Sunda, musik bambu Angklung, senjata Kujang, hingga kitab Kakawin Sutasoma sumber semboyan Bhinneka Tunggal Ika.',
  },
  {
    slug: 'kalimantan',
    order: 3,
    name: 'Kalimantan',
    shortName: 'Kalimantan',
    provinces: 'Kalbar, Kalteng, Kalsel, Kaltim, Kaltara',
    focusBadge: 'Detektif Sejarah & Arkeologi',
    missionTitle: 'Detektif Prasasti Yupa Kutai',
    missionTagline: 'Saring 4 temuan arkeologi Kutai: bedakan Fakta Sejarah vs Mitos.',
    imageSrc: '/images/nusantara/kalimantan.webp',
    lat: 0.2,
    lng: 114.8,
    focusZoom: 6,
    researchNote:
      'Tujuh Prasasti Yupa abad ke-4 Masehi di Kutai Martadipura (Kalimantan Timur) menandai awal zaman sejarah tertulis di Indonesia menggunakan aksara Pallawa dan bahasa Sanskerta.',
  },
  {
    slug: 'sulawesi',
    order: 4,
    name: 'Sulawesi',
    shortName: 'Sulawesi',
    provinces: 'Sulut, Gorontalo, Sulteng, Sulbar, Sulsel, Sultra',
    focusBadge: 'Maritim Pinisi & Adat Toraja',
    missionTitle: 'Ekspedisi Toraja & Pelaut Pinisi',
    missionTagline: 'Selesaikan 2 misi studi kasus adat Rambu Solo’ dan pelayaran perahu Pinisi.',
    imageSrc: '/images/nusantara/sulawesi.webp',
    lat: -2.2,
    lng: 120.3,
    focusZoom: 6,
    researchNote:
      'Sulawesi memadukan ketangguhan maritim perahu Pinisi, epos sastra terpanjang dunia Sureq La Galigo beraksara Lontara, serta solidaritas adat Tongkonan di Tana Toraja.',
  },
  {
    slug: 'bali-nusa-tenggara',
    order: 5,
    name: 'Bali & Nusa Tenggara',
    shortName: 'Bali & Nusra',
    provinces: 'Bali, Nusa Tenggara Barat (NTB), Nusa Tenggara Timur (NTT)',
    focusBadge: 'Simulasi Kearifan Irigasi Subak',
    missionTitle: 'Simulator Pintu Air Subak',
    missionTagline: 'Atur 3 pintu air sawah agar petak Hulu, Tengah, dan Hilir terairi adil.',
    imageSrc: '/images/nusantara/bali-nusa-tenggara.webp',
    lat: -8.65,
    lng: 118.2,
    focusZoom: 7,
    researchNote:
      'Sistem irigasi Subak di Bali mencerminkan filosofi Tri Hita Karana (harmoni manusia, alam, dan Tuhan) yang membagi air sawah secara demokratis dan adil antarpetani.',
  },
  {
    slug: 'maluku-papua',
    order: 6,
    name: 'Maluku & Papua',
    shortName: 'Maluku & Papua',
    provinces: 'Maluku, Maluku Utara, Papua, Papua Barat, Papua Tengah, Pegunungan, Selatan, Barat Daya',
    focusBadge: 'Simulasi Konservasi Tradisi Sasi',
    missionTitle: 'Penjaga Ekosistem Sasi Laut',
    missionTagline: 'Kelola 3 musim buka-tutup Sasi agar stok ikan lestari dan warga sejahtera.',
    imageSrc: '/images/nusantara/maluku-papua.webp',
    lat: -3.8,
    lng: 133.5,
    focusZoom: 6,
    researchNote:
      'Tradisi Sasi adalah hukum adat konservasi di Maluku dan Papua yang melarang panen laut/hutan sementara waktu hingga ekosistem pulih, diiringi semangat persaudaraan Bakar Batu.',
  },
];

export function getRegionBySlug(slug: string): ExpeditionRegion | undefined {
  return EXPEDITION_REGIONS.find((r) => r.slug === slug);
}

export function loadEkspedisiDoneSlugs(): RegionSlug[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(EKSPEDISI_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RegionSlug[]) : [];
  } catch {
    return [];
  }
}

export function saveEkspedisiDoneSlug(slug: RegionSlug): RegionSlug[] {
  const current = loadEkspedisiDoneSlugs();
  if (current.includes(slug)) return current;
  const next = [...current, slug];
  try {
    localStorage.setItem(EKSPEDISI_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Abaikan jika storage penuh
  }
  return next;
}
