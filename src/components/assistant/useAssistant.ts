"use client";

import { useCallback, useRef, useState } from "react";
import { defaultResolver, type AnswerResolver, type ChatTurn } from "@/lib/assistant/strategies";
import { useI18n } from "@/i18n/I18nProvider";

export type Message = { id: number; role: "user" | "assistant"; content: string; error?: boolean; animate?: boolean };

export function useAssistant(resolver: AnswerResolver = defaultResolver) {
  const { dict, locale } = useI18n();
  const nextId = useRef(1);
  const greeting = useCallback(
    (): Message => ({ id: 0, role: "assistant", content: dict.assistant.greeting }),
    [dict.assistant.greeting],
  );
  const [messages, setMessages] = useState<Message[]>(() => [greeting()]);
  const [pending, setPending] = useState(false);

  const send = useCallback(
    async (raw: string) => {
      const question = raw.trim();
      if (!question || pending) return;

      const userMsg: Message = { id: nextId.current++, role: "user", content: question };
      const history: ChatTurn[] = [...messages, userMsg]
        .filter((m) => m.id !== 0 && !m.error)
        .map(({ role, content }) => ({ role, content }));

      setMessages((m) => [...m, userMsg]);
      setPending(true);
      const result = await resolver.resolve(question, history, locale);
      setPending(false);

      const reply: Message = result.ok
        ? { id: nextId.current++, role: "assistant", content: result.text, animate: true }
        : {
            id: nextId.current++,
            role: "assistant",
            error: true,
            content:
              result.reason === "offline"
                ? dict.assistant.offline
                : result.reason === "rate"
                  ? dict.assistant.rateLimited
                  : result.reason === "daily"
                    ? dict.assistant.dailyLimit
                    : dict.assistant.error,
          };
      setMessages((m) => [...m, reply]);
    },
    [messages, pending, resolver, locale, dict.assistant],
  );

  const reset = useCallback(() => setMessages([greeting()]), [greeting]);

  return { messages, pending, send, reset };
}
