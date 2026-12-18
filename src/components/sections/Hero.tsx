import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, type MouseEvent as ReactMouseEvent, type PointerEvent } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "@/components/ui/icons";
import { copyDrafts } from "@/data/copy";
import { profile } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { renderMarkup } from "@/lib/markup";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Palco em célula única de grid: o nome gigante e a coluna do retrato ocupam a mesma área. */
const STAGE_AREA = { gridTemplateAreas: '"stage"' } as const;
const STAGE_CELL = { gridArea: "stage" } as const;

/**
 * Hero na composição "nome atrás do retrato":
 * - o nome completo em três linhas gigantes (Archivo Black, roxo de acento) forma o fundo;
 * - o retrato fica centralizado na frente (enquanto a foto não chega, um espaço reservado marcado);
 * - chip de cargo logo abaixo, frase curta e CTAs (Contato e Projetos nas pontas, Currículo ao lado de Contato);
 * - seta de scroll centralizada no rodapé.
 * Parallax sutil no ponteiro (nome e foto em sentidos opostos, ≤ 14 px, com mola) e revelação após o preloader.
 */
export function Hero({ ready }: { ready: boolean }) {
  const { t } = useLocale();
  const reduced = usePrefersReducedMotion();
  const { scrollToId } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const show = ready || reduced;

  // Parallax: posição normalizada do ponteiro (-0.5..0.5) com mola.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 55, damping: 18, mass: 0.9 });
  const sy = useSpring(py, { stiffness: 55, damping: 18, mass: 0.9 });
  const nameX = useTransform(sx, [-0.5, 0.5], [9, -9]);
  const nameY = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const photoX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const photoY = useTransform(sy, [-0.5, 0.5], [-10, 10]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType === "touch") return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetParallax = () => {
    px.set(0);
    py.set(0);
  };

  const handleAnchor = (id: string) => (event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToId(id);
  };

  const lineMotion = (index: number) => ({
    initial: reduced ? false : { y: "114%" },
    animate: { y: show ? "0%" : "114%" },
    transition: reduced ? { duration: 0 } : { duration: 1.05, ease: EASE, delay: 0.05 + index * 0.095 },
  });

  const fadeMotion = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 18 },
    animate: show ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: reduced ? { duration: 0 } : { duration: 0.9, ease: EASE, delay },
  });

  const lastIndex = profile.nameLines.length - 1;

  return (
    <section
      id="inicio"
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="hero-nome"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetParallax}
      className="relative flex min-h-svh flex-col overflow-hidden pt-16 outline-none md:pt-[72px]"
    >
      <div className="shell flex flex-1 flex-col pt-5 pb-5 sm:pt-6 md:pb-4">
        {/* Metadados do topo */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <motion.p {...fadeMotion(0.1)} className="eyebrow text-muted">
            {t.hero.portfolioLabel}
          </motion.p>
          <motion.p {...fadeMotion(0.16)} className="flex items-center gap-2.5 text-[0.8125rem] leading-none text-muted">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-[chl-pulse_2.6s_ease-in-out_infinite] rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {t.hero.availability}
          </motion.p>
        </div>

        {/* Palco: nome gigante atrás + retrato e cargo na frente */}
        <div className="hero-stage flex flex-1 items-center justify-center py-3 sm:py-4">
          <div className="grid w-full place-items-center" style={STAGE_AREA}>
            {/* Nome em três linhas: ocupa a largura do shell; em telas baixas, a altura limita o tamanho.
                "HENRIQUE" (a linha mais larga) mede 5,72em com o tracking -0,028em em Archivo Black:
                15,8vw cabe no shell em md+; 23,5vh mantém as 3 linhas (≈ 2,46em) dentro da tela. */}
            <motion.h1
              id="hero-nome"
              aria-label={profile.name}
              style={reduced ? STAGE_CELL : { ...STAGE_CELL, x: nameX, y: nameY }}
              className="relative z-0 text-center font-display text-[min(15.4vw,22vh)] leading-[0.82] tracking-[-0.028em] text-name uppercase md:text-[min(15.8vw,23.5vh)]"
            >
              {profile.nameLines.map((line, index) => (
                <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                  <motion.span
                    {...lineMotion(index)}
                    className={index === lastIndex ? "block italic will-change-transform" : "block will-change-transform"}
                  >
                    {line}
                    {index === lastIndex ? <span className="text-accent not-italic">.</span> : null}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            {/* Coluna central: retrato + chip de cargo. A largura acompanha a altura do nome (≈ 1,33 × fs)
                e nunca passa de 32vh; no mobile o retrato é proporcionalmente maior para caber o cargo. */}
            <motion.div
              style={reduced ? STAGE_CELL : { ...STAGE_CELL, x: photoX, y: photoY }}
              className="relative z-10 flex flex-col items-center"
            >
              <motion.figure
                initial={reduced ? false : { opacity: 0, y: 26, scale: 0.96 }}
                animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 26, scale: 0.96 }}
                transition={reduced ? { duration: 0 } : { duration: 1, ease: EASE, delay: 0.22 }}
                className="relative m-0 w-[min(calc(13vw_+_5.6rem),32vh)]"
              >
                <div className="relative aspect-[5/6] w-full overflow-hidden rounded-[1.6rem] border border-ink/10 bg-surface shadow-[0_34px_60px_-34px_rgba(12,11,10,0.6)] sm:rounded-[2rem]">
                  {profile.photoUrl ? (
                    <img
                      src={profile.photoUrl}
                      alt={t.hero.photoAlt}
                      width={720}
                      height={864}
                      loading="eager"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  ) : (
                    /* Foto ainda não enviada: espaço reservado com o monograma e o selo de pendência. */
                    <div className="diag-lines flex size-full flex-col items-center justify-center gap-3.5 px-3 sm:gap-4">
                      <span
                        aria-hidden="true"
                        className="font-display text-[clamp(2.2rem,9vw,4rem)] leading-none tracking-[-0.04em] text-ink italic"
                      >
                        chl<span className="text-accent not-italic">.</span>
                      </span>
                      <PendingBadge tone="muted" className="bg-surface">
                        {t.hero.photoPending}
                      </PendingBadge>
                    </div>
                  )}
                </div>
              </motion.figure>

              {/* Chip de cargo: barra escura com traço de acento, como o selo de função da referência. */}
              <motion.p
                {...fadeMotion(0.44)}
                className="relative z-10 mt-3.5 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[0.625rem] leading-none font-semibold tracking-[0.13em] whitespace-nowrap text-paper uppercase shadow-[0_16px_30px_-20px_rgba(12,11,10,0.7)] sm:mt-4 sm:gap-2.5 sm:px-5 sm:py-3 sm:text-[0.6875rem] sm:tracking-[0.17em]"
              >
                <span aria-hidden="true" className="h-[3px] w-3.5 rounded-full bg-accent sm:w-4" />
                {t.hero.role}
              </motion.p>
            </motion.div>
          </div>
        </div>

      

        {/* Rodapé do hero: Contato na ponta esquerda, Projetos na direita, Currículo ao lado de Contato
            e seta de scroll centralizada. Abaixo de xl, os CTAs ficam centralizados em linhas. */}
        <motion.div {...fadeMotion(0.64)} className="hero-bar mt-4 border-t border-line pt-4 sm:mt-5 sm:pt-5">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-3 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:gap-x-8">
            <div className="contents xl:col-start-1 xl:row-start-1 xl:flex xl:items-center xl:justify-self-start xl:gap-2.5">
              <Magnetic className="order-1 inline-block">
                <a href="#contato" onClick={handleAnchor("contato")} className={buttonClasses("accent")}>
                  {t.hero.contactCta}
                  <ArrowDownRight className="text-[1.1rem] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5" />
                </a>
              </Magnetic>

              {profile.cvUrl ? (
                <Magnetic className="order-3 inline-block xl:order-2">
                  <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline")}>
                    {t.hero.cvCta}
                    <ArrowUpRight className="text-[1.1rem] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </Magnetic>
              ) : (
                // Currículo ainda não enviado (pergunta 7): botão desabilitado + selo visível.
                <span className="order-3 inline-flex flex-wrap items-center justify-center gap-2.5 xl:order-2">
                  <button type="button" disabled className={buttonClasses("outline")} aria-describedby="cv-pending">
                    {t.hero.cvCta}
                    <ArrowUpRight className="text-[1.1rem]" />
                  </button>
                  <PendingBadge id="cv-pending">{t.hero.cvPending}</PendingBadge>
                </span>
              )}
            </div>

            {/* No DOM o Projetos vem antes da seta (ordem visual no mobile); no desktop o grid
                posiciona cada grupo explicitamente: CTAs+currículo à esquerda, seta no centro, Projetos à direita. */}
            <div className="contents xl:col-start-3 xl:row-start-1 xl:flex xl:items-center xl:justify-self-end">
              <Magnetic className="order-2 inline-block">
                <a href="#projetos" onClick={handleAnchor("projetos")} className={buttonClasses("accent")}>
                  {t.hero.projectsCta}
                  <ArrowDownRight className="text-[1.1rem] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5" />
                </a>
              </Magnetic>
            </div>

            <div className="order-4 flex justify-center xl:col-start-2 xl:row-start-1 xl:order-none">
              <button
                type="button"
                onClick={() => scrollToId("sobre")}
                className="group flex flex-col items-center gap-2 rounded-full text-center"
              >
                <span className="eyebrow text-muted transition-colors duration-300 group-hover:text-ink">
                  {t.hero.scrollCue}
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-9 place-items-center rounded-full border border-ink/20 text-ink transition-[background-color,border-color,color] duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
                >
                  <ArrowDown className="animate-[chl-cue_2.2s_ease-in-out_infinite] text-[0.95rem]" />
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
