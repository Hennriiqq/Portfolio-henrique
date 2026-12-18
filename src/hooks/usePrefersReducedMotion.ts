import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/** Lê prefers-reduced-motion de forma síncrona no primeiro render e acompanha mudanças. */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() =>
    typeof window === "undefined" ? false : window.matchMedia(QUERY).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    media.addEventListener("change", onChange);
    setReduced(media.matches);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
