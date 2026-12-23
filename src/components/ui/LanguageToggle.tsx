import type { Locale } from "@/data/copy";
import { useLocale } from "@/hooks/useLocale";
import { cn } from "@/lib/cn";

const LOCALES: ReadonlyArray<{ code: Locale; label: string; lang: string }> = [
  { code: "pt", label: "PT", lang: "pt-BR" },
  { code: "en", label: "EN", lang: "en" },
];

/** Alterna o idioma do site (pt-BR principal / inglês). */
export function LanguageToggle() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      role="group"
      aria-label={t.a11y.languageLabel}
      className="flex items-center gap-0.5 rounded-full border border-line p-0.5"
    >
      {LOCALES.map((item) => {
        const active = locale === item.code;
        return (
          <button
            key={item.code}
            type="button"
            lang={item.lang}
            aria-pressed={active}
            onClick={() => setLocale(item.code)}
            className={cn(
              "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2.5 text-[0.6875rem] leading-none font-semibold tracking-[0.14em] uppercase transition-[color,background-color,transform] duration-300 active:scale-95",
              active ? "bg-ink text-paper" : "text-muted hover:text-ink",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
