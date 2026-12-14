export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

/** A value that exists in every supported locale. */
export type Localized<T = string> = Record<Locale, T>;

export const localePath: Record<Locale, string> = { en: "/", es: "/es" };
