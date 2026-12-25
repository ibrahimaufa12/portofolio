import type { CSSProperties } from "react";
import { SplitText, type SplitPart } from "@/components/animations/SplitText";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LogoMark } from "@/components/navigation/Logo";

type CtaPanelProps = {
  eyebrow?: string;
  /** Heading split into styled runs, e.g. sans text + serif italic accent. */
  title: SplitPart[];
  text?: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  footnote?: string;
  className?: string;
};

/**
 * Closing call-to-action panel used at the end of each page. Soft-lime canvas,
 * fixed charcoal type, dotted texture and the oversized brand mark motif.
 */
export function CtaPanel({ eyebrow = "Start a project", title, text, primary, secondary, footnote, className }: CtaPanelProps) {
  return (
    <section className={className}>
      <div className="container-page">
        <div
          style={{ "--c-accent-deep": "#3f520f", "--c-accent-strong": "#3f520f" } as CSSProperties}
          className="relative isolate overflow-hidden rounded-[2rem] bg-lime px-6 py-14 text-charcoal sm:rounded-[2.75rem] sm:px-12 sm:py-20 lg:px-20 lg:py-24"
        >
          <div aria-hidden="true" className="bg-dotgrid-charcoal pointer-events-none absolute inset-0 -z-10 opacity-40" />
          <LogoMark className="pointer-events-none absolute -right-8 -top-12 -z-10 h-[20rem] w-auto text-charcoal/10 [--logo-shade:rgba(36,39,41,0.06)] sm:-right-12 sm:h-[30rem]" />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              <SectionLabel tone="mint">{eyebrow}</SectionLabel>
              <SplitText
                as="h2"
                parts={title}
                className="display mt-6 text-[clamp(2.5rem,5.8vw,5.25rem)] leading-[0.98] text-charcoal"
                stagger={0.05}
              />
            </div>

            <div className="lg:col-span-4">
              {text ? <p className="max-w-md text-[1.0625rem] leading-[1.7] text-charcoal/75">{text}</p> : null}
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <ButtonLink href={primary.href} variant="charcoal" size="lg">
                  {primary.label}
                </ButtonLink>
                {secondary ? (
                  <ButtonLink href={secondary.href} variant="charcoalOutline" size="lg" icon={false}>
                    {secondary.label}
                  </ButtonLink>
                ) : null}
              </div>
            </div>
          </div>

          {footnote ? (
            <p className="relative mt-12 border-t border-charcoal/15 pt-6 text-sm text-charcoal/70">{footnote}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
