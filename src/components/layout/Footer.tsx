"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { TbArrowUp, TbMail } from "react-icons/tb";
import { profile } from "@/content/profile";
import { useI18n } from "@/i18n/I18nProvider";
import { SECTION_IDS } from "./Navbar";

const socials = [
  { href: profile.socials.github, label: "GitHub", icon: FaGithub },
  { href: profile.socials.linkedin, label: "LinkedIn", icon: FaLinkedin },
  { href: profile.socials.x, label: "X", icon: FaXTwitter },
  { href: profile.socials.instagram, label: "Instagram", icon: FaInstagram },
];

export function Footer({ year }: { year: number }) {
  const { dict, locale } = useI18n();
  const lenis = useLenis();
  const clock = useRef<HTMLTimeElement>(null);
  useEffect(() => {
    const format = new Intl.DateTimeFormat("es-MX", {
      timeZone: "America/Mexico_City", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    });
    function tick() {
      if (clock.current) clock.current.textContent = format.format(new Date());
    }
    tick();
    const timer = window.setInterval(tick, 10000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="relative border-t border-white/5 bg-ink-950">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        {/* Brand */}
        <div>
          <Image src="/Logo.png" alt="Andy Clemente" width={616} height={208} sizes="148px" className="footLogo h-auto w-44" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-fg-muted">{dict.footer.tagline}</p>
          <p className="mt-5 text-xs tabular-nums text-fg-muted">
            {locale === "es" ? "Ciudad de México" : "Mexico City"} · <time ref={clock} />
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label={dict.footer.navigate}>
          <h2 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">{dict.footer.navigate}</h2>
          <ul className="space-y-3">
            {SECTION_IDS.map((id, i) => (
              <li key={id}>
                <a href={(locale==="es"?"/es":"/")+"#"+id} className="group inline-flex items-baseline gap-3 text-sm text-fg-muted transition-colors hover:text-brand">
                  <span className="font-mono text-[11px] text-fg-subtle group-hover:text-brand">0{i + 1}</span>
                  {dict.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Connect */}
        <div>
          <h2 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">{dict.footer.connect}</h2>
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 break-all text-sm text-fg-muted transition-colors hover:text-brand">
            <TbMail className="size-4 shrink-0" />
            {profile.email}
          </a>
          <ul className="mt-5 flex gap-2">
            {socials.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-xl ghost-border bg-ink-800/70 text-fg-subtle transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand"
                >
                  <Icon className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar — extra right/bottom room so the floating assistant never covers it */}
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 pb-28 pt-6 font-mono text-xs text-fg-subtle sm:flex-row sm:px-6 sm:pb-6 sm:pr-28">
          <p className="text-center sm:text-left">
            © {year} {profile.name} · {dict.footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <span>{dict.footer.built}</span>
            <button
              onClick={() => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-fg-muted transition-colors hover:text-brand"
            >
              <TbArrowUp className="size-4" />
              {dict.footer.top}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
