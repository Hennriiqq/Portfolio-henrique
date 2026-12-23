import { ArrowUp } from "@/components/ui/icons";
import { profile } from "@/data/profile";
import { NAV_SECTIONS } from "@/data/site";
import { useLocale } from "@/hooks/useLocale";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

/** Rodapé discreto: nome, ano, stack do próprio site, âncoras curtas e voltar ao topo. */
export function Footer() {
  const { t } = useLocale();
  const { scrollToId } = useSmoothScroll();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-8 pt-10 pb-[max(2.5rem,var(--safe-bottom))] md:pt-12 md:pb-[max(3rem,var(--safe-bottom))]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <button
              type="button"
              onClick={() => scrollToId("inicio")}
              aria-label={`${t.a11y.backToTop} — ${t.nav.home}`}
              className="inline-flex items-center rounded-full transition-transform duration-200 active:scale-95"
            >
              <img src="/icon-192.png" alt="" width={192} height={192} className="size-14" />
            </button>
            <p className="mt-3 text-sm text-muted">
              © {year} {profile.name}. {t.footer.rights}
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollToId("inicio")}
            className="group eyebrow inline-flex min-h-11 w-fit items-center gap-2.5 text-muted transition-colors duration-300 hover:text-ink active:text-ink"
          >
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center rounded-full border border-line text-ink transition-[background-color,border-color,color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
            >
              <ArrowUp className="text-[0.95rem]" />
            </span>
            {t.footer.backToTop}
          </button>
        </div>

        <div className="flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
          
          <nav aria-label={t.a11y.menu}>
            <ul className="flex flex-wrap items-center gap-x-2">
              {NAV_SECTIONS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToId(item.id);
                    }}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center px-1.5 text-[0.8125rem] text-muted underline-offset-4 transition-colors duration-300 hover:text-ink hover:underline active:text-ink"
                  >
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
