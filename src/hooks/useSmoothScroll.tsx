import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";

/**
 * O deslocamento das âncoras é o `scroll-mt-20` das seções (80 px = cabeçalho fixo de 72 px + respiro).
 * O Lenis e o scrollIntoView nativo já respeitam esse scroll-margin — por isso não há offset extra aqui.
 */
type SmoothScrollValue = {
  /** Rola suavemente até a seção com o id informado (ou direto, com reduced motion). */
  scrollToId: (id: string) => void;
  /** Trava/destrava o scroll da página (preloader e menu mobile). */
  setLocked: (locked: boolean) => void;
};

const SmoothScrollContext = createContext<SmoothScrollValue | null>(null);

type ProviderProps = {
  children: ReactNode;
  /** true = usuário pediu menos movimento: não cria Lenis e as âncoras usam scroll nativo. */
  reduced: boolean;
  /** true enquanto o preloader está na tela. */
  paused?: boolean;
};

export function SmoothScrollProvider({ children, reduced, paused = false }: ProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    if (reduced) return;
    // autoRaf: o Lenis cuida do próprio requestAnimationFrame. lerp 0.1 = resposta calma, sem arrastar.
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 0.95, autoRaf: true });
    lenisRef.current = lenis;
    if (pausedRef.current) lenis.stop();

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [reduced]);

  // Trava html e body: só html.style.overflow não segura o scroll de fundo no iOS Safari.
  const applyLock = useCallback((locked: boolean) => {
    document.documentElement.style.overflow = locked ? "hidden" : "";
    document.body.style.overflow = locked ? "hidden" : "";
  }, []);

  const setLocked = useCallback(
    (locked: boolean) => {
      const lenis = lenisRef.current;
      if (lenis) {
        if (locked) lenis.stop();
        else lenis.start();
      }
      applyLock(locked);
    },
    [applyLock],
  );

  // Pausa/retoma junto com o preloader (e garante que o scroll volte ao normal se o Lenis for desligado).
  useEffect(() => {
    setLocked(paused);
  }, [paused, reduced, setLocked]);

  const scrollToId = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      // Move o foco para a seção (tabIndex=-1) sem rolar de novo: quem navega por teclado
      // continua a leitura de dentro da seção de destino.
      if (target.hasAttribute("tabindex")) target.focus({ preventScroll: true });
      const lenis = lenisRef.current;
      if (lenis && !lenis.isStopped) {
        lenis.scrollTo(target, { duration: 1.35 });
        return;
      }
      if (lenis && lenis.isStopped) {
        // Ex.: clique num link do menu mobile com o scroll travado — destrava e rola.
        lenis.start();
        applyLock(false);
        lenis.scrollTo(target, { duration: 1.35 });
        return;
      }
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    },
    [reduced, applyLock],
  );

  const value = useMemo<SmoothScrollValue>(() => ({ scrollToId, setLocked }), [scrollToId, setLocked]);

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}

export function useSmoothScroll(): SmoothScrollValue {
  const context = useContext(SmoothScrollContext);
  if (!context) throw new Error("useSmoothScroll precisa estar dentro de <SmoothScrollProvider>.");
  return context;
}
