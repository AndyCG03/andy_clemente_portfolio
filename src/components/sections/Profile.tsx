"use client";
import Image from "next/image";
import { useState } from "react";
import { profile as p } from "@/content/profile";
import { education, experiences, achievements } from "@/content/experience";
import { skillGroups } from "@/content/skills";
import { useI18n } from "@/i18n/I18nProvider";
import { TbCopy, TbCheck } from "react-icons/tb";
export function Profile() {
  const { dict, l, locale } = useI18n(),
    es = locale === "es";
  const [copied, set] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(p.email);
      set(true);
      setTimeout(() => set(false), 2000);
    } catch {
      window.prompt(dict.contact.copy, p.email);
    }
  }
  return (
    <>
      <section className="wrap blockC aboutC" id="about">
        <div>
          <h2>{dict.nav.about}</h2>
          <p>
            {es
              ? "Soy Andy Clemente, ingeniero informático y cofundador de Devisi. Vivo en Ciudad de México."
              : "I’m Andy Clemente, a software engineer and co-founder of Devisi based in Mexico City."}
          </p>
          <p>{dict.about.p1}</p>
          <p>{dict.about.p2}</p>
          <p>{dict.about.p3}</p>
          <p>
            {es ? "Español nativo · Inglés A2" : "Native Spanish · English A2"}
          </p>
          <a className="pill" href={p.cv} download>
            {dict.hero.ctaCv} ↓
          </a>
        </div>
        <Image src={p.photo} alt="Andy Clemente" width={600} height={700} />
      </section>
      <section className="wrap blockC" id="experience">
        <h2>{dict.nav.experience}</h2>
        {experiences.map((e) => (
          <article key={e.company}>
            <div>
              <h3>{e.company}</h3>
              <small>{l(e.period)}</small>
            </div>
            <div>
              <strong>{l(e.role)}</strong>
              <p>{l(e.desc)}</p>
              <small>{e.stack.join(" · ")}</small>
            </div>
          </article>
        ))}
        <h2>{dict.experience.education}</h2>
        <article>
          <div>
            <h3>{education.school}</h3>
            {l(education.period)}
          </div>
          <div>
            <strong>{l(education.degree)}</strong>
            <p>
              {education.schoolFull} · {education.gpa}
            </p>
            <p>{l(education.thesis)}</p>
          </div>
        </article>
        <h2>{dict.experience.awards}</h2>
        {achievements.map((a) => (
          <article key={a.title.en}>
            <strong>{l(a.title)}</strong>
            <span>{l(a.sub)}</span>
          </article>
        ))}
      </section>
      <section className="wrap blockC" id="stack">
        <h2>{es ? "Tecnologías" : "Technologies"}</h2>
        {skillGroups.map((g) => (
          <article key={g.id}>
            <div>
              <h3>{l(g.title)}</h3>
              <p>{l(g.blurb)}</p>
            </div>
            <div className="skillsC">
              {g.skills.map(({ name, icon: Icon }) => (
                <span key={name}>
                  <Icon />
                  {name}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
      <section className="wrap blockC" id="contact">
        <h2>{es ? "¿Hablamos?" : "Let’s talk."}</h2>
        <p>{dict.contact.desc}</p>
        <div className="actions">
          <a className="pill" href={"mailto:" + p.email}>
            {dict.contact.cta} ↗
          </a>
          <a href={p.socials.linkedin}>LinkedIn ↗</a>
        </div>
        <div className="actions">
          <button onClick={copy} title={dict.contact.copy}>
            {p.email}
            {copied ? <TbCheck /> : <TbCopy />}
            <span aria-live="polite">{copied && dict.contact.copied}</span>
          </button>
          <a href={p.phoneHref}>{p.phone}</a>
        </div>
        <p>{dict.contact.location}</p>
      </section>
    </>
  );
}
