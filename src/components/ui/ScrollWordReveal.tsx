import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Fragment, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { markupWords, renderMarkup } from "@/lib/markup";

function Word({
  progress,
  range,
  em,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  em: boolean;
  children: string;
}) {
  // Cada palavra é um componente próprio para manter a ordem dos hooks estável entre idiomas.
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className={em ? "text-accent italic" : undefined}>
      {children}
    </motion.span>
  );
}

/**
 * Revelação palavra por palavra conduzida pelo scroll (a opacidade acompanha a rolagem,
 * então o texto "acende" conforme entra na tela). Com reduced motion, texto estático por inteiro.
 */
export function ScrollWordReveal({ text, className }: { text: string; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });

  if (reduced) {
    return (
      <p ref={ref} className={className}>
        {renderMarkup(text)}
      </p>
    );
  }

  const words = markupWords(text);
  const total = Math.max(1, words.length);

  return (
    <p ref={ref} className={className}>
      {words.map((item, index) => {
        const start = index / total;
        const end = Math.min(1, start + 1.7 / total);
        return (
          <Fragment key={`${item.word}-${index}`}>
            <Word progress={scrollYProgress} range={[start, end]} em={item.em}>
              {item.word}
            </Word>
            {index < total - 1 ? " " : null}
          </Fragment>
        );
      })}
    </p>
  );
}
