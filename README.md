# IBRAF — Ibrahim Aufa Portfolio

Portfolio dan website layanan untuk **Ibrahim Aufa**, freelance web developer di Indonesia. Dibangun dengan **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion**, **GSAP**, **Lenis**, dan **Lucide**.

Fitur utama:

- Bilingual: English di `/` (default) dan Bahasa Indonesia di `/id/...`.
- Dark mode dengan pembalikan palet Warm Ivory / Soft Lime / Charcoal / Pure White.
- Halaman Work, Case Studies, Blog, Services, Contact, dan 404 yang terlokalisasi.
- Admin dashboard berpassword di `/admin` (English-only, `noindex`, di luar routing locale) untuk mengelola project/case study dan blog melalui Supabase.
- Upload gambar ke Supabase Storage (`portfolio-media`) dari admin.
- Contact form yang mengirim email langsung ke `ibrahimaufa.03@gmail.com` melalui Resend (atau webhook alternatif) tanpa menyimpan pesan di server.
- SEO lengkap: metadata per halaman, canonical, hreflang `en`/`id`/`x-default`, Open Graph, Twitter Card, JSON-LD (Person, WebSite, ProfessionalService, ProfilePage, CollectionPage/ItemList, Article, BlogPosting, Service, ContactPage, BreadcrumbList), sitemap, robots, RSS, manifest, dan security headers.

---

## 1. Menjalankan lokal

Prasyarat: **Node.js 20.9+** dan npm.

```bash
npm install
cp .env.example .env.local   # lalu isi nilainya (lihat langkah di bawah)
npm run dev                  # http://localhost:3000
```

Perintah lain:

```bash
npm run build    # build produksi
npm run start    # jalankan hasil build
npm run lint     # eslint
npx tsc --noEmit # typecheck
```

Jika `.env.local` belum ada, salin dari `.env.example`. File `.env.local` sudah di-ignore oleh git.

---

## 2. Setup Supabase (database, admin, upload gambar)

Semua konten Work, Case Studies, dan Blog dibaca dari Supabase. Tidak ada data seed di kode; saat database masih kosong, halaman publik menampilkan empty state yang rapi sampai Anda menambahkan konten lewat admin.

### Langkah 1 — Buat project Supabase

