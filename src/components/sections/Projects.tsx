import { lazy, Suspense, useState } from "react";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { ProjectGrid } from "@/components/ui/ProjectGrid";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Copy } from "@/data/copy";
import { arcItems, projectDrafts } from "@/data/projects";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { useLocale } from "@/hooks/useLocale";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSupportsWebGL2 } from "@/hooks/useSupportsWebGL2";
import { useTheme } from "@/hooks/useTheme";
import { renderMarkup } from "@/lib/markup";

/** Code splitting: o WebGL e os shaders só baixam quando a seção se aproxima da viewport. */
const ArcGallery = lazy(() => import("@/components/ui/arc-gallery"));

function PendingFlags({ t }: { t: Copy }) {
  if (!projectDrafts.images && !projectDrafts.links) return null;
  return (
    <p className="mt-4 flex flex-wrap items-center gap-2">
      {projectDrafts.images ? <PendingBadge tone="muted">{t.projects.imagePending}</PendingBadge> : null}
      {projectDrafts.links ? <PendingBadge tone="muted">{t.contact.linkPending}</PendingBadge> : null}
    </p>
  );
}

function SectionTitle({ t, className }: { t: Copy; className?: string }) {
  return (
    <>
      <div className={className}>
        <SectionLabel index={t.projects.index}>{t.projects.label}</SectionLabel>
      </div>
      <h2
        id="projetos-titulo"
        className="mt-4 font-display text-[clamp(2.25rem,5.8vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-ink"
      >
        {renderMarkup(t.projects.heading)}
      </h2>
    </>
  );
}

/**
 * Projetos: carrossel WebGL (ArcGallery, lazy) com fallback acessível em grade para
 * prefers-reduced-motion, ausência de WebGL2, perda de contexto e carregamento do chunk.
 */
export function Projects() {
  const { t } = useLocale();
  const reduced = usePrefersReducedMotion();
  const webgl2 = useSupportsWebGL2();
  const { theme } = useTheme();
  const [lost, setLost] = useState(false);
  const [sentinelRef, near] = useInViewOnce<HTMLDivElement>("560px 0px");

  const isDark = theme === "dark";

  // O canvas não entende var(--ink): as cores do texto WebGL seguem o tema em hex/rgba.
  const accent = isDark ? "#ede9e1" : "#1b1a17";
  const ink = isDark ? "rgba(237,233,225,0.64)" : "rgba(27,26,23,0.64)";

  const galleryCursor = (
    <span className="flex size-[4.5rem] items-center justify-center rounded-full bg-accent text-[0.6875rem] font-semibold tracking-[0.18em] text-accent-ink uppercase shadow-[0_18px_40px_-18px_rgba(20,19,18,0.55)]">
      {t.projects.viewCursor}
    </span>
  );

  /** Grade acessível completa: usada sem WebGL2, com contexto perdido ou com reduced motion. */
  const gridFallback = (
    <div className="pt-24 pb-4 md:pt-32">
      <div className="shell">
        <SectionTitle t={t} className="eyebrow flex items-center gap-3 text-muted" />
      </div>
      <div className="mt-10">
        <ProjectGrid t={t} />
      </div>
    </div>
  );

  // Cabeçalho sobreposto ao palco do carrossel (título, ajuda de interação e selos pendentes).
  const stageOverlay = (
    <>
      <SectionTitle t={t} className="eyebrow flex items-center gap-3 text-muted" />
      <p className="mt-3 text-[0.9375rem] text-muted">
        <span className="pointer-coarse:hidden">{t.projects.helpDesktop}</span>
        <span className="hidden pointer-coarse:inline">{t.projects.helpTouch}</span>
      </p>
      <PendingFlags t={t} />
    </>
  );

  // Palco (100svh) reservado desde o primeiro render enquanto o carrossel pode assumir.
  // A grade acessível é bem mais alta que o carrossel: trocá-la pelo canvas depois faria a página
  // pular (CLS) e âncoras longas, como "Contato", rolariam até o alvo errado.
  const stagePlaceholder = (
    <div className="relative h-svh overflow-hidden">
      <div className="shell pointer-events-none absolute inset-x-0 top-0 z-[1] pt-[max(4.75rem,9svh)]">{stageOverlay}</div>
      <div className="grid h-full place-items-center px-6">
        <p role="status" className="eyebrow text-muted">
          {t.projects.loadingLabel}
        </p>
      </div>
    </div>
  );

  return (
    <section
      id="projetos"
      tabIndex={-1}
      aria-labelledby="projetos-titulo"
      className="relative scroll-mt-20 border-t border-line outline-none"
    >
      <div ref={sentinelRef} aria-hidden="true" className="absolute top-0 left-0 h-px w-px" />

      {!webgl2 || lost || reduced ? (
        gridFallback
      ) : near ? (
        <Suspense fallback={stagePlaceholder}>
          <ArcGallery
            items={arcItems}
            curve={1}
            split={1}
            parallax={1}
            accent={accent}
            ink={ink}
            titleWeight={500}
            captionWeight={400}
            cursor={galleryCursor}
            labels={{
              region: t.projects.regionLabel,
              roleDescription: t.projects.roleDescription,
              list: t.projects.listLabel,
              hint: t.projects.keyboardHint,
              linkPending: t.projects.linkPending,
            }}
            onUnsupported={() => setLost(true)}
          >
            <div className="shell pointer-events-none absolute inset-x-0 top-0 z-[1] pt-[max(4.75rem,9svh)]">
              {stageOverlay}
            </div>
          </ArcGallery>
        </Suspense>
      ) : (
        stagePlaceholder
      )}
    </section>
  );
}
