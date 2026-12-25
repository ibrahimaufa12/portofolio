import Link from "next/link";
import { ArrowUpRight, MapPin, Send, Timer, MonitorSmartphone } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { RevealImage } from "@/components/animations/RevealImage";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LogoMark } from "@/components/navigation/Logo";
import { site } from "@/data/site-config";
import type { Dictionary } from "@/data/i18n";
import { localePath, type Locale } from "@/lib/i18n";

const factIcons = [MapPin, MonitorSmartphone, Send, Timer];

export function AboutMe({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.home.about;
  const siteCopy = dict.site;

  return (
    <section id="about" className="container-page py-24 sm:py-28 lg:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Portrait */}
        <div className="lg:col-span-5">
          <Reveal y={32} className="relative mx-auto max-w-[460px] lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 h-[72%] w-[72%] rounded-[2.25rem] bg-mint"
            />
            <div
              aria-hidden="true"
              className="bg-dotgrid-blue absolute -left-6 -top-6 size-32 rounded-full opacity-70"
            />
            <div className="relative">
              <RevealImage
                src={site.portrait}
                alt={siteCopy.portraitAlt}
                className="aspect-[4/5] rounded-[2rem] border border-ink/10 bg-mist"
                imgClassName="object-cover object-center"
                sizes="(min-width: 1024px) 460px, (min-width: 640px) 460px, 90vw"
              />

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 rounded-[1.35rem] border border-ink/5 bg-surface/95 p-4 shadow-[0_24px_50px_-30px_rgba(23,25,27,0.45)] backdrop-blur-sm sm:bottom-6 sm:left-6 sm:right-auto sm:pr-7">
                <div>
                  <p className="text-[0.9375rem] font-bold tracking-[-0.02em] text-ink">{site.name}</p>
                  <p className="mt-0.5 text-[0.8125rem] font-medium text-muted">{siteCopy.role}</p>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-charcoal text-ivory">
                  <LogoMark className="h-6 w-auto [--logo-shade:#C4F36B]" />
                </span>
              </div>

              <div className="absolute right-5 top-5 hidden items-center gap-2 rounded-full bg-charcoal px-3.5 py-2 text-xs font-semibold text-ivory sm:inline-flex">
                <span aria-hidden="true" className="size-2 animate-status rounded-full bg-lime" />
                {site.mark} · ©{site.copyrightYear}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Copy */}
        <div className="lg:col-span-7 lg:pl-6 xl:pl-12">
          <SectionLabel index="01">{copy.label}</SectionLabel>
          <Reveal delay={0.05}>
            <h2 className="display mt-5 text-[clamp(2.35rem,4.6vw,4.4rem)] leading-[1.02] text-ink">
              {copy.headingLead}
              <em className="italic text-accent-strong">{copy.headingItalic}</em>
            </h2>
          </Reveal>

          <div className="mt-8 space-y-5 text-[1.0125rem] leading-[1.8] text-muted sm:text-[1.0625rem]">
            {copy.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={0.08 + index * 0.04}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-10 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:grid-cols-2">
            {copy.facts.map((fact, index) => {
              const Icon = factIcons[index] ?? MapPin;
              return (
                <div key={fact.label} className="flex items-start gap-3.5 bg-surface p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mist text-ink">
                    <Icon aria-hidden="true" className="size-[1.15rem]" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="eyebrow text-faint">{fact.label}</p>
                    <p className="mt-1 text-[0.9375rem] font-semibold leading-snug tracking-[-0.01em] text-ink">
                      {fact.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </Reveal>

          <Reveal delay={0.12} className="mt-9">
            <Link
              href={localePath(locale, "/services")}
              className="u-line inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-ink"
            >
              {copy.link}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
