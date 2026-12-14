"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState, useCallback } from "react";
import { TbArrowUpRight, TbArrowLeft, TbPlus, TbSearch } from "react-icons/tb";
import { projectCategories, type Project } from "@/content/projects";
import { profile } from "@/content/profile";
import { useI18n } from "@/i18n/I18nProvider";
import { ProjectModal } from "./ProjectModal";
const Readme = dynamic(
  () => import("./ReadmeModal").then((m) => m.ReadmeModal),
  { ssr: false },
);
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export function Projects({
  items,
  archive,
  total = items.length,
}: {
  items: Project[];
  archive: boolean;
  total?: number;
}) {
  const { locale, dict, l } = useI18n(),
    es = locale === "es",
    d = dict.projects;
  const [filter, set] = useState<(typeof projectCategories)[number]>("all");
  const [query, search] = useState("");
  const [detail, show] = useState<Project | null>(null);
  const close = useCallback(() => show(null), []);
  const [opened, openProject] = useState<Project | null>(null);
  const closeProject = useCallback(() => openProject(null), []);
  const term = normalize(query.trim());
  const visible = items.filter(
    (p) =>
      (filter === "all" || p.categories.includes(filter)) &&
      (!term || normalize(
        [p.name, p.repo, l(p.desc), p.lang, ...p.tags].join(" "),
      ).includes(term)),
  );
  const Title = archive ? "h1" : "h2";
  return (
    <section
      id="projects"
      className={"wrap projectsC " + (archive ? "archive" : "")}
    >
      {archive && (
        <a className="back" href={es ? "/es#projects" : "/#projects"}>
          <TbArrowLeft />
          {es ? "Inicio" : "Home"}
        </a>
      )}
      <div className="heading">
        <Title>
          {archive
            ? dict.nav.projects
            : es
              ? "Proyectos seleccionados"
              : "Selected projects"}
        </Title>
        {archive && (
          <span aria-live="polite">
            {visible.length} / {items.length}
          </span>
        )}
      </div>
      {archive && (
        <div className="filters">
          <label>
            <TbSearch />
            <input
              type="search"
              aria-label={es ? "Buscar proyectos" : "Search projects"}
              placeholder={
                es
                  ? "Buscar por nombre o tecnología"
                  : "Search name or technology"
              }
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <div>
            {projectCategories.map((c) => (
              <button
                key={c}
                aria-pressed={c === filter}
                onClick={() => set(c)}
              >
                {d.filters[c]}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="portfolioGrid">
        {visible.map((p) => (
          <article
            className="project"
            key={p.repo || p.name}
          >
            <button
              type="button"
              className="projectCard"
              aria-haspopup="dialog"
              onClick={() => openProject(p)}
            >
              {p.image ? (
                <span className="mediaC" data-project={p.name}>
                  <Image
                    src={p.image.src}
                    alt={(es ? "Vista de " : "Preview of ") + p.name}
                    fill
                    unoptimized={p.image.animated}
                    sizes="(max-width:760px) 90vw, min(45vw, 640px)"
                    style={{
                      objectFit: "contain",
                      objectPosition: "center",
                    }}
                  />
                  {p.name === "Zafra" && (
                    <Image
                      className="zafraTitle"
                      src="/projects/zafra-titulo.png"
                      width={450}
                      height={175}
                      alt=""
                    />
                  )}
                  {p.name === "Assists" && (
                    <span className="thesisLabel">
                      CUJAE · {es ? "Tesis de grado" : "Undergraduate thesis"}
                    </span>
                  )}
                </span>
              ) : (
                <span className="mediaC technical" aria-hidden>
                  <svg viewBox="0 0 500 275">
                    {Array.from({ length: 30 }, (_, i) => (
                      <ellipse
                        key={i}
                        cx="250"
                        cy="138"
                        rx={90 + p.name.length * 2}
                        ry={24 + i * 1.8}
                        transform={
                          "rotate(" +
                          (i * 3 + p.name.charCodeAt(0)) +
                          " 250 138)"
                        }
                        fill="none"
                        stroke="currentColor"
                        strokeWidth=".8"
                      />
                    ))}
                  </svg>
                </span>
              )}
              <strong>{p.name}</strong>
              <span className="catC">
                {p.name === "Assists"
                  ? es
                    ? "Tesis de grado"
                    : "Undergraduate thesis"
                  : d.filters[p.categories[0]]}
              </span>
              <small>
                {p.tags.slice(0, 2).join(" · ") || p.lang}
                {!!p.stars && "  ☆ " + p.stars}
              </small>
              <span className="projectExcerpt">{l(p.desc)}</span>
              <TbPlus aria-hidden />
            </button>
          </article>
        ))}
      </div>
      {!visible.length && (
        <button
          className="pill"
          onClick={() => {
            search("");
            set("all");
          }}
        >
          {es ? "Sin resultados. Limpiar filtros" : "No results. Clear filters"}
        </button>
      )}
      {!archive && (
        <div className="moreC">
          <a className="pill" href={es ? "/es/proyectos" : "/projects"}>
            {es ? "Ver todos los proyectos" : "View all projects"}
            <TbArrowUpRight />
          </a>
          <span>
            {es ? `${items.length} de ${total} proyectos` : `${items.length} of ${total} projects`}
          </span>
        </div>
      )}
      {archive && (
        <a className="back" href={profile.socials.github + "?tab=repositories"}>
          {d.all} ↗
        </a>
      )}
      <ProjectModal project={opened} onClose={closeProject} onReadme={show} />
      {detail && (
        <Readme repo={detail.repo ?? null} name={detail.name} onClose={close} />
      )}
    </section>
  );
}
