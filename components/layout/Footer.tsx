import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav, site, socials } from "@/data/site-config";
import type { Dictionary } from "@/data/i18n";
import { Logo, LogoMark } from "@/components/navigation/Logo";
import { BackToTop } from "@/components/navigation/BackToTop";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { isPublishableHref } from "@/lib/utils";
import { fillTemplate, localePath, type Locale } from "@/lib/i18n";

const footerHeading = "font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ivory/45";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { footer, nav: navCopy, site: siteCopy, common, services } = dict;

  return (
    <footer className="relative overflow-hidden bg-charcoal text-ivory">
      <div aria-hidden="true" className="bg-dotgrid-light pointer-events-none absolute inset-0 opacity-[0.18]" />

      <div className="container-page relative pb-8 pt-16 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Logo
              tone="light"
              locale={locale}
              ariaLabel={fillTemplate(common.logoAria, { mark: site.mark, name: site.name })}
            />
            <p className="mt-6 max-w-sm text-[0.9875rem] leading-[1.75] text-ivory/60">{siteCopy.tagline}</p>
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-ivory/12 px-3.5 py-2 text-[0.8125rem] font-semibold text-ivory">
              <span aria-hidden="true" className="size-2 animate-status rounded-full bg-lime" />
              {siteCopy.availabilityLabel}
            </p>
          </div>

          {/* Explore */}
          <nav aria-label={navCopy.footerLabel} className="lg:col-span-2">
            <p className={footerHeading}>{navCopy.explore}</p>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(locale, item.href)}
                    className="u-line text-[0.9375rem] font-medium text-ivory/75 hover:text-ivory"
                  >
                    {navCopy.items[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="lg:col-span-2">
            <p className={footerHeading}>{footer.services}</p>
            <ul className="mt-5 space-y-3">
              {services.packages.items.map((pkg) => (
                <li key={pkg.id}>
                  <Link
                    href={`${localePath(locale, "/services")}#packages`}
                    className="u-line text-[0.9375rem] font-medium text-ivory/75 hover:text-ivory"
                  >
                    {pkg.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`${localePath(locale, "/services")}#faq`}
                  className="u-line text-[0.9375rem] font-medium text-ivory/75 hover:text-ivory"
                >
                  {services.faq.label}
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <p className={footerHeading}>{footer.connect}</p>
            <ul className="mt-5 space-y-3">
              {socials.map((social) => {
                const href = social.href;
                return (
                  <li key={social.label} className="flex items-center gap-2.5 text-[0.9375rem]">
                    <SocialIcon label={social.label} className="size-4 shrink-0 text-ivory/50" />
                    {isPublishableHref(href) ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="u-line inline-flex items-center gap-1 font-medium text-ivory/85 hover:text-ivory"
                      >
                        {social.label}
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </a>
                    ) : (
                      <span className="flex items-center gap-2 text-ivory/55">
                        {social.label}
                        <span className="rounded-full border border-ivory/15 px-2 py-0.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ivory/45">
                          {footer.notLinked}
                        </span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="mt-16 border-t border-ivory/10 pt-8 lg:mt-20">
          <p
            aria-hidden="true"
            className="flex select-none items-center justify-between gap-4 text-[clamp(5rem,19.5vw,18rem)] font-extrabold leading-[0.78] tracking-[-0.065em] text-ivory"
          >
            <span>{site.mark}</span>
            <LogoMark className="h-[0.6em] w-auto shrink-0 text-lime [--logo-shade:rgba(196,243,107,0.35)]" />
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-5 border-t border-ivory/10 pt-6 text-[0.8125rem] text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>{fillTemplate(footer.rights, { year: site.copyrightYear, name: site.name })}</p>
          <p className="hidden md:block">{footer.builtWith}</p>
          <BackToTop label={common.backToTop} />
        </div>
      </div>
    </footer>
  );
}
