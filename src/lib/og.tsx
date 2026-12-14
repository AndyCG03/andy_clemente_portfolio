import { readFile } from "node:fs/promises";
import type { Locale } from "@/i18n/types";
export const ogSize = { width: 1200, height: 630 };
export async function renderOgImage(locale: Locale) {
  const file = locale === "es" ? "cota.png" : "cota-en.png";
  return new Response(
    new Uint8Array(await readFile(process.cwd() + "/public/" + file)),
    { headers: { "Content-Type": "image/png" } },
  );
}