1. Buka [supabase.com](https://supabase.com) dan login.
2. Buat project baru (catat database password bila diminta).
3. Tunggu sampai project selesai provisioning.

### Langkah 2 — Jalankan SQL migration

Buka **Supabase Dashboard → SQL Editor → New query**, lalu jalankan file berikut **berurutan**:

1. `supabase/migrations/0001_init.sql`
2. `supabase/migrations/0002_api_role_grants.sql`

Yang dibuat oleh migration:

- Tabel `public.projects` untuk Work + Case Studies (satu model data bersama, English + Indonesian opsional).
- Tabel `public.blog_posts` untuk blog.
- Trigger `updated_at` otomatis.
- RLS: publik (`anon`) hanya bisa membaca baris berstatus `published`.
- Grants SQL untuk role `anon`, `authenticated`, dan `service_role`.
- Bucket Storage publik `portfolio-media` beserta policy baca publik.

Catatan:

- `0001_init.sql` aman dijalankan ulang pada database yang sudah ada; ia juga menghapus kolom lama `is_sample` dan `demo_brand` bila sebelumnya pernah ada.
- Jika pernah muncul error **`permission denied for table projects`** atau **`permission denied for table blog_posts`**, itu berarti grants SQL belum diterapkan. Jalankan `0002_api_role_grants.sql` di SQL Editor, lalu restart server.
- Jika muncul error **`relation "public.projects" does not exist`**, jalankan `0001_init.sql` terlebih dahulu.

### Langkah 3 — Ambil kredensial API

Di Supabase Dashboard buka **Project Settings → API**:

- **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
- **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **service_role secret key** → `SUPABASE_SERVICE_ROLE_KEY`

`SUPABASE_SERVICE_ROLE_KEY` hanya boleh dipakai di server (sudah begitu di project ini) dan **tidak boleh** diekspos ke browser atau dikirim ke git.

### Langkah 4 — Isi `.env.local`

Contoh isi (ganti dengan nilai asli Anda):

```bash
NEXT_PUBLIC_SITE_URL=https://ibraf.com

NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>

ADMIN_PASSWORD=<password-panjang-acak>
ADMIN_SESSION_SECRET=<hasil-openssl-rand-hex-32>
```

Membuat session secret:

```bash
openssl rand -hex 32
```

### Langkah 5 — Login admin dan tambahkan konten

1. Restart `npm run dev` setelah mengubah `.env.local`.
2. Buka `http://localhost:3000/admin/login`.
3. Login dengan `ADMIN_PASSWORD`.
4. Buka menu **Work & Case Studies** atau **Blog**, klik **New project** / **New post**.
5. Isi kolom English (wajib). Kolom Indonesian opsional; jika kosong, halaman `/id` otomatis memakai teks English.
6. Upload cover / desktop / mobile image lewat form (masuk ke bucket `portfolio-media`), atau isi path lokal `/images/...`.
7. Set status ke **published** agar tampil di halaman publik. Draft hanya terlihat di admin.
8. Setelah simpan/hapus, cache publik dan sitemap otomatis direvalidasi.

### Opsional — kosongkan semua konten lama

Jika ingin memastikan database benar-benar kosong sebelum mengisi konten baru, jalankan sekali di SQL Editor:

```sql
delete from public.projects;
delete from public.blog_posts;
```

Tindakan ini permanen. Anda juga bisa menghapus per item dari admin.

---

## 3. Setup email contact form

Form di `/contact` mengirim `POST` ke `/api/contact`. Endpoint hanya melaporkan sukses jika penyedia email benar-benar menerima pesan. Pesan tidak disimpan di database maupun filesystem.

Penerima default sudah diatur ke **`ibrahimaufa.03@gmail.com`**.

### Opsi A — Resend (disarankan)

1. Buat akun di [resend.com](https://resend.com) dan buat API key.
2. Tambahkan ke `.env.local`:

```bash
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxx
# Opsional, default sudah ibrahimaufa.03@gmail.com:
CONTACT_TO_EMAIL=ibrahimaufa.03@gmail.com
# Opsional. Default: IBRAF Portfolio <onboarding@resend.dev>
CONTACT_FROM_EMAIL=IBRAF Portfolio <onboarding@resend.dev>
```

3. Untuk produksi, verifikasi domain Anda di Resend (misalnya `ibraf.com`), lalu ubah `CONTACT_FROM_EMAIL` ke alamat pada domain tersebut, contoh:

```bash
CONTACT_FROM_EMAIL=IBRAF Portfolio <hello@ibraf.com>
```

Catatan pengiriman:

- Dengan `onboarding@resend.dev` (sender uji Resend), email hanya bisa dikirim ke alamat pemilik akun Resend. Jika alamat akun Resend Anda adalah `ibrahimaufa.03@gmail.com`, konfigurasi ini langsung bisa dipakai untuk uji coba.
- Untuk mengirim ke alamat lain atau produksi jangka panjang, gunakan domain terverifikasi di Resend.

### Opsi B — Webhook

Jika tidak memakai Resend, isi:

```bash
CONTACT_WEBHOOK_URL=https://contoh.com/hooks/contact
CONTACT_WEBHOOK_SECRET=token-rahasia-opsional
```

Webhook menerima `POST` JSON:

```json
{
  "type": "contact.submission",
  "submittedAt": "2026-12-26T10:00:00.000Z",
  "subject": "New project enquiry — Rani Pratama (Pratama Studio)",
  "data": {
    "name": "Rani Pratama",
    "email": "rani@example.org",
    "company": "Pratama Studio",
    "projectType": "Business Website",
    "budget": "Professional range",
    "packageInterest": "professional",
    "message": "…"
  }
}
```

Bila `CONTACT_WEBHOOK_SECRET` diisi, header `Authorization: Bearer <secret>` ikut dikirim.

### Perilaku API `/api/contact`

| Status | Body `error` | Kapan |
| --- | --- | --- |
| `200` | — | Provider menerima pesan (`{ ok: true }`). |
| `503` | `delivery_unavailable` | Belum ada provider yang dikonfigurasi. |
| `429` | `rate_limited` | Lebih dari 5 percobaan per IP dalam 10 menit (`Retry-After` disertakan). |
| `422` | `validation_error` | Validasi zod gagal; response berisi `fieldErrors`. |
| `415` | `unsupported_media_type` | Request bukan `application/json`. |
| `413` | `payload_too_large` | Body lebih dari 32 KB. |
| `400` | `invalid_request` / `invalid_json` | Body tidak terbaca atau JSON tidak valid. |
| `502` | `delivery_failed` | Provider menolak atau timeout (10 detik). Pesan tidak terkirim. |

Rate limit bersifat in-memory per instance server; untuk deployment multi-instance/serverless dengan trafik tinggi, ganti dengan penyimpanan bersama seperti Upstash Redis.

---

## 4. Deployment

### Environment variables di hosting (Vercel/Netlify/Node host)

Tambahkan semua variabel berikut di dashboard hosting:

```bash
NEXT_PUBLIC_SITE_URL=https://domain-anda.com
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_PASSWORD=
ADMIN_SESSION_SECRET=
RESEND_API_KEY=
CONTACT_TO_EMAIL=ibrahimaufa.03@gmail.com
CONTACT_FROM_EMAIL=IBRAF Portfolio <hello@domain-anda.com>
```

Opsional: `CONTACT_WEBHOOK_URL`, `CONTACT_WEBHOOK_SECRET`.

### Langkah deploy

1. Pastikan domain final sudah diisi di `NEXT_PUBLIC_SITE_URL` (default fallback: `https://ibraf.com`).
2. Jalankan `npm run build` secara lokal untuk memastikan tidak ada error.
3. Deploy ke Vercel atau hosting Node yang mendukung Next.js 16. Untuk Vercel, cukup hubungkan repository dan isi environment variables.
4. Setelah live, cek:
   - `/`, `/id`, `/work`, `/case-studies`, `/blog`, `/services`, `/contact`
   - `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/blog/rss.xml`
   - `/admin/login` lalu login dan buat satu konten published
   - kirim satu pesan lewat `/contact` dan pastikan masuk ke `ibrahimaufa.03@gmail.com`
5. Submit sitemap di **Google Search Console** (`https://domain-anda.com/sitemap.xml`) dan daftarkan properti domain.

Catatan `next/image`: gambar dari Supabase Storage `*.supabase.co` sudah diizinkan otomatis. Jika memakai Supabase self-hosted/custom domain, set `NEXT_PUBLIC_SUPABASE_URL` saat build agar origin-nya diizinkan.

---

## 5. Mengedit konten non-database

| Yang ingin diubah | File |
| --- | --- |
| Nama, brand, URL, email, sosial, tahun copyright, `contentUpdated` | `data/site-config.ts` |
| Semua teks UI & metadata English | `data/i18n/en.ts` |
| Semua teks UI & metadata Indonesian | `data/i18n/id.ts` |
| Paket layanan, harga, perbandingan, add-on, timeline, FAQ | `data/i18n/en.ts` dan `data/i18n/id.ts` bagian `services` |
| Skills, tech stack, proses | `data/i18n/en.ts` / `id.ts` bagian `home`, `data/skills.ts` |
| Project / case study / blog | Admin `/admin` (Supabase) |
| Warna & token desain | `app/globals.css` |
| Gambar OG | `public/og.jpg` |
| Ikon & manifest | `app/icon.svg`, `app/apple-icon.png`, `public/icons/`, `app/manifest.ts` |

Presentation components tidak menyimpan konten bisnis; ubah data di file di atas.

### URL dan SEO

- `site.url` membaca `NEXT_PUBLIC_SITE_URL` (fallback `https://ibraf.com`).
- Semua halaman publik punya canonical + hreflang `en`, `id`, `x-default`.
- `/en/...` redirect permanen ke URL root English; `/id/...` dilayani apa adanya.
- Halaman yang tidak ditemukan mengembalikan status 404 dan `noindex`; `proxy.ts` mengecek slug blog/case study yang published sebelum response dimulai agar slug yang tidak ada/draft tidak menjadi soft 404.
- JSON-LD memakai data nyata dari project/blog yang published.
- `sitemap.xml` memuat semua halaman statis, project, dan blog published dalam dua bahasa dengan `lastModified` dari `updated_at`.
- `robots.txt` melarang `/api/` dan `/admin`, serta menunjuk ke sitemap.
- RSS blog English tersedia di `/blog/rss.xml`.
- Security headers aktif di `next.config.ts` (nosniff, frame deny, referrer policy, permissions policy, HSTS).

---

## 6. Struktur project

```text
app/
  (site)/[lang]/              halaman publik: home, work, case-studies, blog, services, contact, 404
  admin/                      login + dashboard (overview, projects, blog), server actions, noindex
  api/contact/route.ts        pengiriman email contact form
  api/admin/upload/route.ts   upload gambar terautentikasi ke Supabase Storage
  blog/rss.xml/route.ts       RSS feed blog
  manifest.ts, robots.ts, sitemap.ts, icon.svg, apple-icon.png, globals.css
proxy.ts                      locale rewrite/redirect, guard session admin, cek slug detail (404 nyata)
components/
  layout/ navigation/ providers/ animations/
  sections/home/ projects/ contact/ admin/ seo/ ui/
data/
  site-config.ts              identitas situs, URL, email, sosial, nav
  projects.ts                 tipe Project + helper
  blog.ts                     tipe BlogPost
  skills.ts                   skills, stack, process
  i18n/en.ts, id.ts           kamus seluruh teks UI + metadata
lib/
  content.ts                  pembacaan konten publik dari Supabase (cache + tag)
  supabase.ts                 client Supabase (read + admin)
  contact.ts                  skema zod contact form
  seo.ts, structured-data.ts  helper metadata + JSON-LD
  admin/                      auth, session, schemas, actions, data
supabase/migrations/
  0001_init.sql               skema, trigger, RLS, bucket, grants
  0002_api_role_grants.sql    perbaikan grants role API untuk database yang sudah ada
public/
  images/ og.jpg icons/       aset gambar & ikon
```

---

## 7. Catatan admin & cache

- Login admin memakai password `ADMIN_PASSWORD` + cookie `HttpOnly`, `Secure`, `SameSite=Lax` yang ditandatangani HMAC dengan `ADMIN_SESSION_SECRET` (minimal 16 karakter; gunakan 32+).
- Percobaan login dibatasi 5 kegagalan per 10 menit per IP (in-memory).
- Setiap halaman dan server action admin memeriksa ulang sesi.
- Operasi CRUD memakai `SUPABASE_SERVICE_ROLE_KEY` di server dan memanggil `updateTag` untuk tag `projects`/`blog` serta `revalidatePath` untuk halaman publik dan sitemap.
- Dengan Next.js Cache Components, request publik pertama tepat setelah perubahan bisa sesaat masih menyajikan hasil cache lama sebelum diperbarui; request berikutnya sudah fresh.
