"use client";

import { AnimatePresence, m as motion } from "motion/react";
import { useState } from "react";
import { FaLinkedin } from "react-icons/fa6";
import { TbArrowUpRight, TbCheck, TbCopy, TbMail, TbMapPin, TbPhone } from "react-icons/tb";
import { profile } from "@/content/profile";
import { useI18n } from "@/i18n/I18nProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { EASE_OUT, Reveal } from "@/components/ui/Reveal";
import { ScrambleText } from "@/components/ui/ScrambleText";

export function Contact() {
  const { dict } = useI18n();
  const [copied, setCopied] = useState(false);
  const [line1, highlight, line2] = dict.contact.title;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-28 md:py-40">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_100%,rgb(75_226_119/0.12),transparent_70%)]" />
      <div aria-hidden className="absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-mono text-[14rem] font-black leading-none text-brand/[0.025] md:text-[22rem]">&gt;_</div>

      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-6">
        <ScrambleText text={dict.sections.contact} className="mb-8 inline-block font-mono text-xs uppercase tracking-[0.25em] text-brand" />

        {/* The parent observes the viewport: clipped children would never "intersect" on their own */}
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ staggerChildren: 0.12 }}
          className="mb-6 text-[clamp(2.6rem,8vw,6.5rem)] font-black leading-[0.95] tracking-tighter text-fg"
        >
          {[line1, highlight, line2].map((part, i) => (
            <span key={part} className="block overflow-hidden pb-1">
              <motion.span
                className={`inline-block ${i === 1 ? "text-gradient-shimmer" : ""}`}
                variants={{ hidden: { y: "105%" }, show: { y: 0, transition: { duration: 0.9, ease: EASE_OUT } } }}
              >
                {part}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <Reveal delay={0.3}>
          <p className="mx-auto mb-12 max-w-xl text-lg leading-relaxed text-fg-muted text-pretty">{dict.contact.desc}</p>
        </Reveal>

        <Reveal delay={0.4} className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Magnetic strength={0.4}>
            <a
              href={`mailto:${profile.email}`}
              className="btn-brand group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl px-9 py-5 text-lg font-bold shadow-[0_0_60px_rgb(75_226_119/0.25)] transition-shadow hover:shadow-[0_0_80px_rgb(75_226_119/0.5)]"
            >
              <TbMail className="size-6" />
              {dict.contact.cta}
              <TbArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
          <Magnetic strength={0.25}>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-2xl ghost-border bg-ink-800/70 px-8 py-5 text-lg font-bold text-brand transition-colors hover:border-brand/40 hover:bg-brand/10"
            >
              <FaLinkedin className="size-5" /> LinkedIn
            </a>
          </Magnetic>
        </Reveal>

        <Reveal delay={0.5} className="mt-14 flex flex-col items-center justify-center gap-3 font-mono text-sm text-fg-subtle sm:flex-row sm:gap-8">
          <button onClick={copyEmail} className="group inline-flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:text-brand" aria-label={dict.contact.copy}>
            <TbMail className="size-4" />
            {profile.email}
            <span className="relative inline-flex size-4 items-center justify-center">
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span key="ok" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-brand">
                    <TbCheck className="size-4" />
                  </motion.span>
                ) : (
                  <motion.span key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="opacity-50 group-hover:opacity-100">
                    <TbCopy className="size-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <span aria-live="polite" className="sr-only">{copied ? dict.contact.copied : ""}</span>
          </button>
          <a href={profile.phoneHref} className="inline-flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:text-brand">
            <TbPhone className="size-4" /> {profile.phone}
          </a>
          <span className="inline-flex items-center gap-2 px-2 py-1">
            <TbMapPin className="size-4" /> {dict.contact.location}
          </span>
        </Reveal>
      </div>
    </section>
  );
}
