import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/icons";
import { profile } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { cn } from "@/lib/cn";

export type SocialChannel = "linkedin" | "github" | "email";

const ICONS = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  email: MailIcon,
} as const;

/**
 * Redes sociais em botões circulares só com ícone (LinkedIn, GitHub e e-mail) — sem nomes visíveis.
 * O nome fica em `aria-label`/`title`; links externos abrem em nova aba e o e-mail usa `mailto:`.
 * Enquanto um campo de `profile` for `null`, o ícone correspondente não é renderizado.
 */
export function SocialLinks({
  channels = ["linkedin", "github", "email"],
  className,
}: {
  channels?: readonly SocialChannel[];
  className?: string;
}) {
  const { t } = useLocale();

  const items = channels.map((channel) => {
    if (channel === "email") {
      return {
        channel,
        label: t.contact.channels.email,
        Icon: ICONS.email,
        href: profile.email ? `mailto:${profile.email}` : null,
        external: false,
      };
    }
    return {
      channel,
      label: t.contact.channels[channel],
      Icon: ICONS[channel],
      href: channel === "github" ? profile.github : profile.linkedin,
      external: true,
    };
  });

  return (
    <ul aria-label={t.hero.socialLabel} className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {items.map((item) =>
        item.href ? (
          <li key={item.channel}>
            <a
              href={item.href}
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={item.external ? `${item.label} (${t.a11y.external})` : item.label}
              title={item.label}
              className="group inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-ink"
            >
              <item.Icon className="text-[1.25rem] transition-transform duration-300 group-hover:scale-105" />
            </a>
          </li>
        ) : null
      )}
    </ul>
  );
}
