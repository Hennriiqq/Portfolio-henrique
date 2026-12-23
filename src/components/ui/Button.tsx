import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "solid" | "outline" | "accent" | "icon" | "text";

/** Classes compartilhadas por botões e links com aparência de botão. */
export function buttonClasses(variant: ButtonVariant = "solid", className?: string): string {
  const base =
    "group/btn relative inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full text-[0.9375rem] leading-none font-medium tracking-[-0.01em] transition-[background-color,color,border-color,opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] active:duration-100 disabled:cursor-not-allowed disabled:opacity-45";
  const variants: Record<ButtonVariant, string> = {
    solid: "bg-ink px-6 py-3.5 text-paper hover:bg-accent hover:text-accent-ink",
    outline: "border border-ink/25 px-6 py-3.5 text-ink hover:border-ink hover:bg-ink hover:text-paper",
    // Pílula roxa: texto escuro fixo sobre o acento (≈ 7:1; o paper claro do tema ficaria em ≈ 2,6:1).
    accent: "bg-accent px-6 py-3.5 text-[#141312] hover:bg-ink hover:text-paper",
    // Botão circular só de ícone (redes sociais): mesma pílula de acento, alvo de toque ≥ 44px.
    icon: "size-11 bg-accent p-0 text-[#141312] hover:bg-ink hover:text-paper sm:size-12",
    text: "px-0 py-1 text-ink underline-offset-[6px] decoration-accent decoration-[1.5px] hover:underline",
  };
  return cn(base, variants[variant], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant };

export function Button({ variant = "solid", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, className)} {...props} />;
}
