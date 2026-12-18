/** Configuração neutra do site (não muda com o idioma). */
export const SITE = {
  url: (import.meta.env.VITE_SITE_URL || "http://localhost:5173").replace(/\/+$/, ""),
  storageKeys: { theme: "chl-theme", locale: "chl-locale" },
  sections: ["inicio", "sobre", "projetos", "stack", "formacao", "contato"] as const,
} as const;

export type SectionId = (typeof SITE.sections)[number];

/** Ordem dos links de navegação (âncoras das seções). */
export const NAV_SECTIONS: ReadonlyArray<{ id: Exclude<SectionId, "inicio">; key: "about" | "projects" | "stack" | "education" | "contact" }> = [
  { id: "sobre", key: "about" },
  { id: "projetos", key: "projects" },
  { id: "stack", key: "stack" },
  { id: "formacao", key: "education" },
  { id: "contato", key: "contact" },
];
