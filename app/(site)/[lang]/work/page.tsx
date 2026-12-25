import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { WorkGallery } from "@/components/projects/WorkGallery";
import { SampleNotice } from "@/components/projects/SampleNotice";
import { Reveal } from "@/components/animations/Reveal";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { getPublicProjects } from "@/lib/content";
import { site } from "@/data/site-config";
import { getDictionary } from "@/data/i18n";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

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

  return (
    <>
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
        <Reveal y={18}>
          <SampleNotice copy={dict.sampleNotice} className="mb-10" />
        </Reveal>

        <WorkGallery
          projects={projects}
          locale={locale}
          copy={{ ...dict.workGallery, disabledTitle: dict.disabledAction.title }}
        />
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
