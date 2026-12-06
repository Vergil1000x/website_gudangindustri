export const SITE = {
  name: 'Gudang Industri',
  tagline: 'Solusi Bangun Gudang, Gudang Industri, dan Merobohkan Gedung',
  areaBadge: 'Ungaran · Semarang',
  addressShort: 'Jln. Gatot Subroto 46 Ungaran, Semarang',
  addressFull: 'Jln. Gatot Subroto 46, Ungaran, Semarang, Jawa Tengah 50517',
  phoneDisplay: '0878 4534 5795',
  phoneHref: 'tel:087845345795',
  whatsappNumber: '6287845345795',
  whatsappDefaultUrl:
    'https://api.whatsapp.com/send?phone=6287845345795&text=Halo%20Gudang%20Industri%2C%20saya%20ingin%20bertanya.',
  whatsappDirectUrl: 'https://wa.me/6287845345795',
  email: 'dogychily@gmail.com',
  copyright: 'Copyright © 2026 Gudang Industri. All Rights Reserved.',
} as const;

export const NAV_ITEMS = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang Kami', href: '/tentang-kami/' },
  {
    label: 'Layanan',
    href: '/layanan/',
    children: [
      { label: 'Bangun Gudang', href: '/layanan/bangun-gudang/' },
      { label: 'Gudang Industri', href: '/layanan/gudang-industri/' },
      { label: 'Merobohkan Gedung', href: '/layanan/merobohkan-gedung/' },
    ],
  },
  { label: 'Galeri', href: '/galeri/' },
  { label: 'Berita', href: '/berita/' },
  { label: 'Hubungi Kami', href: '/hubungi-kami/' },
] as const;

export const SOCIAL_LINKS = [
  { label: 'Facebook', short: 'FB', href: 'https://www.facebook.com/' },
  { label: 'Instagram', short: 'IG', href: 'https://www.instagram.com/' },
  { label: 'X', short: 'X', href: 'https://x.com/' },
  { label: 'YouTube', short: 'YT', href: 'https://www.youtube.com/' },
  { label: 'TikTok', short: 'TT', href: 'https://www.tiktok.com/' },
] as const;
