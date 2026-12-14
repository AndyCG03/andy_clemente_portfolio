"use client";
import Image from "next/image";
import type { CSSProperties } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { profile } from "@/content/profile";
import { experiences } from "@/content/experience";
import { TbArrowDown, TbDownload } from "react-icons/tb";

const d = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  const { dict, locale, l } = useI18n(),
    es = locale === "es";
  const current = experiences.find((e) => e.current);
  return (
    <section className="wrap heroC" aria-labelledby="hero-title">
      <div className="heroText">
        {current && (
          <p className="caption heroIn" style={d(0)}>
            <i />
            {es ? "Actualmente" : "Currently"} · {l(current.role)} @ {current.company}
          </p>
        )}
        <h1 id="hero-title">
          <span className="heroLine">
            <span style={d(1)}>Andy</span>
          </span>{" "}
          <span className="heroLine">
            <span style={d(2)}>Clemente</span>
          </span>
          <span className="srOnly"> Gago — {l(profile.role)}</span>
        </h1>
        <div className="rhythm heroIn" style={d(3)}>
          {es ? "Ingeniería con ritmo." : "Engineering with rhythm."}
        </div>
        <p className="heroIn" style={d(4)}>
          {es
            ? "Diseño y desarrollo aplicaciones, juegos y herramientas de IA desde la Ciudad de México."
            : "I design and build apps, games and AI tools from Mexico City."}
        </p>
        <div className="actions heroIn" style={d(5)}>
          <a className="pill" href="#projects">
            {es ? "Ver proyectos" : "View projects"}
            <TbArrowDown />
          </a>
          <a download href={profile.cv}>
            {dict.hero.ctaCv}
            <TbDownload />
          </a>
        </div>
      </div>
      <figure className="heroPhoto">
        <Image
          src={profile.photo}
          alt={
            es
              ? "Andy Clemente Gago, ingeniero informático, de traje"
              : "Andy Clemente Gago, software engineer, wearing a suit"
          }
          width={1080}
          height={1666}
          preload
          fetchPriority="high"
          sizes="(max-width:760px) 82vw, 36vw"
        />
      </figure>
      <a href="#projects" className="heroScroll" aria-label={es ? "Bajar a proyectos" : "Scroll to projects"}>
        <span />
      </a>
    </section>
  );
}
