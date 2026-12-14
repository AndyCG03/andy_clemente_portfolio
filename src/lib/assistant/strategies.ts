import { faq } from "@/content/faq";
import type { Locale } from "@/i18n/types";

export type ChatTurn = { role: "user" | "assistant"; content: string };
export type AnswerResult = { ok: true; text: string; source: "faq" | "llm" } | { ok: false; reason: "offline" | "rate" | "daily" | "error" };

/** Strategy: one way of answering a question about Andy. */
export interface AnswerStrategy {
  canHandle(question: string, locale: Locale): boolean;
  answer(question: string, history: ChatTurn[], locale: Locale): Promise<AnswerResult>;
}

const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[¿?¡!.,]/g, "").trim();

/** Instant, offline answers for the curated FAQ (matches in either language). */
export class FaqStrategy implements AnswerStrategy {
  private index = new Map<string, { en: string; es: string }>();

  constructor() {
    for (const cat of faq) for (const item of cat.items) {
      this.index.set(normalize(item.q.en), item.a);
      this.index.set(normalize(item.q.es), item.a);
    }
  }
  canHandle(question: string) {
    return this.index.has(normalize(question));
  }
  async answer(question: string, _history: ChatTurn[], locale: Locale): Promise<AnswerResult> {
    const a = this.index.get(normalize(question));
    await new Promise((r) => setTimeout(r, 450)); // brief "typing" beat so it feels conversational
    return a ? { ok: true, text: a[locale], source: "faq" } : { ok: false, reason: "error" };
  }
}

/** Free-form answers from the LLM behind /api/assistant. */
export class RemoteLlmStrategy implements AnswerStrategy {
  constructor(private endpoint = "/api/assistant") {}
  canHandle() {
    return true;
  }
  async answer(_question: string, history: ChatTurn[]): Promise<AnswerResult> {
    try {
      const res = await fetch(this.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-8) }),
      });
      if (res.status === 503) return { ok: false, reason: "offline" };
      if (res.status === 429) {
        const err = await res.json().catch(() => null);
        return { ok: false, reason: err?.error === "daily_limit" ? "daily" : "rate" };
      }
      const data = await res.json();
      return res.ok && data.reply ? { ok: true, text: data.reply, source: "llm" } : { ok: false, reason: "error" };
    } catch {
      return { ok: false, reason: "error" };
    }
  }
}

/** Chain of responsibility: the first strategy that can handle the question answers it. */
export class AnswerResolver {
  constructor(private strategies: AnswerStrategy[]) {}
  resolve(question: string, history: ChatTurn[], locale: Locale): Promise<AnswerResult> {
    const strategy = this.strategies.find((s) => s.canHandle(question, locale));
    return strategy ? strategy.answer(question, history, locale) : Promise.resolve({ ok: false, reason: "error" });
  }
}

export const defaultResolver = new AnswerResolver([new FaqStrategy(), new RemoteLlmStrategy()]);
