import type { ReactNode } from "react";

/** Selo discreto para avisos de estado (ex.: chave do Web3Forms ainda não configurada). */
export function PendingBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-dashed border-accent/60 px-2.5 py-[0.3rem] text-[0.625rem] leading-none font-semibold tracking-[0.16em] whitespace-nowrap text-accent uppercase max-sm:gap-1 max-sm:px-2 max-sm:text-[0.5625rem] max-sm:tracking-[0.09em]">
      <span aria-hidden="true" className="size-1 rounded-full bg-current" />
      {children}
    </span>
  );
}
