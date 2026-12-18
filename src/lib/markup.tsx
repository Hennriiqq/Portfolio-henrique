import { Fragment, type ReactNode } from "react";

/**
 * Marcação mínima usada em copy.ts: `*texto*` vira destaque em itálico serifado com o acento.
 * Ex.: "Vamos *conversar*?" → "Vamos " + <em>conversar</em> + "?"
 */
export type MarkupSegment = { text: string; em: boolean };

export function parseMarkup(source: string): MarkupSegment[] {
  const segments: MarkupSegment[] = [];
  const parts = source.split("*");
  parts.forEach((part, index) => {
    if (!part) return;
    // Índices ímpares são o conteúdo entre asteriscos.
    segments.push({ text: part, em: index % 2 === 1 });
  });
  return segments;
}

/** Converte a marcação em nós React, preservando espaços entre os segmentos. */
export function renderMarkup(source: string, emClassName = "italic text-accent"): ReactNode {
  return parseMarkup(source).map((segment, index) =>
    segment.em ? (
      <em key={index} className={emClassName}>
        {segment.text}
      </em>
    ) : (
      <Fragment key={index}>{segment.text}</Fragment>
    ),
  );
}

/** Divide o texto marcado em palavras, mantendo a informação de itálico. */
export function markupWords(source: string): Array<{ word: string; em: boolean }> {
  const words: Array<{ word: string; em: boolean }> = [];
  for (const segment of parseMarkup(source)) {
    for (const word of segment.text.split(/\s+/)) {
      if (word) words.push({ word, em: segment.em });
    }
  }
  return words;
}
