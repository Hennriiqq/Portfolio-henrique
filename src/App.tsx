import { useCallback, useState } from "react";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { Cursor } from "@/components/ui/Cursor";
import { Header } from "@/components/ui/Header";
import { Preloader } from "@/components/ui/Preloader";
import { LocaleProvider, useLocale } from "@/hooks/useLocale";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { SmoothScrollProvider } from "@/hooks/useSmoothScroll";
import { ThemeProvider } from "@/hooks/useTheme";

/** Conteúdo da página (precisa estar dentro dos provedores para usar idioma e scroll). */
function Site({ introDone }: { introDone: boolean }) {
  const { t } = useLocale();

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[130] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-paper"
      >
        {t.a11y.skipToContent}
      </a>

      <Cursor />
      <Header />

      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero ready={introDone} />
        <About />
        <Projects />
        <Stack />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export function App() {
  const reduced = usePrefersReducedMotion();
  // Com reduced motion não há preloader: o hero já nasce revelado.
  const [introDone, setIntroDone] = useState<boolean>(() => reduced);
  const [preloaderMounted, setPreloaderMounted] = useState<boolean>(() => !reduced);

  const handleReveal = useCallback(() => setIntroDone(true), []);
  const handleFinish = useCallback(() => {
    setIntroDone(true);
    setPreloaderMounted(false);
  }, []);

  return (
    <ThemeProvider>
      <LocaleProvider>
        <SmoothScrollProvider reduced={reduced} paused={!introDone}>
          <Site introDone={introDone} />
          {preloaderMounted ? <Preloader onReveal={handleReveal} onFinish={handleFinish} /> : null}
        </SmoothScrollProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}

export default App;
