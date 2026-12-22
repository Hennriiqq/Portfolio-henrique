import { PendingBadge } from "@/components/ui/PendingBadge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { stackIconSizing, stackIcons } from "@/components/ui/stack-icons";
import { stack, stackDraft, type StackItem } from "@/data/stack";
import { useLocale } from "@/hooks/useLocale";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { renderMarkup } from "@/lib/markup";

/**
 * Stack em duas faixas circulares que correm em sentidos opostos (referência "integration-hero"),
 * com as tecnologias reais do Carlos. Só nomes e ícones — sem níveis ou porcentagens inventados.
 * O selo "Lista provisória — confirmar" só aparece se `stackDraft` voltar a true.
 */

// Cada metade do trilho precisa ser mais larga que a seção para o laço não abrir buraco.
const COPIES_PER_HALF = Math.max(2, Math.ceil(18 / Math.max(stack.length, 1)));
// Largura aproximada de um item (tile + respiro) para manter a velocidade parecida em qualquer lista.
const ITEM_WIDTH = 124;
const HALF_TRACK_WIDTH = COPIES_PER_HALF * Math.max(stack.length, 1) * ITEM_WIDTH;
const DURATION = Math.round(HALF_TRACK_WIDTH / 42);

// A segunda faixa começa na metade da lista para os dois trilhos não ficarem alinhados.
const rowStart = Math.ceil(stack.length / 2);
const rows: StackItem[][] = [stack, [...stack.slice(rowStart), ...stack.slice(0, rowStart)]];

function StackTile({ name, icon }: StackItem) {
  const Icon = stackIcons[icon];

  return (
    <div className="group flex w-[7rem] shrink-0 flex-col items-center px-2 sm:w-[7.5rem]">
      {/* Fundo claro fixo nos dois temas: as logos coloridas (e o triângulo preto da Vercel) precisam de contraste. */}
      <span className="flex size-16 items-center justify-center rounded-full border border-ink/10 bg-tile shadow-[0_18px_34px_-28px_rgba(20,19,18,0.55)] transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:border-accent/60 group-hover:shadow-[0_24px_40px_-26px_rgba(20,19,18,0.6)] sm:size-[4.5rem] dark:shadow-[0_22px_38px_-22px_rgba(0,0,0,0.9)]">
        <Icon
          className={`shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${stackIconSizing[icon]}`}
        />
      </span>
      <span className="mt-3 text-center text-[0.8125rem] leading-tight font-medium whitespace-nowrap text-muted transition-colors duration-300 group-hover:text-ink">
        {name}
      </span>
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
  duration,
}: {
  items: StackItem[];
  direction: "left" | "right";
  duration: number;
}) {
  const half = Array.from({ length: COPIES_PER_HALF }).flatMap(() => items);
  const track = [...half, ...half];

  return (
    <div className="overflow-hidden">
      <div
        className="stack-marquee-track flex w-max"
        data-direction={direction}
        style={{ animationDuration: `${duration}s` }}
      >
        {track.map((item, index) => (
          <StackTile key={`${item.icon}-${index}`} {...item} />
        ))}
      </div>
    </div>
  );
}

export function Stack() {
  const { t } = useLocale();
  const reducedMotion = usePrefersReducedMotion();
  // As duas faixas (72 tiles + SVGs) só são montadas perto da dobra: alivia o render inicial
  // e evita duas animações infinitas rodando fora da tela. O contêiner reserva a altura final.
  const [marqueeRef, marqueeNear] = useInViewOnce<HTMLDivElement>("600px 0px");

  return (
    <section
      id="stack"
      tabIndex={-1}
      aria-labelledby="stack-titulo"
      className="scroll-mt-20 border-t border-line outline-none"
    >
      <div className="shell py-24 md:py-32 lg:py-40">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <SectionLabel index={t.stack.index}>{t.stack.label}</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="stack-titulo"
                className="mt-6 font-display text-[clamp(2.75rem,5.6vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-ink"
              >
                {renderMarkup(t.stack.heading)}
              </h2>
            </Reveal>
          </div>
          {stackDraft ? (
            <Reveal delay={0.1}>
              <PendingBadge>{t.stack.draftNote}</PendingBadge>
            </Reveal>
          ) : null}
        </div>

        <Reveal delay={0.08} className="mt-14 lg:mt-20">
          {reducedMotion ? (
            <ul className="grid grid-cols-3 gap-x-2 gap-y-8 sm:grid-cols-6">
              {stack.map((item) => (
                <li key={item.name} className="flex justify-center">
                  <StackTile {...item} />
                </li>
              ))}
            </ul>
          ) : (
            <div
              ref={marqueeRef}
              aria-hidden="true"
              className="stack-marquee relative min-h-[278.5px] border-y border-line py-8 sm:min-h-[318.5px] sm:py-10"
            >
              {marqueeNear ? (
                <>
                  <MarqueeRow items={rows[0]} direction="left" duration={DURATION} />
                  <div className="mt-7 sm:mt-9">
                    <MarqueeRow items={rows[1]} direction="right" duration={Math.round(DURATION * 1.12)} />
                  </div>
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-[clamp(2.5rem,7vw,6rem)] bg-gradient-to-r from-paper to-transparent" />
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-[clamp(2.5rem,7vw,6rem)] bg-gradient-to-l from-paper to-transparent" />
                </>
              ) : null}
            </div>
          )}

          {/* Equivalente acessível das faixas animadas (que são decorativas). */}
          <ul role="list" aria-label={t.stack.iconsLabel} className="sr-only">
            {stack.map((item) => (
              <li key={item.name}>{item.name}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
