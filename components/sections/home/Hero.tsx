import { SplitText } from "@/components/animations/SplitText";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "@/components/sections/home/HeroVisual";
import { site } from "@/data/site-config";
import type { Dictionary } from "@/data/i18n";
import { localePath, type Locale } from "@/lib/i18n";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const hero = dict.home.hero;
  const siteCopy = dict.site;

  const heroMeta = [
    { label: hero.meta.basedIn, value: site.location },
    { label: hero.meta.focus, value: hero.meta.focusValue },
    { label: hero.meta.currently, value: siteCopy.availabilityLabel },
  ];

  return (
    <section className="relative overflow-hidden pt-[7.5rem] lg:pt-36">
      {/* Editorial hairline guides */}
      <div aria-hidden="true" className="container-page pointer-events-none absolute inset-0 -z-10">
        <div className="relative h-full">
          <div className="absolute inset-y-0 left-1/2 hidden w-px bg-line/70 lg:block" />
          <div className="absolute inset-y-0 left-1/3 hidden w-px bg-line/40 xl:block" />
        </div>
      </div>

      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6 xl:gap-8">
          <div className="lg:col-span-7">
            <Reveal y={14} duration={0.7}>
              <p className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-ink/10 bg-surface/75 py-2 pl-3 pr-4 text-[0.8125rem] font-semibold text-ink backdrop-blur-sm">
                <span aria-hidden="true" className="size-2 animate-status rounded-full bg-mint-deep" />
                {siteCopy.availabilityLabel}
                <span aria-hidden="true" className="h-3 w-px bg-ink/15" />
                <span className="font-medium text-muted">{site.location}</span>
              </p>
            </Reveal>

            <SplitText
              as="h1"
              immediate
              delay={0.2}
              stagger={0.075}
              duration={0.95}
              className="mt-7 text-[clamp(2.6rem,7.1vw,7rem)] font-extrabold leading-[0.95] tracking-[-0.052em] text-ink lg:mt-9"
              parts={[
                { text: hero.title.line1 },
                {
                  text: hero.title.italic1,
                  className:
                    "font-serif text-[1.07em] font-normal italic tracking-[-0.02em] text-accent-strong",
                },
                { text: hero.title.line2 },
                { text: hero.title.line3 },
                {
                  text: hero.title.italic2,
                  className:
                    "font-serif text-[1.07em] font-normal italic tracking-[-0.02em] text-accent-strong",
                },
              ]}
            />

            <Reveal delay={0.62} className="mt-8 max-w-[34rem]">
              <p className="text-[1.0625rem] leading-[1.75] text-muted sm:text-lg">
                {hero.intro}
              </p>
            </Reveal>

            <Reveal delay={0.74} className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href={localePath(locale, "/work")} size="lg" variant="primary">
                {hero.primaryCta}
              </ButtonLink>
              <ButtonLink href={localePath(locale, "/contact")} size="lg" variant="outline">
                {hero.secondaryCta}
              </ButtonLink>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal y={40} delay={0.35} duration={1.1} amount={0.05}>
              <HeroVisual copy={dict.home.heroVisual} />
            </Reveal>
          </div>
        </div>

        {/* Meta strip */}
        <div className="mt-12 grid gap-6 border-t border-line py-7 sm:grid-cols-3 sm:gap-8 lg:mt-16">
          {heroMeta.map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 0.08 + 0.2}
              y={16}
              className="flex items-baseline gap-4 sm:block"
            >
              <p className="eyebrow w-20 shrink-0 text-faint sm:w-auto">{item.label}</p>
              <p className="mt-0 text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink sm:mt-2">
                {item.value}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
