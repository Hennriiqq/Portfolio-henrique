import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { SITE } from "@/data/site";

type Theme = "light" | "dark";

type ThemeValue = {
  theme: Theme;
  toggleTheme: () => void;
};

type InitialTheme = {
  theme: Theme;
  /** true = o usuário já escolheu manualmente pelo botão; false = segue o tema do sistema. */
  explicit: boolean;
};

const ThemeContext = createContext<ThemeValue | null>(null);

function systemTheme(): Theme {
  if (typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
}

function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(SITE.storageKeys.theme);
    return stored === "dark" || stored === "light" ? stored : null;
  } catch {
    return null;
  }
}

function readInitialTheme(): InitialTheme {
  // O script inline do index.html já aplicou a mesma regra antes do React montar (sem flash).
  const stored = readStoredTheme();
  return stored ? { theme: stored, explicit: true } : { theme: systemTheme(), explicit: false };
}

function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme);
  // Acompanha a cor da barra do navegador no celular (claro/escuro).
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#141312" : "#F4F1EB");
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(readInitialTheme, []);
  const [theme, setTheme] = useState<Theme>(initial.theme);
  // Só uma escolha explícita (clique no botão) é salva e deixa de seguir o sistema.
  const [explicit, setExplicit] = useState(initial.explicit);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Sem escolha manual, acompanha o tema do sistema operacional em tempo real.
  useEffect(() => {
    if (explicit || typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => setTheme(event.matches ? "dark" : "light");
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [explicit]);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setExplicit(true);
    setTheme(next);
    try {
      localStorage.setItem(SITE.storageKeys.theme, next);
    } catch {
      /* armazenamento indisponível: a escolha vale só para esta sessão */
    }
  }, [theme]);

  const value = useMemo<ThemeValue>(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme precisa estar dentro de <ThemeProvider>.");
  return context;
}
