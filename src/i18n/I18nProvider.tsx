"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { dictionaries, type Dictionary } from "./dictionaries";
import type { Locale, Localized } from "./types";

type I18nValue = {
  locale: Locale;
  dict: Dictionary;
  /** Resolve a localized content value for the active locale. */
  l: <T>(value: Localized<T>) => T;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value = useMemo<I18nValue>(
    () => ({ locale, dict: dictionaries[locale], l: (v) => v[locale] }),
    [locale],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
