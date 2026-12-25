import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";

import { socials, site } from "@/data/site-config";
import { getDictionary } from "@/data/i18n";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { isPublishableHref } from "@/lib/utils";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { LogoMark } from "@/components/navigation/Logo";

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
    path: "/contact",
    title: dict.meta.contact.title,
    description: dict.meta.contact.description,
    siteName: `${site.name} — ${site.mark}`,
  });
}

export default async function ContactPage({ params }: PageParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const copy = dict.contact;
  const unlinkedCount = socials.filter((social) => !isPublishableHref(social.href)).length;

  return (
    <>
      <PageHero
        index={copy.hero.index}
        eyebrow={copy.hero.eyebrow}
        title={[
          { text: copy.hero.titleLead },
          { text: copy.hero.titleItalic, className: "italic text-accent-strong" },
        ]}
        titleClassName="mt-6 max-w-5xl text-[clamp(2.5rem,6.2vw,5.75rem)] font-extrabold leading-[0.97] tracking-[-0.05em] text-ink"
        lead={copy.hero.lead}
      />

      <section className="container-page pb-24 pt-14 sm:pb-28 lg:pb-32 lg:pt-20">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Form */}
          <Reveal y={28} className="lg:col-span-7">
            <div className="rounded-[2rem] border border-line bg-surface p-6 sm:p-8 lg:p-10">
              <p className="eyebrow text-accent-strong">{copy.formCard.eyebrow}</p>
              <h2 className="display mt-3 text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.02] text-ink">
                {copy.formCard.title}
              </h2>
              <p className="mt-3 max-w-lg text-[0.9375rem] leading-[1.7] text-muted">
                {copy.formCard.introBefore}
                <span className="font-semibold text-ink">{copy.formCard.introStrong}</span>
                {copy.formCard.introAfter}
              </p>

              <div className="mt-8">
                <Suspense
                  fallback={
                    <div
                      aria-hidden="true"
                      className="h-[62rem] animate-pulse rounded-[1.5rem] border border-line bg-paper"
                    />
                  }
                >
                  <ContactForm locale={locale} dict={dict} />
                </Suspense>
              </div>
            </div>
          </Reveal>

          {/* Sidebar */}
          <div className="space-y-5 lg:col-span-5">
            {/* Availability */}
            <Reveal y={28} delay={0.08}>
              <div className="relative isolate overflow-hidden rounded-[2rem] bg-charcoal p-7 text-ivory sm:p-8">
                <div
                  aria-hidden="true"
                  className="bg-dotgrid-light pointer-events-none absolute inset-0 -z-10 opacity-40"
                />
                <LogoMark className="pointer-events-none absolute -right-4 -top-8 -z-10 h-[14rem] w-auto text-ivory/[0.07] [--logo-shade:rgba(243,240,232,0.04)]" />

                <p className="inline-flex items-center gap-2.5 rounded-full border border-ivory/15 px-3.5 py-2 text-[0.8125rem] font-semibold text-ivory">
                  <span aria-hidden="true" className="size-2 animate-status rounded-full bg-lime" />
                  {dict.site.availabilityLabel}
                </p>

                <h2 className="mt-7 font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-[1] tracking-[-0.02em] text-ivory">
                  {copy.sidebar.titleLead}
                  <em className="italic text-lime">{copy.sidebar.titleItalic}</em>
                </h2>

                <dl className="mt-8 space-y-5 border-t border-ivory/12 pt-7">
                  <div className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ivory/10 text-lime">
                      <Clock aria-hidden="true" className="size-[1.15rem]" strokeWidth={1.75} />
                    </span>
                    <div>
                      <dt className="eyebrow text-ivory/50">{copy.sidebar.responseLabel}</dt>
                      <dd className="mt-1.5 text-[0.9875rem] font-semibold tracking-[-0.01em] text-ivory">
                        {dict.site.responseTime}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ivory/10 text-lime">
                      <MapPin aria-hidden="true" className="size-[1.15rem]" strokeWidth={1.75} />
                    </span>
                    <div>
                      <dt className="eyebrow text-ivory/50">{copy.sidebar.locationLabel}</dt>
                      <dd className="mt-1.5 text-[0.9875rem] font-semibold tracking-[-0.01em] text-ivory">
                        {copy.sidebar.locationValue}
                      </dd>
                    </div>
                  </div>
                </dl>

                <p className="mt-7 border-t border-ivory/12 pt-5 text-[0.875rem] leading-relaxed text-ivory/60">
                  {copy.sidebar.noteBefore}
                  <span className="font-mono text-[0.75rem] text-ivory/80">
                    {copy.sidebar.noteCode}
                  </span>
                  {copy.sidebar.noteAfter}
                </p>
              </div>
            </Reveal>

            {/* Channels */}
            <Reveal y={28} delay={0.14}>
              <div className="rounded-[2rem] border border-line bg-surface p-7 sm:p-8">
                <p className="eyebrow text-faint">{copy.channels.eyebrow}</p>
                <ul className="mt-5 divide-y divide-line">
                  {socials.map((social) => {
                    const href = social.href;
                    return (
                      <li key={social.label} className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mist text-ink">
                          <SocialIcon label={social.label} className="size-[1.05rem]" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="eyebrow text-faint">{social.label}</p>
                          <p className="mt-0.5 truncate text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">
                            {social.value}
                          </p>
                        </div>
                        {isPublishableHref(href) ? (
                          <a
                            href={href}
                            target={href.startsWith("http") ? "_blank" : undefined}
                            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                            aria-label={`${social.label}: ${social.value}`}
                            className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/10 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
                          >
                            <ArrowUpRight aria-hidden="true" className="size-4" />
                          </a>
                        ) : (
                          <span className="shrink-0 rounded-full border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-muted">
                            {copy.channels.notLinked}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {unlinkedCount > 0 ? (
                  <p className="mt-5 rounded-2xl bg-paper px-4 py-3.5 text-[0.8125rem] leading-relaxed text-muted">
                    {unlinkedCount === socials.length
                      ? copy.channels.unlinkedAll
                      : copy.channels.unlinkedPartial}
                    <span className="whitespace-nowrap font-mono text-[0.75rem] text-ink/75">
                      {copy.channels.code}
                    </span>{" "}
                    {unlinkedCount === socials.length
                      ? copy.channels.unlinkedEndAll
                      : copy.channels.unlinkedEndPartial}
                  </p>
                ) : null}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing statement */}
      <section className="border-t border-line bg-mist">
        <div className="container-page py-20 sm:py-24 lg:py-28">
          <Reveal y={26}>
            <p className="eyebrow flex items-center gap-3 text-muted">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-accent-strong" />
              {copy.closing.eyebrow}
            </p>
            <p className="display mt-6 max-w-5xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] text-ink">
              {copy.closing.titleLead}
              <em className="italic text-accent-strong">{copy.closing.titleItalic}</em>
            </p>
            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
              <p className="max-w-xl text-[1.0625rem] leading-[1.78] text-muted lg:col-span-8">
                {copy.closing.text}
              </p>
              <p className="text-[0.875rem] leading-relaxed text-muted lg:col-span-4 lg:text-right">
                {copy.closing.readFirst}
                <Link
                  href={`${localePath(locale, "/services")}#packages`}
                  className="u-line font-semibold text-ink"
                >
                  {copy.closing.compare}
                </Link>
                {copy.closing.middle}
                <Link
                  href={localePath(locale, "/case-studies")}
                  className="u-line font-semibold text-ink"
                >
                  {copy.closing.browse}
                </Link>
                {copy.closing.end}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
