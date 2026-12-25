"use client";

import { useEffect, useRef, useState } from "react";
import { EASE_QUINT } from "@/lib/motion";
import { site } from "@/data/site-config";
import type { Dictionary } from "@/data/i18n";
import { fillTemplate } from "@/lib/i18n";
import { LogoMark } from "@/components/navigation/Logo";

const COUNT_MS = 1050;
const EXIT_MS = 720;
const STORAGE_KEY = "ibraf-intro";

/**
 * First-visit preloader. The inline script in `app/layout.tsx` adds
 * `.intro-pending` to <html> before paint, which is what makes the overlay
 * visible (see globals.css). Without JavaScript, or for returning visitors and
 * reduced-motion users, the overlay never appears.
 */
export function Preloader({ copy }: { copy: Dictionary["preloader"] }) {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const leavingRef = useRef(false);

  useEffect(() => {
    const root = document.documentElement;

    const finish = () => {
      root.classList.remove("intro-pending");
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* storage can be unavailable in private modes — the intro still finishes */
      }
    };

    // Returning visitor, reduced motion, or no inline script: nothing to play.
    if (!root.classList.contains("intro-pending")) return;

    let raf = 0;
    let exitTimer = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / COUNT_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else if (!leavingRef.current) {
        leavingRef.current = true;
        setLeaving(true);
        exitTimer = window.setTimeout(finish, EXIT_MS + 60);
      }
    };
    raf = requestAnimationFrame(tick);

    // Safety net: never let the overlay trap the page if something interrupts.
    const failsafe = window.setTimeout(finish, 4200);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(exitTimer);
      window.clearTimeout(failsafe);
    };
  }, []);

  const digit = String(count).padStart(3, "0");

  return (
    <div
      aria-hidden="true"
      className="intro-preloader fixed inset-0 z-[100] flex-col justify-between bg-paper px-5 py-6 text-ink sm:px-8 sm:py-8"
      style={{
        transform: leaving ? "translate3d(0, -101%, 0)" : "translate3d(0, 0, 0)",
        transition: `transform ${EXIT_MS}ms cubic-bezier(${EASE_QUINT.join(",")})`,
        pointerEvents: leaving ? "none" : "auto",
      }}
    >
      <div className="flex items-center justify-between">
        <span className="eyebrow text-muted">
          {fillTemplate(copy.topLine, { mark: site.mark, year: site.copyrightYear })}
        </span>
        <span className="eyebrow text-muted">{copy.eyebrowRole}</span>
      </div>

      <div className="flex flex-1 items-center justify-center">
        <p className="flex flex-wrap items-baseline justify-center gap-x-4 text-center font-serif text-[clamp(3rem,9vw,8rem)] leading-[0.95] tracking-[-0.03em]">
          <span>{site.name.split(" ")[0]}</span>
          <span className="italic text-accent-strong">{site.name.split(" ").slice(1).join(" ")}</span>
          <LogoMark
            className="inline-block h-[0.68em] w-auto self-center text-accent-strong [--logo-shade:var(--c-accent)]"
            style={{ animation: "spin 9s linear infinite" }}
          />
        </p>
      </div>

      <div>
        <div className="flex items-end justify-between gap-6">
          <span className="max-w-[16rem] text-sm leading-relaxed text-muted">
            {copy.tagline}
          </span>
          <span className="font-serif text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.8] tracking-[-0.04em] tabular-nums">
            {digit}
          </span>
        </div>
        <div className="mt-5 h-px w-full bg-line">
          <div
            className="h-px origin-left bg-ink"
            style={{ transform: `scaleX(${count / 100})`, transition: "transform 120ms linear" }}
          />
        </div>
      </div>
    </div>
  );
}
