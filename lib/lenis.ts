import type Lenis from "lenis";


let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToTop() {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.1 });
    return;
  }
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/** Lock page scrolling while an overlay (e.g. the mobile menu) is open. */
export function lockScroll(locked: boolean) {
  const lenis = getLenis();
  if (locked) {
    lenis?.stop();
    document.documentElement.dataset.scrollLocked = "true";
    if (!lenis) document.documentElement.style.overflow = "hidden";
  } else {
    lenis?.start();
    delete document.documentElement.dataset.scrollLocked;
    document.documentElement.style.overflow = "";
  }
}
