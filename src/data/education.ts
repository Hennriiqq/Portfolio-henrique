import type { Locale } from "@/data/copy";

/**
 * Formação (pergunta 13: "coloca apenas a faculdade").
 * Só o que foi confirmado: curso, UNINASSAU, 4º período e Fortaleza-CE.
 * Anos de início/conclusão NÃO foram confirmados — não exibir até confirmar.
 */
export const education = {
  institution: "UNINASSAU",
  degree: {
    pt: "Análise e Desenvolvimento de Sistemas",
    en: "Analysis and Systems Development",
  } satisfies Record<Locale, string>,
  status: {
    pt: "4º período · em andamento",
    en: "4th semester · in progress",
  } satisfies Record<Locale, string>,
  location: {
    pt: "Fortaleza, CE — Brasil",
    en: "Fortaleza, CE — Brazil",
  } satisfies Record<Locale, string>,
};

/**
 * Experiência profissional (pergunta 14): o Carlos autorizou exibir, mas não enviou
 * nenhuma experiência formal. O array fica pronto para receber registros reais;
 * enquanto vazio, a seção mostra só a formação + a linha "em busca da primeira oportunidade".
 */
export type Experience = {
  role: Record<Locale, string>;
  company: string;
  period: Record<Locale, string>;
  summary: Record<Locale, string>;
};

export const experiences: Experience[] = [];
