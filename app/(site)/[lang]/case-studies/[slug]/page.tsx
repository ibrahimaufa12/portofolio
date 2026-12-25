import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Lock, Quote } from "lucide-react";

import {
  getSeedProjectSlugs,
  getPublicAdjacentProjects,
  getPublicProject,
} from "@/lib/content";
import { hasResults, isLive, type Project, type ProjectVisual } from "@/data/projects";
import { site } from "@/data/site-config";
import { getDictionary } from "@/data/i18n";
import { fillTemplate, isLocale, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { ScrollText } from "@/components/animations/ScrollText";
import { BrowserFrame, PhoneFrame } from "@/components/ui/Frames";
import { ButtonLink } from "@/components/ui/Button";
import { DisabledAction } from "@/components/ui/DisabledAction";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { SampleNotice } from "@/components/projects/SampleNotice";
import { CaseStudyToc, type TocItem } from "@/components/projects/CaseStudyToc";
import { techMeta } from "@/components/projects/TechIcon";

type PageParams = { params: Promise<{ lang: string; slug: string }> };

async function resolveLocale(lang: string): Promise<Locale> {
  if (!isLocale(lang)) notFound();
  return lang;
}

export function generateStaticParams() {
  return getSeedProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = isLocale(lang) ? lang : "en";
  const dict = getDictionary(locale);
  const project = await getPublicProject(locale, slug);
  if (!project) return { title: dict.meta.caseStudyNotFound };

  const title = `${project.title} — ${dict.meta.caseStudySuffix}`;
  return pageMetadata({
    locale,
    path: `/case-studies/${project.slug}`,
    title,
    description: project.summary,
    image: project.cover,
    article: true,
    siteName: `${site.name} — ${site.mark}`,
  });
}

const paletteHexes: Record<ProjectVisual, string[]> = {
  business: ["#F3F0E8", "#242729", "#C4F36B", "#FFFFFF"],
  landing: ["#F3F0E8", "#242729", "#C4F36B", "#FFFFFF"],
  commerce: ["#F3F0E8", "#242729", "#C4F36B", "#FFFFFF"],
  corporate: ["#F3F0E8", "#242729", "#C4F36B", "#FFFFFF"],
  portfolio: ["#F3F0E8", "#242729", "#C4F36B", "#FFFFFF"],
  application: ["#F3F0E8", "#242729", "#C4F36B", "#FFFFFF"],
};

function previewUrl(project: Project) {
  if (isLive(project)) {
    return project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }
  const brand = project.demoBrand ?? project.slug;
  return `${brand.toLowerCase().replace(/[^a-z0-9]+/g, "")}.example`;
}

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0 lg:py-12">
      <Reveal y={22}>
        <p className="eyebrow text-accent-strong">{index}</p>
        <h2 className="mt-3 font-serif text-[clamp(2rem,3.3vw,2.85rem)] leading-[1.02] tracking-[-0.02em] text-ink">
          {title}
        </h2>
      </Reveal>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Body({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`max-w-2xl text-[1.0125rem] leading-[1.82] text-muted sm:text-[1.0625rem] ${className ?? ""}`}>
      {children}
    </p>
  );
}

