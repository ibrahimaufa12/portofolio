import {
  CodeXml,
  Gauge,
  PenTool,
  Search,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SplitText } from "@/components/animations/SplitText";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/data/i18n";

const icons: LucideIcon[] = [CodeXml, Server, PenTool, Smartphone, Gauge, Search];

export function Skills({ copy }: { copy: Dictionary["home"]["skills"] }) {
  return (
    <section id="skills" className="border-t border-line bg-paper">
      <div className="container-page py-24 sm:py-28 lg:py-36">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="02">{copy.label}</SectionLabel>
            <SplitText
              as="h2"
              className="display mt-5 text-[clamp(2.35rem,4.8vw,4.6rem)] leading-[1.02] text-ink"
              parts={[
                { text: copy.titleLead },
                { text: copy.titleItalic, className: "italic text-accent-strong" },
              ]}
            />
          </div>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2 lg:pl-8">
            <p className="max-w-md text-[1.0125rem] leading-[1.75] text-muted">{copy.intro}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {copy.items.map((skill, index) => {
            const Icon = icons[index] ?? CodeXml;
            return (
              <Reveal
                key={skill.title}
                delay={(index % 3) * 0.08}
                y={32}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col rounded-[1.75rem] border border-line bg-surface p-7 transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-ink/15 hover:shadow-[0_30px_60px_-42px_rgba(23,25,27,0.4)] sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-mist text-ink transition-colors duration-500 group-hover:bg-lime group-hover:text-charcoal">
                      <Icon aria-hidden="true" className="size-[1.35rem]" strokeWidth={1.75} />
                    </span>
                    <span className="eyebrow text-faint transition-colors duration-500 group-hover:text-accent-strong">
                      {skill.index}
                    </span>
                  </div>

                  <h3 className="mt-9 text-xl font-bold tracking-[-0.025em] text-ink">
                    {skill.title}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-[1.72] text-muted">{skill.text}</p>

                  <span
                    aria-hidden="true"
                    className="mt-auto flex items-center gap-3 pt-8 opacity-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:gap-5 group-hover:opacity-100"
                  >
                    <span className="h-px w-8 bg-ink" />
                    <span className="size-1.5 rounded-full bg-accent-strong" />
                  </span>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
