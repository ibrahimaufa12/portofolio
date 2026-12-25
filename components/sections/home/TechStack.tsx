"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Atom,
  Braces,
  FileCode,
  GitBranch,
  Hexagon,
  Layers,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/data/i18n";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const icons: LucideIcon[] = [Layers, Atom, FileCode, Wind, Braces, Hexagon, GitBranch];

/**
 * Interactive tech stack: a tab list of tools drives a dark detail panel.
 * Works with click, hover (mouse) and the arrow keys.
 */
export function TechStack({ copy }: { copy: Dictionary["home"]["techStack"] }) {
  const stack = copy.items;
  const [active, setActive] = useState(0);
  const buttonsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const tab = stack[active] ?? stack[0];
  const ActiveIcon = icons[active] ?? icons[0];
  const kind = copy.kinds[active] ?? copy.kinds[0];
  const total = String(stack.length).padStart(2, "0");

  function focusTab(index: number) {
    const next = (index + stack.length) % stack.length;
    setActive(next);
    buttonsRef.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        focusTab(active + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        focusTab(active - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(stack.length - 1);
        break;
      default:
        break;
    }
  }

  return (
    <section id="stack" className="border-t border-line bg-mist">
      <div className="container-page py-24 sm:py-28 lg:py-36">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="03">{copy.label}</SectionLabel>
            <h2 className="display mt-5 text-[clamp(2.35rem,4.8vw,4.6rem)] leading-[1.02] text-ink">
              {copy.titleLead}
              <em className="italic text-accent-strong">{copy.titleItalic}</em>
            </h2>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2 lg:pl-8">
            <p className="max-w-md text-[1.0125rem] leading-[1.75] text-muted">{copy.intro}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Tabs */}
          <Reveal y={24} className="lg:col-span-6">
            <div
              role="tablist"
              aria-label={copy.tablistLabel}
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
              className="flex flex-col"
            >
              {stack.map((item, index) => {
                const Icon = icons[index] ?? Layers;
                const selected = index === active;
                return (
                  <button
                    key={item.name}
                    ref={(node) => {
                      buttonsRef.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`stack-tab-${index}`}
                    aria-selected={selected}
                    aria-controls="stack-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(index)}
                    onMouseEnter={() => setActive(index)}
                    className={cn(
                      "group relative isolate flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left transition-colors duration-300 sm:gap-5 sm:px-5 sm:py-[1.1rem]",
                      selected ? "text-ivory" : "text-ink hover:text-accent-strong",
                    )}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="stack-active-pill"
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-2xl bg-charcoal"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    ) : null}
                    <span
                      className={cn(
                        "eyebrow w-6 shrink-0 transition-colors duration-300",
                        selected ? "text-lime" : "text-faint",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.75} />
                    <span className="text-[1.15rem] font-bold tracking-[-0.025em] sm:text-[1.3rem]">
                      {item.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "ml-auto font-mono text-[0.6875rem] uppercase tracking-[0.14em] transition-colors duration-300",
                        selected ? "text-lime" : "text-faint",
                      )}
                    >
                      {copy.kinds[index]}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Detail panel */}
          <Reveal y={24} delay={0.1} className="lg:col-span-6">
            <div
              id="stack-panel"
              role="tabpanel"
              aria-labelledby={`stack-tab-${active}`}
              tabIndex={0}
              className="relative isolate flex min-h-[420px] flex-col overflow-hidden rounded-[2rem] bg-charcoal p-8 text-ivory sm:p-10 lg:sticky lg:top-28 lg:min-h-[500px]"
            >
              <div aria-hidden="true" className="bg-dotgrid-light pointer-events-none absolute inset-0 -z-10 opacity-50" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-10 -z-10 select-none font-serif text-[15rem] leading-none text-ivory/[0.06]"
              >
                {String(active + 1).padStart(2, "0")}
              </span>

              <div className="flex items-center justify-between">
                <span className="eyebrow text-lime">
                  {String(active + 1).padStart(2, "0")} / {total}
                </span>
                <span className="rounded-full border border-ivory/15 px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ivory/65">
                  {kind}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tab.name}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="mt-auto pt-12"
                >
                  <span className="grid size-16 place-items-center rounded-2xl bg-lime text-charcoal">
                    <ActiveIcon aria-hidden="true" className="size-8" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-8 font-serif text-[clamp(2.6rem,4.6vw,4.25rem)] leading-[0.95] tracking-[-0.025em]">
                    {tab.name}
                  </h3>
                  <p className="mt-5 max-w-md text-[1.0125rem] leading-[1.75] text-ivory/70">
                    {tab.note}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-10 flex items-center gap-2" aria-hidden="true">
                {stack.map((item, index) => (
                  <span
                    key={item.name}
                    className={cn(
                      "h-1 rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      index === active ? "w-8 bg-lime" : "w-3 bg-ivory/20",
                    )}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
