"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { nav, site } from "@/data/site-config";
import type { Dictionary } from "@/data/i18n";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/navigation/Logo";
import { ThemeToggle } from "@/components/navigation/ThemeToggle";
import { LanguageToggle } from "@/components/navigation/LanguageToggle";
import { Magnetic } from "@/components/animations/Magnetic";
import { EASE, EASE_QUINT } from "@/lib/motion";
import { lockScroll } from "@/lib/lenis";
import { cn } from "@/lib/utils";
import { localePath, stripLocalePrefix, type Locale } from "@/lib/i18n";

export type NavbarCopy = {
  nav: Dictionary["nav"];
  theme: Dictionary["theme"];
  language: Dictionary["language"];
  common: Pick<Dictionary["common"], "startProject" | "logoAria">;
};

type NavbarProps = {
  locale: Locale;
  copy: NavbarCopy;
  availabilityLabel: string;
  /** Prebuilt "role · location · replies …" line for the mobile menu. */
  statusLine: string;
};

function localizedNav(locale: Locale, copy: NavbarCopy) {
  return nav.map((item) => ({
    canonicalHref: item.href,
    href: localePath(locale, item.href),
    label: copy.nav.items[item.key],
  }));
}

function isRouteActive(pathname: string | null, canonicalHref: string) {
  if (!pathname) return false;
  const current = stripLocalePrefix(pathname);
  if (canonicalHref === "/") return current === "/";
  return current === canonicalHref || current.startsWith(`${canonicalHref}/`);
}

/* ------------------------------------------------------------------ */
/*  Static top bar (shared by the Suspense fallback and the live nav)  */
/* ------------------------------------------------------------------ */

