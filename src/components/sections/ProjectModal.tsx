"use client";
import { SisemLinks } from "./SisemLinks";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { TbArrowRight, TbArrowUpRight, TbBook, TbBrandGithub, TbDownload, TbX } from "react-icons/tb";
import { casePath } from "@/content/cases";
import type { Project } from "@/content/projects";
import { profile } from "@/content/profile";
import { useI18n } from "@/i18n/I18nProvider";

const notes: Record<string, { es: string; en: string }> = {
  Kursaly: {
    es: "¿Cómo compartir una plataforma sin mezclar los datos de distintas academias? En Kursaly uso políticas de acceso por fila en PostgreSQL con Supabase. Así, la propia base de datos limita qué registros puede consultar cada usuario.",
    en: "How can academies share a platform while keeping their data separate? I use PostgreSQL row-level security in Supabase so the database itself limits which records each user can access.",
  },
  Assists: {
    es: "Para mi tesis separé la búsqueda de la generación de respuestas. Primero busco en ChromaDB los fragmentos relacionados con la pregunta. Luego los paso al modelo como contexto, en lugar de enviarle todos los documentos en cada consulta.",
    en: "For my thesis, I separated retrieval from answer generation. I search ChromaDB for passages related to the question and pass those to the model as context. This avoids sending the full document collection with every query.",
  },
  Ritmografía: {
    es: "Quería que practicar mecanografía se pareciera a tocar un instrumento. La música marca cuándo pulsar cada tecla, así que el reto es acertar la letra y entrar a tiempo.",
    en: "I wanted typing practice to feel like playing an instrument. The music sets the pace for each keystroke, so the challenge is to hit the right letter on the beat.",
  },
  BotForger: {
    es: "Elegí la construcción de robots para explicar qué es un objeto. Un robot tiene atributos que lo describen y métodos que definen lo que puede hacer. Es una forma de ponerle una imagen a una idea abstracta.",
    en: "I chose robot building to explain what an object is. A robot has attributes that describe it and methods that define what it can do. That gives an abstract idea a concrete form.",
  },
};

/**
 * Project details in a native <dialog>: the browser handles focus trapping, Esc and
 * the top layer; we only add the page's look and a short enter/leave animation.
 */
export function ProjectModal({
  project,
  onClose,
  onReadme,
}: {
  project: Project | null;
  onClose: () => void;
  onReadme: (p: Project) => void;
}) {
  const { locale, dict, l } = useI18n();
  const es = locale === "es";
  const d = dict.projects;
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !project) return;
    if (!dialog.open) dialog.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [project]);

  function close() {
    const dialog = ref.current;
    if (!dialog) return onClose();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }
    dialog.dataset.closing = "";
    setTimeout(() => {
      delete dialog.dataset.closing;
      dialog.close();
    }, 220);
  }

  if (!project) return null;
  const p = project;
  const study = casePath(p.name, locale);
  const category = p.name === "Assists" ? (es ? "Tesis de grado" : "Undergraduate thesis") : d.filters[p.categories[0]];
  return (
    <dialog
      ref={ref}
      className="projectModal"
      aria-labelledby="project-modal-title"
      data-lenis-prevent
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="projectModalBody">
        <header>
          <span>{category}</span>
          <button type="button" onClick={close} aria-label={es ? "Cerrar" : "Close"} autoFocus>
            <TbX aria-hidden />
          </button>
        </header>
        {p.image && (
          <div className="projectModalMedia" data-project={p.name}>
            <Image
              src={p.image.src}
              alt={(es ? "Captura de " : "Screenshot of ") + p.name}
              fill
              unoptimized={p.image.animated}
              sizes="(max-width:760px) 94vw, 760px"
              style={{ objectFit: "contain" }}
            />
          </div>
        )}
        <h2 id="project-modal-title">{p.name}</h2>
        <p>{l(p.desc)}</p>
        <ul className="chipsC" aria-label={es ? "Tecnologías" : "Technologies"}>
          {[p.lang, ...p.tags]
            .filter((t, i, all) => t && all.indexOf(t) === i)
            .map((t) => (
              <li key={t}>{t}</li>
            ))}
          {!!p.stars && <li>☆ {p.stars}</li>}
        </ul>
        <div className="projectModalActions">
          {study && (
            <a className="pill" href={study}>
              {es ? "Ver el caso completo" : "Read the case study"}
              <TbArrowRight aria-hidden />
            </a>
          )}
          {p.name === "SISEM" ? <SisemLinks es={es} /> : p.live && (
            <a className={study ? undefined : "pill"} href={p.live} target="_blank" rel="noopener noreferrer">
              {d.live}
              <TbArrowUpRight aria-hidden />
            </a>
          )}
          {p.extra && (
            <a href={p.extra.href} target="_blank" rel="noopener noreferrer">
              <TbDownload aria-hidden />
              {l(p.extra.label)}
            </a>
          )}
          {p.repo && !p.privateSource && (
            <>
              <button
                type="button"
                onClick={() => {
                  ref.current?.close();
                  onReadme(p);
                }}
              >
                <TbBook aria-hidden />
                {d.readme}
              </button>
              <a href={profile.socials.github + "/" + p.repo} target="_blank" rel="noopener noreferrer">
                <TbBrandGithub aria-hidden />
                {d.code}
              </a>
            </>
          )}
          {p.privateSource && <small>{d.private}</small>}
        </div>
        {notes[p.name] && (
          <details className="projectNote" key={p.name}>
            <summary>{es ? "Cómo lo hice" : "How I built it"}</summary>
            <p>{l(notes[p.name])}</p>
          </details>
        )}
      </div>
    </dialog>
  );
}
