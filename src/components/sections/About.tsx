"use client";

import { m as motion, useInView } from "motion/react";
import { useRef } from "react";
import { profile } from "@/content/profile";
import { education } from "@/content/experience";
import { useI18n } from "@/i18n/I18nProvider";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollWords } from "@/components/ui/ScrollWords";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TerminalWindow } from "@/components/ui/TerminalWindow";

export function About() {
  const { dict, locale, l } = useI18n();
  const termRef = useRef<HTMLDivElement>(null);
  const inView = useInView(termRef, { once: true, margin: "0px 0px -20% 0px" });

  const yaml: [string, string][] = [
    ["name", profile.name],
    ["role", l(profile.role)],
    ["company", "Devisi (co-founder)"],
    ["stack", "Python · Flutter · TypeScript"],
    ["focus", "AI · Mobile · Backend · Design"],
    ["degree", `${l(education.degree)} · ${education.school} '26`],
    ["languages", locale === "es" ? "Español (nativo) · English (A2)" : "Spanish (native) · English (A2)"],
    ["location", `${profile.location.city}, ${profile.location.country}`],
    ["status", locale === "es" ? "disponible ✓" : "available ✓"],
  ];

  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden bg-ink-800/50 py-28 md:py-36">
      <div aria-hidden className="absolute inset-0 bg-dots mask-fade-y opacity-60" />
      <div aria-hidden className="absolute -left-6 top-1/2 -translate-y-1/2 select-none font-mono text-[16rem] font-black leading-none text-brand/[0.025]">~</div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader label={dict.sections.about} title={dict.about.title} />

        <ScrollWords
          text={dict.about.statement}
          highlight={locale === "es" ? ["problemas", "reales"] : ["real", "problems"]}
          className="mb-20 max-w-5xl text-3xl font-bold leading-[1.2] tracking-tight text-fg text-balance md:text-5xl"
        />

        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div ref={termRef}>
            <Reveal from="left">
              <TerminalWindow title="~/andy — zsh" bodyClassName="p-5 font-mono text-[13px] leading-7 md:p-6 md:text-sm">
                <p>
                  <span className="text-brand">andy@devisi</span>
                  <span className="text-fg-subtle">:~$</span> <span className="text-fg">cat profile.yml</span>
                </p>
                <div className="mt-2">
                  {yaml.map(([k, v], i) => (
                    <motion.p
                      key={k}
                      initial={{ opacity: 0, x: -6 }}
                      animate={inView ? { opacity: 1, x: 0 } : undefined}
                      transition={{ delay: 0.25 + i * 0.09, duration: 0.35 }}
                      className="truncate"
                    >
                      <span className="text-[#7dd3fc]">{k}</span>
                      <span className="text-fg-subtle">: </span>
                      <span className={k === "status" ? "text-brand" : "text-fg-muted"}>{v}</span>
                    </motion.p>
                  ))}
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : undefined}
                  transition={{ delay: 0.3 + yaml.length * 0.09 }}
                  className="mt-3"
                >
                  <span className="text-brand">andy@devisi</span>
                  <span className="text-fg-subtle">:~$</span>{" "}
                  <span className="text-fg">echo &quot;{dict.about.cmd}&quot;</span>
                  <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-brand" />
                </motion.p>
              </TerminalWindow>
            </Reveal>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-fg-muted text-pretty">
            {[dict.about.p1, dict.about.p2, dict.about.p3].map((p, i) => (
              <Reveal key={i} from="right" delay={i * 0.08}>
                <p className="border-l-2 border-brand/20 pl-5 transition-colors hover:border-brand">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
