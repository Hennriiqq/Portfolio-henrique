import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { SITE } from "@/data/site";

type Theme = "light" | "dark";

type ThemeValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeValue | null>(null);

function readInitialTheme(): Theme {
  // O script inline do index.html já definiu data-theme antes do React montar.
  if (typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "dark") {
    return "dark";
  }
  return "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    // Acompanha a cor da barra do navegador no celular (claro/escuro).
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#141312" : "#F4F1EB");
    try {
      localStorage.setItem(SITE.storageKeys.theme, theme);
    } catch {
      /* armazenamento indisponível: o tema vale só para esta sessão */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme((current) => (current === "light" ? "dark" : "light")), []);
  const value = useMemo<ThemeValue>(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme precisa estar dentro de <ThemeProvider>.");
  return context;
}
