"use client";

import { AnimatePresence, m as motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import { FaGithub } from "react-icons/fa6";
import { TbX } from "react-icons/tb";
import { profile } from "@/content/profile";
import { useI18n } from "@/i18n/I18nProvider";

type Readme = { markdown: string; rawBase: string; htmlBase: string };
type State = { status: "loading" } | { status: "error" } | ({ status: "ready" } & Readme);

// Keep README layout attributes GitHub allows (centered blocks, sized logos).
const schema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    img: [...(defaultSchema.attributes?.img ?? []), "width", "height", "align"],
    p: [...(defaultSchema.attributes?.p ?? []), "align"],
    div: [...(defaultSchema.attributes?.div ?? []), "align"],
    h1: [...(defaultSchema.attributes?.h1 ?? []), "align"],
    h2: [...(defaultSchema.attributes?.h2 ?? []), "align"],
    h3: [...(defaultSchema.attributes?.h3 ?? []), "align"],
  },
};

const isAbsolute = (url: string) => /^(https?:|mailto:|data:|#)/i.test(url);

/** Resolves README-relative URLs: images → raw.githubusercontent, links → github.com. */
function resolveUrl(url: string, key: string, base: Readme) {
  if (isAbsolute(url)) return defaultUrlTransform(url);
  const clean = url.replace(/^\.\//, "").replace(/^\//, "");
  return key === "src" ? base.rawBase + clean : base.htmlBase + clean;
}

const cache = new Map<string, Readme>();

export function ReadmeModal({ repo, name, onClose }: { repo: string | null; name: string; onClose: () => void }) {
  const { locale } = useI18n();
  const lenis = useLenis();
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    if (!repo) return;
    lenis?.stop();
    const overflow = document.body.style.overflow;
    document.body.style.overflow="hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);

    let cancelled = false;
    const cached = cache.get(repo);
    const load = cached
      ? Promise.resolve(cached)
      : fetch(`/api/readme/${encodeURIComponent(repo)}`).then((r) => (r.ok ? (r.json() as Promise<Readme>) : Promise.reject()));
    load
      .then((data) => {
        cache.set(repo, data);
        if (!cancelled) setState({ status: "ready", ...data });
      })
      .catch(() => !cancelled && setState({ status: "error" }));

    return () => {
      cancelled = true;
      lenis?.start();
      document.body.style.overflow=overflow;
      window.removeEventListener("keydown", onKey);
      setState({ status: "loading" });
    };
  }, [repo, lenis, onClose]);

  return (
    <AnimatePresence>
      {repo && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-ink-950/80 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${name} — README`}
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl ghost-border bg-ink-850 shadow-2xl shadow-black/60 sm:rounded-3xl"
          >
            <header className="flex items-center gap-3 border-b border-white/5 bg-ink-800 px-5 py-3">
              
              <span className="min-w-0 flex-1 truncate font-mono text-xs text-fg-subtle">
                {repo}/<span className="text-fg">README.md</span>
              </span>
              <a
                href={`${profile.socials.github}/${repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs text-brand transition-colors hover:bg-brand/10"
              >
                <FaGithub className="size-4" /> GitHub
              </a>
              <button onClick={onClose} aria-label={locale === "es" ? "Cerrar" : "Close"} className="flex size-9 items-center justify-center rounded-lg text-fg-subtle hover:bg-white/5 hover:text-fg">
                <TbX className="size-5" />
              </button>
            </header>

            <div className="overflow-y-auto overscroll-contain px-5 py-6 sm:px-8">
              {state.status === "loading" && (
                <div className="space-y-3" aria-busy="true">
                  {[90, 70, 80, 50, 75].map((w, i) => (
                    <div key={i} className="h-4 animate-pulse rounded bg-ink-700" style={{ width: `${w}%` }} />
                  ))}
                  <div className="mt-6 aspect-video animate-pulse rounded-xl bg-ink-700" />
                </div>
              )}
              {state.status === "error" && (
                <p className="py-10 text-center font-mono text-sm text-fg-muted">
                  {locale === "es" ? "No se pudo cargar el README." : "Couldn't load the README."}{" "}
                  <a className="text-brand underline" href={`${profile.socials.github}/${repo}`} target="_blank" rel="noopener noreferrer">
                    {locale === "es" ? "Ábrelo en GitHub" : "Open it on GitHub"}
                  </a>
                </p>
              )}
              {state.status === "ready" && (
                <article className="readme">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeRaw, [rehypeSanitize, schema]]}
                    urlTransform={(url, key) => resolveUrl(url, key, state)}
                    components={{
                      a: ({ href, children }) => (
                        <a href={href} target="_blank" rel="noopener noreferrer">
                          {children}
                        </a>
                      ),
                      // eslint-disable-next-line @next/next/no-img-element -- remote README images of unknown size
                      img: ({ src, alt, width, height }) => <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} width={width} height={height} loading="lazy" decoding="async" />,
                    }}
                  >
                    {state.markdown}
                  </ReactMarkdown>
                </article>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
