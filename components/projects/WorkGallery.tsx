"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Lock, RotateCcw } from "lucide-react";
import { isLive, type Project } from "@/data/projects";
import type { Dictionary } from "@/data/i18n";
import { ButtonLink } from "@/components/ui/Button";
import { DisabledAction } from "@/components/ui/DisabledAction";
import { EASE } from "@/lib/motion";
import { fillTemplate, localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type GalleryCopy = Dictionary["workGallery"] & { disabledTitle: string };

/**
 * Asymmetric editorial layout. Each project keeps a fixed "slot" so the
 * gallery reads as a designed composition rather than a uniform grid.
 */
const PATTERNS = [
  { span: "lg:col-span-7", aspect: "aspect-[4/3] sm:aspect-[16/11]", offset: false },
  { span: "lg:col-span-5", aspect: "aspect-[4/3] sm:aspect-[4/5]", offset: true },
  { span: "lg:col-span-5", aspect: "aspect-[4/3] sm:aspect-[4/5]", offset: false },
  { span: "lg:col-span-7", aspect: "aspect-[4/3] sm:aspect-[16/11]", offset: true },
  { span: "lg:col-span-6", aspect: "aspect-[4/3]", offset: false },
  { span: "lg:col-span-6", aspect: "aspect-[4/3]", offset: true },
] as const;

function CardActions({
  project,
  locale,
  copy,
  onDark = false,
}: {
  project: Project;
  locale: Locale;
  copy: GalleryCopy;
  onDark?: boolean;
}) {
  const href = localePath(locale, `/case-studies/${project.slug}`);
  return (
    <>
      {isLive(project) ? (
        <ButtonLink
          href={project.liveUrl}
          variant={onDark ? "light" : "primary"}
          size="sm"
          magnetic={false}
          aria-label={fillTemplate(copy.liveAria, { title: project.title })}
        >
          {copy.liveWebsite}
        </ButtonLink>
      ) : (
        <DisabledAction
          title={copy.disabledTitle}
          className={cn(
            "px-4 py-2",
            onDark && "border-ivory/40 text-ivory/80 hover:text-ivory/80",
          )}
        >
          <Lock aria-hidden="true" className="size-3.5" />
          {copy.notLinked}
        </DisabledAction>
      )}
      <ButtonLink
        href={href}
        variant={onDark ? "accent" : "outline"}
        size="sm"
        magnetic={false}
        icon={false}
        aria-label={fillTemplate(copy.viewAria, { title: project.title })}
      >
        {copy.viewDetails}
      </ButtonLink>
    </>
  );
}

function WorkCard({
  project,
  index,
  locale,
  copy,
}: {
  project: Project;
  index: number;
  locale: Locale;
  copy: GalleryCopy;
}) {
  const pattern = PATTERNS[index % PATTERNS.length];
  const href = localePath(locale, `/case-studies/${project.slug}`);
  const viewAria = fillTemplate(copy.viewAria, { title: project.title });
  const conceptFor = project.demoBrand
    ? fillTemplate(copy.conceptFor, { brand: project.demoBrand })
    : project.year;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.22, ease: EASE } }}
      transition={{
        duration: 0.55,
        ease: EASE,
        layout: { duration: 0.5, ease: EASE },
      }}
      className={cn(
        "group relative min-w-0",
        pattern.span,
        pattern.offset && "lg:mt-16",
      )}
    >
      {/* Thumbnail */}
      <div
        className={cn(
          "relative isolate overflow-hidden rounded-[1.6rem] border border-line bg-mist sm:rounded-[1.9rem]",
          pattern.aspect,
        )}
      >
        <Image
          src={project.cover}
          alt={
            project.demoBrand
              ? fillTemplate(copy.coverAltBrand, { title: project.title, brand: project.demoBrand })
              : fillTemplate(copy.coverAlt, { title: project.title })
          }
          fill
          sizes="(min-width: 1024px) 720px, (min-width: 640px) 50vw, 94vw"
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.055]"
        />

        {/* Always-visible meta */}
        <span className="pointer-events-none absolute left-4 top-4 z-30 inline-flex items-center gap-2 rounded-full bg-paper/92 px-3.5 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ink backdrop-blur-sm">
          <span className="text-accent-strong">{String(index + 1).padStart(2, "0")}</span>
          {project.category}
        </span>
        {project.isSample ? (
          <span className="pointer-events-none absolute right-4 top-4 z-30 rounded-full border border-ink/10 bg-surface/92 px-3.5 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted backdrop-blur-sm">
            {copy.sample}
          </span>
        ) : null}

        {/* Whole image opens the case study */}
        <Link
          href={href}
          aria-label={viewAria}
          data-cursor
          data-cursor-label={copy.cursorView}
          className="absolute inset-0 z-10 rounded-[inherit]"
        >
          <span className="sr-only">{viewAria}</span>
        </Link>

        {/* Hover / focus overlay with actions (pointer devices only) */}
        <div
          aria-hidden="false"
          className="pointer-events-none absolute inset-0 z-20 hidden bg-charcoal/65 opacity-0 backdrop-blur-[2px] transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:hover)]:flex [@media(hover:hover)]:flex-col [@media(hover:hover)]:justify-between [@media(hover:hover)]:p-5 [@media(hover:hover)]:sm:p-6"
        >
          <div className="flex items-center justify-between gap-4 text-ivory">
            <span className="eyebrow text-lime">{conceptFor}</span>
            <ArrowUpRight aria-hidden="true" className="size-5" />
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center gap-2.5">
            <CardActions project={project} locale={locale} copy={copy} onDark />
          </div>
        </div>
      </div>

      {/* Caption */}
      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-serif text-[1.85rem] leading-[1.02] tracking-[-0.025em] text-ink sm:text-[2.15rem]">
            <Link
              href={href}
              className="transition-colors duration-300 group-hover:text-accent-strong"
            >
              <span className="u-line">{project.title}</span>
            </Link>
          </h3>
          <p className="mt-2.5 max-w-xl text-[0.9375rem] leading-[1.7] text-muted">
            {project.summary}
          </p>
        </div>
        <span className="eyebrow mt-2 shrink-0 text-faint">{project.year}</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <ul className="flex flex-wrap gap-2" aria-label={copy.techAria}>
          {project.technologies.slice(0, 5).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-ink/10 bg-surface px-2.5 py-1 text-[0.6875rem] font-semibold text-ink/75"
            >
              {tech}
            </li>
          ))}
        </ul>
        <span className="text-[0.8125rem] font-medium text-muted">
          {fillTemplate(copy.durationType, { duration: project.duration, type: project.projectType })}
        </span>
      </div>

      {/* Touch devices have no hover, so the actions live below the caption */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5 [@media(hover:hover)]:hidden">
        <CardActions project={project} locale={locale} copy={copy} />
      </div>
    </motion.article>
  );
}

