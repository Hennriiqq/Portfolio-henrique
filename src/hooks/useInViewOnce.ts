import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Retorna true na primeira vez que o elemento entra na viewport (com margem de antecedência).
 * Usado para carregar o chunk WebGL do carrossel só perto da dobra e sair do fallback.
 */
export function useInViewOnce<T extends Element>(rootMargin = "480px 0px"): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || seen) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin, seen]);

  return [ref, seen];
}
