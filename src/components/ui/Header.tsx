import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { profile } from "@/data/profile";
import { NAV_SECTIONS, type SectionId } from "@/data/site";
import { useLocale } from "@/hooks/useLocale";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { cn } from "@/lib/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Cabeçalho fixo: monograma, navegação por âncoras, idioma, tema e menu mobile em tela cheia. */
export function Header() {
  const { t } = useLocale();
  const reduced = usePrefersReducedMotion();
  const { scrollToId, setLocked } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigate = useCallback(
    (id: SectionId) => {
      scrollToId(id);
      try {
        const url = id === "inicio" ? window.location.pathname + window.location.search : `#${id}`;
        window.history.replaceState(null, "", url);
      } catch {
        /* History API indisponível: a âncora continua funcionando */
      }
    },
    [scrollToId],
  );

  const handleNav = (id: SectionId) => (event: ReactMouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    navigate(id);
  };

  const closeMenu = useCallback(
    (restoreFocus = true) => {
      setOpen(false);
      setLocked(false);
      if (restoreFocus) window.requestAnimationFrame(() => menuButtonRef.current?.focus());
    },
    [setLocked],
  );

  // Menu mobile: trava o scroll, foca o primeiro link, prende o Tab no menu e fecha com Escape.
  useEffect(() => {
    if (!open) return;
    setLocked(true);
    const overlay = overlayRef.current;
    const firstLink = overlay?.querySelector<HTMLElement>("a[href]");
    const focusTimer = window.setTimeout(() => firstLink?.focus(), 90);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      // A barra do topo (logo, idiomas, tema, fechar) continua visível acima do overlay:
      // entra no ciclo de foco junto com os links do menu, na ordem do DOM.
      const header = overlay?.closest("header");
      const focusables: HTMLElement[] = [];
      header?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])").forEach((node) => {
        // Ignora links escondidos (ex.: navegação desktop em display:none), que não recebem foco.
        if (node.getClientRects().length === 0) return;
        focusables.push(node);
      });
      if (focusables.length === 0) return;
      const currentIndex = focusables.indexOf(document.activeElement as HTMLElement);
      const nextIndex = event.shiftKey
        ? currentIndex <= 0
          ? focusables.length - 1
          : currentIndex - 1
        : currentIndex === -1 || currentIndex === focusables.length - 1
          ? 0
          : currentIndex + 1;
      event.preventDefault();
      focusables[nextIndex]?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      setLocked(false);
    };
  }, [open, closeMenu, setLocked]);

  // Se a tela virar desktop com o menu aberto, fecha e destrava o scroll.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [closeMenu]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        open
          ? "border-b border-transparent bg-transparent"
          : scrolled
            ? "border-b border-line bg-paper/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
      )}
    >
      {/* z-50 mantém a barra (logo, idiomas, tema e botão fechar) acima do overlay do menu (z-40). */}
      <div className="shell relative z-50 flex h-[calc(var(--header-h)+var(--safe-top))] items-center justify-between gap-3 pt-[var(--safe-top)]">
        <a
          href="#inicio"
          onClick={handleNav("inicio")}
          aria-label={`${t.nav.home} — ${profile.name}`}
          className="inline-flex shrink-0 items-center"
        >
          <img src="/icon-192.png" alt="" width={192} height={192} className="size-11" />
        </a>

        <nav aria-label={t.a11y.menu} className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {NAV_SECTIONS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={handleNav(item.id)}
                  className="relative py-1 text-[0.9375rem] text-muted transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-ink hover:after:scale-x-100"
                >
                  {t.nav[item.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            className="grid size-11 place-items-center rounded-full border border-line text-ink transition-[color,background-color,border-color,transform] duration-300 hover:border-ink/35 hover:bg-surface active:scale-95 lg:hidden"
          >
            {open ? <CloseIcon className="text-[1.15rem]" /> : <MenuIcon className="text-[1.15rem]" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.a11y.menu}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-paper lg:hidden"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.3, ease: EASE }}
          >
            <div className="menu-inner shell flex min-h-full flex-1 flex-col justify-between gap-8 pt-[calc(var(--header-h)+var(--safe-top)+1.5rem)] pb-[max(2rem,var(--safe-bottom))] sm:pt-[calc(var(--header-h)+var(--safe-top)+2rem)]">
              <nav aria-label={t.a11y.menu}>
                <ul className="flex flex-col">
                  {NAV_SECTIONS.map((item, index) => (
                    <motion.li
                      key={item.id}
                      initial={reduced ? false : { opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduced ? 0 : 0.6,
                        delay: reduced ? 0 : 0.06 + index * 0.05,
                        ease: EASE,
                      }}
                      className="border-b border-line"
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(event) => {
                          event.preventDefault();
                          closeMenu(false);
                          navigate(item.id);
                        }}
                        className="menu-link flex items-baseline gap-4 py-3.5 font-display text-[clamp(2.5rem,10vw,4rem)] leading-[1.05] text-ink"
                      >
                        <span className="eyebrow text-accent">0{index + 1}</span>
                        {t.nav[item.key]}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="flex flex-col gap-2.5 text-sm text-muted">
                {t.hero.availability ? (
                  <p className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
                    {t.hero.availability}
                  </p>
                ) : null}
                <p>
                  {profile.name} — {t.hero.role}
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
