"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "ibraf-theme";
const CHANGE_EVENT = "ibraf-theme-change";

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  return () => window.removeEventListener(CHANGE_EVENT, callback);
}

function getSnapshot(): "light" | "dark" {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function getServerSnapshot(): "light" | "dark" {
  return "light";
}

type ThemeToggleProps = {
  /** "light" for fixed charcoal surfaces (mobile menu). */
  tone?: "dark" | "light";
  className?: string;
  copy: {
    switchToLight: string;
    switchToDark: string;
    lightMode: string;
    darkMode: string;
  };
};

/** Light / dark theme switch. Persists the choice in localStorage. */
export function ThemeToggle({ tone = "dark", className, copy }: ThemeToggleProps) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.classList.add("theme-transition");
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage can be unavailable in private modes */
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
    window.setTimeout(() => root.classList.remove("theme-transition"), 500);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? copy.switchToLight : copy.switchToDark}
      title={theme === "dark" ? copy.lightMode : copy.darkMode}
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full border transition-colors duration-300",
        tone === "light"
          ? "border-ivory/20 text-ivory hover:border-lime hover:text-lime"
          : "border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-paper",
        className,
      )}
    >
      {theme === "dark" ? (
        <Sun aria-hidden="true" className="size-[1.15rem]" strokeWidth={1.75} />
      ) : (
        <Moon aria-hidden="true" className="size-[1.15rem]" strokeWidth={1.75} />
      )}
    </button>
  );
}
