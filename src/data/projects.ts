import type { ArcItem } from "@/components/ui/arc-gallery";

/**
 * Projetos confirmados no briefing (pergunta 9): os quatro entram, nesta ordem.
 * Legenda = stack principal (pergunta 10: "coloca o título principal e a stack principal").
 * Legendas e títulos não foram inventados: são os nomes e stacks que o Carlos informou.
 */
export type Project = {
  id: string;
  title: string;
  /** Linha sob a imagem no carrossel. */
  caption: string;
  /** WebP 3:2 em public/projects — mesma origem, para o WebGL ler a textura sem CORS. */
  image: string;
  /** Link do site no ar — AINDA NÃO ENVIADO (pergunta 10). null = pendente. */
  href: string | null;
};

export const projects: Project[] = [
  {
    id: "dashboard",
    title: "Dashboard de Controle Financeiro",
    caption: "React · Typescript · Node.js",
    image: "/projects/dashboard.webp",
    href: `https://github.com/Hennriiqq/Dashboard-Controle-financeiro`,
  },
  {
    id: "chronos",
    title: "Chronos",
    caption: "React · Typescript · Tailwind",
    image: "/projects/chronos.webp",
    href: `https://github.com/Hennriiqq/chronos-pomodoro`,
  },
  {
    id: "radar-clima",
    title: "Radar de Clima",
    caption: "JavaScript",
    image: "/projects/radar-clima.webp",
    href: `https://github.com/Hennriiqq/Radar-de-Clima`,
  },
  {
    id: "Planeta Animal",
    title: "Landing Page Pet Shop",
    caption: "React · Typescript",
    image: "/projects/planeta-animal.webp",
    href: `https://github.com/Hennriiqq/planeta-animal`,
  },
];

/** Status dos conteúdos de projetos — usado pelos marcadores de rascunho/pendência. */
export const projectDrafts = {
  /** Prints reais ainda não enviados (pergunta 11): as imagens atuais são placeholders "PRINT PENDENTE". */
  images: true,
  /** Links dos sites ainda não enviados (pergunta 10). */
  links: true,
} as const;

/** Itens no formato do ArcGallery. Referência estável (memoizado no módulo). */
export const arcItems: ArcItem[] = projects.map((p) => ({
  image: p.image,
  title: p.title,
  caption: p.caption,
  href: p.href ?? undefined,
}));
