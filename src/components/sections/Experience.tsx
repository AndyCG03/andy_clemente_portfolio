"use client";

import { m as motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import type { IconType } from "react-icons";
import {
  TbBook, TbBrain, TbCertificate, TbDeviceGamepad2, TbMicroscope, TbSchool, TbSpeakerphone, TbTrophy, TbWorld,
} from "react-icons/tb";
import { achievements, education, experiences, type Achievement } from "@/content/experience";
import { useI18n } from "@/i18n/I18nProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const achievementIcons: Record<Achievement["icon"], IconType> = {
  trophy: TbTrophy,
  ai: TbBrain,
  research: TbMicroscope,
  megaphone: TbSpeakerphone,
  school: TbSchool,
  globe: TbWorld,
  game: TbDeviceGamepad2,
  book: TbBook,
};

export function Experience() {
  const { dict, l } = useI18n();
  const timelineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="experience" className="relative scroll-mt-24 py-28 md:py-36">
      <div aria-hidden className="absolute right-6 top-24 select-none font-mono text-[10rem] font-black leading-none text-brand/[0.025]">#</div>
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader label={dict.sections.experience} title={dict.experience.title} subtitle={dict.experience.subtitle} />

        <div className="grid gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          {/* Timeline */}
          <ol ref={timelineRef} className="relative pl-9">
            <div aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-ink-600" />
            <motion.div
              aria-hidden
              className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-brand via-brand to-brand-strong shadow-[0_0_10px_rgb(75_226_119/0.8)]"
              style={{ scaleY: progress }}
            />
            {experiences.map((exp, i) => (
              <li key={exp.company} className="relative pb-12 last:pb-0">
                <motion.span
                  aria-hidden
                  className={`absolute -left-9 top-1.5 flex size-[15px] items-center justify-center rounded-full border-2 border-ink-900 ${
                    exp.current ? "bg-brand shadow-[0_0_14px_rgb(75_226_119/0.8)]" : "bg-ink-600"
                  }`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  {exp.current && <span className="absolute inset-0 animate-ping-slow rounded-full bg-brand" />}
                </motion.span>
                <Reveal from="left" delay={i * 0.04}>
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs tracking-widest text-brand">{l(exp.period)}</span>
                    {exp.current && (
                      <span className="rounded-full bg-brand/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-brand ring-1 ring-brand/25">
                        {dict.experience.current}
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight text-fg">{exp.company}</h3>
                  <p className="mb-3 font-mono text-sm text-fg-subtle">{l(exp.role)}</p>
                  <p className="max-w-xl leading-relaxed text-fg-muted text-pretty">{l(exp.desc)}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {exp.stack.map((s) => (
                      <li key={s} className="rounded-md bg-ink-700 px-2.5 py-1 font-mono text-[11px] text-fg-subtle">
                        {s}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>

          {/* Education + recognition */}
          <div className="space-y-10 lg:sticky lg:top-28 lg:self-start">
            <Reveal from="right">
              <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-fg-subtle">{dict.experience.education}</h3>
              <SpotlightCard className="overflow-hidden p-7">
                <div aria-hidden className="absolute -right-2 -top-6 select-none font-mono text-[7rem] font-black leading-none text-brand/[0.06]">A+</div>
                <span className="font-mono text-xs tracking-widest text-brand">{l(education.period)}</span>
                <p className="mt-3 text-2xl font-black tracking-tight text-fg">{l(education.degree)}</p>
                <p className="mt-1 font-mono text-sm text-fg-subtle">
                  {education.school} · {education.schoolFull}
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="rounded-lg bg-brand/10 px-3 py-1.5 font-mono text-sm font-semibold text-brand ring-1 ring-brand/25">
                    {dict.experience.gpa} {education.gpa}
                  </span>
                  <TbCertificate className="size-6 text-brand/70" />
                </div>
                <p className="mt-5 text-sm leading-relaxed text-fg-muted">{l(education.thesis)}</p>
              </SpotlightCard>
            </Reveal>

            <div>
              <Reveal from="right" delay={0.05}>
                <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-fg-subtle">{dict.experience.awards}</h3>
              </Reveal>
              <ul className="grid gap-3 sm:grid-cols-2">
                {achievements.map((a, i) => {
                  const Icon = achievementIcons[a.icon];
                  return (
                    <Reveal
                      as="li"
                      key={a.title.en}
                      from="up"
                      delay={i * 0.05}
                      distance={16}
                      className="group flex h-full items-start gap-3 rounded-xl ghost-border bg-ink-800/70 p-4 transition-colors hover:border-brand/30 hover:bg-ink-800"
                    >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand transition-transform group-hover:scale-110 group-hover:rotate-[-6deg]">
                          <Icon className="size-5" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold leading-snug text-fg">{l(a.title)}</span>
                          <span className="mt-0.5 block font-mono text-[11px] text-fg-subtle">{l(a.sub)}</span>
                        </span>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
