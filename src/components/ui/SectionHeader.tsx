"use client";

import { m as motion } from "motion/react";
import { Reveal, EASE_OUT } from "./Reveal";
import { ScrambleText } from "./ScrambleText";

type SectionHeaderProps = {
  label: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

/** The signature `01_SECTION ——— Title` header from the original site, animated. */
export function SectionHeader({ label, title, subtitle, align = "left" }: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div className={`mb-14 md:mb-20 ${centered ? "text-center" : ""}`}>
      <div className={`mb-6 flex items-center gap-5 ${centered ? "justify-center" : ""}`}>
        <ScrambleText
          text={label}
          className="font-mono text-xs uppercase tracking-[0.25em] text-brand"
          duration={700}
        />
        <motion.span
          aria-hidden
          className={`h-px bg-gradient-to-r from-brand/50 to-transparent ${centered ? "w-16" : "flex-1"}`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.2 }}
          style={{ transformOrigin: "left" }}
        />
      </div>
      <Reveal>
        <h2 className="text-4xl font-black tracking-tighter text-fg text-balance sm:text-5xl md:text-6xl">{title}</h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className={`mt-4 max-w-xl text-base text-fg-muted md:text-lg ${centered ? "mx-auto" : ""}`}>{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
