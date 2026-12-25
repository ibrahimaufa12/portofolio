import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/data/i18n";
import { localePath, type Locale } from "@/lib/i18n";

export function Process({ locale, copy }: { locale: Locale; copy: Dictionary["home"]["process"] }) {
  return (
    <section id="process" className="border-t border-line bg-paper">
      <div className="container-page py-24 sm:py-28 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Sticky intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionLabel index="04">{copy.label}</SectionLabel>
              <h2 className="display mt-5 text-[clamp(2.35rem,4.4vw,4.25rem)] leading-[1.02] text-ink">
                {copy.titleLead}
                <em className="italic text-accent-strong">{copy.titleItalic}</em>
              </h2>
              <p className="mt-6 max-w-md text-[1.0125rem] leading-[1.75] text-muted">
                {copy.intro}
              </p>
              <Link
                href={`${localePath(locale, "/services")}#timeline`}
                className="u-line mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-ink"
              >
                {copy.link}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>

          {/* Steps */}
          <ol className="lg:col-span-8">
            {copy.steps.map((step, index) => (
              <li key={step.index} className="border-t border-line last:border-b">
                <Reveal
                  delay={index * 0.04}
                  y={26}
                  className="group grid grid-cols-[3.25rem_1fr] gap-x-4 gap-y-2 py-7 sm:grid-cols-[5.5rem_1fr] sm:gap-x-6 sm:py-8"
                >
                  <span className="font-serif text-[2rem] leading-[0.9] tracking-[-0.02em] text-faint transition-colors duration-500 group-hover:text-accent-strong sm:text-[2.75rem]">
                    {step.index}
                  </span>
                  <div>
                    <h3 className="text-[1.35rem] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[1.6rem]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 max-w-2xl text-[0.9875rem] leading-[1.75] text-muted sm:text-base">
                      {step.text}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
