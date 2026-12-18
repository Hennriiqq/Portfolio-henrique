import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Selo de conteúdo provisório (rascunho redigido por mim ou dado ainda não enviado).
 * Existe para que nenhum placeholder passe despercebido como conteúdo final.
 * Quando o Carlos confirmar o conteúdo real, o selo some (flags em src/data).
 */
export function PendingBadge({
  children,
  className,
  tone = "accent",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "accent" | "muted";
  id?: string;
}) {
  return (
    <span
      id={id}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-dashed px-2.5 py-[0.3rem] text-[0.625rem] leading-none font-semibold tracking-[0.16em] whitespace-nowrap uppercase",
        tone === "accent" ? "border-accent/60 text-accent" : "border-muted/50 text-muted",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1 rounded-full bg-current" />
      {children}
    </span>
  );
}
