import { MoonIcon, SunIcon } from "@/components/ui/icons";
import { useLocale } from "@/hooks/useLocale";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/cn";

const ICON_MOTION =
  "absolute text-[1.05rem] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";

/** Alterna entre o tema claro suave (padrão) e o escuro suave. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLocale();
  const isDark = theme === "dark";
  const label = isDark ? t.a11y.switchToLight : t.a11y.switchToDark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="relative grid size-11 place-items-center rounded-full border border-line text-ink transition-[color,background-color,border-color,transform] duration-300 hover:border-ink/35 hover:bg-surface active:scale-95"
    >
      <SunIcon className={cn(ICON_MOTION, isDark ? "-rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100")} />
      <MoonIcon className={cn(ICON_MOTION, isDark ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-50 opacity-0")} />
    </button>
  );
}
