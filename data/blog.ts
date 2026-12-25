import type { Locale } from "@/lib/i18n";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  cover: string | null;
  tags: string[];
  publishedAt: string | null;
};

type SeedBlogTranslation = {
  title: string;
  excerpt: string;
  body: string;
};

export type SeedBlogPost = {
  slug: string;
  cover: string | null;
  tags: string[];
  publishedAt: string;
  en: SeedBlogTranslation;
  id: SeedBlogTranslation;
};

/** Fallback posts shown when Supabase is not configured yet. */
export const seedBlogPosts: SeedBlogPost[] = [
  {
    slug: "choosing-the-right-pages-for-a-business-website",
    cover: "/images/projects/business.jpg",
    tags: ["Web Design", "Strategy"],
    publishedAt: "2026-11-18",
    en: {
      title: "How many pages does your business website actually need?",
      excerpt:
        "More pages do not automatically mean more credibility. Here is how to choose the pages that earn their place.",
      body: `Most small business websites do not fail because they have too few pages. They fail because the pages they do have are trying to do too many jobs at once.

# Start with the decision, not the sitemap

Before choosing pages, name the decision you want a visitor to make. Booking a call, requesting a quote, or sending a brief are all different jobs. The sitemap should follow that decision.

## The four pages that usually earn their place

A short site might only need a home page, a services page, an about page and a contact page. Each one answers a different question, and none of them has to carry the whole story alone.

- **Home:** what you do and who it is for, in plain language.
- **Services:** the specific outcomes a client can buy.
- **About:** why someone should trust you with the work.
- **Contact:** the shortest path to a real conversation.

# When to add more

Add a page when a question from real clients keeps repeating and has nowhere else to live. Add a case study when you have permission to show real work. Add a blog when you can commit to writing consistently.

The goal is not the smallest site possible. It is a site where every page has a clear reader and a clear next step.`,
    },
    id: {
      title: "Berapa banyak halaman yang benar-benar dibutuhkan website bisnis Anda?",
      excerpt:
        "Banyak halaman belum tentu membuat bisnis lebih kredibel. Berikut cara memilih halaman yang benar-benar berguna.",
      body: `Sebagian besar website bisnis kecil tidak gagal karena kurang halaman. Mereka gagal karena halaman yang ada mencoba melakukan terlalu banyak hal sekaligus.

# Mulai dari keputusan, bukan peta situs

Sebelum memilih halaman, tentukan keputusan yang ingin Anda lihat dari pengunjung. Memesan panggilan, meminta penawaran, atau mengirim brief adalah pekerjaan yang berbeda. Peta situs harus mengikuti keputusan itu.

## Empat halaman yang biasanya layak ada

Situs singkat mungkin hanya butuh beranda, layanan, tentang, dan kontak. Masing-masing menjawab pertanyaan berbeda dan tidak perlu memikul seluruh cerita sendirian.

- **Beranda:** apa yang Anda kerjakan dan untuk siapa, dengan bahasa yang jelas.
- **Layanan:** hasil spesifik yang bisa dibeli klien.
- **Tentang:** alasan seseorang harus mempercayakan pekerjaan kepada Anda.
- **Kontak:** jalur terpendek menuju percakapan nyata.

# Kapan perlu menambah halaman

Tambahkan halaman saat pertanyaan klien yang sama terus berulang dan belum punya tempat. Tambahkan studi kasus ketika Anda punya izin menampilkan karya nyata. Tambahkan blog ketika Anda siap menulis secara konsisten.

Tujuannya bukan situs seminimal mungkin, melainkan situs di mana setiap halaman punya pembaca yang jelas dan langkah berikutnya yang jelas.`,
    },
  },
  {
    slug: "why-performance-is-a-design-decision",
    cover: "/images/projects/commerce.jpg",
    tags: ["Performance", "Design"],
    publishedAt: "2026-10-06",
    en: {
      title: "Why performance is a design decision, not just an engineering one",
      excerpt:
        "A slow site is rarely caused by the server alone. Fonts, images and motion choices decide how fast a page feels.",
      body: `Speed is often treated as something to fix at the end of a project. In practice, most of the expensive decisions are made much earlier, while the page is still being designed.

# Weight is chosen, not inherited

Every extra font weight, full-screen image and looping animation adds something the browser has to download, decode or paint. None of them is wrong on its own. The problem starts when they pile up without a reason.

## A short checklist that helps

- Use one or two font families, with the weights you actually need.
- Reserve space for images so the page does not jump while loading.
- Animate transform and opacity; avoid animating layout properties.
- Let motion support the content, and turn it off when the visitor asks for reduced motion.

# Fast is clearer

A quick site feels more trustworthy before anyone reads a word. Performance and design are not competing priorities. They are the same promise, kept in different layers of the work.`,
    },
    id: {
      title: "Mengapa performa adalah keputusan desain, bukan hanya teknis",
      excerpt:
        "Situs lambat jarang disebabkan server saja. Pilihan font, gambar, dan animasi menentukan seberapa cepat halaman terasa.",
      body: `Kecepatan sering dianggap masalah yang diperbaiki di akhir proyek. Padahal sebagian besar keputusan mahal dibuat jauh lebih awal, saat halaman masih dirancang.

# Bobot itu dipilih, bukan diwarisi

Setiap ketebalan font tambahan, gambar layar penuh, dan animasi berulang menambah sesuatu yang harus diunduh, di-decode, atau dilukis browser. Tidak satu pun salah dengan sendirinya. Masalahnya muncul ketika semuanya menumpuk tanpa alasan.

## Daftar periksa singkat yang membantu

- Gunakan satu atau dua keluarga font dengan ketebalan yang benar-benar diperlukan.
- Sisihkan ruang untuk gambar agar halaman tidak bergeser saat dimuat.
- Animasikan transform dan opacity; hindari menganimasikan properti layout.
- Biarkan animasi mendukung konten, dan matikan saat pengunjung meminta gerakan dikurangi.

# Cepat berarti jelas

Situs yang cepat terasa lebih bisa dipercaya bahkan sebelum ada kata yang dibaca. Performa dan desain bukan prioritas yang bersaing. Keduanya adalah janji yang sama, ditepati di lapisan pekerjaan yang berbeda.`,
    },
  },
  {
    slug: "what-a-good-project-handover-looks-like",
    cover: "/images/projects/application.jpg",
    tags: ["Process", "Client Work"],
    publishedAt: "2026-08-22",
    en: {
      title: "What a good project handover looks like",
      excerpt:
        "A website handover should leave you able to make ordinary changes and ask useful questions. Here is what to expect.",
      body: `A launch is not the end of a project. It is the moment the people who own the website start using it without someone else in the room. A good handover makes that transition calm.

# More than a repository and a password

Access alone is not a handover. You should know where the site is hosted, how the domain points to it, which accounts are involved, and what to do when you want to change a paragraph or swap an image.

## What to ask for

- A short walkthrough of the structure and the places you are likely to edit.
- A written list of accounts, roles and renewal dates.
- Notes on how to preview or deploy a change.
- A clear answer to what is not included in the agreed scope.

# Leave room for later

The best handovers do not assume nothing will change. They make the next small change easy, and they make the next big one a conversation rather than a rescue mission.`,
    },
    id: {
      title: "Seperti apa serah terima proyek yang baik",
      excerpt:
        "Serah terima website seharusnya membuat Anda mampu melakukan perubahan biasa dan mengajukan pertanyaan yang tepat.",
      body: `Peluncuran bukan akhir sebuah proyek. Itulah momen ketika pemilik website mulai memakainya tanpa orang lain di ruangan. Serah terima yang baik membuat peralihan itu tenang.

# Lebih dari repositori dan password

Akses saja bukan serah terima. Anda perlu tahu di mana situs di-hosting, bagaimana domain mengarah ke sana, akun apa saja yang terlibat, dan apa yang harus dilakukan saat ingin mengubah paragraf atau mengganti gambar.

## Hal yang sebaiknya diminta

- Penjelasan singkat tentang struktur dan bagian yang kemungkinan besar akan Anda edit.
- Daftar tertulis akun, peran, dan tanggal perpanjangan.
- Catatan cara mempratinjau atau men-deploy perubahan.
- Jawaban jelas tentang apa yang tidak termasuk dalam ruang lingkup yang disepakati.

# Sisakan ruang untuk perubahan berikutnya

Serah terima terbaik tidak berasumsi bahwa semuanya akan tetap sama. Mereka memudahkan perubahan kecil berikutnya, dan menjadikan perubahan besar berikutnya sebagai diskusi, bukan misi penyelamatan.`,
    },
  },
];

export function getSeedPosts(locale: Locale): BlogPost[] {
  return [...seedBlogPosts]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map((post) => ({
      slug: post.slug,
      title: post[locale].title,
      excerpt: post[locale].excerpt,
      body: post[locale].body,
      cover: post.cover,
      tags: post.tags,
      publishedAt: post.publishedAt,
    }));
}

export function getSeedPost(locale: Locale, slug: string): BlogPost | null {
  const post = seedBlogPosts.find((entry) => entry.slug === slug);
  if (!post) return null;
  return {
    slug: post.slug,
    title: post[locale].title,
    excerpt: post[locale].excerpt,
    body: post[locale].body,
    cover: post.cover,
    tags: post.tags,
    publishedAt: post.publishedAt,
  };
}
