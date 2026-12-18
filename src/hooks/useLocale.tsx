import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { copy, type Copy, type Locale } from "@/data/copy";
import { SITE } from "@/data/site";

type LocaleValue = {
  locale: Locale;
  t: Copy;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleValue | null>(null);

function readInitialLocale(): Locale {
  // O script inline do index.html já ajustou o lang quando havia "en" salvo.
  if (typeof document !== "undefined" && document.documentElement.lang === "en") return "en";
  try {
    return localStorage.getItem(SITE.storageKeys.locale) === "en" ? "en" : "pt";
  } catch {
    return "pt";
  }
}

function setMeta(selector: string, content: string): void {
  document.querySelector(selector)?.setAttribute("content", content);
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const t = copy[locale];

  useEffect(() => {
    // Mantém <html lang>, título e metadados em sincronia com o idioma escolhido.
    document.documentElement.lang = t.meta.htmlLang;
    document.title = t.meta.title;
    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.title);
    setMeta('meta[property="og:description"]', t.meta.description);
    setMeta('meta[property="og:locale"]', t.meta.ogLocale);
    setMeta('meta[name="twitter:title"]', t.meta.title);
    setMeta('meta[name="twitter:description"]', t.meta.description);
    try {
      localStorage.setItem(SITE.storageKeys.locale, locale);
    } catch {
      /* armazenamento indisponível: o idioma vale só para esta sessão */
    }
  }, [locale, t]);

  const value = useMemo<LocaleValue>(() => ({ locale, t, setLocale }), [locale, t]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleValue {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale precisa estar dentro de <LocaleProvider>.");
  return context;
}

export function useT(): Copy {
  return useLocale().t;
}

export type { Copy, Locale };
