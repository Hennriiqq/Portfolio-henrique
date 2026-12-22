import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, type MouseEvent as ReactMouseEvent, type PointerEvent } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { ArrowDown, ArrowDownRight, ArrowUpRight, GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { profile } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Palco em célula única de grid: o nome gigante e a coluna do retrato ocupam a mesma área. */
const STAGE_AREA = { gridTemplateAreas: '"stage"' } as const;
const STAGE_CELL = { gridArea: "stage" } as const;

/**
 * Hero na composição "nome atrás do retrato":
 * - o nome em duas linhas gigantes (Archivo Black, roxo de acento) forma o fundo;
 * - o retrato fica centralizado na frente (enquanto a foto não chega, um espaço reservado marcado);
 * - chip de cargo logo abaixo do retrato, seguido dos botões de ícone LinkedIn e GitHub;
 * - barra inferior com Contato, Currículo, Projetos e a seta de scroll.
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

  // Redes do hero: botões circulares só com o ícone; viram links externos quando profile.linkedin/github existem.
  const socialLinks = [
    { key: "linkedin", label: t.contact.channels.linkedin, href: profile.linkedin, Icon: LinkedInIcon },
    { key: "github", label: t.contact.channels.github, href: profile.github, Icon: GitHubIcon },
  ] as const;
  const pendingSocial = socialLinks.filter((link) => !link.href).length;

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
        <motion.p {...fadeMotion(0.1)} className="eyebrow text-muted">
          {t.hero.portfolioLabel}
        </motion.p>

        {/* Palco: nome gigante atrás + retrato na frente; cargo e redes logo abaixo do palco. */}
        <div className="hero-stage flex flex-1 items-center justify-center py-3 sm:py-4">
          <div className="flex w-full flex-col items-center">
            {/* Palco em célula única de grid: o nome e o retrato dividem a mesma área e ficam
                centralizados um sobre o outro; a altura é a do maior dos dois. */}
            <div className="grid w-full grid-cols-1 place-items-center" style={STAGE_AREA}>
              {/* Nome em duas linhas: ocupa ~95vw (como na referência); em telas baixas, a altura limita.
                  "HENRIQUE." (a linha mais larga) mede 6,02em com o tracking -0,028em em Archivo Black:
                  15,8vw ⇒ ≈ 95vw de largura; 30vh mantém as 2 linhas (≈ 1,64em) dentro da janela. */}
              <motion.h1
                id="hero-nome"
                aria-label={profile.name}
                style={reduced ? STAGE_CELL : { ...STAGE_CELL, x: nameX, y: nameY }}
                className="relative z-0 w-max text-center font-display text-[min(15.4vw,30vh)] leading-[0.82] tracking-[-0.028em] text-name uppercase md:text-[min(15.8vw,30vh)]"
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

              {/* Retrato: mesma célula do nome. Largura em vw + teto em vh para caber em telas baixas. */}
              <motion.figure
                style={reduced ? STAGE_CELL : { ...STAGE_CELL, x: photoX, y: photoY }}
                className="relative z-10 w-[min(calc(16vw_+_5.5rem),36vh)]"
              >
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 26, scale: 0.96 }}
                  animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 26, scale: 0.96 }}
                  transition={reduced ? { duration: 0 } : { duration: 1, ease: EASE, delay: 0.22 }}
                  className="relative aspect-[5/6] w-full overflow-hidden rounded-[1.6rem] border border-ink/10 bg-surface shadow-[0_34px_60px_-34px_rgba(12,11,10,0.6)] sm:rounded-[2rem]"
                >
                  {profile.photoUrl ? (
                    <img
                      src={profile.photoUrl}
                      srcSet={profile.photoSrcSet ?? undefined}
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 230px, 150px"
                      alt={t.hero.photoAlt}
                      width={1080}
                      height={1296}
                      loading="eager"
                      fetchPriority="high"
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
                </motion.div>
              </motion.figure>
            </div>

            {/* Chip de cargo: barra escura com traço de acento, como o selo de função da referência. */}
            <motion.p
              {...fadeMotion(0.44)}
              className="hero-chip relative z-10 mt-6 inline-flex max-w-full shrink-0 items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-center text-[0.5625rem] leading-none font-semibold tracking-[0.09em] whitespace-nowrap text-paper uppercase shadow-[0_16px_30px_-20px_rgba(12,11,10,0.7)] sm:mt-8 sm:gap-2.5 sm:px-5 sm:py-3 sm:text-[0.6875rem] sm:tracking-[0.17em] lg:mt-10"
            >
              <span aria-hidden="true" className="h-[3px] w-3 shrink-0 rounded-full bg-accent sm:w-4" />
              {t.hero.role}
            </motion.p>

            {/* Redes sociais: botões circulares só com ícone (LinkedIn, GitHub) logo abaixo do cargo. */}
            <motion.div
              {...fadeMotion(0.52)}
              className="hero-social relative z-20 mt-5 flex flex-col items-center gap-3 sm:mt-6"
            >
              <ul
                aria-label={t.hero.socialLabel}
                className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 sm:gap-x-3"
              >
                {socialLinks.map((social) => (
                  <li key={social.key}>
                    <Magnetic className="inline-block">
                      {social.href ? (
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${social.label} (${t.a11y.external})`}
                          title={social.label}
                          className={buttonClasses("icon")}
                        >
                          <social.Icon className="text-[1.2rem] transition-transform duration-300 group-hover/btn:-translate-y-0.5" />
                        </a>
                      ) : (
                        // Link ainda não enviado: botão desabilitado + selo de pendência abaixo da dupla.
                        <button
                          type="button"
                          disabled
                          aria-label={`${social.label} — ${pendingSocial === 1 ? t.hero.socialLinkPending : t.hero.socialLinksPending}`}
                          aria-describedby={pendingSocial > 0 ? "hero-social-pending" : undefined}
                          title={social.label}
                          className={buttonClasses("icon")}
                        >
                          <social.Icon className="text-[1.2rem]" />
                        </button>
                      )}
                    </Magnetic>
                  </li>
                ))}
              </ul>
              {pendingSocial > 0 ? (
                <PendingBadge id="hero-social-pending">
                  {pendingSocial === 1 ? t.hero.socialLinkPending : t.hero.socialLinksPending}
                </PendingBadge>
              ) : null}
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
                  <a
                    href={profile.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClasses("outline")}
                  >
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
