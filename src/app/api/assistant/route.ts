import { buildSystemPrompt } from "@/lib/assistant/knowledge";
import { SITE_URL } from "@/content/profile";
import { checkAssistantLimit } from "@/lib/rateLimit";

type ChatMessage = { role: "user" | "assistant"; content: string };

const MAX_HISTORY = 8;
const MAX_CHARS = 600;

const SYSTEM_PROMPT = buildSystemPrompt();

/** Always the last resort: OpenRouter's router across whatever free models exist today. */
const SAFETY_NET = "openrouter/free";

/**
 * Preferred models, in order. Configure with OPENROUTER_MODELS="a,b,c"
 * (OPENROUTER_MODEL with a single id is still accepted).
 * If a model is retired, rate-limited or answers empty, the next one is tried.
 */
const MODELS = [
  ...new Set(
    [...(process.env.OPENROUTER_MODELS ?? process.env.OPENROUTER_MODEL ?? "").split(","), SAFETY_NET]
      .map((m) => m.trim())
      .filter(Boolean),
  ),
];

/** Lines emitted by moderation/classifier models (e.g. "User Safety: safe") — never a real answer. */
const CLASSIFIER_LINE = /^\s*(user|response|prompt)?\s*safety\s*:\s*\w+\s*$|^\s*(safe|unsafe)(\s*\n.*)?$|^\s*categor(y|ies)\s*:/im;
/** Models that are not conversational and must never answer visitors. */
const NON_CHAT_MODEL = /safety|guard|moderat|classif|embed/i;

/** Removes classifier lines; returns null if nothing conversational is left. */
function cleanReply(raw: string): string | null {
  const text = raw
    .split("\n")
    .filter((line) => !CLASSIFIER_LINE.test(line))
    .join("\n")
    .trim();
  return text.length >= 2 && !CLASSIFIER_LINE.test(text) ? text : null;
}

async function askModel(model: string, apiKey: string, messages: ChatMessage[]): Promise<string | null> {
  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "HTTP-Referer": SITE_URL,
        "X-Title": "Andy Clemente Portfolio",
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        max_tokens: 700,
        temperature: 0.6,
      }),
      signal: AbortSignal.timeout(20_000),
    });
    const data = await res.json().catch(() => null);
    const raw: unknown = data?.choices?.[0]?.message?.content;
    const served: string = data?.model ?? model;
    if (res.ok && typeof raw === "string") {
      // The free router can land on a moderation model; discard anything that isn't a real chat answer.
      const reply = NON_CHAT_MODEL.test(served) ? null : cleanReply(raw);
      if (reply) return reply;
      console.warn(`[assistant] ${model} → ${served} returned a non-chat reply, skipping`);
      return null;
    }
    console.warn(`[assistant] ${model} unusable (HTTP ${res.status})`, data?.error?.message ?? "empty reply");
  } catch (error) {
    console.warn(`[assistant] ${model} failed`, error instanceof Error ? error.message : error);
  }
  return null;
}

function sanitize(input: unknown): ChatMessage[] | null {
  if (!Array.isArray(input)) return null;
  const messages = input
    .filter(
      (m): m is ChatMessage =>
        !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim() !== "",
    )
    .slice(-MAX_HISTORY)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  return messages.length && messages.at(-1)?.role === "user" ? messages : null;
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENROUTER_KEY;
  if (!apiKey) {
    return Response.json({ error: "assistant_not_configured" }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const limit = await checkAssistantLimit(ip);
  if (!limit.ok) {
    return Response.json({ error: limit.scope === "daily" ? "daily_limit" : "rate_limited" }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const messages = sanitize(body?.messages);
  if (!messages) {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  // Try each configured model in order; the first usable reply wins.
  // The free router picks a random model each call, so it gets a couple of extra attempts.
  const attempts = [...MODELS, SAFETY_NET, SAFETY_NET];
  for (const model of attempts) {
    const reply = await askModel(model, apiKey, messages);
    if (reply) return Response.json({ reply });
  }
  return Response.json({ error: "upstream_error" }, { status: 502 });
}
