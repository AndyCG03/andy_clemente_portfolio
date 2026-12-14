"use client";

import { m as motion } from "motion/react";
import { skillGroups } from "@/content/skills";
import { useI18n } from "@/i18n/I18nProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Stack() {
  const { dict, l } = useI18n();

  return (
    <section id="stack" className="relative scroll-mt-24 overflow-hidden bg-ink-800/50 py-28 md:py-36">
      <div aria-hidden className="absolute inset-0 bg-dots mask-fade-y opacity-50" />
      <div aria-hidden className="absolute -left-4 top-10 select-none font-mono text-[12rem] font-black leading-none text-brand/[0.025] md:text-[16rem]">&lt;/&gt;</div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader label={dict.sections.stack} title={dict.stack.title} subtitle={dict.stack.subtitle} />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 0.07}>
              <SpotlightCard className="h-full p-6">
                <div className="mb-1 flex items-center justify-between">
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-brand">{l(group.title)}</h3>
                  <span className="font-mono text-[11px] text-ink-500">{String(group.skills.length).padStart(2, "0")}</span>
                </div>
                <p className="mb-5 text-sm text-fg-subtle">{l(group.blurb)}</p>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map(({ name, icon: Icon }, si) => (
                    <motion.li
                      key={name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: gi * 0.07 + si * 0.04, type: "spring", stiffness: 260, damping: 20 }}
                      whileHover={{ y: -3 }}
                      className="inline-flex cursor-default items-center gap-2 rounded-lg ghost-border bg-ink-700/70 px-3 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-brand/40 hover:bg-brand/10 hover:text-brand"
                    >
                      <Icon className="size-4 text-brand" />
                      {name}
                    </motion.li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="relative mt-14 overflow-hidden rounded-2xl border-l-2 border-brand bg-ink-900/80 p-8 md:p-10">
          <div aria-hidden className="absolute -bottom-6 -right-2 select-none font-mono text-[7rem] font-black leading-none text-brand/[0.06]">{"{ }"}</div>
          <blockquote className="relative">
            <p className="font-mono text-base italic text-fg-muted md:text-lg">
              <span className="not-italic text-brand">{"// "}</span>
              {dict.stack.quote}
            </p>
            <footer className="mt-3 font-mono text-xs text-fg-subtle">— Andy Clemente Gago</footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
