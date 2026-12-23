import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useT } from "@/hooks/useLocale";

/** Duração total: ~0,64 s de contagem + 0,52 s de cortina subindo ≈ 1,2 s. */
const COUNT_MS = 640;
const HOLD_MS = 680;
const EXIT_MS = 520;

/**
 * Preloader curto: ícone da marca + contador + linha de progresso; a cortina sobe e revela o hero.
 * Só é montado quando o usuário não pediu reduced motion.
 */
export function Preloader({ onReveal, onFinish }: { onReveal: () => void; onFinish: () => void }) {
  const t = useT();
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / COUNT_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // A cortina começa a subir e o hero já inicia a revelação por baixo.
    const revealTimer = window.setTimeout(() => {
      setExiting(true);
      onReveal();
    }, HOLD_MS);
    const finishTimer = window.setTimeout(onFinish, HOLD_MS + EXIT_MS);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(revealTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onReveal, onFinish]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col bg-paper text-ink will-change-transform"
      initial={{ y: 0 }}
      animate={{ y: exiting ? "-100%" : "0%" }}
      transition={{ duration: EXIT_MS / 1000, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      <div className="shell flex flex-1 flex-col justify-between pt-[max(1.5rem,var(--safe-top))] pb-[max(1.5rem,var(--safe-bottom))] md:pt-8 md:pb-8">
        <div className="eyebrow flex items-center justify-between gap-4 text-muted">
          <span className="flex items-center gap-3 text-ink">
            chl<span className="text-accent">.</span>
            <span className="h-px w-6 bg-line" />
            <span className="text-muted">{t.preloader.label}</span>
          </span>
          <span className="hidden sm:inline">{t.preloader.role}</span>
        </div>

        <div className="flex items-end justify-between gap-6">
          <img
            src="/icon-512.png"
            alt=""
            width={512}
            height={512}
            draggable={false}
            fetchPriority="high"
            className="h-[clamp(6.5rem,22vw,15rem)] w-auto select-none"
          />
          <span className="font-display text-[clamp(2.75rem,8vw,6rem)] leading-none tracking-[-0.02em] tabular-nums">
            {String(count).padStart(3, "0")}
          </span>
        </div>
      </div>

      <div className="relative h-[2px] w-full bg-line">
        <div className="absolute inset-y-0 left-0 bg-accent" style={{ width: `${count}%` }} />
      </div>
    </motion.div>
  );
}
