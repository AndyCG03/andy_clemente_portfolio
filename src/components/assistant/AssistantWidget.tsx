"use client";

import Image from "next/image";
import { AnimatePresence, m as motion, useReducedMotion } from "motion/react";
import { Fragment, useEffect, useRef, useState, type FormEvent } from "react";
import { TbMessageChatbot, TbRefresh, TbRobot, TbSend, TbX } from "react-icons/tb";
import { faq } from "@/content/faq";
import { useI18n } from "@/i18n/I18nProvider";
import { useAssistant, type Message } from "./useAssistant";

const TEASER_KEY = "andydev:teaser-dismissed";

/** Floating AI assistant: FAB + chat panel. Lives outside the page flow. */
export function AssistantWidget() {
  const { dict, l } = useI18n();
  const { messages, pending, send, reset } = useAssistant();
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [category, setCategory] = useState(faq[0].id);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  // Teaser bubble after a few seconds, once per session
  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(TEASER_KEY) === "1";
    } catch {}
    if (dismissed) return;
    const t = setTimeout(() => setTeaser(true), 6000);
    return () => clearTimeout(t);
  }, []);

  function dismissTeaser() {
    setTeaser(false);
    try {
      sessionStorage.setItem(TEASER_KEY, "1");
    } catch {}
  }

  function toggle() {
    dismissTeaser();
    setOpen((v) => !v);
  }

  // Esc closes; focus input on open, return focus to FAB on close
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        fabRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Keep the latest message in view — also while a reply is streaming in
  useEffect(() => {
    const list = listRef.current;
    const content = list?.firstElementChild;
    if (!list || !content) return;
    const ro = new ResizeObserver(() => list.scrollTo({ top: list.scrollHeight, behavior: reduce ? "auto" : "smooth" }));
    ro.observe(content);
    return () => ro.disconnect();
  }, [open, reduce]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    send(input);
    setInput("");
  }

  const activeCategory = faq.find((c) => c.id === category) ?? faq[0];

  return (
    <>
      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label={dict.assistant.title}
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed inset-x-3 bottom-24 top-20 z-[80] flex flex-col overflow-hidden rounded-3xl bg-ink-850/[0.97] backdrop-blur-xl ghost-border shadow-2xl shadow-black/60 sm:inset-x-auto sm:right-6 sm:top-auto sm:h-[min(640px,calc(100svh-8rem))] sm:w-[400px]"
          >
            {/* Header */}
            <div className="relative flex items-center gap-3 border-b border-white/5 px-4 py-3.5">
              <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
              <div className="relative flex size-10 items-center justify-center rounded-xl bg-brand/15 ring-1 ring-brand/30">
                <Image src="/Icono.png" alt="" width={22} height={22} className="object-contain" />
                <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-ink-850 bg-brand" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold leading-tight text-fg">{dict.assistant.title}</p>
                <p className="truncate font-mono text-[11px] text-brand">{dict.assistant.status}</p>
              </div>
              <button onClick={reset} aria-label={dict.assistant.reset} title={dict.assistant.reset} className="flex size-9 items-center justify-center rounded-lg text-fg-subtle transition-colors hover:bg-white/5 hover:text-fg">
                <TbRefresh className="size-[18px]" />
              </button>
              <button onClick={() => setOpen(false)} aria-label={dict.assistant.close} className="flex size-9 items-center justify-center rounded-lg text-fg-subtle transition-colors hover:bg-white/5 hover:text-fg">
                <TbX className="size-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={listRef} className="flex-1 overflow-y-auto overscroll-contain px-4 py-5">
              <div className="space-y-4" aria-live="polite">
                {messages.map((m) => (
                  <Bubble key={m.id} message={m} />
                ))}
                {pending && <TypingDots label={dict.assistant.thinking} />}
              </div>
            </div>

            {/* Quick topics */}
            <div className="border-t border-white/5 px-3 pt-3">
              <div className="flex gap-1 overflow-x-auto pb-2 [scrollbar-width:none]">
                {faq.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCategory(c.id)}
                    className={`shrink-0 rounded-lg px-3 py-1 font-mono text-[11px] transition-colors ${
                      c.id === category ? "bg-brand text-brand-ink" : "text-fg-subtle hover:bg-white/5 hover:text-fg"
                    }`}
                  >
                    {l(c.label)}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="flex gap-1.5 overflow-x-auto pb-3 [scrollbar-width:none]"
                >
                  {activeCategory.items.map((item) => (
                    <button
                      key={item.q.en}
                      disabled={pending}
                      onClick={() => send(l(item.q))}
                      className="shrink-0 rounded-full ghost-border bg-ink-800/80 px-3 py-1.5 text-xs text-brand transition-colors hover:border-brand/40 hover:bg-brand/10 disabled:opacity-50"
                    >
                      {l(item.q)}
                    </button>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Input */}
            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-white/5 p-3">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={500}
                placeholder={dict.assistant.placeholder}
                aria-label={dict.assistant.placeholder}
                className="min-w-0 flex-1 rounded-xl bg-ink-900/80 px-4 py-3 text-sm text-fg ring-1 ring-white/10 transition-shadow placeholder:text-fg-subtle/70 focus:outline-none focus:ring-brand/50"
              />
              <button
                type="submit"
                disabled={pending || !input.trim()}
                aria-label={dict.assistant.send}
                className="btn-brand flex size-11 shrink-0 items-center justify-center rounded-xl transition-all hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-40"
              >
                <TbSend className="size-5" />
              </button>
            </form>
            <p className="px-4 pb-3 text-center font-mono text-[10px] text-fg-subtle/70">{dict.assistant.disclaimer}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Teaser */}
      <AnimatePresence>
        {teaser && !open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed bottom-24 right-5 z-[80] flex items-center gap-2 rounded-2xl rounded-br-sm sm:bottom-[6.5rem] sm:right-6 glass ghost-border py-2 pl-4 pr-2 text-sm text-fg shadow-xl shadow-black/40"
          >
            <button onClick={toggle} className="font-medium">
              {dict.assistant.teaser}
            </button>
            <button onClick={dismissTeaser} aria-label={dict.assistant.close} className="flex size-6 items-center justify-center rounded-md text-fg-subtle hover:bg-white/5 hover:text-fg">
              <TbX className="size-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        ref={fabRef}
        onClick={toggle}
        aria-label={open ? dict.assistant.close : dict.assistant.open}
        aria-expanded={open}
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="btn-brand fixed bottom-5 right-5 z-[80] flex size-13 items-center justify-center rounded-full shadow-xl sm:bottom-6 sm:right-6"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close" : "open"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative"
          >
            {open ? <TbX className="size-7" /> : <TbMessageChatbot className="size-6" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </>
  );
}

function Bubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex items-end gap-2 ${isUser ? "justify-end" : ""}`}
    >
      {!isUser && (
        <span className="mb-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand ring-1 ring-brand/25">
          <TbRobot className="size-4" />
        </span>
      )}
      <div
        className={`max-w-[82%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? "btn-brand rounded-br-sm font-medium"
            : message.error
              ? "rounded-bl-sm bg-red-500/10 text-red-200 ring-1 ring-red-400/20"
              : "rounded-bl-sm bg-ink-800 text-fg-muted ring-1 ring-white/5"
        }`}
      >
        {message.animate ? <StreamText text={message.content} /> : <Linkified text={message.content} />}
      </div>
    </motion.div>
  );
}

/** Reveals the reply progressively, like a streamed LLM response. */
function StreamText({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (reduce) return;
    const step = Math.max(1, Math.round(text.length / 60));
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(id);
          return c;
        }
        return Math.min(text.length, c + step);
      });
    }, 16);
    return () => clearInterval(id);
  }, [text, reduce]);
  return count >= text.length ? <Linkified text={text} /> : <>{stripMarkdown(text.slice(0, count))}</>;
}

const LINK_RE = /(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g;

/** Free models sometimes answer in Markdown anyway; strip the syntax so it never shows raw. */
const stripMarkdown = (s: string) =>
  s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/__(.+?)__/g, "$1").replace(/^#{1,6}\s+/gm, "").replace(/^\s*[-*]\s+/gm, "• ");

function Linkified({ text }: { text: string }) {
  const parts = stripMarkdown(text).split(LINK_RE);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
        const isEmail = part.includes("@") && !part.startsWith("http");
        const clean = part.replace(/[.,]$/, "");
        return (
          <a
            key={i}
            href={isEmail ? `mailto:${clean}` : clean}
            target={isEmail ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="break-all text-brand underline decoration-brand/40 underline-offset-2 hover:decoration-brand"
          >
            {part}
          </a>
        );
      })}
    </>
  );
}

function TypingDots({ label }: { label: string }) {
  return (
    <div className="flex items-end gap-2" role="status" aria-label={label}>
      <span className="flex size-7 items-center justify-center rounded-lg bg-brand/15 text-brand ring-1 ring-brand/25">
        <TbRobot className="size-4" />
      </span>
      <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-ink-800 px-4 py-3.5 ring-1 ring-white/5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="size-1.5 rounded-full bg-brand"
            animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </div>
  );
}
