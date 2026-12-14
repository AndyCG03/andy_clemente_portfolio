import "server-only";

/**
 * Rate limiting for the assistant.
 *
 * With UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN set, counters live in Redis and
 * hold across every serverless instance. Without them it falls back to per-instance memory
 * (fine locally, weak on Vercel).
 *
 * Two limits are enforced:
 *  - per visitor (IP):   ASSISTANT_PER_MINUTE  (default 10 / minute)
 *  - whole site per day: ASSISTANT_DAILY_LIMIT (default 300 / day) — caps OpenRouter spend
 */

export type LimitResult = { ok: true } | { ok: false; scope: "visitor" | "daily" };

const PER_MINUTE = Number(process.env.ASSISTANT_PER_MINUTE ?? 10);
const DAILY = Number(process.env.ASSISTANT_DAILY_LIMIT ?? 300);

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;

/** Fixed-window counter: INCR + set TTL on first hit. Returns the new count, or null if Redis is unreachable. */
async function redisIncr(key: string, ttlSeconds: number): Promise<number | null> {
  try {
    const res = await fetch(`${REDIS_URL}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, String(ttlSeconds), "NX"],
      ]),
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: number }[];
    return typeof data?.[0]?.result === "number" ? data[0].result : null;
  } catch {
    return null;
  }
}

const memory = new Map<string, { count: number; resetAt: number }>();
function memoryIncr(key: string, ttlSeconds: number): number {
  const now = Date.now();
  const entry = memory.get(key);
  if (!entry || entry.resetAt < now) {
    memory.set(key, { count: 1, resetAt: now + ttlSeconds * 1000 });
    return 1;
  }
  entry.count += 1;
  return entry.count;
}

async function incr(key: string, ttlSeconds: number): Promise<number> {
  if (REDIS_URL && REDIS_TOKEN) {
    const n = await redisIncr(key, ttlSeconds);
    if (n !== null) return n;
  }
  return memoryIncr(key, ttlSeconds);
}

export async function checkAssistantLimit(ip: string): Promise<LimitResult> {
  const minute = Math.floor(Date.now() / 60_000);
  const day = new Date().toISOString().slice(0, 10);

  const [visitor, daily] = await Promise.all([
    incr(`assistant:ip:${ip}:${minute}`, 60),
    incr(`assistant:day:${day}`, 60 * 60 * 26),
  ]);

  if (visitor > PER_MINUTE) return { ok: false, scope: "visitor" };
  if (daily > DAILY) return { ok: false, scope: "daily" };
  return { ok: true };
}
