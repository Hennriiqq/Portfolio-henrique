import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Rótulo de seção: índice numerado + linha curta + nome em caixa alta. */
export function SectionLabel({
  index,
  children,
  className,
}: {
  index: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 text-muted", className)}>
      <span className="text-accent">{index}</span>
      <span aria-hidden="true" className="h-px w-8 bg-line" />
      <span>{children}</span>
    </p>
  );
}
