import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa6";
import { TbArrowLeft, TbArrowRight, TbArrowUpRight } from "react-icons/tb";
import { cases, type Case } from "@/content/cases";
import { profile } from "@/content/profile";
import { I18nProvider } from "@/i18n/I18nProvider";
import type { Locale } from "@/i18n/types";
import { caseJsonLd, caseUrl } from "@/lib/seo";
import { AssistantWidget } from "../assistant/AssistantWidget";
import { MotionProvider } from "../effects/MotionProvider";
import { ScrollProgress } from "../effects/ScrollProgress";
import { ScrollReveal } from "../effects/ScrollReveal";
import { Footer } from "../layout/Footer";
import { Navbar } from "../layout/Navbar";
import { CaseVideo } from "./CaseVideo";

const copy = {
  es: {
    back: "Todos los proyectos", role: "Mi papel", stack: "Tecnologías", links: "Enlaces", problem: "El problema", work: "Qué hice",
    decisions: "Decisiones técnicas", shots: "Capturas", result: "Resultado", ask: "¿Tienes algo parecido en mente?",
    write: "Escribir por WhatsApp", prev: "Anterior", next: "Siguiente", more: "Más casos", video: "Video de ",
  },
  en: {
    back: "All projects", role: "My role", stack: "Technologies", links: "Links", problem: "The problem", work: "What I did",
    decisions: "Technical decisions", shots: "Screenshots", result: "Result", ask: "Have something similar in mind?",
    write: "Message me on WhatsApp", prev: "Previous", next: "Next", more: "More case studies", video: "Video: ",
  },
} satisfies Record<Locale, Record<string, string>>;

export function CaseStudy({ locale, item }: { locale: Locale; item: Case }) {
  const t = copy[locale];
  const other = locale === "es" ? "en" : "es";
  const base = locale === "es" ? "/es/proyectos" : "/projects";
  const at = cases.indexOf(item);
  const prev = cases[(at - 1 + cases.length) % cases.length];
  const next = cases[(at + 1) % cases.length];
  const media = `/casos/${item.video}-${locale}`;
  const wide = item.shots.filter((s) => !s.phone);
  const phones = item.shots.filter((s) => s.phone);

  return (
    <I18nProvider locale={locale}>
      <MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(caseJsonLd(locale, item)).replace(/</g, "\\u003c") }}
        />
        <ScrollProgress />
        <Navbar archive alternate={caseUrl(item.slug, other, true)} />
        <main id="top" className="caseC">
          <article>
            <header className="wrap caseHead">
              <a className="back" href={base}>
                <TbArrowLeft aria-hidden />
                {t.back}
              </a>
              <div className="caseTitle">
                <h1>{item.project}</h1>
                <p className="caseLead">{item.lead[locale]}</p>
              </div>
              <CaseVideo src={media + ".mp4"} poster={media + ".jpg"} captions={media + ".vtt"} label={t.video + item.project} lang={locale} />
              <dl className="caseFacts">
                <div>
                  <dt>{t.role}</dt>
                  <dd>{item.role[locale]}</dd>
                </div>
                <div>
                  <dt>{t.stack}</dt>
                  <dd>{item.stack.join(", ")}</dd>
                </div>
                <div>
                  <dt>{t.links}</dt>
                  <dd>
                    {item.links.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label[locale]}
                        <TbArrowUpRight aria-hidden />
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
            </header>

            <section className="wrap caseRow" aria-labelledby="case-problem">
              <h2 id="case-problem">{t.problem}</h2>
              <p className="caseBig">{item.problem[locale]}</p>
            </section>

            <section className="wrap caseRow" aria-labelledby="case-work">
              <h2 id="case-work">{t.work}</h2>
              <div>
                {item.work.map((w) => (
                  <div className="casePoint" key={w.title.en}>
                    <h3>{w.title[locale]}</h3>
                    <p>{w.text[locale]}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="inverse caseShots" aria-labelledby="case-shots">
              <div className="wrap">
                <h2 id="case-shots" className="srOnly">{t.shots}</h2>
                {!!wide.length && (
                  <div className="caseWide" data-odd={wide.length % 2 ? "" : undefined}>
                    {wide.map((s, i) => (
                      <figure key={s.src.en}>
                        <Image
                          src={s.src[locale]}
                          alt={s.alt[locale]}
                          width={s.width}
                          height={s.height}
                          sizes={wide.length % 2 && !i ? "(max-width:1480px) 89vw, 1320px" : "(max-width:760px) 89vw, min(44vw, 650px)"}
                        />
                        <figcaption>{s.alt[locale]}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
                {!!phones.length && (
                  <div className="casePhones" data-count={phones.length}>
                    {phones.map((s) => (
                      <figure key={s.src.en}>
                        <Image src={s.src[locale]} alt={s.alt[locale]} width={s.width} height={s.height} sizes="(max-width:760px) 62vw, 300px" />
                        <figcaption>{s.alt[locale]}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </section>

            <section className="wrap caseRow" aria-labelledby="case-decisions">
              <h2 id="case-decisions">{t.decisions}</h2>
              <div>
                {item.decisions.map((d) => (
                  <div className="casePoint" key={d.title.en}>
                    <h3>{d.title[locale]}</h3>
                    <p>{d.text[locale]}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="wrap caseRow" aria-labelledby="case-result">
              <h2 id="case-result">{t.result}</h2>
              <div>
                <p className="caseBig">{item.result[locale]}</p>
                <dl className="caseFigures">
                  {item.figures.map((f) => (
                    <div key={f.label.en}>
                      <dt>{f.label[locale]}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          </article>

          <section className="wrap caseAsk" aria-labelledby="case-ask">
            <h2 id="case-ask">{t.ask}</h2>
            <a className="pill" href={profile.whatsapp[locale]} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden />
              {t.write}
            </a>
          </section>

          <nav className="wrap caseNav" aria-label={t.more}>
            <a href={`${base}/${prev.slug}`} rel="prev">
              <small>
                <TbArrowLeft aria-hidden />
                {t.prev}
              </small>
              {prev.project}
            </a>
            <a href={`${base}/${next.slug}`} rel="next">
              <small>
                {t.next}
                <TbArrowRight aria-hidden />
              </small>
              {next.project}
            </a>
          </nav>
        </main>
        <Footer year={new Date().getFullYear()} />
        <AssistantWidget />
        <ScrollReveal />
      </MotionProvider>
    </I18nProvider>
  );
}
