import json
from pathlib import Path
from bs4 import BeautifulSoup

ASTRO_DIR = Path(__file__).resolve().parent
STRUCTURED_DIR = ASTRO_DIR.parent / "exports" / "structured"


def write_file(rel_path: str, content: str) -> None:
    target = ASTRO_DIR / rel_path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(content.lstrip("\n"), encoding="utf-8")
    print(f"[CREATED] {rel_path}")


def load_json(rel_json: str) -> dict:
    return json.loads((STRUCTURED_DIR / rel_json).read_text(encoding="utf-8"))


def main() -> None:
    # 1. astro.config.mjs
    write_file(
        "astro.config.mjs",
        """
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://gudang-industri.com',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
""",
    )

    # 2. src/styles/global.css
    write_file(
        "src/styles/global.css",
        """
@import "tailwindcss";

@theme {
  --color-brand-blue: #0A598A;
  --color-brand-blue-dark: #003353;
  --color-brand-blue-tint: #E8F2FF;

  --color-surface-white: #FFFFFF;
  --color-warm-stone: #F6F0E8;
  --color-warm-stone-border: #E8E2DA;
  --color-warm-gray-muted: #615E58;
  --color-outline-light: #CBC6BF;

  --color-ink-charcoal: #1D1B17;
  --color-ink-black: #000000;
  --color-dark-surface: #111111;
  --color-dark-card: #1D1B17;
  --color-dark-outline: #494641;
  --color-dark-muted: #CBC6BF;
  --color-dark-accent: #75B0E6;

  --font-display: "Poppins", sans-serif;
  --font-headline: "Poppins", sans-serif;
  --font-title: "Poppins", sans-serif;
  --font-label: "Poppins", sans-serif;
  --font-body: "PT Sans", sans-serif;
}

@layer base {
  html {
    scroll-behavior: smooth;
  }

  body {
    background-color: var(--color-surface-white);
    color: var(--color-ink-charcoal);
    font-family: var(--font-body);
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-headline);
  }
}

.material-symbols-outlined {
  display: inline-block;
  width: 1em;
  height: 1em;
  line-height: 1 !important;
  box-sizing: content-box;
  overflow: hidden;
  white-space: nowrap;
  direction: ltr;
  vertical-align: middle;
  font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
}
""",
    )

    # 3. src/data/site.ts
    write_file(
        "src/data/site.ts",
        """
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
""",
    )

    # 4. src/layouts/BaseLayout.astro
    write_file(
        "src/layouts/BaseLayout.astro",
        """
---
import '../styles/global.css';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
import { SITE } from '../data/site';

interface Props {
  title: string;
  description: string;
  canonicalPath?: string;
}

const { title, description, canonicalPath = '/' } = Astro.props;
const canonicalUrl = new URL(canonicalPath, Astro.site ?? 'https://gudang-industri.com').toString();

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: SITE.name,
  description: SITE.tagline,
  telephone: '+6287845345795',
  email: SITE.email,
  url: canonicalUrl,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jln. Gatot Subroto 46',
    addressLocality: 'Ungaran',
    addressRegion: 'Jawa Tengah',
    postalCode: '50517',
    addressCountry: 'ID',
  },
};
---

<!doctype html>
<html lang="id" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonicalUrl} />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=PT+Sans:wght@400;700&display=swap"
      rel="stylesheet"
    />
    <link
      href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
      rel="stylesheet"
    />

    <script type="application/ld+json" set:html={JSON.stringify(jsonLd)} />
  </head>
  <body class="bg-surface-white text-ink-charcoal antialiased selection:bg-brand-blue selection:text-white">
    <div class="min-h-screen flex flex-col">
      <Header currentPath={canonicalPath} />
      <main class="flex-1">
        <slot />
      </main>
      <Footer />
    </div>
  </body>
</html>
""",
    )

    # 5. src/components/Header.astro
    write_file(
        "src/components/Header.astro",
        """
---
import { Image } from 'astro:assets';
import logoImg from '../assets/images/logo.png';
import { NAV_ITEMS, SITE } from '../data/site';

interface Props {
  currentPath: string;
}

const { currentPath } = Astro.props;

const isActive = (href: string) => {
  if (href === '/') return currentPath === '/';
  return currentPath.startsWith(href);
};
---

<div class="bg-warm-stone border-b border-outline-light">
  <div class="max-w-7xl mx-auto px-6 lg:px-12 py-2 flex flex-wrap items-center justify-between gap-4 text-xs text-warm-gray-muted">
    <div class="flex flex-wrap items-center gap-6">
      <div class="flex items-center gap-1.5">
        <span class="material-symbols-outlined text-base text-brand-blue" aria-hidden="true">location_on</span>
        <span>{SITE.addressShort}</span>
      </div>
      <a href={SITE.phoneHref} class="flex items-center gap-1.5 hover:text-brand-blue transition-colors">
        <span class="material-symbols-outlined text-base text-brand-blue" aria-hidden="true">call</span>
        <span class="tabular-nums">{SITE.phoneDisplay}</span>
      </a>
    </div>
    <a href={`mailto:${SITE.email}`} class="flex items-center gap-1.5 hover:text-brand-blue transition-colors">
      <span class="material-symbols-outlined text-base text-brand-blue" aria-hidden="true">mail</span>
      <span>{SITE.email}</span>
    </a>
  </div>
</div>

<header class="sticky top-0 z-40 bg-surface-white border-b border-outline-light">
  <div class="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-6">
    <a href="/" class="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue">
      <Image
        src={logoImg}
        alt={SITE.name}
        width={44}
        height={44}
        class="h-11 w-auto object-contain"
      />
      <div class="flex flex-col">
        <span class="font-semibold text-lg leading-tight text-ink-charcoal tracking-tight">{SITE.name}</span>
        <span class="text-[11px] font-medium text-warm-gray-muted uppercase tracking-widest">{SITE.areaBadge}</span>
      </div>
    </a>

    <nav aria-label="Navigasi Utama" class="hidden md:flex items-center gap-7">
      {NAV_ITEMS.map((item) =>
        'children' in item ? (
          <div class="relative group">
            <a
              href={item.href}
              class:list={[
                'inline-flex items-center gap-1 text-sm font-medium py-1 transition-colors',
                isActive(item.href) ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-ink-charcoal hover:text-brand-blue',
              ]}
            >
              <span>{item.label}</span>
              <span class="material-symbols-outlined text-base" aria-hidden="true">expand_more</span>
            </a>
            <div class="invisible opacity-0 group-hover:visible group-hover:opacity-100 focus-within:visible focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-1 w-56 z-50">
              <div class="bg-surface-white border border-outline-light py-2">
                {item.children.map((child) => (
                  <a
                    href={child.href}
                    class="block px-4 py-2 text-sm text-ink-charcoal hover:bg-warm-stone hover:text-brand-blue transition-colors"
                  >
                    {child.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <a
            href={item.href}
            class:list={[
              'text-sm font-medium py-1 transition-colors',
              isActive(item.href) ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-ink-charcoal hover:text-brand-blue',
            ]}
          >
            {item.label}
          </a>
        )
      )}
    </nav>

    <button
      id="mobile-menu-btn"
      type="button"
      aria-label="Buka menu navigasi"
      aria-expanded="false"
      aria-controls="mobile-nav"
      class="md:hidden inline-flex items-center justify-center w-11 h-11 border border-outline-light text-ink-charcoal hover:border-brand-blue hover:text-brand-blue transition-colors"
    >
      <span class="material-symbols-outlined text-2xl" aria-hidden="true">menu</span>
    </button>
  </div>

  <div id="mobile-nav" class="hidden md:hidden bg-surface-white border-t border-outline-light px-6 py-6">
    <nav aria-label="Navigasi Mobile" class="flex flex-col gap-4">
      {NAV_ITEMS.map((item) => (
        <div>
          <a
            href={item.href}
            class:list={['text-sm font-medium', isActive(item.href) ? 'text-brand-blue' : 'text-ink-charcoal']}
          >
            {item.label}
          </a>
          {'children' in item && (
            <div class="mt-2 ml-3 pl-3 border-l border-outline-light flex flex-col gap-2">
              {item.children.map((child) => (
                <a href={child.href} class="text-sm text-warm-gray-muted hover:text-brand-blue">
                  {child.label}
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  </div>
</header>

<script is:inline>
  (() => {
    const btn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('mobile-nav');
    if (btn && nav) {
      btn.addEventListener('click', () => {
        const nextHidden = !nav.classList.contains('hidden');
        nav.classList.toggle('hidden');
        btn.setAttribute('aria-expanded', String(!nextHidden));
      });
    }
  })();
</script>
""",
    )

    # 6. src/components/Footer.astro
    write_file(
        "src/components/Footer.astro",
        """
---
import { SITE, SOCIAL_LINKS } from '../data/site';
---

<footer class="bg-dark-surface text-white pt-16 pb-24 border-t border-dark-outline">
  <div class="max-w-7xl mx-auto px-6 lg:px-12">
    <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-dark-outline">
      <div class="md:col-span-5 flex flex-col gap-4">
        <h3 class="text-lg font-medium uppercase tracking-wider text-white">{SITE.name}</h3>
        <p class="text-sm leading-relaxed text-dark-muted max-w-md">
          {SITE.name} bergerak di bidang pembangunan gudang, gudang industri, dan merobohkan gedung.
        </p>
        <div class="flex flex-wrap items-center gap-2 pt-1">
          {SOCIAL_LINKS.map((s) => (
            <a
              href={s.href}
              target="_blank"
              rel="noopener"
              aria-label={s.label}
              class="w-9 h-9 bg-brand-blue text-white flex items-center justify-center rounded-xs text-xs font-medium hover:bg-brand-blue-dark transition-colors"
            >
              {s.short}
            </a>
          ))}
        </div>
      </div>

      <div class="md:col-span-4 flex flex-col gap-4">
        <h3 class="text-lg font-medium uppercase tracking-wider text-white">Kontak</h3>
        <ul class="flex flex-col gap-3 text-sm text-dark-muted">
          <li class="flex items-start gap-2.5">
            <span class="material-symbols-outlined text-lg text-dark-accent shrink-0" aria-hidden="true">location_on</span>
            <span>{SITE.addressFull}</span>
          </li>
          <li class="flex items-center gap-2.5">
            <span class="material-symbols-outlined text-lg text-dark-accent shrink-0" aria-hidden="true">chat</span>
            <a href={SITE.whatsappDirectUrl} target="_blank" rel="noopener" class="hover:text-white transition-colors tabular-nums">
              WhatsApp {SITE.phoneDisplay}
            </a>
          </li>
          <li class="flex items-center gap-2.5">
            <span class="material-symbols-outlined text-lg text-dark-accent shrink-0" aria-hidden="true">mail</span>
            <a href={`mailto:${SITE.email}`} class="hover:text-white transition-colors">
              {SITE.email}
            </a>
          </li>
        </ul>
      </div>

      <div class="md:col-span-3 flex flex-col gap-4">
        <h3 class="text-lg font-medium uppercase tracking-wider text-white">Navigasi</h3>
        <ul class="flex flex-col gap-2 text-sm text-dark-muted">
          <li><a href="/tentang-kami/" class="hover:text-white transition-colors">Tentang Kami</a></li>
          <li><a href="/layanan/" class="hover:text-white transition-colors">Layanan</a></li>
          <li><a href="/galeri/" class="hover:text-white transition-colors">Galeri</a></li>
          <li><a href="/berita/" class="hover:text-white transition-colors">Berita</a></li>
          <li><a href="/hubungi-kami/" class="hover:text-white transition-colors">Hubungi Kami</a></li>
          <li><a href="/kebijakan-privasi/" class="hover:text-white transition-colors">Kebijakan Privasi</a></li>
        </ul>
      </div>
    </div>

    <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-dark-muted">
      <p>{SITE.copyright}</p>
      <a href="#" class="uppercase tracking-wider hover:text-white transition-colors">Kembali ke Atas</a>
    </div>
  </div>
</footer>

<div class="fixed bottom-6 right-6 z-50">
  <a
    href={SITE.whatsappDefaultUrl}
    target="_blank"
    rel="noopener"
    aria-label="Hubungi Kami via WhatsApp"
    class="inline-flex items-center gap-2 bg-brand-blue text-white px-5 py-3 rounded-xs text-sm font-medium uppercase tracking-wider border border-white hover:bg-brand-blue-dark transition-colors"
  >
    <span class="material-symbols-outlined text-lg" aria-hidden="true">chat</span>
    <span class="hidden sm:inline">Hubungi Kami</span>
  </a>
</div>
""",
    )

    # 7. src/data/articles.ts
    article_files = [
        (
            "merobohkan-gedung",
            "merobohkan-gedung-lama-sebelum-membangun-gudang",
            "merobohkan-gedung/merobohkan-gedung-lama-sebelum-membangun-gudang.json",
            "../assets/images/puing-pembongkaran-bangunan-lama.jpg",
            "Rabu, 4 November 2026",
            "Merobohkan Gedung",
        ),
        (
            "merobohkan-gedung",
            "jasa-merobohkan-gedung-tahapan-pembongkaran",
            "merobohkan-gedung/jasa-merobohkan-gedung-tahapan-pembongkaran.json",
            "../assets/images/pembongkaran-gedung-dengan-ekskavator.jpg",
            "Rabu, 4 November 2026",
            "Merobohkan Gedung",
        ),
        (
            "gudang-industri",
            "proses-perencanaan-pembangunan-gudang-industri",
            "gudang-industri/proses-perencanaan-pembangunan-gudang-industri.json",
            "../assets/images/berita-22.jpg",
            "Rabu, 4 November 2026",
            "Gudang Industri",
        ),
        (
            "gudang-industri",
            "gudang-industri-ruang-penyimpanan-berskala-besar",
            "gudang-industri/gudang-industri-ruang-penyimpanan-berskala-besar.json",
            "../assets/images/berita-21.jpg",
            "Rabu, 4 November 2026",
            "Gudang Industri",
        ),
        (
            "bangun-gudang",
            "proses-bangun-gudang-dari-perencanaan-hingga-pengerjaan-bangunan",
            "bangun-gudang/proses-bangun-gudang-dari-perencanaan-hingga-pengerjaan-bangunan.json",
            "../assets/images/berita-20.jpg",
            "Rabu, 4 November 2026",
            "Bangun Gudang",
        ),
        (
            "bangun-gudang",
            "bangun-gudang-sesuai-kebutuhan-ruang-dan-aktivitas-usaha",
            "bangun-gudang/bangun-gudang-sesuai-kebutuhan-ruang-dan-aktivitas-usaha.json",
            "../assets/images/berita-19.jpg",
            "Rabu, 4 November 2026",
            "Bangun Gudang",
        ),
    ]

    articles_ts_entries = []
    for idx, (cat, slug, json_rel, img_import_path, published, cat_label) in enumerate(article_files):
        raw = load_json(json_rel)
        soup = BeautifulSoup(raw.get("body_html", ""), "html.parser")
        main_article = soup.find("article") or soup
        sections = []
        current_heading = None
        current_paras = []

        for el in main_article.find_all(["h2", "h3", "p", "li"]):
            txt = el.get_text(" ", strip=True)
            if not txt:
                continue
            if txt.startswith("Diterbitkan") or txt.startswith("Home") or txt == "/":
                continue
            if txt.startswith("Posted in") or txt.startswith("Foto ilustrasi"):
                continue
            if el.name in ("h2", "h3"):
                if current_heading or current_paras:
                    sections.append({"heading": current_heading, "paragraphs": current_paras})
                current_heading = txt
                current_paras = []
            else:
                current_paras.append(txt)

        if current_heading or current_paras:
            sections.append({"heading": current_heading, "paragraphs": current_paras})

        filtered_sections = []
        for s in sections:
            h = s["heading"]
            if h in (
                "Jasa Merobohkan Gedung: Tahapan Pembongkaran Bangunan Lama",
                "Merobohkan Gedung Lama sebelum Membangun Gudang Baru",
                "Proses Perencanaan dan Pembangunan Gudang Industri",
                "Gudang Industri untuk Ruang Penyimpanan Berskala Besar",
                "Proses Bangun Gudang dari Perencanaan hingga Pengerjaan Bangunan",
                "Bangun Gudang Sesuai Kebutuhan Ruang dan Aktivitas Usaha",
            ) and not s["paragraphs"]:
                continue
            filtered_sections.append(s)

        excerpt = ""
        for s in filtered_sections:
            if s["paragraphs"]:
                excerpt = s["paragraphs"][0]
                break

        var_name = f"articleImg{idx}"
        articles_ts_entries.append(
            f"""  {{
    category: '{cat}',
    categoryLabel: '{cat_label}',
    slug: '{slug}',
    path: '/{cat}/{slug}/',
    title: {json.dumps(raw.get("title", "").split("–")[0].split("- Gudang Industri")[0].strip(), ensure_ascii=False)},
    seoTitle: {json.dumps(raw.get("title", ""), ensure_ascii=False)},
    description: {json.dumps(raw.get("description", ""), ensure_ascii=False)},
    publishedAt: '{published}',
    image: {var_name},
    excerpt: {json.dumps(excerpt, ensure_ascii=False)},
    sections: {json.dumps(filtered_sections, ensure_ascii=False, indent=6)},
  }}"""
        )

    img_imports = "\n".join(
        f"import articleImg{i} from '{item[3]}';" for i, item in enumerate(article_files)
    )

    write_file(
        "src/data/articles.ts",
        f"""
import type {{ ImageMetadata }} from 'astro';
{img_imports}

export interface ArticleSection {{
  heading: string | null;
  paragraphs: string[];
}}

export interface ArticleItem {{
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
}}

export const ARTICLES: ArticleItem[] = [
{",\n".join(articles_ts_entries)}
];
""",
    )

    # 8. src/pages/[category]/[slug].astro
    write_file(
        "src/pages/[category]/[slug].astro",
        """
---
import { Image } from 'astro:assets';
import BaseLayout from '../../layouts/BaseLayout.astro';
import { ARTICLES, type ArticleItem } from '../../data/articles';
import { SITE } from '../../data/site';

export function getStaticPaths() {
  return ARTICLES.map((article) => ({
    params: { category: article.category, slug: article.slug },
    props: { article },
  }));
}

interface Props {
  article: ArticleItem;
}

const { article } = Astro.props;
---

<BaseLayout
  title={article.seoTitle}
  description={article.description}
  canonicalPath={article.path}
>
  <section class="bg-warm-stone border-b border-outline-light py-14 lg:py-20">
    <div class="max-w-4xl mx-auto px-6 lg:px-12 flex flex-col gap-4">
      <div class="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-widest">
        <span class="text-brand-blue">{article.categoryLabel}</span>
        <span class="text-warm-gray-muted">·</span>
        <span class="text-warm-gray-muted">{article.publishedAt}</span>
      </div>
      <h1 class="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink-charcoal">
        {article.title}
      </h1>
    </div>
  </section>

  <article class="bg-surface-white py-14 lg:py-20">
    <div class="max-w-4xl mx-auto px-6 lg:px-12 flex flex-col gap-10">
      <div class="overflow-hidden bg-warm-stone">
        <Image
          src={article.image}
          alt={article.title}
          widths={[640, 1024]}
          sizes="(max-width: 1024px) 100vw, 896px"
          class="w-full aspect-[16/10] object-cover block"
        />
      </div>

      <div class="flex flex-col gap-8">
        {article.sections.map((sec) => (
          <section class="flex flex-col gap-3">
            {sec.heading && (
              <h2 class="text-2xl font-medium text-ink-charcoal pt-2">{sec.heading}</h2>
            )}
            {sec.paragraphs.map((para) => (
              <p class="text-base sm:text-lg leading-relaxed text-warm-gray-muted">{para}</p>
            ))}
          </section>
        ))}
      </div>

      <div class="bg-warm-stone border border-outline-light p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
        <p class="text-sm text-ink-charcoal">
          Butuh konsultasi terkait <strong>{article.categoryLabel}</strong>? Hubungi {SITE.name}.
        </p>
        <a
          href={SITE.whatsappDefaultUrl}
          target="_blank"
          rel="noopener"
          class="inline-flex items-center justify-center gap-2 bg-brand-blue text-white px-5 py-3 rounded-xs text-xs font-medium uppercase tracking-wider hover:bg-brand-blue-dark transition-colors shrink-0"
        >
          <span class="material-symbols-outlined text-base" aria-hidden="true">chat</span>
          <span>Hubungi Kami</span>
        </a>
      </div>
    </div>
  </article>
</BaseLayout>
""",
    )

    print("\nAll missing core, data, and dynamic article route files written.")


if __name__ == "__main__":
    main()