export function WorkGallery({
  projects,
  locale,
  copy,
}: {
  projects: Project[];
  locale: Locale;
  copy: GalleryCopy;
}) {
  const ordered = useMemo(() => projects, [projects]);
  const categories = useMemo(
    () => Array.from(new Set(projects.map((project) => project.category))),
    [projects],
  );
  const [filter, setFilter] = useState<string>(copy.all);

  const visible = useMemo(
    () => (filter === copy.all ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects, copy.all],
  );

  const filters = [copy.all, ...categories];

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col gap-5 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label={copy.filtersLabel}
          className="flex flex-wrap gap-2"
        >
          {filters.map((item) => {
            const count =
              item === copy.all
                ? projects.length
                : projects.filter((p) => p.category === item).length;
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[0.8125rem] font-semibold tracking-[-0.005em] transition-[color,border-color] duration-300",
                  active
                    ? "border-charcoal text-ivory"
                    : "border-line bg-surface text-ink/75 hover:border-ink/30 hover:text-ink",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="work-filter-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-charcoal"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                ) : null}
                <span className="relative z-10">{item}</span>
                <span
                  className={cn(
                    "relative z-10 font-mono text-[0.625rem] tabular-nums",
                    active ? "text-lime" : "text-faint",
                  )}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="eyebrow shrink-0 text-muted">
          {fillTemplate(copy.showing, {
            visible: String(visible.length).padStart(2, "0"),
            total: String(projects.length).padStart(2, "0"),
          })}
        </p>
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="mt-10 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-12"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <WorkCard
              key={project.slug}
              project={project}
              locale={locale}
              copy={copy}
              index={Math.max(
                0,
                ordered.findIndex((item) => item.slug === project.slug),
              )}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-5 rounded-[1.75rem] border border-dashed border-ink/20 bg-surface px-6 py-16 text-center">
          <p className="max-w-md text-[0.9875rem] leading-relaxed text-muted">
            {copy.emptyBefore}
            <span className="font-mono text-[0.8125rem] text-ink">{copy.emptyCode}</span>
            {copy.emptyAfter}
          </p>
          <button
            type="button"
            onClick={() => setFilter(copy.all)}
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            {copy.showAll}
          </button>
        </div>
      ) : null}
    </div>
  );
}
