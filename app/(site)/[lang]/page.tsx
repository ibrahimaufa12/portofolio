import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/home/Hero";
import { AboutMe } from "@/components/sections/home/AboutMe";
import { Skills } from "@/components/sections/home/Skills";
import { TechStack } from "@/components/sections/home/TechStack";
import { Process } from "@/components/sections/home/Process";
import { HorizontalRail, type RailItem } from "@/components/animations/HorizontalRail";
import { Marquee } from "@/components/animations/Marquee";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { getPublicProjects } from "@/lib/content";
import { site } from "@/data/site-config";
import { getDictionary } from "@/data/i18n";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, personId, websiteId } from "@/lib/structured-data";

type PageParams = { params: Promise<{ lang: string }> };

async function resolveLocale(params: PageParams["params"]): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/",
    title: dict.meta.home.title,
    description: dict.meta.home.description,
    siteName: `${site.name} — ${site.mark}`,
  });
}

const marqueeItems = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Motion",
  "Node.js",
  "GSAP",
  "Figma",
];

export default async function HomePage({ params }: PageParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const projects = await getPublicProjects(locale);

  const railItems: RailItem[] = projects.map((project) => ({
    slug: project.slug,
    title: project.title,
    category: project.category,
    cover: project.cover,
    year: project.year,
  }));

  const pageUrl = absoluteUrl(localePath(locale, "/"));
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${pageUrl}#page`,
    url: pageUrl,
    name: dict.meta.home.title,
    description: dict.meta.home.description,
    inLanguage: locale === "id" ? "id-ID" : "en-US",
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    mainEntity: { "@id": personId },
    breadcrumb: breadcrumbJsonLd(locale, [{ name: dict.nav.items.about, path: "/" }]),
  };

  return (
    <>
      <JsonLd data={homeJsonLd} />
      <Hero locale={locale} dict={dict} />

      <div className="border-y border-line bg-paper py-5 text-ink sm:py-6">
        <Marquee items={marqueeItems} duration={46} />
      </div>

      <AboutMe locale={locale} dict={dict} />
      <Skills copy={dict.home.skills} />
      <TechStack copy={dict.home.techStack} />
      <Process locale={locale} copy={dict.home.process} />

      {railItems.length > 0 ? (
        <div className="border-t border-line">
          <HorizontalRail items={railItems} locale={locale} copy={dict.home.rail} />
        </div>
      ) : null}

      <div className="pb-20 pt-20 sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28">
        <CtaPanel
          eyebrow={dict.home.cta.eyebrow}
          title={[
            { text: dict.home.cta.titleLead },
            { text: dict.home.cta.titleItalic, className: "italic text-accent-deep" },
          ]}
          text={dict.home.cta.text}
          primary={{ href: localePath(locale, "/contact"), label: dict.home.cta.primary }}
          secondary={{
            href: localePath(locale, "/case-studies"),
            label: dict.home.cta.secondary,
          }}
        />
      </div>
    </>
  );
}
