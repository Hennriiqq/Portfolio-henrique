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
      <div className="shell flex flex-col gap-8 py-10 md:py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <button
              type="button"
              onClick={() => scrollToId("inicio")}
              aria-label={`${t.a11y.backToTop} — ${t.nav.home}`}
              className="font-display text-[2rem] leading-none tracking-[-0.02em] text-ink italic"
            >
              {<img src="/public/favicon-chl.jpeg" alt="" width="64" height="64" />}
            </button>
            <p className="mt-3 text-sm text-muted">
              © {year} {profile.name}. {t.footer.rights}
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollToId("inicio")}
            className="group eyebrow inline-flex w-fit items-center gap-2.5 text-muted transition-colors duration-300 hover:text-ink"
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
          <p className="text-[0.8125rem] leading-relaxed text-muted">{t.footer.builtWith}</p>
          <nav aria-label={t.a11y.menu}>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {NAV_SECTIONS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToId(item.id);
                    }}
                    className="text-[0.8125rem] text-muted underline-offset-4 transition-colors duration-300 hover:text-ink hover:underline"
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
