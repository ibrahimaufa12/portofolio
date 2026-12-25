import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import { BlogBody } from "@/components/blog/BlogBody";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { getPublicPost } from "@/lib/content";
import { seedBlogPosts } from "@/data/blog";
import { site } from "@/data/site-config";
import { getDictionary } from "@/data/i18n";
import { fillTemplate, isLocale, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type PageParams = { params: Promise<{ lang: string; slug: string }> };

async function resolveLocale(lang: string): Promise<Locale> {
  if (!isLocale(lang)) notFound();
  return lang;
}

export function generateStaticParams() {
  return seedBlogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = isLocale(lang) ? lang : "en";
  const dict = getDictionary(locale);
  const post = await getPublicPost(locale, slug);
  if (!post) return { title: dict.notFound.metaTitle };

  return pageMetadata({
    locale,
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.excerpt,
    image: post.cover ?? undefined,
    article: true,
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

export default async function BlogArticlePage({ params }: PageParams) {
  const { lang, slug } = await params;
  const locale = await resolveLocale(lang);
  const dict = getDictionary(locale);
  const copy = dict.blog;
  const post = await getPublicPost(locale, slug);
  if (!post) notFound();

  const date = formatDate(post.publishedAt, locale);
  const readMinutes = Math.max(1, Math.round(post.body.split(/\s+/).length / 180));

  return (
    <>
      <article className="relative overflow-hidden pt-[7.5rem] lg:pt-40">
        <div className="container-page">
          <Link
            href={localePath(locale, "/blog")}
            className="u-line inline-flex items-center gap-2 text-[0.875rem] font-semibold text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {copy.back}
          </Link>

          <div className="mx-auto mt-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-faint">
              {date ? (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays aria-hidden="true" className="size-3.5" />
                  {date}
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="size-3.5" />
                {readMinutes} min
              </span>
            </div>
            <h1 className="display mt-5 text-[clamp(2.4rem,5.6vw,4.75rem)] leading-[0.98] text-ink">
              {post.title}
            </h1>
            <p className="mt-6 text-[1.125rem] leading-[1.75] text-muted sm:text-[1.2rem]">
              {post.excerpt}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={copy.tagsLabel}>
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-ink/10 bg-surface px-3 py-1.5 text-xs font-semibold text-ink/75"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {post.cover ? (
            <Reveal y={30} className="mx-auto mt-10 max-w-5xl">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border border-line bg-mist">
                <Image
                  src={post.cover}
                  alt={fillTemplate(copy.coverAlt, { title: post.title })}
                  fill
                  preload
                  sizes="(min-width: 1024px) 1024px, 94vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          ) : null}

          <div className="mx-auto mt-14 max-w-3xl border-t border-line pt-10">
            <BlogBody body={post.body} />
          </div>
        </div>
      </article>

      <div className="pb-20 pt-16 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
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
