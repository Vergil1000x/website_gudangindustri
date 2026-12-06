import type { ImageMetadata } from 'astro';
import articleImg0 from '../assets/images/puing-pembongkaran-bangunan-lama.jpg';
import articleImg1 from '../assets/images/pembongkaran-gedung-dengan-ekskavator.jpg';
import articleImg2 from '../assets/images/berita-22.jpg';
import articleImg3 from '../assets/images/berita-21.jpg';
import articleImg4 from '../assets/images/berita-20.jpg';
import articleImg5 from '../assets/images/berita-19.jpg';

export interface ArticleSection {
  heading: string | null;
  paragraphs: string[];
}

export interface ArticleItem {
  category: 'bangun-gudang' | 'gudang-industri' | 'merobohkan-gedung';
  categoryLabel: string;
  slug: string;
  path: string;
  title: string;
  seoTitle: string;
  description: string;
  publishedAt: string;
  image: ImageMetadata;
  excerpt: string;
  sections: ArticleSection[];
}

export const ARTICLES: ArticleItem[] = [
  {
    category: 'merobohkan-gedung',
    categoryLabel: 'Merobohkan Gedung',
    slug: 'merobohkan-gedung-lama-sebelum-membangun-gudang',
    path: '/merobohkan-gedung/merobohkan-gedung-lama-sebelum-membangun-gudang/',
    title: "Merobohkan Gedung Lama sebelum Membangun Gudang Baru",
    seoTitle: "Merobohkan Gedung Lama sebelum Membangun Gudang Baru – Gudang Industri",
    description: "Lahan Lama untuk Bangunan Baru Banyak pemilik usaha ingin membangun gudang di lahan yang masih berdiri bangunan lama. Agar pembangunan...",
    publishedAt: 'Rabu, 4 November 2026',
    image: articleImg0,
    excerpt: "Banyak pemilik usaha ingin membangun gudang di lahan yang masih berdiri bangunan lama. Agar pembangunan dapat dimulai, bangunan tersebut perlu dirobohkan dan lahannya dibersihkan terlebih dahulu.",
    sections: [
      {
            "heading": "Lahan Lama untuk Bangunan Baru",
            "paragraphs": [
                  "Banyak pemilik usaha ingin membangun gudang di lahan yang masih berdiri bangunan lama. Agar pembangunan dapat dimulai, bangunan tersebut perlu dirobohkan dan lahannya dibersihkan terlebih dahulu.",
                  "Gudang Industri menangani pekerjaan merobohkan gedung sekaligus pembangunan gudang, sehingga kebutuhan dari pembongkaran hingga bangunan baru dapat dibahas dalam satu alur."
            ]
      },
      {
            "heading": "Hal yang Perlu Diperhatikan",
            "paragraphs": [
                  "Kondisi dan jenis struktur bangunan lama.",
                  "Akses alat dan kendaraan pengangkut puing ke lokasi.",
                  "Bangunan dan lingkungan di sekitar lokasi.",
                  "Rencana penggunaan lahan setelah pembongkaran."
            ]
      },
      {
            "heading": "Dari Pembongkaran ke Pembangunan",
            "paragraphs": [
                  "Setelah gedung lama dirobohkan dan lahan diratakan, perencanaan gudang baru dapat dilanjutkan sesuai ukuran, fungsi, dan kebutuhan usaha. Hubungi Gudang Industri untuk membahas rencana proyek Anda."
            ]
      }
],
  },
  {
    category: 'merobohkan-gedung',
    categoryLabel: 'Merobohkan Gedung',
    slug: 'jasa-merobohkan-gedung-tahapan-pembongkaran',
    path: '/merobohkan-gedung/jasa-merobohkan-gedung-tahapan-pembongkaran/',
    title: "Jasa Merobohkan Gedung: Tahapan Pembongkaran Bangunan Lama",
    seoTitle: "Jasa Merobohkan Gedung: Tahapan Pembongkaran Bangunan Lama – Gudang Industri",
    description: "Merobohkan Gedung Perlu Perencanaan Bangunan lama yang sudah tidak terpakai, rusak, atau akan diganti dengan bangunan baru perlu dirobohkan lebih...",
    publishedAt: 'Rabu, 4 November 2026',
    image: articleImg1,
    excerpt: "Bangunan lama yang sudah tidak terpakai, rusak, atau akan diganti dengan bangunan baru perlu dirobohkan lebih dulu sebelum lahan dimanfaatkan kembali. Pekerjaan ini tidak cukup dilakukan dengan membongkar begitu saja. Urutan pembongkaran, kondisi struktur, dan keadaan sekitar lokasi perlu diperhatikan agar pekerjaan berjalan tertib.",
    sections: [
      {
            "heading": "Merobohkan Gedung Perlu Perencanaan",
            "paragraphs": [
                  "Bangunan lama yang sudah tidak terpakai, rusak, atau akan diganti dengan bangunan baru perlu dirobohkan lebih dulu sebelum lahan dimanfaatkan kembali. Pekerjaan ini tidak cukup dilakukan dengan membongkar begitu saja. Urutan pembongkaran, kondisi struktur, dan keadaan sekitar lokasi perlu diperhatikan agar pekerjaan berjalan tertib.",
                  "Gudang Industri melayani jasa merobohkan gedung sebagai bagian dari layanan bangunan, selain bangun gudang dan gudang industri."
            ]
      },
      {
            "heading": "Tahapan Pembongkaran",
            "paragraphs": [
                  "Pekerjaan diawali dengan peninjauan bangunan dan lokasi: jenis struktur, jumlah lantai, akses kendaraan, serta bangunan di sekitarnya. Dari hasil peninjauan, urutan pembongkaran disusun, misalnya mulai dari atap, dinding, lalu struktur utama.",
                  "Selama pembongkaran, puing dipilah sesuai jenisnya lalu diangkut keluar lokasi. Setelah bangunan selesai dirobohkan, lahan diratakan dan dibersihkan sehingga siap untuk tahap berikutnya."
            ]
      },
      {
            "heading": "Konsultasikan Kebutuhan Anda",
            "paragraphs": [
                  "Sampaikan jenis bangunan, perkiraan luas, dan lokasi gedung yang akan dirobohkan kepada Gudang Industri untuk pembahasan lebih lanjut."
            ]
      }
],
  },
  {
    category: 'gudang-industri',
    categoryLabel: 'Gudang Industri',
    slug: 'proses-perencanaan-pembangunan-gudang-industri',
    path: '/gudang-industri/proses-perencanaan-pembangunan-gudang-industri/',
    title: "Proses Perencanaan dan Pembangunan Gudang Industri",
    seoTitle: "Proses Perencanaan dan Pembangunan Gudang Industri – Gudang Industri",
    description: "Perencanaan fungsi ruang, penyusunan struktur, dan penataan area menjadi dasar pembangunan gudang industri yang mendukung kebutuhan penyimpanan.",
    publishedAt: 'Rabu, 4 November 2026',
    image: articleImg2,
    excerpt: "Pembangunan gudang industri perlu dimulai dari pemahaman terhadap kebutuhan ruang. Gudang Industri menyediakan layanan penyediaan dan pembangunan ruang gudang untuk kebutuhan industri, termasuk ruang penyimpanan berskala besar dan penataan area sesuai kebutuhan.",
    sections: [
      {
            "heading": "Perencanaan Gudang Industri",
            "paragraphs": [
                  "Pembangunan gudang industri perlu dimulai dari pemahaman terhadap kebutuhan ruang. Gudang Industri menyediakan layanan penyediaan dan pembangunan ruang gudang untuk kebutuhan industri, termasuk ruang penyimpanan berskala besar dan penataan area sesuai kebutuhan.",
                  "Perencanaan membantu menentukan fungsi bangunan sebelum pembangunan dilakukan. Ruang penyimpanan, struktur bangunan, serta susunan area perlu dipertimbangkan sebagai satu kesatuan. Dengan demikian, bangunan yang dihasilkan dapat mendukung penggunaan ruang secara fungsional."
            ]
      },
      {
            "heading": "Menentukan Fungsi Ruang",
            "paragraphs": [
                  "Langkah awal pembangunan gudang adalah menentukan fungsi ruang yang akan digunakan. Area penyimpanan perlu memiliki susunan yang mendukung kebutuhan industri. Penataan dapat diarahkan berdasarkan penggunaan setiap bagian bangunan agar ruang tidak terbagi tanpa tujuan.",
                  "Gudang berskala besar membutuhkan pembagian area yang jelas. Setiap area dapat direncanakan sesuai kebutuhan penyimpanan dan aktivitas yang berlangsung di dalam gudang. Perencanaan fungsi ruang menjadi dasar untuk menyusun bangunan yang lebih terarah."
            ]
      },
      {
            "heading": "Menyusun Struktur Bangunan",
            "paragraphs": [
                  "Struktur bangunan fungsional menjadi bagian penting dalam pembangunan gudang. Struktur perlu mendukung bentuk dan penggunaan ruang yang sudah direncanakan. Hubungan antara struktur dan tata letak membantu membentuk bangunan yang dapat digunakan sesuai kebutuhan penyimpanan industri.",
                  "Penyediaan gudang tidak berhenti pada pembangunan ruang tertutup. Susunan bangunan perlu memperhatikan pemanfaatan area secara keseluruhan. Ruang yang direncanakan dengan baik dapat membantu kegiatan penyimpanan berlangsung dalam susunan area yang lebih teratur."
            ]
      },
      {
            "heading": "Menata Area Penyimpanan",
            "paragraphs": [
                  "Penataan area menjadi bagian dari proses pembangunan gudang industri. Area penyimpanan berskala besar perlu disusun agar pemanfaatan ruang memiliki arah yang jelas. Penataan sesuai kebutuhan membantu menghubungkan fungsi bangunan dengan aktivitas penyimpanan.",
                  "Gudang Industri mengutamakan penyediaan ruang gudang dengan struktur fungsional dan penataan yang menyesuaikan kebutuhan. Layanan ini sesuai bagi kebutuhan pembangunan ruang penyimpanan industri di Semarang dan sekitarnya.",
                  "Gudang Industri beralamat di Jln. Gatot Subroto 46, Ungaran, Semarang, Jawa Tengah 50517. Setiap pembangunan gudang perlu diawali dengan pemahaman kebutuhan ruang, dilanjutkan penyusunan struktur, lalu penataan area agar bangunan mendukung penggunaan industri."
            ]
      }
],
  },
  {
    category: 'gudang-industri',
    categoryLabel: 'Gudang Industri',
    slug: 'gudang-industri-ruang-penyimpanan-berskala-besar',
    path: '/gudang-industri/gudang-industri-ruang-penyimpanan-berskala-besar/',
    title: "Gudang Industri untuk Ruang Penyimpanan Berskala Besar",
    seoTitle: "Gudang Industri untuk Ruang Penyimpanan Berskala Besar – Gudang Industri",
    description: "Gudang Industri menyediakan dan membangun ruang penyimpanan industri berskala besar dengan struktur fungsional serta penataan ruang sesuai kebutuhan.",
    publishedAt: 'Rabu, 4 November 2026',
    image: articleImg3,
    excerpt: "Gudang Industri menyediakan layanan penyediaan dan pembangunan ruang gudang untuk kebutuhan industri. Layanan ini berfokus pada ruang penyimpanan industri, struktur bangunan fungsional, area penyimpanan berskala besar, serta penataan ruang sesuai kebutuhan.",
    sections: [
      {
            "heading": "Gudang Industri untuk Kebutuhan Penyimpanan",
            "paragraphs": [
                  "Gudang Industri menyediakan layanan penyediaan dan pembangunan ruang gudang untuk kebutuhan industri. Layanan ini berfokus pada ruang penyimpanan industri, struktur bangunan fungsional, area penyimpanan berskala besar, serta penataan ruang sesuai kebutuhan.",
                  "Gudang berperan penting dalam mendukung aktivitas penyimpanan. Ruang yang tertata membantu penempatan barang, pengaturan area, dan pemanfaatan bangunan secara lebih terarah. Karena itu, pembangunan gudang perlu memperhatikan fungsi ruang sejak tahap awal."
            ]
      },
      {
            "heading": "Ruang Penyimpanan Industri",
            "paragraphs": [
                  "Ruang penyimpanan industri membutuhkan penataan yang selaras dengan kebutuhan penggunaan. Area dapat disusun berdasarkan aktivitas penyimpanan, pergerakan barang, dan kebutuhan ruang kerja yang berkaitan dengan operasional gudang. Penataan tersebut menjadi bagian dari perencanaan bangunan agar ruang tersedia dapat digunakan secara fungsional.",
                  "Gudang Industri membantu menyediakan ruang yang mendukung kebutuhan penyimpanan berskala besar. Struktur bangunan dan pembagian area menjadi unsur penting dalam membentuk gudang yang sesuai dengan tujuan penggunaannya. Setiap bagian ruang perlu dipertimbangkan berdasarkan fungsi yang akan dijalankan."
            ]
      },
      {
            "heading": "Struktur Bangunan Fungsional",
            "paragraphs": [
                  "Bangunan gudang perlu memiliki susunan ruang yang jelas. Struktur dan tata letak harus mendukung penggunaan area penyimpanan, sehingga kegiatan di dalam gudang dapat berjalan dengan pengaturan yang lebih terarah. Perencanaan ruang juga membantu menghindari pemakaian area yang tidak sesuai fungsi.",
                  "Pembangunan gudang bukan hanya tentang menyediakan bangunan berukuran besar. Gudang juga perlu disusun berdasarkan kebutuhan ruang, pola penempatan, dan fungsi setiap area. Pendekatan ini membantu menghasilkan ruang penyimpanan yang lebih relevan dengan kebutuhan industri."
            ]
      },
      {
            "heading": "Penataan Ruang Sesuai Kebutuhan",
            "paragraphs": [
                  "Setiap kebutuhan penyimpanan dapat memerlukan penataan ruang yang berbeda. Oleh sebab itu, kebutuhan penggunaan menjadi dasar dalam menentukan susunan area gudang. Penataan yang sesuai membantu mengarahkan pemanfaatan ruang dan menjaga area tetap terorganisasi.",
                  "Gudang Industri beralamat di Jln. Gatot Subroto 46, Ungaran, Semarang, Jawa Tengah 50517. Layanan pembangunan gudang ditujukan bagi kebutuhan penyediaan ruang penyimpanan industri dengan struktur fungsional dan area berskala besar."
            ]
      }
],
  },
  {
    category: 'bangun-gudang',
    categoryLabel: 'Bangun Gudang',
    slug: 'proses-bangun-gudang-dari-perencanaan-hingga-pengerjaan-bangunan',
    path: '/bangun-gudang/proses-bangun-gudang-dari-perencanaan-hingga-pengerjaan-bangunan/',
    title: "Proses Bangun Gudang dari Perencanaan hingga Pengerjaan Bangunan",
    seoTitle: "Proses Bangun Gudang dari Perencanaan hingga Pengerjaan Bangunan – Gudang Industri",
    description: "Pelajari tahapan bangun gudang, mulai dari perencanaan kebutuhan ruang, penentuan fungsi, pembangunan struktur, hingga pengerjaan.",
    publishedAt: 'Rabu, 4 November 2026',
    image: articleImg4,
    excerpt: "Bangun gudang membutuhkan proses yang terarah agar pembangunan sesuai dengan kebutuhan penyimpanan dan aktivitas usaha. Gudang Industri menyediakan layanan bangun gudang dengan cakupan perencanaan kebutuhan ruang, pembangunan struktur gudang, penyesuaian fungsi bangunan, serta pengerjaan bangunan sesuai kebutuhan.",
    sections: [
      {
            "heading": "Bangun Gudang dengan Tahapan yang Terarah",
            "paragraphs": [
                  "Bangun gudang membutuhkan proses yang terarah agar pembangunan sesuai dengan kebutuhan penyimpanan dan aktivitas usaha. Gudang Industri menyediakan layanan bangun gudang dengan cakupan perencanaan kebutuhan ruang, pembangunan struktur gudang, penyesuaian fungsi bangunan, serta pengerjaan bangunan sesuai kebutuhan."
            ]
      },
      {
            "heading": "Memahami Kebutuhan Gudang",
            "paragraphs": [
                  "Proses dimulai dengan memahami kebutuhan gudang. Kebutuhan ini berkaitan dengan fungsi bangunan, ruang penyimpanan, serta aktivitas usaha yang akan dilakukan. Pemahaman tersebut membantu menentukan arah pembangunan sejak awal.",
                  "Gudang bukan sekadar ruang untuk menempatkan barang. Bangunan perlu memiliki fungsi yang sesuai dengan kegiatan usaha. Karena itu, kebutuhan ruang perlu dibahas sebagai dasar pengerjaan bangunan. Rencana yang sesuai membantu menyatukan kebutuhan penyimpanan dengan aktivitas yang berlangsung di dalam gudang."
            ]
      },
      {
            "heading": "Menentukan Ruang dan Fungsi Bangunan",
            "paragraphs": [
                  "Setelah kebutuhan dipahami, ruang gudang disusun berdasarkan fungsi yang diperlukan. Penyesuaian fungsi bangunan membantu mengarahkan setiap bagian bangunan agar mendukung penggunaan utama. Ruang yang disiapkan untuk penyimpanan perlu terhubung dengan kebutuhan aktivitas usaha.",
                  "Penataan fungsi juga membantu menjaga fokus pembangunan. Pekerjaan diarahkan pada bagian bangunan yang diperlukan, bukan pada penambahan ruang yang tidak berkaitan dengan kebutuhan usaha. Dengan demikian, proses bangun gudang memiliki dasar yang jelas sejak tahap perencanaan."
            ]
      },
      {
            "heading": "Membangun Struktur Gudang",
            "paragraphs": [
                  "Pembangunan struktur menjadi tahap utama dalam pengerjaan gudang. Struktur dibangun berdasarkan kebutuhan bangunan dan fungsi ruang yang telah ditentukan. Hubungan antara perencanaan ruang dan struktur perlu dijaga agar hasil pengerjaan mendukung penggunaan gudang.",
                  "Setiap bagian pekerjaan perlu mengikuti kebutuhan bangunan yang telah disepakati. Pembangunan struktur, penyesuaian fungsi, dan pengerjaan bangunan berjalan sebagai rangkaian yang saling berkaitan. Proses ini membantu mengarahkan bangun gudang pada tujuan utamanya, yaitu mendukung kebutuhan penyimpanan dan aktivitas usaha."
            ]
      },
      {
            "heading": "Pengerjaan Sesuai Kebutuhan",
            "paragraphs": [
                  "Gudang Industri mengerjakan bangun gudang dengan menyesuaikan kebutuhan klien. Pendekatan ini membuat perencanaan ruang, struktur, dan fungsi bangunan memiliki hubungan yang jelas. Hasil pengerjaan ditujukan untuk mendukung kegiatan usaha melalui bangunan gudang yang sesuai kebutuhan.",
                  "Gudang Industri beralamat di Jln. Gatot Subroto 46, Ungaran, Semarang, Jawa Tengah. Layanan bangun gudang menjadi pilihan bagi usaha yang membutuhkan pembangunan ruang penyimpanan dan pendukung aktivitas usaha."
            ]
      }
],
  },
  {
    category: 'bangun-gudang',
    categoryLabel: 'Bangun Gudang',
    slug: 'bangun-gudang-sesuai-kebutuhan-ruang-dan-aktivitas-usaha',
    path: '/bangun-gudang/bangun-gudang-sesuai-kebutuhan-ruang-dan-aktivitas-usaha/',
    title: "Bangun Gudang Sesuai Kebutuhan Ruang dan Aktivitas Usaha",
    seoTitle: "Bangun Gudang Sesuai Kebutuhan Ruang dan Aktivitas Usaha – Gudang Industri",
    description: "Gudang Industri melayani pembangunan gudang berdasarkan kebutuhan ruang, struktur, fungsi bangunan, dan aktivitas usaha.",
    publishedAt: 'Rabu, 4 November 2026',
    image: articleImg5,
    excerpt: "Bangun gudang menjadi langkah penting bagi usaha yang membutuhkan ruang penyimpanan dan area pendukung aktivitas operasional. Gudang tidak hanya berupa bangunan tertutup, tetapi ruang yang perlu disesuaikan dengan kebutuhan usaha. Gudang Industri melayani pembangunan gudang dengan perhatian pada perencanaan kebutuhan ruang, pembangunan struktur, penyesuaian fungsi bangunan, serta pengerjaan sesuai kebutuhan.",
    sections: [
      {
            "heading": "Bangun Gudang untuk Mendukung Kegiatan Usaha",
            "paragraphs": [
                  "Bangun gudang menjadi langkah penting bagi usaha yang membutuhkan ruang penyimpanan dan area pendukung aktivitas operasional. Gudang tidak hanya berupa bangunan tertutup, tetapi ruang yang perlu disesuaikan dengan kebutuhan usaha. Gudang Industri melayani pembangunan gudang dengan perhatian pada perencanaan kebutuhan ruang, pembangunan struktur, penyesuaian fungsi bangunan, serta pengerjaan sesuai kebutuhan."
            ]
      },
      {
            "heading": "Perencanaan Kebutuhan Ruang Gudang",
            "paragraphs": [
                  "Perencanaan menjadi tahap awal sebelum pembangunan gudang dimulai. Kebutuhan ruang perlu dipahami agar bangunan dapat mendukung aktivitas usaha. Penentuan ruang berkaitan dengan fungsi gudang, kegiatan penyimpanan, dan alur pekerjaan di dalam bangunan. Ruang yang direncanakan sesuai kebutuhan membantu pemilik usaha mengarahkan pembangunan pada fungsi utama gudang.",
                  "Rancangan kebutuhan ruang juga menjadi dasar untuk menentukan bagian bangunan yang harus dikerjakan. Setiap ruang dapat disusun berdasarkan fungsi yang dibutuhkan. Dengan perencanaan tersebut, pembangunan tidak berhenti pada pembuatan ruang kosong, tetapi diarahkan agar bangunan memiliki fungsi yang sesuai kebutuhan usaha."
            ]
      },
      {
            "heading": "Pembangunan Struktur Gudang",
            "paragraphs": [
                  "Setelah kebutuhan ruang dipahami, pembangunan berlanjut pada struktur gudang. Struktur menjadi bagian penting karena mendukung bentuk dan fungsi bangunan. Pengerjaan struktur dilakukan sebagai bagian dari proses bangun gudang, dengan menyesuaikan kebutuhan bangunan yang telah direncanakan.",
                  "Pembangunan struktur perlu berjalan searah dengan fungsi gudang. Struktur, ruang, dan kebutuhan aktivitas usaha harus dipertimbangkan sebagai satu kesatuan. Pendekatan ini membantu menjaga agar pengerjaan bangunan tetap fokus pada kebutuhan penggunaan gudang."
            ]
      },
      {
            "heading": "Penyesuaian Fungsi Bangunan",
            "paragraphs": [
                  "Gudang dapat memiliki kebutuhan fungsi yang berbeda sesuai aktivitas usaha. Karena itu, penyesuaian fungsi bangunan menjadi bagian dari layanan bangun gudang Gudang Industri. Penyesuaian dilakukan berdasarkan kebutuhan ruang dan aktivitas yang akan berlangsung di dalam bangunan.",
                  "Gudang Industri mengerjakan pembangunan gudang dengan mengacu pada kebutuhan klien. Setiap tahap diarahkan untuk menghasilkan bangunan yang mendukung penyimpanan dan aktivitas usaha. Layanan ini tersedia dari Gudang Industri di Jln. Gatot Subroto 46, Ungaran, Semarang, Jawa Tengah."
            ]
      }
],
  }
];
