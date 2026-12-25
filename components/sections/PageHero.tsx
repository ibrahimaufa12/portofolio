import type { ReactNode } from "react";
import { SplitText, type SplitPart } from "@/components/animations/SplitText";
import { Reveal } from "@/components/animations/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LogoMark } from "@/components/navigation/Logo";

type PageHeroProps = {
  /** Two-digit page number shown in the eyebrow, e.g. "02". */
  index: string;
  eyebrow: string;
  title: SplitPart[];
  lead?: ReactNode;
  /** Optional block on the right of the lead (e.g. a note or a portrait). */
  aside?: ReactNode;
  children?: ReactNode;
  meta?: { label: string; value: string }[];
  /** Override the display heading classes (e.g. for longer headlines). */
  titleClassName?: string;
};


export function PageHero({
  index,
  eyebrow,
  title,
  lead,
  aside,
  children,
  meta,
  titleClassName,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-[7.5rem] lg:pt-40">
      <LogoMark className="pointer-events-none absolute -right-16 top-16 -z-10 hidden h-[22rem] w-auto text-ink opacity-[0.05] [--logo-shade:currentColor] lg:block" />

      <div className="container-page relative">
        <SectionLabel index={index}>{eyebrow}</SectionLabel>

        <SplitText
          as="h1"
          immediate
          delay={0.12}
          stagger={0.055}
          duration={0.9}
          parts={title}
          className={
            titleClassName ??
            "mt-6 max-w-6xl text-[clamp(2.7rem,7vw,6.6rem)] font-extrabold leading-[0.96] tracking-[-0.052em] text-ink"
          }
        />

        {lead || aside ? (
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            {lead ? (
              <Reveal delay={0.32} className="lg:col-span-7">
                <div className="max-w-2xl text-[1.0625rem] leading-[1.78] text-muted sm:text-lg">{lead}</div>
              </Reveal>
            ) : null}
            {aside ? (
              <Reveal delay={0.42} className="lg:col-span-5">
                {aside}
              </Reveal>
            ) : null}
          </div>
        ) : null}

        {children ? <div className="mt-10 lg:mt-12">{children}</div> : null}

        {meta ? (
          <dl className="mt-14 grid gap-6 border-t border-line py-7 sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="eyebrow text-faint">{item.label}</dt>
                <dd className="mt-2 text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}
