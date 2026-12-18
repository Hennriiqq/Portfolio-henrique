import type { Copy } from "@/data/copy";
import { projectDrafts, projects } from "@/data/projects";
import { ArrowUpRight } from "@/components/ui/icons";
import { PendingBadge } from "@/components/ui/PendingBadge";

/**
 * Fallback acessível do carrossel: grade de cards com os mesmos projetos.
 * Usada quando não há WebGL2, quando o contexto é perdido ou com prefers-reduced-motion.
 * (Durante o carregamento do chunk lazy, a seção mantém o palco de 100svh com um texto de status.)
 */
export function ProjectGrid({ t }: { t: Copy }) {
  return (
    <div className="shell pt-2 pb-24 md:pb-32">
      <p className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
        <span>{t.projects.fallbackNote}</span>
        {projectDrafts.images ? <PendingBadge tone="muted">{t.projects.imagePending}</PendingBadge> : null}
      </p>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 sm:gap-y-16">
        {projects.map((project, index) => {
          const image = (
            <div className="relative overflow-hidden rounded-[14px] bg-surface">
              <img
                src={project.image}
                alt={
                  projectDrafts.images
                    ? `${project.title} — ${t.projects.imagePlaceholderAlt}`
                    : `${project.title} — ${project.caption}`
                }
                width={1480}
                height={1000}
                loading={index < 2 ? "eager" : "lazy"}
                decoding="async"
                className="aspect-[1.48/1] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            </div>
          );

          return (
            <li key={project.id}>
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label={t.projects.viewCursor}
                  className="group block"
                  aria-label={`${project.title} — ${project.caption} (${t.a11y.external})`}
                >
                  {image}
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">{project.title}</h3>
                    <span className="text-sm whitespace-nowrap text-muted">{project.caption}</span>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                    {t.projects.viewCursor}
                    <ArrowUpRight className="text-base" />
                  </span>
                </a>
              ) : (
                <article>
                  {image}
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-tight">{project.title}</h3>
                    <span className="text-sm whitespace-nowrap text-muted">{project.caption}</span>
                  </div>
                  <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
                    <PendingBadge tone="muted">{t.contact.linkPending}</PendingBadge>
                    <span>{t.projects.linkPending}</span>
                  </p>
                </article>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
