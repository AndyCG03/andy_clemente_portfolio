"use client";

import Image from "next/image";
import { AnimatePresence, m as motion } from "motion/react";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";

const SESSION_KEY = "andydev:booted";
const LINE_MS = 260;

/**
 * Short terminal "boot" intro (≈1.2s), shown once per session.
 * Skipped entirely for reduced motion and on repeat visits.
 */
export function BootScreen() {
  const { dict } = useI18n();
  const [show, setShow] = useState(true);
  const [lines, setLines] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => {
      setShow(false);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {}
    };
    if (seen || reduce) {
      const t = setTimeout(finish, 0);
      return () => clearTimeout(t);
    }
    const timers = dict.boot.map((_, i) => setTimeout(() => setLines(i + 1), 150 + i * LINE_MS));
    timers.push(setTimeout(finish, 250 + dict.boot.length * LINE_MS + 350));
    return () => timers.forEach(clearTimeout);
  }, [dict.boot]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="boot"
          data-boot
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-900"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="w-[min(90vw,420px)] font-mono text-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="relative size-12">
                <div className="absolute inset-0 animate-spin rounded-full border-2 border-ink-600 border-t-brand" />
                <Image src="/Icono.png" alt="" width={24} height={24} className="absolute inset-0 m-auto object-contain" priority />
              </div>
              <span className="text-fg">andy.dev</span>
            </div>
            {dict.boot.slice(0, lines).map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="leading-7 text-fg-muted"
              >
                <span className="text-brand">&gt;_</span> {line}
                <span className="text-fg-subtle">{" ..."}</span>
                {i < lines - 1 || lines === dict.boot.length ? <span className="ml-2 text-brand">ok</span> : null}
              </motion.p>
            ))}
            <span className="inline-block h-4 w-2 animate-blink bg-brand align-middle" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
