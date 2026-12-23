/** Configuração neutra do site (não muda com o idioma). */
export const SITE = {
  // chl-theme-v2: só guarda escolha explícita do usuário; sem ela, o tema segue o sistema operacional.
  // (A chave antiga "chl-theme" era gravada sempre e por isso não serve para distinguir escolha de padrão.)
  storageKeys: { theme: "chl-theme-v2", locale: "chl-locale" },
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
