import type { ImageMetadata } from 'astro';
import photo01 from '../assets/images/photo-01.jpg';
import pemasanganRangka from '../assets/images/pemasangan-rangka-baja-gudang-di-lokasi.jpg';
import galeriStruktur from '../assets/images/galeri-struktur-baja.jpg';
import galeriRangka from '../assets/images/galeri-rangka-gudang.jpg';
import galeri4 from '../assets/images/galeri-4.jpg';
import proyekRangka from '../assets/images/proyek-rangka-baja-gudang.jpg';
import galeri6 from '../assets/images/galeri-6.jpg';
import berita22 from '../assets/images/berita-22.jpg';
import berita21 from '../assets/images/berita-21.jpg';
import berita20 from '../assets/images/berita-20.jpg';
import berita19 from '../assets/images/berita-19.jpg';
import puingLama from '../assets/images/puing-pembongkaran-bangunan-lama.jpg';
import ekskavator from '../assets/images/pembongkaran-gedung-dengan-ekskavator.jpg';

export interface GalleryItem {
  image: ImageMetadata;
  alt: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    image: photo01,
    alt: 'Dokumentasi proyek Gudang Industri',
    caption: 'Dokumentasi proyek pembangunan gudang',
  },
  {
    image: pemasanganRangka,
    alt: 'Pemasangan rangka baja gudang di lokasi',
    caption: 'Pemasangan rangka baja gudang di lokasi',
  },
  {
    image: galeriStruktur,
    alt: 'Struktur baja bangunan gudang',
    caption: 'Struktur baja bangunan gudang',
  },
  {
    image: galeriRangka,
    alt: 'Rangka gudang industri',
    caption: 'Rangka gudang industri',
  },
  {
    image: galeri4,
    alt: 'Pekerjaan konstruksi gudang',
    caption: 'Pekerjaan konstruksi gudang',
  },
  {
    image: proyekRangka,
    alt: 'Proyek rangka baja gudang',
    caption: 'Proyek rangka baja gudang',
  },
  {
    image: galeri6,
    alt: 'Dokumentasi struktur bangunan gudang',
    caption: 'Dokumentasi struktur bangunan gudang',
  },
  {
    image: berita22,
    alt: 'Perencanaan dan pembangunan gudang industri',
    caption: 'Perencanaan dan pembangunan gudang industri',
  },
  {
    image: berita21,
    alt: 'Gudang industri untuk ruang penyimpanan berskala besar',
    caption: 'Gudang industri untuk ruang penyimpanan berskala besar',
  },
  {
    image: berita20,
    alt: 'Proses bangun gudang dari perencanaan hingga pengerjaan bangunan',
    caption: 'Proses bangun gudang dari perencanaan hingga pengerjaan bangunan',
  },
  {
    image: berita19,
    alt: 'Bangun gudang sesuai kebutuhan ruang dan aktivitas usaha',
    caption: 'Bangun gudang sesuai kebutuhan ruang dan aktivitas usaha',
  },
  {
    image: puingLama,
    alt: 'Merobohkan gedung lama sebelum membangun gudang baru',
    caption: 'Merobohkan gedung lama sebelum membangun gudang baru',
  },
  {
    image: ekskavator,
    alt: 'Jasa merobohkan gedung tahapan pembongkaran bangunan lama',
    caption: 'Jasa merobohkan gedung: tahapan pembongkaran bangunan lama',
  },
];
