import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { education, experiences } from "@/data/education";
import { useLocale } from "@/hooks/useLocale";
import { renderMarkup } from "@/lib/markup";

/**
 * Formação e momento: só a faculdade (pergunta 13) + a linha "em busca da primeira oportunidade" (pergunta 14).
 * Se `experiences` ganhar itens reais em src/data/education.ts, eles aparecem automaticamente abaixo.
 */
export function Education() {
  const { t, locale } = useLocale();

  const rows: Array<{ label: string; value: string }> = [
    { label: t.education.labels.degree, value: education.degree[locale] },
    { label: t.education.labels.status, value: education.status[locale] },
    { label: t.education.labels.location, value: education.location[locale] },
  ];

  return (
    <section
      id="formacao"
      tabIndex={-1}
      aria-labelledby="formacao-titulo"
      className="scroll-mt-[calc(5rem+var(--safe-top))] border-t border-line outline-none"
    >
      <div className="shell py-24 md:py-32 lg:py-40">
        <Reveal>
          <SectionLabel index={t.education.index}>{t.education.label}</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            id="formacao-titulo"
            className="mt-6 font-display text-[clamp(2.25rem,11.3vw,2.75rem)] leading-[0.95] tracking-[-0.02em] text-ink md:text-[clamp(2.75rem,5.6vw,4.5rem)]"
          >
            {renderMarkup(t.education.heading)}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-7">
            <article className="h-full rounded-[20px] border border-line bg-surface/60 p-6 sm:p-9">
              <p className="eyebrow text-muted">{t.education.labels.institution}</p>
              {/* 9 letras largas em Archivo Black: o vw acompanha telas estreitas (320–430 px) sem estourar o card. */}
              <p className="mt-3 font-display text-[clamp(1.95rem,9vw,2.75rem)] leading-none tracking-[-0.02em] text-ink md:text-[clamp(2.75rem,5vw,4.25rem)]">
                {education.institution}
              </p>
              <dl className="mt-8">
                {rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1 border-t border-line py-4 last:border-b sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                  >
                    <dt className="eyebrow shrink-0 text-muted">{row.label}</dt>
                    <dd className="text-[1.0625rem] leading-snug text-ink sm:max-w-[26rem] sm:text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="flex min-w-0 flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="eyebrow flex items-center gap-3 text-muted">
                <span aria-hidden="true" className="h-px w-7 bg-accent" />
                {t.education.seekingLabel}
              </p>
              <p className="mt-5 font-display text-[clamp(1.9rem,3.1vw,2.75rem)] leading-[1.1] tracking-[-0.015em] text-ink">
                {t.education.seekingLine}
              </p>
            </div>
            <p className="inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-surface/60 px-4 py-2.5 text-sm text-ink">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {t.education.seekingTag}
            </p>
          </Reveal>
        </div>

        {experiences.length > 0 ? (
          <div className="mt-16 lg:mt-20">
            <ul className="grid gap-10 lg:grid-cols-2">
              {experiences.map((item) => (
                <li key={`${item.company}-${item.role[locale]}`} className="border-t border-line pt-5">
                  <p className="eyebrow text-muted">{item.period[locale]}</p>
                  <h3 className="mt-2 font-display text-[clamp(1.6rem,2.4vw,2.1rem)] leading-tight text-ink">
                    {item.role[locale]} · {item.company}
                  </h3>
                  <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted">{item.summary[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
