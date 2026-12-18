import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type CursorState = { hidden: boolean; grow: boolean; label: string | null };

/**
 * Cursor customizado (só em dispositivos com ponteiro fino + hover):
 * - ponto de acento + anel que persegue com mola leve;
 * - cresce sobre links/botões;
 * - vira um selo preenchido com o texto de `data-cursor-label` (ex.: "Ver", "Copiar");
 * - some sobre campos de texto (cursor nativo) e sobre o painel do ArcGallery (que tem cursor próprio).
 * Em touch, nada é renderizado. O listener atualiza motion values sem re-render a cada movimento.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorState>({ hidden: true, grow: false, label: null });
  const stateRef = useRef(state);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });
  const dotX = useSpring(x, { stiffness: 1100, damping: 55, mass: 0.3 });
  const dotY = useSpring(y, { stiffness: 1100, damping: 55, mass: 0.3 });

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    let listening = false;

    const commit = (next: CursorState) => {
      const prev = stateRef.current;
      if (prev.hidden === next.hidden && prev.grow === next.grow && prev.label === next.label) return;
      stateRef.current = next;
      setState(next);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target instanceof Element ? event.target : null;
      // Carrossel (cursor próprio) e campos de texto (cursor nativo): esconde o customizado.
      if (target?.closest("[data-arc-panel], input, textarea, select")) {
        commit({ hidden: true, grow: false, label: null });
        return;
      }
      const labelled = target?.closest<HTMLElement>("[data-cursor-label]");
      const label = labelled?.dataset.cursorLabel ?? null;
      const grow = Boolean(
        target?.closest("a, button, [role='button'], summary, [data-cursor-grow]"),
      );
      commit({ hidden: false, grow, label });
    };

    const onLeave = () => commit({ hidden: true, grow: false, label: null });

    const attach = () => {
      if (listening) return;
      listening = true;
      document.documentElement.setAttribute("data-custom-cursor", "on");
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      window.addEventListener("blur", onLeave);
    };

    const detach = () => {
      if (!listening) return;
      listening = false;
      document.documentElement.removeAttribute("data-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };

    const sync = () => {
      if (media.matches) {
        setEnabled(true);
        attach();
      } else {
        setEnabled(false);
        detach();
        commit({ hidden: true, grow: false, label: null });
      }
    };

    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      detach();
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120]">
      <motion.div style={{ x: ringX, y: ringY }} className="absolute top-0 left-0">
        <div
          className={cn(
            "flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
            state.hidden && "opacity-0",
            state.label
              ? "size-[78px] border border-transparent bg-accent text-accent-ink"
              : state.grow
                ? "size-14 border border-ink/30 bg-ink/[0.06]"
                : "size-9 border border-ink/40",
          )}
        >
          <span
            className={cn(
              "eyebrow text-[0.625rem] leading-none text-accent-ink transition-opacity duration-200",
              state.label ? "opacity-100" : "opacity-0",
            )}
          >
            {state.label ?? ""}
          </span>
        </div>
      </motion.div>
      <motion.div style={{ x: dotX, y: dotY }} className="absolute top-0 left-0">
        <div
          className={cn(
            "size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent transition-opacity duration-200",
            (state.hidden || state.grow || state.label) && "opacity-0",
          )}
        />
      </motion.div>
    </div>
  );
}
