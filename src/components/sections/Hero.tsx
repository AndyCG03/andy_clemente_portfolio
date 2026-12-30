"use client";
import Image from "next/image";
import type { CSSProperties } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { profile } from "@/content/profile";
import { TbArrowDown, TbDownload } from "react-icons/tb";
import { FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";

const socials = [
  { href: profile.socials.github, label: "GitHub", icon: FaGithub },
  { href: profile.socials.linkedin, label: "LinkedIn", icon: FaLinkedin },
  { href: profile.socials.x, label: "X", icon: FaXTwitter },
  { href: profile.socials.instagram, label: "Instagram", icon: FaInstagram },
];

const d = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  const { dict, locale, l } = useI18n(),
    es = locale === "es";
  return (
    <section className="wrap heroC" aria-labelledby="hero-title">
      <div className="heroText">
        <p className="caption heroIn" style={d(0)}>
          {es ? "Ingeniería con ritmo" : "Engineering with rhythm"}
        </p>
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
          {es ? "Desarrollador full stack y de IA" : "Full stack and AI developer"}
        </div>
        <p className="heroIn" style={d(4)}>
          {es
            ? "Soy ingeniero informático. Diseño y desarrollo productos digitales de principio a fin."
            : "I’m a software engineer. I design and build digital products from start to finish."}
        </p>
        <div className="heroOffer heroIn" style={d(5)}>
          <ul aria-label={es ? "Servicios" : "Services"}>
            {(es ? ["Plataformas web", "Apps", "IA"] : ["Web platforms", "Apps", "AI"]).map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <span>{dict.hero.badge}</span>
        </div>
        <div className="actions heroIn" style={d(6)}>
          <a className="pill" href="#projects">
            {es ? "Ver proyectos" : "View projects"}
            <TbArrowDown />
          </a>
          <a download href={l(profile.cv)}>
            {dict.hero.ctaCv}
            <TbDownload />
          </a>
        </div>
        <ul className="heroSocial heroIn" style={d(7)} aria-label={es ? "Redes sociales" : "Social profiles"}>
          {socials.map(({ href, label, icon: Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer me" aria-label={label} title={label}>
                <Icon aria-hidden />
              </a>
            </li>
          ))}
        </ul>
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
          sizes="(max-width:760px) min(56vw, 300px), min(38vw, 470px)"
        />
      </figure>
    </section>
  );
}
