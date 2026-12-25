"use client";

import { useEffect } from "react";

/**
 * Trailing desktop cursor: a small accent dot that tracks the pointer exactly
 * and a ring that lags slightly behind. Elements can opt into a larger ring
 * with `data-cursor` or a labelled variant with `data-cursor-label="View"`.
 *
 * Only enabled for fine pointers without a reduced-motion preference. On
 * touch devices and for reduced motion nothing renders and the native cursor
 * stays untouched.
 */
export function Cursor() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduce) return;

    const root = document.documentElement;
    const dot = document.createElement("div");
    const ring = document.createElement("div");
    const label = document.createElement("span");
    dot.className = "cursor-dot";
    dot.setAttribute("aria-hidden", "true");
    ring.className = "cursor-ring";
    ring.setAttribute("aria-hidden", "true");
    ring.dataset.mode = "idle";
    label.className = "cursor-label";
    ring.appendChild(label);
    root.appendChild(dot);
    root.appendChild(ring);
    root.classList.add("has-cursor");

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let ringX = pointerX;
    let ringY = pointerY;
    let raf = 0;
    let visible = false;

    const render = () => {
      ringX += (pointerX - ringX) * 0.18;
      ringY += (pointerY - ringY) * 0.18;
      dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      raf = requestAnimationFrame(render);
    };

    const show = () => {
      if (visible) return;
      visible = true;
      root.classList.add("cursor-ready");
    };

    const hide = () => {
      visible = false;
      root.classList.remove("cursor-ready");
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      show();

      const target = event.target instanceof Element ? event.target.closest("[data-cursor], a, button, [role='button'], label, summary") : null;
      const labelled = target?.closest("[data-cursor-label]");
      const text = labelled?.getAttribute("data-cursor-label") ?? "";

      if (text) {
        ring.dataset.mode = "label";
        label.textContent = text;
      } else if (target && !target.hasAttribute("data-cursor-none")) {
        ring.dataset.mode = "hover";
        label.textContent = "";
      } else {
        ring.dataset.mode = "idle";
        label.textContent = "";
      }
    };

    const onLeave = () => hide();
    const onDown = () => {
      ring.style.opacity = "0.6";
    };
    const onUp = () => {
      ring.style.opacity = "";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      root.classList.remove("has-cursor", "cursor-ready");
      dot.remove();
      ring.remove();
    };
  }, []);

  return null;
}
