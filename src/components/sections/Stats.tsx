"use client";

import { aiCertificate } from "@/content/experience";
import { marqueeSkills } from "@/content/skills";
import { useI18n } from "@/i18n/I18nProvider";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

type StatsProps = { years: number; repos: number };

export function Stats({ years, repos }: StatsProps) {
  const { dict } = useI18n();
  const stats = [
    { value: <CountUp to={years} suffix="+" />, label: dict.stats.years },
    { value: <CountUp to={repos} />, label: dict.stats.repos },
    {
      value: <CountUp to={aiCertificate.credits} />,
      label: dict.stats.aiCredits,
      sub: aiCertificate.hours ? `${aiCertificate.hours} ${dict.stats.hours} · ${dict.stats.aiSub}` : dict.stats.aiSub,
    },
    { value: <CountUp to={4.51} decimals={2} />, label: dict.stats.gpa },
  ];

  return (
    <section id="stats" aria-label="Stats" className="relative border-y border-white/5 bg-ink-800/60">
      {/* Tech marquee */}
      <div className="mask-fade-x overflow-hidden border-b border-white/5 py-5" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
          {[...marqueeSkills, ...marqueeSkills].map(({ name, icon: Icon }, i) => (
            <span key={`${name}-${i}`} className="flex items-center gap-2.5 font-mono text-sm text-fg-subtle transition-colors hover:text-brand">
              <Icon className="size-5" />
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-white/5 px-5 md:grid-cols-4 md:divide-x">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="group relative px-4 py-10 text-center md:py-12">
            <div className="text-gradient text-4xl font-black leading-none tracking-tight md:text-6xl">{s.value}</div>
            <div className="mt-3 font-mono text-[11px] uppercase tracking-widest text-fg-subtle md:text-xs">{s.label}</div>
            {s.sub && <div className="mt-1 font-mono text-[10px] text-brand/80 md:text-[11px]">{s.sub}</div>}
            <span aria-hidden className="absolute inset-x-6 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand to-brand-strong transition-transform duration-500 group-hover:scale-x-100" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
