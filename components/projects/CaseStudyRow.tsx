import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import type { Dictionary } from "@/data/i18n";
import { fillTemplate, localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type RowCopy = Dictionary["caseStudies"]["row"];

/** Large editorial row used on the /case-studies index. */
export function CaseStudyRow({
  project,
  index,
  locale,
  copy,
}: {
  project: Project;
  index: number;
  locale: Locale;
  copy: RowCopy;
}) {
  const reversed = index % 2 === 1;
  const href = localePath(locale, `/case-studies/${project.slug}`);

  return (
    <article className="group grid gap-8 border-t border-line py-12 last:border-b lg:grid-cols-12 lg:gap-10 lg:py-16">
      {/* Thumbnail */}
      <Link
        href={href}
        aria-label={fillTemplate(copy.viewAria, { title: project.title })}
        data-cursor
        data-cursor-label={copy.viewCursor}
        className={cn("relative block lg:col-span-7", reversed && "lg:order-2")}
      >
        <div className="relative aspect-[16/11] overflow-hidden rounded-[1.75rem] border border-line bg-mist sm:aspect-[16/10]">
          <Image
            src={project.cover}
            alt={
              project.demoBrand
                ? fillTemplate(copy.coverAltBrand, { title: project.title, brand: project.demoBrand })
                : fillTemplate(copy.coverAlt, { title: project.title })
            }
            fill
            sizes="(min-width: 1024px) 760px, 94vw"
            className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
          />
          <span className="absolute left-5 top-5 rounded-full bg-paper/92 px-3.5 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ink backdrop-blur-sm">
            {String(index + 1).padStart(2, "0")} — {project.year}
          </span>
          {project.isSample ? (
            <span className="absolute right-5 top-5 rounded-full border border-ink/10 bg-surface/92 px-3.5 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted backdrop-blur-sm">
              {copy.sample}
            </span>
          ) : null}
          <span className="absolute bottom-5 right-5 hidden translate-y-2 items-center gap-2 rounded-full bg-paper px-4 py-2.5 text-sm font-semibold text-ink opacity-0 shadow-[0_18px_36px_-20px_rgba(23,25,27,0.5)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 sm:inline-flex">
            {copy.viewCaseStudy}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </span>
        </div>
      </Link>

      {/* Copy */}
      <div className={cn("flex flex-col lg:col-span-5", reversed && "lg:order-1")}>
        <p className="eyebrow text-accent-strong">{project.category}</p>

        <h2 className="mt-4 font-serif text-[clamp(2.15rem,3.7vw,3.4rem)] leading-[0.98] tracking-[-0.025em] text-ink">
          <Link href={href} className="transition-colors duration-300 hover:text-accent-strong">
            {project.title}
          </Link>
        </h2>

        <p className="mt-4 text-[0.9875rem] leading-[1.75] text-muted sm:text-base">{project.summary}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={copy.techAria}>
          {project.technologies.slice(0, 4).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-ink/10 bg-surface px-3 py-1.5 text-xs font-semibold text-ink/80"
            >
              {tech}
            </li>
          ))}
        </ul>

        <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-line pt-5">
          <div>
            <dt className="eyebrow text-faint">{copy.duration}</dt>
            <dd className="mt-1.5 text-sm font-semibold text-ink">{project.duration}</dd>
          </div>
          <div>
            <dt className="eyebrow text-faint">{copy.projectType}</dt>
            <dd className="mt-1.5 text-sm font-semibold text-ink">{project.projectType}</dd>
          </div>
          <div>
            <dt className="eyebrow text-faint">{copy.industry}</dt>
            <dd className="mt-1.5 text-sm font-semibold text-ink">{project.industry}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-auto lg:pt-8">
          <Link
            href={href}
            className="group/link inline-flex items-center gap-2.5 text-[0.9375rem] font-semibold text-ink"
          >
            <span className="u-line">{copy.viewCaseStudy}</span>
            <span className="grid size-9 place-items-center rounded-full bg-ink text-paper transition-colors duration-300 group-hover/link:bg-accent-strong">
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              />
            </span>
          </Link>
          {project.demoBrand ? (
            <span className="text-[0.8125rem] font-medium text-muted">
              Demo brand: <span className="text-ink/80">{project.demoBrand}</span>
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
