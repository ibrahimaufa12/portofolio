import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";
import "../../globals.css";

import { site, socials } from "@/data/site-config";
import { getDictionary } from "@/data/i18n";
import { isLocale, locales, fillTemplate, type Locale } from "@/lib/i18n";
import { isPublishableHref } from "@/lib/utils";
import { absoluteUrl } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { businessId, personId, websiteId } from "@/lib/structured-data";
import { Providers } from "@/components/providers/Providers";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Preloader } from "@/components/animations/Preloader";
import { Cursor } from "@/components/animations/Cursor";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

type LayoutParams = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutParams): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: dict.meta.home.title,
      template: `%s — ${site.name}`,
    },
    description: dict.meta.home.description,
    applicationName: `${site.mark} Portfolio`,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    category: "technology",
    manifest: "/manifest.webmanifest",
    keywords:
      locale === "id"
        ? [
            "web developer lepas",
            "jasa pembuatan website",
            "web developer Indonesia",
            "Next.js developer",
            "React developer",
            "landing page",
            "company profile",
            "aplikasi web kustom",
          ]
        : [
            "freelance web developer",
            "web developer Indonesia",
            "Next.js developer",
            "React developer",
            "landing page",
            "company profile website",
            "custom web application",
            "website developer Indonesia",
          ],
    openGraph: {
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
      url: site.url,
      siteName: `${site.name} — ${site.mark}`,
      title: dict.meta.home.title,
      description: dict.meta.home.description,
      images: [
        {
          url: "/og.jpg",
          width: 1200,
          height: 630,
          alt: dict.meta.home.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.home.title,
      description: dict.meta.home.description,
      images: ["/og.jpg"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F0E8" },
    { media: "(prefers-color-scheme: dark)", color: "#181A1C" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

/** Applies the saved theme before first paint so dark mode never flashes. */
const themeScript = `(function(){try{var t=localStorage.getItem('ibraf-theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;

/**
 * Runs before first paint:
 * - shows the first-visit preloader overlay (skipped for returning visitors and
 *   reduced-motion users; CSS keeps it hidden if JavaScript is off)
 */
const introScript = `(function(){try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(sessionStorage.getItem('ibraf-intro'))return;document.documentElement.classList.add('intro-pending');}catch(e){}})();`;

export default async function RootLayout({
  children,
  params,
}: LayoutParams & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang;
  const dict = getDictionary(locale);

  const sameAs = socials
    .map((social) => social.href)
    .filter((href): href is string => Boolean(href) && isPublishableHref(href) && href.startsWith("http"));

  const serviceTypes = dict.services.packages.items.map((pkg) => pkg.name);
  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        alternateName: site.mark,
        jobTitle: dict.site.role,
        description: dict.site.description,
        url: site.url,
        image: absoluteUrl(site.portrait),
        email: site.email,
        address: { "@type": "PostalAddress", addressCountry: "ID" },
        knowsAbout: [
          "Web Development",
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Node.js",
          "SEO",
        ],
        knowsLanguage: ["English", "Indonesian"],
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: `${site.name} — ${site.mark}`,
        url: site.url,
        inLanguage: locale === "id" ? "id-ID" : "en-US",
        description: dict.site.description,
        publisher: { "@id": personId },
        author: { "@id": personId },
      },
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: `${site.name} — ${site.mark}`,
        description: dict.site.description,
        url: site.url,
        image: absoluteUrl("/og.jpg"),
        founder: { "@id": personId },
        areaServed: { "@type": "Country", name: "Indonesia" },
        email: site.email,
        priceRange: "$$",
        availableLanguage: ["English", "Indonesian"],
        serviceType: serviceTypes,
        sameAs,
      },
    ],
  };

  const statusLine = fillTemplate(dict.nav.statusLine, {
    role: dict.site.role,
    location: site.location,
    responseTimeInline: dict.site.responseTimeInline,
  });

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${manrope.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${site.name} — Blog`}
          href={absoluteUrl("/blog/rss.xml")}
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`[data-reveal],[data-reveal] *{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <a href="#main" className="skip-link">
          {dict.common.skipToContent}
        </a>

        <Preloader copy={dict.preloader} />
        <Cursor />
        <SmoothScroll />

        <Providers>
          <Navbar
            locale={locale}
            availabilityLabel={dict.site.availabilityLabel}
            statusLine={statusLine}
            copy={{
              nav: dict.nav,
              theme: dict.theme,
              language: dict.language,
              common: {
                startProject: dict.common.startProject,
                logoAria: dict.common.logoAria,
              },
            }}
          />
          <main id="main">{children}</main>
          <Footer locale={locale} dict={dict} />
        </Providers>

        <JsonLd data={jsonLdGraph} />
      </body>
    </html>
  );
}
