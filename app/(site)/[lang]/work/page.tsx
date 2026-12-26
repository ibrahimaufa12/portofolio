import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { WorkGallery } from "@/components/projects/WorkGallery";
import { Reveal } from "@/components/animations/Reveal";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { getPublicProjects } from "@/lib/content";
import { site } from "@/data/site-config";
import { getDictionary } from "@/data/i18n";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/structured-data";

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
    path: "/work",
    title: dict.meta.work.title,
    description: dict.meta.work.description,
    siteName: `${site.name} — ${site.mark}`,
  });
}

export default async function WorkPage({ params }: PageParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const projects = await getPublicProjects(locale);
  const categoriesInUse = new Set(projects.map((project) => project.category)).size;
  const hero = dict.work.hero;
  const jsonLd = [
    collectionPageJsonLd({
      locale,
      path: "/work",
      title: dict.meta.work.title,
      description: dict.meta.work.description,
      items: projects.map((project) => ({
        name: project.title,
        path: `/case-studies/${project.slug}`,
        image: project.cover,
      })),
    }),
    breadcrumbJsonLd(locale, [
      { name: dict.nav.items.about, path: "/" },
      { name: dict.nav.items.work, path: "/work" },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        index={hero.index}
        eyebrow={hero.eyebrow}
        title={[
          { text: hero.titleLead },
          { text: hero.titleItalic, className: "italic text-accent-strong" },
        ]}
        lead={hero.lead}
        meta={[
          { label: hero.meta.projects, value: String(projects.length).padStart(2, "0") },
          { label: hero.meta.categories, value: String(categoriesInUse).padStart(2, "0") },
          { label: hero.meta.builtWith, value: hero.meta.builtWithValue },
          { label: hero.meta.status, value: hero.meta.statusValue },
        ]}
      />

      <section className="container-page pb-24 pt-12 sm:pb-28 lg:pb-36 lg:pt-16">
        {projects.length === 0 ? (
          <Reveal y={18}>
            <div className="rounded-[1.75rem] border border-dashed border-ink/20 bg-surface px-6 py-16 text-center">
              <p className="font-serif text-[1.85rem] leading-tight tracking-[-0.02em] text-ink">
                {dict.work.empty.title}
              </p>
              <p className="mx-auto mt-3 max-w-lg text-[0.9375rem] leading-[1.75] text-muted">
                {dict.work.empty.text}
              </p>
            </div>
          </Reveal>
        ) : (
          <WorkGallery projects={projects} locale={locale} copy={dict.workGallery} />
        )}
      </section>

      <div className="pb-20 sm:pb-24 lg:pb-28">
        <CtaPanel
          eyebrow={dict.work.cta.eyebrow}
          title={[
            { text: dict.work.cta.titleLead },
            { text: dict.work.cta.titleItalic, className: "italic text-accent-deep" },
          ]}
          text={dict.work.cta.text}
          primary={{ href: localePath(locale, "/contact"), label: dict.work.cta.primary }}
          secondary={{
            href: localePath(locale, "/case-studies"),
            label: dict.work.cta.secondary,
          }}
        />
      </div>
    </>
  );
}
