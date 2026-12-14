"use client";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { achievements } from "@/content/experience";

type Entry = [string, string, string, string[]];
const events: Entry[] = [
  ["UCI · FNEUCT 2025", "Premio Relevante por el prototipo de casa de cultivo automatizada", "Outstanding project award for an automated greenhouse prototype", ["fnect"]],
  ["UNESCO Youth Hackathon", "Participación internacional en 2024 y 2025", "International participant in 2024 and 2025", ["unesco24", "unesco25"]],
  ["ICPC · Caribe", "3 participaciones en la clasificatoria · Mejor puesto 37", "3 Caribbean qualifying rounds · Best rank 37", ["icpc-2023","icpc-2024","icpc-2025"]],
  ["CUJAE · JCE 2025", "Categoría Destacado por Assists, plataforma de asistentes con RAG", "Distinguished project recognition for Assists, a RAG assistant platform", ["jce25"]],
  ["SIGESTIC 2025", "Delegado", "Delegate", ["sigestic"]],
  ["Global Game Jam 2025", "Desarrollo en equipo de The Last Bubble", "Team development of The Last Bubble", ["jam"]],
  ["CUJAE · JCE 2024", "Granja inteligente en la Jornada Científica Estudiantil", "Smart farm at the Student Research Conference", ["jce24"]],
  ["Ecojoven 2024", "Premio Relevante municipal por la granja inteligente para plantas medicinales", "Municipal award for a smart medicinal plant farm", ["ecojoven"]],
  ["TESMA 2025", "Presentación de BioCU, plataforma de participación ciudadana y gestión ambiental", "Presentation of BioCU, a civic engagement and environmental management platform", ["tesma25"]],
  ["TESMA 2024", "Mención por la granja inteligente con energía renovable", "Honorable mention for a renewable-powered smart farm", ["tesma24"]],
  ["CUJAE · JCE 2023", "Trabajo destacado en la Jornada Científica Estudiantil", "Distinguished work at the Student Research Conference", ["jce23"]],
  ["Ábaco 2023", "Premio Relevante de la Facultad de Ingeniería Informática", "Faculty of Computer Engineering award for outstanding work", ["abaco"]],
];

export function Honors() {
  const { locale, l, dict } = useI18n();
  const es = locale === "es";
  const [expanded, setExpanded] = useState(false);
  const entries = events.map(([title, spanish, english, files]) => ({
    title: !es && title === "ICPC · Caribe" ? "ICPC · Caribbean" : title,
    detail: es ? spanish : english, files,
  }));
  for (const a of achievements) {
    if (["book","megaphone","globe"].includes(a.icon))
      entries.push({title:l(a.title), detail:a.icon === "globe" ? "CNCEC · AVANCODE" : l(a.sub), files:[]});
  }
  return (
    <>
      <h2 style={{ marginTop: 72 }} id="honors">{dict.experience.awards}</h2>
      <ul id="honors-list" aria-labelledby="honors">
        {entries.slice(0, expanded ? entries.length : 5).map(({title, detail, files}) => (
          <li key={title}>
            <article>
              <strong>{title}</strong>
              <div>
                <p>{detail}</p>
                <div className="flex flex-wrap gap-x-5 text-sm">
                  {files.map(id => (
                    <a key={id} className="py-3 underline underline-offset-4"
                      href={`/${id.startsWith("icpc-") ? "certs" : "honors"}/${id}.webp`}
                      target="_blank" rel="noopener noreferrer">
                      {es ? "Ver diploma" : "View certificate"}
                      {files.length > 1 && " 20" + id.slice(-2)}
                      <span className="srOnly"> · {title}</span> ↗
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <button type="button" className="pill" aria-expanded={expanded} aria-controls="honors-list"
        onClick={() => {
          if (expanded) document.getElementById("honors")?.scrollIntoView({block:"start"});
          setExpanded(!expanded);
        }}>
        {expanded ? (es ? "Ver menos" : "Show less") : (es ? "Ver todos" : "Show all") + ` (${entries.length})`}
      </button>
    </>
  );
}
