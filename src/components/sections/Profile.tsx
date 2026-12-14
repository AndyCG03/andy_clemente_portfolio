"use client";
import { Rail } from "./Rail";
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
          <p>{dict.about.statement}</p>
          <p>{dict.about.p1}</p>
          <p>{dict.about.p2}</p>
          <p>{dict.about.p3}</p>
          <p>
            {es ? "Español nativo · Inglés B1" : "Native Spanish · English B1"}
          </p>
          <a className="pill" href={p.cv} download>
            {dict.hero.ctaCv} ↓
          </a>
        </div>
        <Image
          src={p.photo}
          alt="Andy Clemente"
          width={1080}
          height={1666}
          sizes="(max-width:760px) 90vw, 44vw"
        />
      </section>
      <section className="wrap blockC" id="experience">
        <Rail title={dict.nav.experience} pin>
          {experiences.map((e, i) => (
            <article key={e.company}>
              <div>
                <span className="indexC">0{i + 1}</span>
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
        </Rail>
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
        <Rail
          title={
            es ? "Títulos y certificaciones" : "Degrees and certifications"
          }
        >
          {[
            ["titulo",es?"Ingeniero Informático":"Software Engineering", "CUJAE · 2026"],
            ["merito",es?"Premio al Mérito Científico Estudiantil":"Student Scientific Merit Award","CUJAE · 2026"],
            ["integralidad",es?"Integral de Facultad":"Faculty distinction","CUJAE · 2026"],
            ["ia",es?"Certificado en Inteligencia Artificial":"Artificial Intelligence Certificate",es?"CUJAE · 177 créditos · 2052 horas":"CUJAE · 177 credits · 2,052 hours"]
          ].map(([id,title,issuer])=><article key={id}><a href={"/cujae/"+id+".jpg"} target="_blank" rel="noreferrer" className="documentC"><Image src={"/cujae/"+id+".jpg"} alt={title} width={190} height={245} unoptimized/></a><strong>{title}</strong><span>{issuer}</span></article>)}
          {[
            [
              "EF SET English Certificate · 49/100 (B1 Intermediate)",
              "EF SET · 2026",
            ],
            [
              "Certificado de Google: IA Práctica para Marketing",
              "Santander Open Academy · 2026",
            ],
            [
              "Inglés de negocios: Dominar las reuniones en línea",
              "LinkedIn · 2026",
            ],
            [
              "Certificado de Asistencia al Curso de SEO para IA y Google",
              "BIG school · 2026",
            ],
            [
              "Ética en la era de la inteligencia artificial generativa",
              "LinkedIn · 2026",
            ],
            ["Fundamentos para docentes", "Canva · 2026"],
            ["Trabajar mejor con IA", "Canva · 2026"],
            ["ICPC ID", "International Collegiate Programming Contest"],
          ].map(([title, issuer]) => (
            <article key={title}>
              <strong>{title}</strong>
              <span>{issuer}</span>
            </article>
          ))}
        </Rail>
        <a
          className="back"
          href="https://www.linkedin.com/feed/update/urn:li:activity:7483962910952824832/"
        >
          {es ? "Ver graduación y distinciones" : "Graduation and honors"} ↗
        </a>
        <a
          className="back"
          href={p.socials.linkedin + "details/certifications/"}
        >
          LinkedIn ↗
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
