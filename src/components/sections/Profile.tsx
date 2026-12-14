"use client";
import { Rail } from "./Rail";
import Image from "next/image";
import { useState } from "react";
import { profile as p } from "@/content/profile";
import { education, experiences, achievements } from "@/content/experience";
import { skillGroups } from "@/content/skills";
import { certifications } from "@/content/certifications";
import { CotaMark } from "@/components/ui/CotaMark";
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
          <p>{dict.about.statement}</p>
          <p>{dict.about.p1}</p>
          <p>{dict.about.p2}</p>
          <p>{dict.about.p3}</p>
          <p>
            {es ? "Español nativo · Inglés B1" : "Native Spanish · English B1"}
          </p>
          <a className="pill" href={l(p.cv)} download>
            {dict.hero.ctaCv} ↓
          </a>
        </div>
        <CotaMark className="aboutMark" />
      </section>
      <section className="wrap blockC" id="experience">
        <Rail title={dict.nav.experience} pin>
          {experiences.map((e, i) => (
            <article key={e.company} className={"jobC" + (e.current ? " isCurrent" : "")}>
              <header>
                <span className="indexC">{String(i + 1).padStart(2, "0")}</span>
                <small className="periodC">{l(e.period)}</small>
              </header>
              <div>
                <h3>
                  {e.company}
                  {e.current && <em className="nowC">{es ? "Actual" : "Current"}</em>}
                </h3>
                <strong>{l(e.role)}</strong>
                <p>{l(e.desc)}</p>
              </div>
              <ul className="chipsC" aria-label={es ? "Tecnologías" : "Technologies"}>
                {e.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </Rail>
        <h2>{dict.experience.education}</h2>
        <div className="eduC">
          <article>
            <div>
              <h3>{education.school}</h3>
              <small>{l(education.period)}</small>
            </div>
            <div>
              <strong>{l(education.degree)}</strong>
              <p>{education.schoolFull}</p>
              <dl className="gradesC">
                <div>
                  <dt>{es ? "Índice académico" : "GPA"}</dt>
                  <dd>{education.gpa}</dd>
                </div>
                <div>
                  <dt>{es ? "Defensa de tesis" : "Thesis defense"}</dt>
                  <dd>5 / 5</dd>
                </div>
              </dl>
              <p>{l(education.thesis)}</p>
            </div>
          </article>
          <figure className="eduPhoto">
            <Image
              src="/cujae/graduacion.webp"
              alt={
                es
                  ? "Andy Clemente con la bandera de la Facultad de Ingeniería Informática frente a la CUJAE"
                  : "Andy Clemente holding the Faculty of Informatics Engineering flag in front of CUJAE"
              }
              width={900}
              height={1200}
              sizes="(max-width:760px) 90vw, 34vw"
            />
            <figcaption>
              {es ? "Graduación · CUJAE, La Habana · 2026" : "Graduation · CUJAE, Havana · 2026"}
            </figcaption>
          </figure>
        </div>
        <Rail
          title={
            es ? "Títulos y certificaciones" : "Degrees and certifications"
          }
        >
          {certifications.map((c) => (
            <article key={c.id}>
              {c.image ? (
                <a
                  href={c.image.src}
                  target="_blank"
                  rel="noreferrer"
                  className="documentC"
                  aria-label={(es ? "Ver certificado: " : "View certificate: ") + l(c.title)}
                >
                  <Image
                    src={c.image.src}
                    alt={l(c.title) + " — " + l(c.issuer)}
                    width={c.image.width}
                    height={c.image.height}
                    sizes="320px"
                  />
                </a>
              ) : (
                <div className="documentC documentText" aria-hidden>
                  <b>{l(c.issuer).split(" · ")[0]}</b>
                  <i />
                </div>
              )}
              <strong>{l(c.title)}</strong>
              <span>{l(c.issuer)}</span>
            </article>
          ))}
        </Rail>
        <a
          className="back"
          href="https://www.linkedin.com/feed/update/urn:li:activity:7483962910952824832/"
          target="_blank"
          rel="noreferrer"
        >
          {es ? "Ver graduación y distinciones" : "Graduation and honors"} ↗
        </a>
        <a
          className="back"
          href={p.socials.linkedin + "details/certifications/"}
          target="_blank"
          rel="noreferrer"
        >
          {es ? "Todas las certificaciones en LinkedIn" : "All certifications on LinkedIn"} ↗
        </a>
        <h2 style={{ marginTop: 72 }}>{dict.experience.awards}</h2>
        {achievements
          .filter((a) => !["ai","school","research"].includes(a.icon))
          .map((a) => (
            <article key={a.title.en}>
              <strong>{l(a.title)}</strong>
              <span>{l(a.sub)}</span>
            </article>
          ))}
      </section>
      <div className="inverse">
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
      </div>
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
