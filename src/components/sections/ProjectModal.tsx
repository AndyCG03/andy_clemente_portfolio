"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { TbArrowUpRight, TbBook, TbBrandGithub, TbDownload, TbX } from "react-icons/tb";
import type { Project } from "@/content/projects";
import { profile } from "@/content/profile";
import { useI18n } from "@/i18n/I18nProvider";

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
          {p.live && (
            <a className="pill" href={p.live} target="_blank" rel="noopener noreferrer">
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
      </div>
    </dialog>
  );
}
