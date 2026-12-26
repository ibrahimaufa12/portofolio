import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Clock,
  Info,
  Minus,
  Sparkles,
} from "lucide-react";

import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { SplitText } from "@/components/animations/SplitText";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { LogoMark } from "@/components/navigation/Logo";
import { site } from "@/data/site-config";
import { getDictionary } from "@/data/i18n";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, businessId, websiteId } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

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
    path: "/services",
    title: dict.meta.services.title,
    description: dict.meta.services.description,
    siteName: `${site.name} — ${site.mark}`,
  });
}

const sectionHead = "display text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.02] text-ink";

export default async function ServicesPage({ params }: PageParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const s = dict.services;
  const { packages, comparison, addons, timeline, faq } = s;
  const pageUrl = absoluteUrl(localePath(locale, "/services"));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: dict.meta.services.title,
      description: dict.meta.services.description,
      url: pageUrl,
      provider: { "@id": businessId },
      areaServed: { "@type": "Country", name: "Indonesia" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: s.packages.label,
        itemListElement: packages.items.map((pkg) => ({
          "@type": "Offer",
          name: pkg.name,
          description: pkg.summary,
          priceCurrency: "IDR",
          price: pkg.priceLabel.replace(/[^\d]/g, ""),
          url: `${pageUrl}#packages`,
          itemOffered: {
            "@type": "Service",
            name: pkg.name,
            description: pkg.audience,
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${pageUrl}#page`,
      url: pageUrl,
      name: dict.meta.services.title,
      description: dict.meta.services.description,
      inLanguage: locale === "id" ? "id-ID" : "en-US",
      isPartOf: { "@id": websiteId },
    },
    breadcrumbJsonLd(locale, [
      { name: dict.nav.items.about, path: "/" },
      { name: dict.nav.items.services, path: "/services" },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        index={s.hero.index}
        eyebrow={s.hero.eyebrow}
        title={[
          { text: s.hero.titleLead },
          { text: s.hero.titleItalic, className: "italic text-accent-strong" },
          { text: s.hero.titleThird },
        ]}
        lead={s.hero.lead}
        aside={
          <div className="rounded-[1.5rem] border border-line bg-surface p-6 sm:p-7">
            <p className="eyebrow text-faint">{s.hero.asideTitle}</p>
            <p className="mt-3 text-[0.9875rem] leading-[1.7] text-muted">
              {s.hero.asideText}
            </p>
            <Link
              href={localePath(locale, "/contact")}
              className="u-line mt-4 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-ink"
            >
              {s.hero.asideLink}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        }
      />

      {/* ---------------------------------------------------------------- */}
      {/*  Packages                                                        */}
      {/* ---------------------------------------------------------------- */}
      <section id="packages" className="container-page scroll-mt-28 pb-24 pt-16 sm:pb-28 lg:pb-32 lg:pt-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="01">{s.packages.label}</SectionLabel>
            <h2 className={cn(sectionHead, "mt-5")}>
              {s.packages.titleLead}
              <em className="italic text-accent-strong">{s.packages.titleItalic}</em>
            </h2>
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {packages.items.map((pkg, index) => {
            const highlight = pkg.highlighted;
            return (
              <Reveal key={pkg.id} delay={index * 0.08} y={34} className="h-full">
                <article
                  className={cn(
                    "relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] p-7 sm:p-8",
                    highlight
                      ? "bg-charcoal text-ivory lg:-my-3 lg:py-11"
                      : "border border-line bg-surface text-ink",
                  )}
                >
                  {highlight ? (
                    <>
                      <div
                        aria-hidden="true"
                        className="bg-dotgrid-light pointer-events-none absolute inset-0 -z-10 opacity-40"
                      />
                      <LogoMark className="pointer-events-none absolute -right-6 -top-8 -z-10 h-[15rem] w-auto text-ivory/[0.07] [--logo-shade:rgba(243,240,232,0.04)]" />
                    </>
                  ) : null}

                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={cn(
                        "eyebrow",
                        highlight ? "text-lime" : "text-accent-strong",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")} — {pkg.audience}
                    </span>
                  </div>

                  <div className="mt-8 flex items-start justify-between gap-4">
                    <h3
                      className={cn(
                        "font-serif text-[2.75rem] leading-[0.95] tracking-[-0.025em]",
                        highlight ? "text-ivory" : "text-ink",
                      )}
                    >
                      {pkg.name}
                    </h3>
                    {highlight ? (
                      <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] text-charcoal">
                        <Sparkles aria-hidden="true" className="size-3" />
                        {s.packages.mostChosen}
                      </span>
                    ) : null}
                  </div>

                  <p
                    className={cn(
                      "mt-4 text-[0.9875rem] leading-[1.72]",
                      highlight ? "text-ivory/70" : "text-muted",
                    )}
                  >
                    {pkg.summary}
                  </p>

                  <div
                    className={cn(
                      "mt-7 border-t pt-6",
                      highlight ? "border-ivory/12" : "border-line",
                    )}
                  >
                    <p
                      className={cn(
                        "eyebrow",
                        highlight ? "text-ivory/50" : "text-faint",
                      )}
                    >
                      {s.packages.investment}
                    </p>
                    <p
                      className={cn(
                        "mt-2 font-serif text-[1.95rem] leading-[1.05] tracking-[-0.02em]",
                        highlight ? "text-ivory" : "text-ink",
                      )}
                    >
                      {pkg.priceLabel}
                    </p>
                  </div>

                  <ul
                    className={cn(
                      "mt-7 space-y-3.5 border-t pt-7 text-[0.9375rem]",
                      highlight ? "border-ivory/12" : "border-line",
                    )}
                  >
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span
                          className={cn(
                            "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                            highlight ? "bg-lime text-charcoal" : "bg-mist text-ink",
                          )}
                        >
                          <Check aria-hidden="true" className="size-3" strokeWidth={2.5} />
                        </span>
                        <span
                          className={cn(
                            "font-medium leading-snug",
                            highlight ? "text-ivory/90" : "text-ink/85",
                          )}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-9">
                    <ButtonLink
                      href={`${localePath(locale, "/contact")}?package=${pkg.id}`}
                      variant={highlight ? "light" : "outline"}
                      size="lg"
                      className="w-full"
                      aria-label={`${pkg.cta}${s.packages.ctaAriaSuffix}`}
                    >
                      {pkg.cta}
                    </ButtonLink>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal y={18} className="mt-8 lg:mt-12">
          <div className="flex items-start gap-3 rounded-[1.5rem] border border-line bg-surface px-5 py-4 text-[0.875rem] leading-relaxed text-muted sm:gap-4 sm:px-6">
            <Info aria-hidden="true" className="mt-0.5 hidden size-4 shrink-0 text-accent-strong sm:block" />
            <p className="flex-1">{s.packages.priceNote}</p>
          </div>
        </Reveal>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/*  Comparison                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section id="comparison" className="scroll-mt-28 border-y border-line bg-mist">
        <div className="container-page py-24 sm:py-28 lg:py-32">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <SectionLabel index="02">{s.comparison.label}</SectionLabel>
              <h2 className={cn(sectionHead, "mt-5")}>
                {s.comparison.titleLead}
                <em className="italic text-accent-strong">{s.comparison.titleItalic}</em>
              </h2>
            </div>
            <p className="max-w-sm text-[0.9875rem] leading-[1.7] text-muted lg:pb-1">
              {s.comparison.intro}
            </p>
          </div>

          <Reveal y={26} className="mt-10 lg:mt-14">
            <div className="no-scrollbar relative overflow-x-auto rounded-[1.75rem] border border-line bg-surface">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <caption className="sr-only">{s.comparison.caption}</caption>
                <thead>
                  <tr className="border-b border-line">
                    <th
                      scope="col"
                      className="w-[30%] px-6 py-6 align-bottom font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-faint sm:px-8"
                    >
                      {s.comparison.includedHeader}
                    </th>
                    {packages.items.map((pkg, columnIndex) => (
                      <th
                        key={pkg.id}
                        scope="col"
                        className={cn(
                          "w-[23.33%] px-6 py-6 align-bottom sm:px-7",
                          pkg.highlighted && "bg-charcoal text-ivory",
                        )}
                      >
                        <span
                          className={cn(
                            "block font-mono text-[0.625rem] font-medium uppercase tracking-[0.16em]",
                            pkg.highlighted ? "text-lime" : "text-accent-strong",
                          )}
                        >
                          {pkg.highlighted
                            ? s.comparison.recommended
                            : String(columnIndex + 1).padStart(2, "0")}
                        </span>
                        <span className="mt-2 block font-serif text-[1.9rem] leading-none tracking-[-0.02em]">
                          {pkg.name}
                        </span>
                        <span
                          className={cn(
                            "mt-2 block text-[0.8125rem] font-medium",
                            pkg.highlighted ? "text-ivory/65" : "text-muted",
                          )}
                        >
                          {pkg.audience}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.rows.map((row) => (
                    <tr key={row.label} className="border-b border-line last:border-b-0">
                      <th
                        scope="row"
                        className="px-6 py-4 text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink sm:px-8 sm:py-5"
                      >
                        {row.label}
                      </th>
                      {row.cells.map((cell, cellIndex) => {
                        const highlight = packages.items[cellIndex]?.highlighted;
                        const empty = cell === "—";
                        return (
                          <td
                            key={cellIndex}
                            className={cn(
                              "px-6 py-4 text-[0.9375rem] sm:px-7 sm:py-5",
                              highlight && "bg-charcoal/[0.045]",
                            )}
                          >
                            {empty ? (
                              <span className="inline-flex items-center gap-2 text-faint">
                                <Minus aria-hidden="true" className="size-4" />
                                <span className="sr-only">{s.comparison.notIncluded}</span>
                              </span>
                            ) : cell === s.comparison.included ? (
                              <span className="inline-flex items-center gap-2 font-semibold text-ink">
                                <span className="grid size-5 place-items-center rounded-full bg-lime text-charcoal">
                                  <Check aria-hidden="true" className="size-3" strokeWidth={2.5} />
                                </span>
                                {s.comparison.included}
                              </span>
                            ) : (
                              <span className="font-medium text-ink/85">{cell}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/*  Add-ons                                                         */}
      {/* ---------------------------------------------------------------- */}
      <section id="add-ons" className="scroll-mt-28 bg-paper">
        <div className="container-page py-24 sm:py-28 lg:py-32">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionLabel index="03">{addons.label}</SectionLabel>
                <h2 className={cn(sectionHead, "mt-5")}>
                  {addons.titleLead}
                  <em className="italic text-accent-strong">{addons.titleItalic}</em>
                </h2>
                <p className="mt-5 max-w-md text-[1.0125rem] leading-[1.75] text-muted">
                  {addons.intro}
                </p>

              </div>
            </div>

            <ul className="lg:col-span-8">
              {addons.items.map((addon, index) => (
                <li key={addon.name} className="border-t border-line last:border-b">
                  <Reveal
                    y={22}
                    delay={index * 0.03}
                    className="group grid gap-3 py-7 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-8 sm:py-8"
                  >
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span className="eyebrow mt-1.5 w-6 shrink-0 text-faint transition-colors duration-500 group-hover:text-accent-strong">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-[1.3rem] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[1.45rem]">
                          {addon.name}
                        </h3>
                        <p className="mt-2 max-w-xl text-[0.9375rem] leading-[1.72] text-muted">
                          {addon.detail}
                        </p>
                      </div>
                    </div>
                    <p className="pl-10 font-serif text-[1.35rem] leading-tight tracking-[-0.015em] text-ink sm:pl-0 sm:text-right sm:text-[1.45rem]">
                      {addon.priceLabel}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/*  Timeline                                                        */}
      {/* ---------------------------------------------------------------- */}
      <section id="timeline" className="scroll-mt-28 border-y border-line bg-mist">
        <div className="container-page py-24 sm:py-28 lg:py-32">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <SectionLabel index="04">{timeline.label}</SectionLabel>
                <h2 className={cn(sectionHead, "mt-5")}>
                  {timeline.titleLead}
                  <em className="italic text-accent-strong">{timeline.titleItalic}</em>
                </h2>
                <p className="mt-5 max-w-md text-[1.0125rem] leading-[1.75] text-muted">
                  {timeline.intro}
                </p>
                <div className="mt-8 inline-flex items-start gap-3 rounded-[1.25rem] border border-line bg-surface px-4 py-3.5 text-[0.875rem] leading-relaxed text-muted">
                  <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-strong" />
                  <span>{timeline.note}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-line bg-surface p-6 sm:p-9">
                <ol className="relative">
                  {timeline.phases.map((phase, index) => {
                    const width = `${Math.round(((index + 1) / timeline.phases.length) * 100)}%`;
                    return (
                      <li
                        key={phase.phase}
                        className="border-b border-line py-6 first:pt-0 last:border-b-0 last:pb-0"
                      >
                        <Reveal
                          y={20}
                          delay={index * 0.05}
                          className="group grid grid-cols-[2.75rem_1fr] gap-4 sm:grid-cols-[3.5rem_1fr_auto] sm:items-center sm:gap-6"
                        >
                          <span className="font-serif text-[2.1rem] leading-none tracking-[-0.02em] text-faint transition-colors duration-500 group-hover:text-accent-strong">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <h3 className="text-[1.25rem] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[1.4rem]">
                              {phase.phase}
                            </h3>
                            <div className="mt-3 h-1 w-full max-w-xs overflow-hidden rounded-full bg-mist">
                              <div
                                className="h-full rounded-full bg-ink transition-colors duration-500 group-hover:bg-accent-strong"
                                style={{ width }}
                              />
                            </div>
                          </div>
                          <span className="col-start-2 justify-self-start rounded-full border border-ink/10 bg-paper px-3.5 py-1.5 text-[0.8125rem] font-semibold text-ink sm:col-start-3 sm:justify-self-end">
                            {phase.time}
                          </span>
                        </Reveal>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/*  FAQ                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section id="faq" className="scroll-mt-28 bg-paper">
        <div className="container-page py-24 sm:py-28 lg:py-32">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionLabel index="05">{faq.label}</SectionLabel>
                <SplitText
                  as="h2"
                  parts={[
                    { text: faq.titleLead },
                    { text: faq.titleItalic, className: "italic text-accent-strong" },
                  ]}
                  className={cn(sectionHead, "mt-5")}
                />
                <p className="mt-5 max-w-md text-[1.0125rem] leading-[1.75] text-muted">
                  {faq.intro}
                </p>
                <ButtonLink
                  href={localePath(locale, "/contact")}
                  variant="outline"
                  size="md"
                  className="mt-7"
                >
                  {faq.cta}
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-8">
              <Accordion items={faq.items} defaultOpen={0} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/*  Custom project CTA                                              */}
      {/* ---------------------------------------------------------------- */}
      <div className="pb-20 sm:pb-24 lg:pb-28">
        <CtaPanel
          eyebrow={s.cta.eyebrow}
          title={[
            { text: s.cta.titleLead },
            { text: s.cta.titleItalic, className: "italic text-accent-deep" },
          ]}
          text={s.cta.text}
          primary={{ href: `${localePath(locale, "/contact")}?package=custom`, label: s.cta.primary }}
          secondary={{ href: localePath(locale, "/work"), label: s.cta.secondary }}
          footnote={s.cta.footnote}
        />
      </div>
    </>
  );
}