function TopBar({
  pathname,
  scrolled,
  hidden,
  locale,
  copy,
  onOpenMenu,
  menuButtonRef,
}: {
  pathname: string | null;
  scrolled: boolean;
  hidden: boolean;
  locale: Locale;
  copy: NavbarCopy;
  onOpenMenu?: () => void;
  menuButtonRef?: React.RefObject<HTMLButtonElement | null>;
}) {
  const items = localizedNav(locale, copy);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color,backdrop-filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        scrolled ? "border-line bg-paper/85 backdrop-blur-xl" : "border-transparent bg-transparent",
        hidden ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-4 lg:h-20">
        <Logo
          locale={locale}
          ariaLabel={copy.common.logoAria
            .replace("{mark}", site.mark)
            .replace("{name}", site.name)}
        />

        <nav aria-label={copy.nav.primaryLabel} className="hidden items-center gap-0.5 lg:flex">
          {items.map((item) => {
            const active = isRouteActive(pathname, item.canonicalHref);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[0.9375rem] font-medium tracking-[-0.01em] transition-colors duration-300",
                  active ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-mist"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent-strong transition-opacity duration-300",
                    active ? "opacity-100" : "opacity-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle
            locale={locale}
            label={copy.language.shortLabel}
            ariaLabel={copy.language.switchTo}
            pathname={pathname}
          />
          <ThemeToggle copy={copy.theme} />
          <div className="hidden sm:block">
            <Magnetic>
              <ButtonLink href={localePath(locale, "/contact")} variant="accent" size="sm">
                {copy.common.startProject}
              </ButtonLink>
            </Magnetic>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={onOpenMenu}
            aria-label={copy.nav.openMenu}
            aria-haspopup="dialog"
            className="inline-flex h-11 items-center gap-2.5 rounded-full border border-ink/15 px-4 text-sm font-semibold text-ink transition-colors duration-300 hover:border-ink lg:hidden"
          >
            <span className="hidden sm:inline">{copy.nav.openMenu}</span>
            <span aria-hidden="true" className="flex flex-col gap-[5px]">
              <span className="block h-[1.5px] w-4 rounded-full bg-ink" />
              <span className="block h-[1.5px] w-4 rounded-full bg-ink" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

function NavbarFallback({ locale, copy }: { locale: Locale; copy: NavbarCopy }) {
  return <TopBar pathname={null} scrolled={false} hidden={false} locale={locale} copy={copy} />;
}

/* ------------------------------------------------------------------ */
/*  Live navbar                                                        */
/* ------------------------------------------------------------------ */

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

function NavbarClient({ locale, copy, availabilityLabel, statusLine }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const items = localizedNav(locale, copy);

  /* Transparent at the top → paper + blur once scrolled; tuck away on scroll
     down, return on scroll up. */
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 16);
      if (y > 640 && y > lastY + 6) setHidden(true);
      else if (y < lastY - 6 || y < 220) setHidden(false);
      lastY = y;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close the menu whenever the route changes (adjust state during render so
     no extra effect pass is needed). */
  const [renderedPath, setRenderedPath] = useState(pathname);
  if (renderedPath !== pathname) {
    setRenderedPath(pathname);
    if (open) setOpen(false);
  }

  /* Lock scrolling, focus the close button, close on Escape. */
  useEffect(() => {
    if (!open) return;
    const menuButton = menuButtonRef.current;
    lockScroll(true);
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      lockScroll(false);
      menuButton?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <TopBar
        pathname={pathname}
        scrolled={scrolled}
        hidden={hidden}
        locale={locale}
        copy={copy}
        onOpenMenu={() => setOpen(true)}
        menuButtonRef={menuButtonRef}
      />

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label={copy.nav.siteMenuLabel}
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.65, ease: EASE_QUINT }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto overscroll-contain bg-charcoal text-ivory lg:hidden"
            data-lenis-prevent
          >
            <div aria-hidden="true" className="bg-dotgrid-light pointer-events-none absolute inset-0 opacity-40" />

            <div className="container-page relative flex h-[72px] shrink-0 items-center justify-between gap-3">
              <Logo
                tone="light"
                locale={locale}
                onClick={() => setOpen(false)}
                ariaLabel={copy.common.logoAria
                  .replace("{mark}", site.mark)
                  .replace("{name}", site.name)}
              />
              <div className="flex items-center gap-2">
                <LanguageToggle
                  locale={locale}
                  label={copy.language.shortLabel}
                  ariaLabel={copy.language.switchTo}
                  tone="light"
                  pathname={pathname}
                />
                <ThemeToggle tone="light" copy={copy.theme} />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-ivory/20 px-4 text-sm font-semibold text-ivory transition-colors duration-300 hover:border-lime hover:text-lime"
                >
                  {copy.nav.close}
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>
            </div>

            <motion.nav
              aria-label={copy.nav.mobileLabel}
              variants={listVariants}
              initial="hidden"
              animate="show"
              className="container-page relative flex flex-1 flex-col justify-center py-8"
            >
              {items.map((item, index) => {
                const active = isRouteActive(pathname, item.canonicalHref);
                return (
                  <motion.div key={item.href} variants={itemVariants}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-baseline gap-4 border-b border-ivory/10 py-4 sm:gap-6 sm:py-5"
                    >
                      <span className="eyebrow w-6 shrink-0 text-lime">{String(index + 1).padStart(2, "0")}</span>
                      <span
                        className={cn(
                          "font-serif text-[2.4rem] leading-[0.95] tracking-[-0.025em] transition-colors duration-300 sm:text-[3.25rem]",
                          active ? "text-lime" : "text-ivory group-hover:text-lime",
                        )}
                      >
                        {item.label}
                      </span>
                      {active ? <span aria-hidden="true" className="size-1.5 rounded-full bg-lime" /> : null}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="ml-auto size-6 shrink-0 self-center text-ivory/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6, ease: EASE }}
              className="container-page relative shrink-0 pb-8"
            >
              <div className="flex flex-col gap-5 border-t border-ivory/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-ivory">
                    <span aria-hidden="true" className="size-2 animate-status rounded-full bg-lime" />
                    {availabilityLabel}
                  </p>
                  <p className="mt-1.5 text-sm text-ivory/55">{statusLine}</p>
                </div>
                <ButtonLink
                  href={localePath(locale, "/contact")}
                  variant="light"
                  onClick={() => setOpen(false)}
                >
                  {copy.common.startProject}
                </ButtonLink>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

/**
 * Fixed site navigation. Wrapped in Suspense because `usePathname` can suspend
 * under Cache Components; the fallback is the same bar without the active pill.
 */
export function Navbar(props: NavbarProps) {
  return (
    <Suspense fallback={<NavbarFallback locale={props.locale} copy={props.copy} />}>
      <NavbarClient {...props} />
    </Suspense>
  );
}
