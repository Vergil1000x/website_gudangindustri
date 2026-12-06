import type { ImageMetadata } from 'astro';
import bangunGudangImg from '../assets/images/layanan-bangun-gudang-rangka-baja.jpg';
import gudangIndustriImg from '../assets/images/berita-21.jpg';
import merobohkanGedungImg from '../assets/images/layanan-merobohkan-gedung-alat-berat.jpg';

export interface ServiceItem {
  slug: 'bangun-gudang' | 'gudang-industri' | 'merobohkan-gedung';
  code: string;
  title: string;
  seoTitle: string;
  description: string;
  summary: string;
  detailParagraph: string;
  scopeTitle: string;
  scopeItems: string[];
  ctaPrompt: string;
  waText: string;
  image: ImageMetadata;
  icon: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'bangun-gudang',
    code: '01 · Penyimpanan Usaha',
    title: 'Bangun Gudang',
    seoTitle: 'Bangun Gudang - Gudang Industri',
    description:
      'Gudang Industri melayani jasa bangun gudang untuk kebutuhan penyimpanan barang dan aktivitas usaha. Pekerjaan dimulai dari pembahasan kebutuhan ruang, fungsi...',
    summary: 'Pembangunan gudang untuk penyimpanan barang dan aktivitas usaha.',
    detailParagraph:
      'Gudang Industri melayani jasa bangun gudang untuk kebutuhan penyimpanan barang dan aktivitas usaha. Pekerjaan dimulai dari pembahasan kebutuhan ruang, fungsi bangunan, dan kondisi lokasi, lalu dilanjutkan ke perencanaan dan pengerjaan konstruksi.',
    scopeTitle: 'Lingkup Pekerjaan',
    scopeItems: [
      'Konsultasi kebutuhan ruang dan fungsi gudang',
      'Perencanaan tata letak dan ukuran bangunan',
      'Pekerjaan struktur rangka, atap, dan dinding gudang',
      'Penyesuaian akses keluar-masuk barang dan kendaraan',
      'Pengerjaan bangunan sesuai kesepakatan',
    ],
    ctaPrompt:
      'Sampaikan jenis bangunan, perkiraan ukuran, dan lokasi proyek untuk pembahasan lebih lanjut.',
    waText: 'Halo%20Gudang%20Industri%2C%20saya%20ingin%20konsultasi%20layanan%20Bangun%20Gudang.',
    image: bangunGudangImg,
    icon: 'construction',
  },
  {
    slug: 'gudang-industri',
    code: '02 · Bentang Lebar',
    title: 'Gudang Industri',
    seoTitle: 'Gudang Industri – Gudang Industri',
    description:
      'Gudang industri membutuhkan bangunan yang lapang, kuat, dan mendukung alur kerja operasional. Gudang Industri membantu pembangunan gudang untuk kegiatan produksi,...',
    summary: 'Gudang bentang lebar untuk operasional dan penyimpanan industri.',
    detailParagraph:
      'Gudang industri membutuhkan bangunan yang lapang, kuat, dan mendukung alur kerja operasional. Gudang Industri membantu pembangunan gudang untuk kegiatan produksi, penyimpanan bahan baku, maupun barang jadi dalam skala besar.',
    scopeTitle: 'Lingkup Pekerjaan',
    scopeItems: [
      'Gudang untuk penyimpanan bahan baku dan barang jadi',
      'Bangunan bentang lebar dengan struktur fungsional',
      'Area penyimpanan berskala besar',
      'Penataan ruang sesuai alur operasional industri',
      'Pembahasan kebutuhan proyek sesuai lokasi pekerjaan',
    ],
    ctaPrompt:
      'Sampaikan jenis bangunan, perkiraan ukuran, dan lokasi proyek untuk pembahasan lebih lanjut.',
    waText: 'Halo%20Gudang%20Industri%2C%20saya%20ingin%20konsultasi%20layanan%20Gudang%20Industri.',
    image: gudangIndustriImg,
    icon: 'factory',
  },
  {
    slug: 'merobohkan-gedung',
    code: '03 · Penyiapan Lahan',
    title: 'Merobohkan Gedung',
    seoTitle: 'Merobohkan Gedung  Gudang Industri',
    description:
      'Gudang Industri melayani jasa merobohkan gedung untuk bangunan lama yang akan diganti dengan bangunan baru atau lahannya akan dimanfaatkan kembali....',
    summary: 'Pembongkaran bangunan lama hingga lahan siap dimanfaatkan kembali.',
    detailParagraph:
      'Gudang Industri melayani jasa merobohkan gedung untuk bangunan lama yang akan diganti dengan bangunan baru atau lahannya akan dimanfaatkan kembali. Pekerjaan dilakukan bertahap, dimulai dari peninjauan kondisi bangunan dan lokasi, lalu dilanjutkan dengan pembongkaran dan pembersihan area.',
    scopeTitle: 'Lingkup Pekerjaan',
    scopeItems: [
      'Peninjauan kondisi bangunan dan akses lokasi',
      'Perencanaan urutan pembongkaran',
      'Pembongkaran atap, dinding, dan struktur bangunan',
      'Pemilahan dan pengangkutan puing',
      'Perataan dan pembersihan lahan setelah pembongkaran',
    ],
    ctaPrompt:
      'Sampaikan jenis bangunan, perkiraan luas, dan lokasi gedung yang akan dirobohkan untuk pembahasan lebih lanjut.',
    waText: 'Halo%20Gudang%20Industri%2C%20saya%20ingin%20konsultasi%20layanan%20Merobohkan%20Gedung.',
    image: merobohkanGedungImg,
    icon: 'domain_disabled',
  },
];