export default async function CaseStudyPage({ params }: PageParams) {
  const { lang, slug } = await params;
  const locale = await resolveLocale(lang);
  const dict = getDictionary(locale);
  const cs = dict.caseStudy;
  const project = await getPublicProject(locale, slug);
  if (!project) notFound();

  const { previous, next } = await getPublicAdjacentProjects(locale, slug);
  const showResults = hasResults(project);
  const titleWords = project.title.split(" ");
  const lastWord = titleWords.at(-1) ?? project.title;
  const firstWords = titleWords.slice(0, -1).join(" ");

  const hasScreenshots = Boolean(project.desktopImage || project.mobileImage);
  const toc: TocItem[] = [
    { id: "overview", label: cs.toc.overview },
    { id: "problem", label: cs.toc.problem },
    { id: "goals", label: cs.toc.goals },
    { id: "strategy", label: cs.toc.strategy },
    { id: "design", label: cs.toc.design },
    { id: "development", label: cs.toc.development },
    { id: "solution", label: cs.toc.solution },
    { id: "screenshots", label: cs.toc.screenshots },
    ...(showResults ? [{ id: "results", label: cs.toc.results }] : []),
    { id: "technologies", label: cs.toc.technologies },
  ];

  const meta = [
    { label: cs.metaLabels.industry, value: project.industry },
    { label: cs.metaLabels.duration, value: project.duration },
    { label: cs.metaLabels.projectType, value: project.projectType },
    { label: cs.metaLabels.role, value: project.role },
    { label: cs.metaLabels.year, value: project.year },
  ];

  const palette = paletteHexes[project.visual].map((hex, index) => ({
    name: cs.paletteNames[index] ?? hex,
    hex,
  }));

  const coverAlt = project.demoBrand
    ? fillTemplate(cs.coverAltBrand, { title: project.title, brand: project.demoBrand })
    : fillTemplate(cs.coverAlt, { title: project.title });
  const desktopAlt = project.demoBrand
    ? fillTemplate(cs.desktopAltBrand, { title: project.title, brand: project.demoBrand })
    : fillTemplate(cs.desktopAlt, { title: project.title });
  const mobileAlt = project.demoBrand
    ? fillTemplate(cs.mobileAltBrand, { title: project.title, brand: project.demoBrand })
    : fillTemplate(cs.mobileAlt, { title: project.title });

  return (
    <>
      <PageHero
        index={cs.hero.index}
        eyebrow={fillTemplate(cs.hero.eyebrow, { category: project.category, year: project.year })}
        title={[
          ...(firstWords ? [{ text: firstWords }] : []),
          { text: lastWord, className: "italic text-accent-strong" },
        ]}
        lead={
          <div className="space-y-6">
            <p>{project.summary}</p>
            {project.isSample ? <SampleNotice brand={project.demoBrand} copy={dict.sampleNotice} /> : null}
            <div className="flex flex-wrap items-center gap-3">
              {isLive(project) ? (
                <ButtonLink href={project.liveUrl} variant="accent" size="md">
                  {cs.hero.visitLive}
                </ButtonLink>
              ) : (
                <DisabledAction className="px-5 py-3" title={dict.disabledAction.title}>
                  <Lock aria-hidden="true" className="size-3.5" />
                  {cs.hero.notLinked}
                </DisabledAction>
              )}
              <ButtonLink href={localePath(locale, "/contact")} variant="outline" size="md">
                {cs.hero.discussSimilar}
              </ButtonLink>
            </div>
            {!isLive(project) ? (
              <p className="text-[0.8125rem] leading-relaxed text-muted">
                {project.isSample ? cs.hero.sampleNoLive : cs.hero.nonSampleNoLive}
              </p>
            ) : null}
          </div>
        }
      />

      <div className="container-page">
        <dl className="mt-12 grid gap-x-8 gap-y-6 border-t border-line py-7 sm:grid-cols-2 lg:grid-cols-5">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="eyebrow text-faint">{item.label}</dt>
              <dd className="mt-2 text-[0.9375rem] font-semibold leading-snug tracking-[-0.01em] text-ink">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Cover */}
      <div className="container-page mt-10 lg:mt-14">
        <Reveal y={34} duration={1}>
          <BrowserFrame url={previewUrl(project)}>
            <Image
              src={project.cover}
              alt={coverAlt}
              fill
              preload
              sizes="(min-width: 1440px) 1344px, 94vw"
              className="object-cover object-top"
            />
          </BrowserFrame>
        </Reveal>
        <p className="mt-4 text-center text-[0.8125rem] text-muted">
          {project.isSample ? cs.coverCaptionSample : cs.coverCaptionReal}
        </p>
      </div>

      {/* Body */}
      <div className="container-page mt-20 lg:mt-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="space-y-8">
              <CaseStudyToc items={toc} title={cs.tocTitle} />
              <div className="rounded-[1.5rem] border border-line bg-surface p-5">
                <p className="eyebrow text-faint">{cs.sidebar.eyebrow}</p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  {cs.sidebar.text}
                </p>
                <ButtonLink
                  href={localePath(locale, "/contact")}
                  variant="primary"
                  size="sm"
                  className="mt-5 w-full"
                >
                  {cs.sidebar.cta}
                </ButtonLink>
              </div>
            </div>
          </aside>

          <article className="lg:col-span-9 xl:col-span-8">
            <Section id="overview" index="01" title={cs.toc.overview}>
              <ScrollText
                text={project.overview}
                className="max-w-3xl text-[1.1875rem] leading-[1.72] text-ink/85 sm:text-[1.3rem] sm:leading-[1.68]"
              />
            </Section>

            <Section id="problem" index="02" title={cs.toc.problem}>
              <blockquote className="border-l-2 border-accent-strong pl-5 sm:pl-6">
                <Body className="max-w-2xl !text-ink/85">{project.problem}</Body>
              </blockquote>
            </Section>

            <Section id="goals" index="03" title={cs.toc.goals}>
              <ul className="grid gap-4 sm:grid-cols-2">
                {project.goals.map((goal, index) => (
                  <li
                    key={goal}
                    className="group flex gap-4 rounded-[1.5rem] border border-line bg-surface p-5 transition-colors duration-500 hover:border-ink/15 sm:p-6"
                  >
                    <span className="eyebrow mt-1 shrink-0 text-accent-strong">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.9875rem] font-medium leading-[1.65] tracking-[-0.005em] text-ink/85">
                      {goal}
                    </span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="strategy" index="04" title={cs.toc.strategy}>
              <Body>{project.strategy}</Body>
            </Section>

            <Section id="design" index="05" title={cs.toc.design}>
              <Body>{project.designDirection}</Body>
              <Reveal y={22} className="mt-8 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:grid-cols-2">
                <div className="bg-surface p-6">
                  <p className="eyebrow text-faint">{cs.paletteLabel}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {palette.map((swatch) => (
                      <div key={swatch.hex} className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="size-9 rounded-full border border-ink/10"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span>
                          <span className="block text-[0.8125rem] font-semibold text-ink">{swatch.name}</span>
                          <span className="block font-mono text-[0.625rem] uppercase tracking-[0.1em] text-faint">
                            {swatch.hex}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-surface p-6">
                  <p className="eyebrow text-faint">{cs.typographyLabel}</p>
                  <p className="mt-4 font-serif text-3xl leading-none tracking-[-0.02em] text-ink">
                    {cs.typographyDisplay} <em className="italic text-accent-strong">{cs.typographyItalic}</em>
                  </p>
                  <p className="mt-3 text-[0.8125rem] leading-relaxed text-muted">
                    {cs.typographyNote}
                  </p>
                </div>
              </Reveal>
            </Section>

            <Section id="development" index="06" title={cs.toc.development}>
              <Body>{project.development}</Body>
            </Section>

            <Section id="solution" index="07" title={cs.toc.solution}>
              <Body>{project.solution}</Body>
              <Reveal y={22} className="mt-8 rounded-[1.5rem] border border-line bg-surface p-6 sm:p-7">
                <p className="eyebrow text-faint">{cs.deliverableLabel}</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.9375rem] font-medium leading-snug text-ink/85">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-lime text-charcoal">
                        <Check aria-hidden="true" className="size-3" strokeWidth={2.5} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </Section>

            <Section id="screenshots" index="08" title={cs.toc.screenshots}>
              {hasScreenshots ? (
                <div className="grid items-center gap-10 lg:grid-cols-12">
                  {project.desktopImage ? (
                    <Reveal y={26} className={project.mobileImage ? "lg:col-span-8" : "lg:col-span-12"}>
                      <BrowserFrame url={previewUrl(project)}>
                        <Image
                          src={project.desktopImage}
                          alt={desktopAlt}
                          fill
                          sizes="(min-width: 1024px) 720px, 94vw"
                          className="object-cover object-top"
                        />
                      </BrowserFrame>
                      <p className="mt-4 text-center text-[0.8125rem] font-medium text-muted">
                        {cs.desktopCaption}
                      </p>
                    </Reveal>
                  ) : null}

                  {project.mobileImage ? (
                    <Reveal y={26} delay={0.12} className={project.desktopImage ? "lg:col-span-4" : "lg:col-span-12"}>
                      <div className="flex justify-center">
                        <PhoneFrame>
                          <Image
                            src={project.mobileImage}
                            alt={mobileAlt}
                            fill
                            sizes="240px"
                            className="object-cover object-top"
                          />
                        </PhoneFrame>
                      </div>
                      <p className="mt-4 text-center text-[0.8125rem] font-medium text-muted">
                        {cs.mobileCaption}
                      </p>
                    </Reveal>
                  ) : null}
                </div>
              ) : (
                <Body>{cs.screenshotsPlaceholder}</Body>
              )}
              {project.isSample ? (
                <p className="mt-6 text-[0.8125rem] leading-relaxed text-muted">
                  {cs.sampleScreenshotsNote}
                </p>
              ) : null}
            </Section>

            {showResults ? (
              <Section id="results" index="09" title={cs.toc.results}>
                <Reveal y={22}>
                  <div className="relative rounded-[1.75rem] bg-charcoal p-7 text-ivory sm:p-9">
                    <Quote aria-hidden="true" className="size-7 text-lime" />
                    <p className="mt-5 max-w-2xl font-serif text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.18] tracking-[-0.015em]">
                      {project.results}
                    </p>
                    <p className="mt-6 text-[0.8125rem] text-ivory/55">
                      {cs.resultsClientNote}
                    </p>
                  </div>
                </Reveal>
              </Section>
            ) : null}

            <Section id="technologies" index={showResults ? "10" : "09"} title={cs.toc.technologies}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.technologies.map((tech) => {
                  const { icon: Icon, role } = techMeta(tech);
                  const roleLabels = cs.techRoles as Record<string, string>;
                  return (
                    <li
                      key={tech}
                      className="flex items-center gap-4 rounded-[1.25rem] border border-line bg-surface p-4 pr-5"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mist text-ink">
                        <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                      </span>
                      <span>
                        <span className="block text-[0.9375rem] font-bold tracking-[-0.015em] text-ink">
                          {tech}
                        </span>
                        <span className="block font-mono text-[0.625rem] uppercase tracking-[0.14em] text-faint">
                          {roleLabels[role] ?? role}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              {!showResults ? (
                <p className="mt-6 text-[0.8125rem] leading-relaxed text-muted">
                  {cs.noResultsNoteBefore}
                  <span className="font-mono text-[0.75rem] text-ink/70">{cs.codeResults}</span>
                  {cs.noResultsNoteMiddle}
                  <span className="font-mono text-[0.75rem] text-ink/70">{cs.codeProjects}</span>
                  {cs.noResultsNoteAfter}
                </p>
              ) : null}
            </Section>
          </article>
        </div>
      </div>

      {/* Prev / next */}
      <div className="container-page mt-16 lg:mt-24">
        <div className="grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
          {previous ? (
            <Link
              href={localePath(locale, `/case-studies/${previous.slug}`)}
              className="group flex items-center gap-5 rounded-[1.5rem] border border-line bg-surface p-4 transition-colors duration-300 hover:border-ink/20 sm:p-5"
            >
              <span className="relative hidden aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-mist sm:block">
                <Image src={previous.cover} alt="" fill sizes="112px" className="object-cover" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="eyebrow flex items-center gap-2 text-muted">
                  <ArrowLeft aria-hidden="true" className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
                  {cs.prev}
                </span>
                <span className="mt-1.5 block truncate font-serif text-2xl leading-tight tracking-[-0.02em] text-ink">
                  {previous.title}
                </span>
              </span>
            </Link>
          ) : null}
          {next ? (
            <Link
              href={localePath(locale, `/case-studies/${next.slug}`)}
              className="group flex items-center gap-5 rounded-[1.5rem] border border-line bg-surface p-4 text-right transition-colors duration-300 hover:border-ink/20 sm:p-5"
            >
              <span className="min-w-0 flex-1">
                <span className="eyebrow flex items-center justify-end gap-2 text-muted">
                  {cs.next}
                  <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <span className="mt-1.5 block truncate font-serif text-2xl leading-tight tracking-[-0.02em] text-ink">
                  {next.title}
                </span>
              </span>
              <span className="relative hidden aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-mist sm:block">
                <Image src={next.cover} alt="" fill sizes="112px" className="object-cover" />
              </span>
            </Link>
          ) : null}
        </div>
      </div>

      <div className="pb-20 pt-20 sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28">
        <CtaPanel
          eyebrow={cs.cta.eyebrow}
          title={[
            { text: cs.cta.titleLead },
            { text: cs.cta.titleItalic, className: "italic text-accent-deep" },
          ]}
          text={cs.cta.text}
          primary={{ href: localePath(locale, "/contact"), label: cs.cta.primary }}
          secondary={{
            href: localePath(locale, "/case-studies"),
            label: cs.cta.secondary,
          }}
        />
      </div>
    </>
  );
}
