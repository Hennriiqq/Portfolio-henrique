import { PendingBadge } from "@/components/ui/PendingBadge";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollWordReveal } from "@/components/ui/ScrollWordReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { copyDrafts } from "@/data/copy";
import { useLocale } from "@/hooks/useLocale";
import { renderMarkup } from "@/lib/markup";

/**
 * Sobre: rótulo + título, texto em primeira pessoa revelado palavra por palavra no scroll
 * e uma ficha curta com fatos confirmados. Sem foto por enquanto (nenhuma foi enviada).
 */
export function About() {
  const { t } = useLocale();

  const metaList = (
    <dl>
      {t.about.meta.map((item) => (
        <div
          key={item.label}
          className="flex items-baseline justify-between gap-6 border-t border-line py-3 last:border-b"
        >
          <dt className="eyebrow shrink-0 text-muted">{item.label}</dt>
          <dd className="text-right text-[0.9375rem] leading-snug text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <section
      id="sobre"
      tabIndex={-1}
      aria-labelledby="sobre-titulo"
      className="scroll-mt-20 border-t border-line outline-none"
    >
      <div className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:gap-10 lg:py-40">
        <div className="lg:col-span-4">
          <Reveal>
            <SectionLabel index={t.about.index}>{t.about.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="sobre-titulo"
              className="mt-6 font-display text-[clamp(2.75rem,5.6vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-ink"
            >
              {renderMarkup(t.about.heading)}
            </h2>
          </Reveal>
          {copyDrafts.aboutStatement ? (
            <Reveal delay={0.1} className="mt-6">
              <PendingBadge>{t.badge.draft}</PendingBadge>
            </Reveal>
          ) : null}
          <Reveal delay={0.15} className="mt-12 hidden lg:block">
            {metaList}
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ScrollWordReveal
            text={t.about.statement}
            className="text-[clamp(1.2rem,2.35vw,1.9rem)] leading-[1.38] tracking-[-0.01em] text-ink"
          />
          <Reveal className="mt-12 lg:hidden">
            {metaList}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
