import type { ArcItem } from "@/components/ui/arc-gallery";

/**
 * Projetos confirmados no briefing (pergunta 9): os quatro entram, nesta ordem.
 * Legenda = stack principal (pergunta 10: "coloca o título principal e a stack principal").
 * Legendas e títulos não foram inventados: são os nomes e stacks que o Carlos informou.
 */
type Project = {
  id: string;
  title: string;
  /** Linha sob a imagem no carrossel. */
  caption: string;
  /** WebP em public/projects — mesma origem, para o WebGL ler a textura sem CORS. */
  image: string;
  /** Link do projeto (abre em nova aba). */
  href: string;
};

export const projects: Project[] = [
  {
    id: "dashboard",
    title: "Dashboard de Controle Financeiro",
    caption: "React · JavaScript/JSX · Tailwind",
    image: "/projects/dashboard.webp",
    href: "https://github.com/Hennriiqq/Dashboard-Controle-financeiro",
  },
  {
    id: "chronos",
    title: "Chronos",
    caption: "React · TypeScript · Vite",
    image: "/projects/chronos.webp",
    href: "https://github.com/Hennriiqq/chronos-pomodoro",
  },
  {
    id: "radar-clima",
    title: "Radar de Clima",
    caption: "JavaScript · HTML · CSS",
    image: "/projects/radar-clima.webp",
    href: "https://github.com/Hennriiqq/Radar-de-Clima",
  },
  {
    id: "Planeta Animal",
    title: "Landing Page Pet Shop",
    caption: "React · TypeScript · Tailwind",
    image: "/projects/planeta-animal.webp",
    href: "https://github.com/Hennriiqq/planeta-animal",
  },
];

/** Itens no formato do ArcGallery. Referência estável (memoizado no módulo). */
export const arcItems: ArcItem[] = projects.map((p) => ({
  image: p.image,
  title: p.title,
  caption: p.caption,
  href: p.href,
}));
