import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";

import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { getPublicPosts } from "@/lib/content";
import { site } from "@/data/site-config";
import { getDictionary } from "@/data/i18n";
import { fillTemplate, isLocale, localePath, type Locale } from "@/lib/i18n";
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
    path: "/blog",
    title: dict.meta.blog.title,
    description: dict.meta.blog.description,
    siteName: `${site.name} — ${site.mark}`,
  });
}

function formatDate(value: string | null, locale: Locale): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default async function BlogPage({ params }: PageParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const copy = dict.blog;
  const posts = await getPublicPosts(locale);
  const jsonLd = [
    collectionPageJsonLd({
      locale,
      path: "/blog",
      title: dict.meta.blog.title,
      description: dict.meta.blog.description,
      items: posts.map((post) => ({
        name: post.title,
        path: `/blog/${post.slug}`,
        image: post.cover,
      })),
    }),
    breadcrumbJsonLd(locale, [
      { name: dict.nav.items.about, path: "/" },
      { name: dict.nav.items.blog, path: "/blog" },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        index={copy.hero.index}
        eyebrow={copy.hero.eyebrow}
        title={[
          { text: copy.hero.titleLead },
          { text: copy.hero.titleItalic, className: "italic text-accent-strong" },
        ]}
        lead={copy.hero.lead}
      />

      <section className="container-page pb-24 pt-8 sm:pb-28 lg:pb-32">
        {posts.length === 0 ? (
          <p className="rounded-[1.75rem] border border-dashed border-ink/20 bg-surface px-6 py-16 text-center text-muted">
            {copy.empty}
          </p>
        ) : (
          <ul className="grid gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => {
              const href = localePath(locale, `/blog/${post.slug}`);
              const date = formatDate(post.publishedAt, locale);
              return (
                <li key={post.slug} className="h-full">
                  <Reveal y={26} delay={(index % 3) * 0.06} className="h-full">
                    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-ink/15 hover:shadow-[0_30px_60px_-42px_rgba(23,25,27,0.4)]">
                      <Link
                        href={href}
                        aria-label={fillTemplate(copy.readAria, { title: post.title })}
                        className="relative block aspect-[16/10] overflow-hidden bg-mist"
                      >
                        {post.cover ? (
                          <Image
                            src={post.cover}
                            alt={fillTemplate(copy.coverAlt, { title: post.title })}
                            fill
                            sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 94vw"
                            className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                          />
                        ) : (
                          <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-mist font-serif text-5xl text-faint">
                            IBRAF
                          </span>
                        )}
                      </Link>

                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-faint">
                          {date ? (
                            <span className="inline-flex items-center gap-1.5">
                              <CalendarDays aria-hidden="true" className="size-3.5" />
                              {date}
                            </span>
                          ) : null}
                          <span className="inline-flex items-center gap-1.5">
                            <Clock aria-hidden="true" className="size-3.5" />
                            {Math.max(1, Math.round(post.body.split(/\s+/).length / 180))} min
                          </span>
                        </div>

                        <h2 className="mt-4 font-serif text-[1.75rem] leading-[1.08] tracking-[-0.02em] text-ink">
                          <Link href={href} className="transition-colors duration-300 group-hover:text-accent-strong">
                            {post.title}
                          </Link>
                        </h2>
                        <p className="mt-3 text-[0.9375rem] leading-[1.72] text-muted">
                          {post.excerpt}
                        </p>

                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                          <ul className="flex flex-wrap gap-2" aria-label={copy.tagsLabel}>
                            {post.tags.map((tag) => (
                              <li
                                key={tag}
                                className="rounded-full border border-ink/10 bg-paper px-2.5 py-1 text-[0.6875rem] font-semibold text-ink/75"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                          <Link
                            href={href}
                            className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-ink transition-colors duration-300 group-hover:text-accent-strong"
                          >
                            <span className="u-line">{copy.readMore}</span>
                            <ArrowUpRight aria-hidden="true" className="size-4" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <div className="pb-20 sm:pb-24 lg:pb-28">
        <CtaPanel
          eyebrow={copy.cta.eyebrow}
          title={[
            { text: copy.cta.titleLead },
            { text: copy.cta.titleItalic, className: "italic text-accent-deep" },
          ]}
          text={copy.cta.text}
          primary={{ href: localePath(locale, "/contact"), label: copy.cta.primary }}
          secondary={{ href: localePath(locale, "/work"), label: copy.cta.secondary }}
        />
      </div>
    </>
  );
}
