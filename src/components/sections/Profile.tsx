"use client";
import { SisemLinks } from "./SisemLinks";
import { TbArrowUpRight } from "react-icons/tb";
import { Rail } from "./Rail";
import Image from "next/image";
import { useState } from "react";
import { profile as p } from "@/content/profile";
import { aiCertificate, education, experiences } from "@/content/experience";
import { Degrees } from "./Degrees";
import { Honors } from "./Honors";
import { skillGroups } from "@/content/skills";
import { courses } from "@/content/certifications";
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
      <section className="wrap blockC" id="hitos" aria-labelledby="milestones-title">
        <h2 id="milestones-title">{es ? "Hitos de producto" : "Product milestones"}</h2>
        <p className="mb-10 max-w-2xl text-xl leading-relaxed">
          {es
            ? "Trabajar en un estudio donde se gestiona la presencia digital de más de diez negocios me ha enseñado a preguntar primero dónde se traba el trabajo. A veces basta con un cambio pequeño. Otras veces toca replantear dónde se ejecuta todo un sistema. Me encargo de diseñarlo, programarlo y mantenerlo en marcha."
            : "Working at a studio that manages the digital presence of more than ten businesses has taught me to ask where work gets stuck. Sometimes a small change is enough. Other times I have to rethink where the whole system runs. I design it, build it and keep it running."}
        </p>
        <article>
          <h3>01 · SISEM</h3>
          <div>
            <strong>{es ? "Una alianza empresarial en seguridad industrial" : "A business partnership in industrial safety"}</strong>
            <p>{es
              ? "Mi trabajo con SISEM es una alianza empresarial que ya suma tres productos. Diseñé el sitio para explorar los cursos, desarrollé la tienda, donde su equipo gestiona el catálogo desde un panel propio, y creé Seguringo para que el personal practique las normas de seguridad desde el móvil."
              : "My work with SISEM is a business partnership that now spans three products. I designed the website where people explore courses, built the store, where their team manages the catalog from its own dashboard, and created Seguringo so workers can practice safety rules on their phones."}</p>
            <div className="mt-3 flex flex-wrap gap-x-5"><SisemLinks es={es} /></div>
          </div>
        </article>
        <article>
          <h3>02 · Assists</h3>
          <div>
            <strong>{es ? "El reto de mi tesis fue que todo funcionara en local" : "My thesis challenge was to run everything locally"}</strong>
            <p>{es
              ? "En la CUJAE me propuse crear un asistente que pudiera responder preguntas sobre documentos sin enviarlos a terceros. Aprendí a combinar la búsqueda en ChromaDB con un modelo de lenguaje local. Desde la carga del archivo hasta la respuesta, todo ocurre en la infraestructura de quien lo usa, sin depender de una API externa."
              : "For my thesis at CUJAE, I set out to answer questions about documents without sending them to a third party. I learned to pair retrieval in ChromaDB with a local language model. From upload to answer, everything runs on the user’s infrastructure without relying on an external API."}</p>
          </div>
        </article>
        <article>
          <h3>03 · Kursaly</h3>
          <div>
            <strong>{es ? "Que una institución venda, enseñe y certifique sin depender de varias herramientas" : "Letting institutions sell, teach and certify in one place"}</strong>
            <p>{es
              ? "Vender un curso, dar la clase y entregar la constancia suelen resolverse por separado. Con Kursaly, cada institución lo hace desde una academia con su propia marca: el alumno paga, estudia y recibe un certificado que cualquiera puede comprobar con un QR. Los datos de cada academia quedan separados de los del resto."
              : "Selling a course, teaching it and issuing the certificate often happen in separate tools. With Kursaly, each institution does it all from an academy under its own brand: students pay, learn and receive a certificate anyone can check with a QR code. Each academy’s data stays separate from the rest."}</p>
            <dl className="gradesC">
              {(es
                ? [["700+", "Estudiantes en una sola academia"], ["670+", "Certificados verificables en línea"]]
                : [["700+", "Students in a single academy"], ["670+", "Certificates verifiable online"]]
              ).map(([value, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3">
              <a className="inline-flex min-h-11 items-center gap-1 text-sm underline underline-offset-4" href="https://kursaly.com" target="_blank" rel="noopener noreferrer">
                {es ? "Ver Kursaly" : "Visit Kursaly"}<TbArrowUpRight aria-hidden />
              </a>
            </div>
          </div>
        </article>
        <article>
          <h3>04 · {es ? "Docencia" : "Teaching"}</h3>
          <div>
            <strong>{es ? "Convertir una clase de IA en una partida" : "Turning an AI lesson into a game"}</strong>
            <p>{es
              ? "Como profesor en la CUJAE enseñé C y Java a grupos de más de 30 estudiantes de primer año, y aprendí que se entiende mejor lo que se prueba. Con esa idea creé IA Para Todos: el docente abre una sala y hasta 30 estudiantes compiten, debaten y aprenden a distinguir lo real de lo generado con inteligencia artificial en seis juegos."
              : "Teaching C and Java at CUJAE to first-year groups of 30+ students showed me that people understand best what they can try. That idea became IA Para Todos: the teacher opens a room and up to 30 students compete, debate and learn to tell what’s real from what’s AI-generated across six games."}</p>
            <div className="mt-3">
              <a className="inline-flex min-h-11 items-center gap-1 text-sm underline underline-offset-4" href="https://github.com/AndyCG03/ia-para-todos-cujae" target="_blank" rel="noopener noreferrer">
                {es ? "Ver IA Para Todos" : "View IA Para Todos"}<TbArrowUpRight aria-hidden />
              </a>
            </div>
          </div>
        </article>
        <div className="actions">
          <a className="pill" href="#contact">{es ? "Hablemos de tu equipo" : "Tell me about your team"} ↗</a>
          <a href={l(p.cv)} download>{dict.hero.ctaCv} ↓</a>
        </div>
      </section>
      <section className="wrap blockC" id="experience">
        <h2 id="career">{dict.nav.experience}</h2>
<ol className="careerLine">
{experiences.map(e=><li key={e.company+"-"+e.period.en} className={e.current?"presentJob":""}>
<div className="careerDate">{l(e.period)}</div>
<div className="careerEntry">
<h3>{!es && e.company === "Estudio digital" ? "Digital studio" : e.company}</h3>
<strong>{l(e.role)}{e.mode ? ` · ${l(e.mode)}` : ""}</strong>
<p>{l(e.desc)}</p>
<ul className="chipsC" aria-label={es?"Tecnologías":"Technologies"}>{e.stack.map(t=><li key={t}>{t}</li>)}</ul>
</div></li>)}
</ol>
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
                <div>
                  <dt>{es ? "Créditos en IA" : "AI credits"}</dt>
                  <dd>{aiCertificate.credits}</dd>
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
          <Degrees />
        </div>
        <Rail titleId="certifications" title={es ? "Cursos y certificaciones" : "Courses and certificates"}>
          {courses.map((c) => (
            <article key={c.id}>
              {c.image ? (
                <a
                  href={c.image.src}
                  target="_blank"
                  rel="noreferrer"
                  className="documentC"
                  aria-label={(es ? "Ver documento de " : "View document for ") + l(c.title)}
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
              {c.href && (
                <a className="verifyC" href={c.href} target="_blank" rel="noreferrer">
                  {es ? "Verificar" : "Verify"} ↗
                </a>
              )}
            </article>
          ))}
        </Rail>
        <a
          className="back"
          href={p.socials.linkedin + "details/certifications/"}
          target="_blank"
          rel="noreferrer"
        >
          {es ? "Todas las certificaciones en LinkedIn" : "All certifications on LinkedIn"} ↗
        </a>
        <Honors />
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
