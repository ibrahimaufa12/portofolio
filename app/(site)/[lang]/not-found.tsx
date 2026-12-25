import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { nav } from "@/data/site-config";
import { getDictionary } from "@/data/i18n";
import { LogoMark } from "@/components/navigation/Logo";
import { isLocale, localePath } from "@/lib/i18n";
import { lang as rootLang } from "next/root-params";

export async function generateMetadata(): Promise<Metadata> {
  const raw = await rootLang();
  const locale = isLocale(raw ?? "") ? (raw as "en" | "id") : "en";
  const dict = getDictionary(locale);
  return {
    title: dict.notFound.metaTitle,
    description: dict.notFound.metaDescription,
    robots: { index: false, follow: true },
  };
}

export default async function NotFound() {
  const raw = await rootLang();
  const locale = isLocale(raw ?? "") ? (raw as "en" | "id") : "en";
  const dict = getDictionary(locale);
  const copy = dict.notFound;
  const suggestions = nav.filter((item) => item.href !== "/contact");

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-dotgrid-blue pointer-events-none absolute -right-16 top-28 -z-10 size-[22rem] rounded-full opacity-60 sm:size-[30rem]"
      />
      <LogoMark className="pointer-events-none absolute right-[-1rem] top-16 -z-10 h-[13rem] w-auto text-ink opacity-[0.06] [--logo-shade:currentColor] sm:h-[20rem] lg:right-[4%]" />

      <div className="container-page flex min-h-[82vh] flex-col justify-center pb-20 pt-36 lg:pb-24 lg:pt-40">
        <p className="eyebrow flex items-center gap-3 text-muted">
          <span aria-hidden="true" className="inline-block h-px w-8 bg-accent-strong" />
          {copy.eyebrow}
        </p>

        <p className="display mt-8 text-[clamp(6rem,22vw,17rem)] leading-[0.8] tracking-[-0.04em] text-ink">
          4<span className="italic text-accent-strong">0</span>4
        </p>

        <div className="mt-10 grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="display text-[clamp(2.3rem,4.8vw,4.25rem)] leading-[1] text-ink">
              {copy.headingBefore}
              <em className="italic text-accent-strong">{copy.headingItalic}</em>
            </h1>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.78] text-muted">
              {copy.text}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href={localePath(locale, "/")} variant="primary" size="lg">
                {copy.home}
              </ButtonLink>
              <ButtonLink
                href={localePath(locale, "/contact")}
                variant="outline"
                size="lg"
                icon={false}
              >
                {copy.contact}
              </ButtonLink>
            </div>
          </div>

          <nav aria-label={copy.navLabel} className="lg:col-span-5 lg:pl-10">
            <p className="eyebrow text-faint">{copy.explore}</p>
            <ul className="mt-4">
              {suggestions.map((item) => (
                <li key={item.href} className="border-t border-line last:border-b">
                  <Link
                    href={localePath(locale, item.href)}
                    className="group flex items-center justify-between gap-4 py-3.5 text-[1.05rem] font-semibold tracking-[-0.02em] text-ink transition-colors duration-300 hover:text-accent-strong"
                  >
                    {dict.nav.items[item.key]}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-[1.1rem] text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-strong"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
