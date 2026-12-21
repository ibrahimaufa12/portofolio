# IBRAF — Ibrahim Aufa Portfolio

A production-ready portfolio for **Ibrahim Aufa**, a freelance web developer based in Indonesia. Bright, editorial, Swiss-inspired design with restrained motion, a filterable work gallery, full case studies, transparent service pricing and a contact form with real server-side delivery.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion**, **GSAP**, **Lenis** and **Lucide**.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

Node 20.9+ is recommended. The contact form works out of the box for review, but it deliberately reports **"not connected"** until you configure a delivery provider (see [Contact form](#contact-form)).

---

## Pages

| Route | What it is |
| --- | --- |
| `/` | About: hero, about me + portrait, 6 skills, interactive tech stack, 6-step process, pinned horizontal "Selected work" rail, closing CTA. |
| `/case-studies` | Editorial index of all projects with cover, industry, description, tech, duration, project type and link to the full study. |
| `/case-studies/[slug]` | Full case study: overview, problem, goals, research & strategy, design direction, development, final solution, desktop & mobile screenshots, results (only when `results` is set), technologies, prev/next navigation. |
| `/work` | Asymmetrical, masonry-inspired gallery with category filters, hover zoom/overlay, Live Website + View Details actions. |
| `/services` | Starter / Professional / Premium packages, comparison table, add-ons, timeline, FAQ accordion, custom-project CTA. |
| `/contact` | Project enquiry form with validation, availability sidebar, contact channels, closing statement. |
| `not-found` | Custom 404. |
| `/sitemap.xml`, `/robots.txt` | Generated from `data/site-config.ts`. `robots.txt` disallows `/api/`. |
| `/api/contact` | `GET` delivery status, `POST` enquiry (see below). |

---

## Project structure

```
app/
  layout.tsx              fonts, global metadata, JSON-LD, preloader, cursor, nav, footer
  template.tsx            route-change fade + curtain
  page.tsx                About / home
  case-studies/           index + [slug] detail
  work/                   gallery
  services/               packages, comparison, add-ons, timeline, FAQ
  contact/                contact page
  api/contact/route.ts    delivery endpoint (Resend or webhook)
  sitemap.ts, robots.ts, not-found.tsx, icon.svg, globals.css
components/
  layout/                 Footer, BackToTop
  navigation/             Navbar, Logo
  providers/              Providers (MotionConfig), SmoothScroll (Lenis)
  animations/             Preloader, Cursor, Magnetic, Reveal, SplitText, RevealImage, Marquee, ScrollText, HorizontalRail
  sections/home/          Hero, HeroVisual, AboutMe, Skills, TechStack, Process
  projects/               WorkGallery, CaseStudyRow, CaseStudyToc, SampleNotice, TechIcon
  contact/                ContactForm
  ui/                     Button, DisabledAction, Frames, SectionLabel, Accordion, CtaPanel, BrandIcons, PageHero
data/
  site-config.ts          name, role, URL, email, socials, nav, availability
  projects.ts             case studies + gallery entries (single source of truth)
  services.ts             packages, comparison, add-ons, timeline, FAQs
  skills.ts               skills, tech stack, process
lib/
  contact.ts              zod schema + option lists shared by form and API
  motion.ts               shared easings / transitions
  lenis.ts                smooth-scroll handle, scroll lock, scrollToTop
  utils.ts                cn(), isPublishableHref()
design/
  mockups/                Hand-built HTML/CSS device mockups + local photos/fonts
  render_mockups.py       renders mockups → public/images/projects/*.jpg
  og-card.html            Open Graph card source (1200×630)
  render_og.py            renders the card → public/og.jpg
public/
  images/                 project mockups (desktop + mobile), portrait
  og.jpg                  social sharing image
```

Presentation components never hard-code business content; edit the files in `data/` instead.

---

## Editing your content

### `data/site-config.ts`
- `name`, `mark`, `role`, `location`, `tagline`, `description`.
- `url` — set this to your real production URL. It is used for `metadataBase`, canonical URLs, Open Graph, `sitemap.xml` and `robots.txt`.
- `email` / `socials` — see [Honest placeholders](#honest-placeholders).
- `availabilityLabel`, `available`, `responseTime` — shown in the hero, mobile menu, footer and contact sidebar.
- `contentUpdated` — the `lastModified` date used by the sitemap. Bump it when content changes.

### `data/projects.ts`
Each project powers `/case-studies`, `/case-studies/[slug]`, `/work` and the home rail. Fields include `slug`, `title`, `category`, `summary`, `description`, `technologies`, `duration`, `projectType`, `industry`, `year`, `role`, `cover`, `visual`, plus the case-study body (`overview`, `problem`, `goals`, `strategy`, `designDirection`, `development`, `solution`, `deliverables`), `results`, `liveUrl`, `desktopImage`, `mobileImage`, `isSample`, `demoBrand`.

- To add a project, copy an entry, give it a new `slug`, pick a `category` from `categories` and a `visual` key (`business`, `landing`, `commerce`, `corporate`, `portfolio`, `application`).
- `results` — **leave `null` unless you have real, verifiable numbers.** The Results section is rendered only when this is a non-empty string. Never put invented metrics here.
- `liveUrl` — **leave `null` unless the site is actually online.** The UI then shows a disabled "Live website not linked yet" state instead of a dead button.
- `isSample` / `demoBrand` — when `isSample` is `true`, amber notices on the case studies and gallery explain that the entry is a fictional demo concept. Replace the copy and screenshots with a real project you have permission to publish, then set `isSample: false` and `demoBrand: null`.

### `data/services.ts`
- `packages` — three packages (`starter`, `professional`, `premium`), each with `price` (currently the placeholder `Starting from Rp X.XXX.XXX`), `audience`, feature list and CTA label. Edit `price` to your real starting price and update `pricingNote` if needed. The page always shows a small "Prices are editable placeholders" note from `data/services.ts`; remove or reword it once real prices are in place.
- `comparison`, `addons`, `timeline`, `timelineNote`, `faqs` — edit freely; the page derives every section from these arrays.

### `data/skills.ts`
`skills` (6 cards), `stack` (interactive tab list of 7 tools) and `process` (6 steps).

### Images
Project images live in `public/images/projects/` as `<visual>.jpg` (2000×1500 desktop) and `<visual>-mobile.jpg` (1170×2532). Replace them with real screenshots of the same names, or point `cover` / `desktopImage` / `mobileImage` at new files.

---

## Honest placeholders

This build ships without any invented credentials, clients or results. Until you fill them in, the UI is explicit about what is not real yet:

| What | Default | How the UI behaves | How to activate |
| --- | --- | --- | --- |
| Projects | 6 sample concepts with fictional demo brands (Marlow & Co., Pockit, Tanah & Clay, Aksara, Mira Sutedja, Atlas) | Amber "Sample case study" notices on the index, detail pages and gallery; `results` and `liveUrl` are `null`, so no metrics are claimed and live-site buttons are disabled "not linked yet" states. | Replace entries in `data/projects.ts`, add real screenshots, set `isSample: false`, `demoBrand: null`, and fill `results` / `liveUrl` only if true. |
| Prices | `Starting from Rp X.XXX.XXX` | Shown with a "prices are editable placeholders" note. | Edit `price` values in `data/services.ts`. |
| Email & socials | `hello@yourdomain.com`, `+62 XXX XXX XXXX`, unlinked profiles | Rendered as non-clickable copy with a "Not linked yet" badge; no broken `mailto:` or `#` links. | Set real `value` and `href` in `socials` (`mailto:…`, `https://wa.me/…`, profile URLs). |
| Site URL | `https://yourdomain.com` | Used in metadata, sitemap, robots and JSON-LD. | Set `site.url` in `data/site-config.ts`. |
| Contact delivery | Unconfigured | The form shows an amber notice and any submission fails honestly with "not connected". | Configure Resend or a webhook (below). |

`isPublishableHref()` in `lib/utils.ts` is the gate that decides whether a channel becomes a clickable link.

---

## Contact form

The form lives in `components/contact/ContactForm.tsx` and posts JSON to `app/api/contact/route.ts`.

- **Fields:** Full Name, Email, Company / Business Name (optional), Project Type, Estimated Budget, Project Description. Fields marked `*` are required.
- **Validation:** shared zod schema in `lib/contact.ts` (name 2–80 chars, valid email, project type and budget from the option lists, description 20–4000 chars with a live counter). Client validates on blur and submit, sets `aria-invalid` / `aria-describedby`, and focuses the first invalid field. The API re-validates every request and returns `422` with `fieldErrors`.
- **Package preselect:** `/contact?package=starter|professional|premium|custom` (used by the Services page CTAs) preselects a matching budget range and shows a clearable "Interested in: …" chip.
- **Spam:** an off-screen honeypot field (`faxNumber`); filled honeypots are rejected by the schema without sending anything. Requests are also rate-limited to **5 submissions per 10 minutes per IP** (in-memory, best effort).
- **No storage:** messages are never written to a database or the filesystem. Success is reported **only** when the configured provider accepts the message.
- **Delivery status check:** on load the form calls `GET /api/contact`; if `configured` is `false` it shows an amber banner explaining that the form is not connected yet and that messages will not be sent.

### Environment variables

Copy `.env.example` to `.env.local` and configure **one** of the two options.

**Option A — Resend (all three required):**

```bash
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=you@yourdomain.com
CONTACT_FROM_EMAIL=hello@yourdomain.com   # must be on a domain verified in Resend
```

**Option B — any webhook** (Zapier, Make, n8n, Formspark, your own endpoint). Used only when the three Resend variables above are not all set:

```bash
CONTACT_WEBHOOK_URL=https://example.com/hooks/contact
CONTACT_WEBHOOK_SECRET=optional-bearer-token   # sent as Authorization: Bearer <secret>
```

The webhook receives a `POST` with:

```json
{
  "type": "contact.submission",
  "submittedAt": "2026-12-21T10:00:00.000Z",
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

### API responses (`/api/contact`)

| Status | Body `error` | When |
| --- | --- | --- |
| `200` | — | Provider accepted the message (`{ "ok": true, "message": "Message sent." }`). |
| `503` | `not_configured` | No provider is configured; nothing was sent or stored. |
| `429` | `rate_limited` | More than 5 attempts from one IP within 10 minutes (`Retry-After` header set). |
| `422` | `validation_error` | Schema failed; includes `fieldErrors`. |
| `415` | `unsupported_media_type` | Request is not `application/json`. |
| `413` | `payload_too_large` | Body exceeds 32 KB. |
| `400` | `invalid_request` / `invalid_json` | Unreadable or malformed body. |
| `502` | `delivery_failed` | Provider rejected or timed out (10 s timeout). The form tells the visitor the message was **not** sent. |

`GET /api/contact` returns `{ configured, provider, missing }` (for example `missing: ["RESEND_API_KEY", …]`) and never exposes secrets.

> **Note on rate limiting:** the limiter is per server instance memory, which is fine for a single self-hosted process. On serverless/multi-instance hosts, swap `checkRateLimit()` for a shared store (e.g. Upstash Redis) if you need strict limits.

---

## Motion & accessibility

- **Preloader:** an inline script adds `html.intro-pending` on first visit (per session) and the overlay counts to 100 then lifts away. It is skipped for `prefers-reduced-motion` and remembered via `sessionStorage["ibraf-intro"]`. Without JavaScript the overlay stays hidden and content is visible.
- **Lenis** smooth scrolling with anchor offset for the fixed header; disabled under reduced motion. Scroll is locked while the mobile menu is open.
- **GSAP + ScrollTrigger** powers the pinned horizontal rail on the home page (desktop ≥1024 px only; touch/smaller screens get a native snap-scroll rail) and the scroll-highlighted paragraph in case studies. On mobile the rail is never pinned (`pin-spacer` count is 0) and reveals fall back cleanly.
- **Motion** (`MotionConfig reducedMotion="user"`) drives page transitions, scroll reveals, staggered split text, image reveals, nav active-pill transitions, filter layout animations, magnetic buttons and the contact success panel.
- **Custom cursor** (desktop, fine pointer only): dot + ring that grows over interactive elements and shows a "View" label over project media (`data-cursor-label`). Native cursor stays usable; all controls are standard links/buttons.
- **Reduced motion:** all of the above degrade — no preloader, no Lenis, no pinning, no hidden-until-scrolled content — verified with `prefers-reduced-motion: reduce`.
- **Keyboard & semantics:** skip link, landmarks (`header`, `nav`, `main`, `footer`), labelled form controls with error messaging, accordion buttons with `aria-expanded`/`aria-controls`, tablist keyboard navigation for the tech stack, focus management in the mobile menu and contact success panel, visible focus rings.

---

## SEO & performance

- Per-page `metadata` (title template, description, canonical, Open Graph, Twitter card) built on `site.url` and `public/og.jpg`.
- JSON-LD `Person`/`WebSite` in `app/layout.tsx`.
- `app/sitemap.ts` lists all static pages plus every case-study slug, with `lastModified` from `site.contentUpdated`; `app/robots.ts` points to the sitemap and disallows `/api/`.
- `next/image` with explicit sizes, responsive `srcset`, lazy loading by default and `preload` only on the hero visual; local images are optimised by Next.js.
- Fonts loaded via `next/font/google` (Instrument Serif, Manrope, JetBrains Mono) with `display: swap`.
- Static prerendering for every page; only `/api/contact` is dynamic. Project mockups are pre-sized JPGs produced offline.

---

## Regenerating design assets

Requires Google Chrome/Chromium on `PATH` and Python 3 with Pillow.

```bash
python3 design/render_mockups.py            # all 12 device mockups → public/images/projects/
python3 design/render_mockups.py business   # just one
python3 design/render_og.py                 # design/og-card.html → public/og.jpg (1200×630)
```

`design/mockups/*.html` are standalone pages styled by `mock.css` / `mobile.css` with photos and local fonts in `design/mockups/assets/`. Edit them freely to refresh the sample visuals, or replace the JPGs in `public/images/projects/` with real screenshots.

---

## Deploying

1. Set `site.url` to the final domain in `data/site-config.ts`.
2. Fill in real email/social links, prices and project entries (replace the sample notices as described above).
3. Add the Resend or webhook variables to your host's environment settings (`.env.local` is git-ignored).
4. `npm run build && npm run start`, or deploy to Vercel/Netlify/any Node host that supports Next.js 16. No database or extra services are required beyond the optional email/webhook provider.
5. If you change the domain, update any platform-level redirects and verify the OG card at your live URL (`/og.jpg`).
# portofolio
# portofolio
