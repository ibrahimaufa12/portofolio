import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CaseStudyRow } from "@/components/projects/CaseStudyRow";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Reveal } from "@/components/animations/Reveal";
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
    path: "/case-studies",
    title: dict.meta.caseStudies.title,
    description: dict.meta.caseStudies.description,
    siteName: `${site.name} — ${site.mark}`,
  });
}

export default async function CaseStudiesPage({ params }: PageParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const projects = await getPublicProjects(locale);
  const hero = dict.caseStudies.hero;
  const jsonLd = [
    collectionPageJsonLd({
      locale,
      path: "/case-studies",
      title: dict.meta.caseStudies.title,
      description: dict.meta.caseStudies.description,
      items: projects.map((project) => ({
        name: project.title,
        path: `/case-studies/${project.slug}`,
        image: project.cover,
      })),
    }),
    breadcrumbJsonLd(locale, [
      { name: dict.nav.items.about, path: "/" },
      { name: dict.nav.items.caseStudies, path: "/case-studies" },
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
        aside={
          <div className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-7">
            <p className="eyebrow text-faint">{hero.asideTitle}</p>
            <ul className="mt-4 space-y-3">
              {hero.inside.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.9375rem] font-medium text-ink/85">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-lime text-charcoal">
                    <Check aria-hidden="true" className="size-3" strokeWidth={2.5} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="container-page pb-24 pt-14 sm:pb-28 lg:pb-36 lg:pt-20">
        {projects.length === 0 ? (
          <Reveal y={18}>
            <div className="rounded-[1.75rem] border border-dashed border-ink/20 bg-surface px-6 py-16 text-center">
              <p className="font-serif text-[1.85rem] leading-tight tracking-[-0.02em] text-ink">
                {dict.caseStudies.empty.title}
              </p>
              <p className="mx-auto mt-3 max-w-lg text-[0.9375rem] leading-[1.75] text-muted">
                {dict.caseStudies.empty.text}
              </p>
            </div>
          </Reveal>
        ) : (
          <div>
            {projects.map((project, index) => (
              <CaseStudyRow
                key={project.slug}
                project={project}
                index={index}
                locale={locale}
                copy={dict.caseStudies.row}
              />
            ))}
          </div>
        )}
      </section>

      <div className="pb-20 sm:pb-24 lg:pb-28">
        <CtaPanel
          eyebrow={dict.caseStudies.cta.eyebrow}
          title={[
            { text: dict.caseStudies.cta.titleLead },
            { text: dict.caseStudies.cta.titleItalic, className: "italic text-accent-deep" },
          ]}
          text={dict.caseStudies.cta.text}
          primary={{ href: localePath(locale, "/contact"), label: dict.caseStudies.cta.primary }}
          secondary={{
            href: localePath(locale, "/services"),
            label: dict.caseStudies.cta.secondary,
          }}
        />
      </div>
    </>
  );
}
