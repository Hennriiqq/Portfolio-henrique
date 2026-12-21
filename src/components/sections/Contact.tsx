import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  AlertIcon,
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/ui/icons";
import type { Copy } from "@/data/copy";
import { profile } from "@/data/profile";
import { useLocale } from "@/hooks/useLocale";
import { cn } from "@/lib/cn";
import { renderMarkup } from "@/lib/markup";

/* ------------------------------------------------------------------ */
/*  Canais (e-mail com copiar + GitHub + LinkedIn)                     */
/* ------------------------------------------------------------------ */

type CopyState = "idle" | "copied" | "error";

function ChannelRow({
  label,
  icon,
  children,
  pending = false,
}: {
  label: string;
  icon: ReactNode;
  children: ReactNode;
  pending?: boolean;
}) {
  return (
    <li
      className={cn(
        "flex flex-col gap-3 border-t border-line py-5 last:border-b sm:flex-row sm:items-center sm:gap-5",
        pending && "sm:py-4",
      )}
    >
      {/* Ícone no lugar do nome do canal; o texto fica só para leitores de tela. */}
      <span className="flex shrink-0 items-center">
        <span
          aria-hidden="true"
          className="grid size-11 place-items-center rounded-full border border-line bg-paper text-ink"
        >
          {icon}
        </span>
        <span className="sr-only">{label}</span>
      </span>
      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {children}
      </div>
    </li>
  );
}

function PendingValue({ text, badge }: { text: string; badge: string }) {
  return (
    <>
      <span className="text-[0.9375rem] tracking-[0.03em] text-muted">{text}</span>
      <PendingBadge tone="muted">{badge}</PendingBadge>
    </>
  );
}

function EmailChannel({ t }: { t: Copy }) {
  const [copy, setCopy] = useState<CopyState>("idle");
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const email = profile.email;
  if (!email) {
    return (
      <ChannelRow
        label={t.contact.channels.email}
        icon={<MailIcon className="text-[1.2rem]" />}
        pending
      >
        <PendingValue text={t.contact.emailPending} badge={t.badge.pending} />
      </ChannelRow>
    );
  }

  const handleCopy = async () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard indisponível");
      await navigator.clipboard.writeText(email);
      setCopy("copied");
    } catch {
      setCopy("error");
    }
    timer.current = window.setTimeout(() => setCopy("idle"), 2400);
  };

  const copyLabel =
    copy === "copied" ? t.contact.copiedButton : copy === "error" ? t.contact.copyError : t.contact.copyButton;

  return (
    <ChannelRow label={t.contact.channels.email} icon={<MailIcon className="text-[1.2rem]" />}>
      <a
        href={`mailto:${email}`}
        className="min-w-0 text-[1.0625rem] font-medium break-all text-ink underline decoration-line decoration-1 underline-offset-[6px] transition-colors duration-300 hover:decoration-accent"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        data-cursor-label={copyLabel}
        aria-label={`${copyLabel} — ${email}`}
        title={copyLabel}
        className={cn(
          "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[0.75rem] leading-none font-semibold tracking-[0.04em] transition-colors duration-300",
          copy === "copied"
            ? "border-accent bg-accent text-accent-ink"
            : copy === "error"
              ? "border-accent text-accent"
              : "border-line text-ink hover:border-ink/40 hover:bg-paper",
        )}
      >
        {copy === "copied" ? <CheckIcon className="text-[1rem]" /> : <CopyIcon className="text-[1rem]" />}
        <span aria-live="polite">{copyLabel}</span>
      </button>
    </ChannelRow>
  );
}

function SocialChannel({
  label,
  icon,
  href,
  host,
  pendingText,
  pendingBadge,
  externalNote,
}: {
  label: string;
  icon: ReactNode;
  href: string | null;
  host: string;
  pendingText: string;
  pendingBadge: string;
  externalNote: string;
}) {
  return (
    <ChannelRow label={label} icon={icon} pending={!href}>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-[1.0625rem] font-medium text-ink underline decoration-line decoration-1 underline-offset-[6px] transition-colors duration-300 hover:decoration-accent"
        >
          <span className="break-all">{host}</span>
          <ArrowUpRight className="shrink-0 text-[1.05rem] text-muted transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          <span className="sr-only">({externalNote})</span>
        </a>
      ) : (
        <PendingValue text={pendingText} badge={pendingBadge} />
      )}
    </ChannelRow>
  );
}

/* ------------------------------------------------------------------ */
/*  Formulário (Web3Forms)                                             */
/* ------------------------------------------------------------------ */

type FieldName = "name" | "email" | "message";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error" | "config";

const FIELD_ORDER: readonly FieldName[] = ["name", "email", "message"];
const EMPTY_VALUES: Values = { name: "", email: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const REQUEST_TIMEOUT_MS = 15_000;

function validate(values: Values, t: Copy): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = t.contact.form.errors.name;
  const email = values.email.trim();
  if (!email) errors.email = t.contact.form.errors.emailRequired;
  else if (!EMAIL_RE.test(email)) errors.email = t.contact.form.errors.emailInvalid;
  if (values.message.trim().length < 10) errors.message = t.contact.form.errors.message;
  return errors;
}

function hostOf(url: string | null): string {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  }
}

const fieldBase =
  "w-full appearance-none rounded-none border-0 border-b border-line bg-transparent pt-1 pb-3 text-[1.0625rem] leading-snug text-ink transition-[border-color,box-shadow] duration-300 placeholder:text-muted/70 focus:border-accent focus:shadow-[inset_0_-2px_0_0_var(--accent)] focus-visible:outline-none aria-[invalid=true]:border-accent";

function FieldError({ id, children }: { id: string; children: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-[0.8125rem] leading-snug text-accent">
      <AlertIcon className="mt-0.5 shrink-0 text-[0.95rem]" />
      <span>{children}</span>
    </p>
  );
}

function ContactForm({ t }: { t: Copy }) {
  const [values, setValues] = useState<Values>(EMPTY_VALUES);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const submitting = status === "submitting";

  // Ao entrar no estado de sucesso, leva o foco para a confirmação (leitores de tela anunciam via role="status").
  useEffect(() => {
    if (status === "success") successRef.current?.focus({ preventScroll: true });
  }, [status]);

  const focusField = (field: FieldName) => {
    if (field === "name") nameRef.current?.focus();
    else if (field === "email") emailRef.current?.focus();
    else messageRef.current?.focus();
  };

  const handleChange =
    (field: FieldName) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      const nextValues = { ...values, [field]: value };
      setValues(nextValues);
      // Revalida só o campo que já estava com erro, para o aviso sumir assim que for corrigido.
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const nextErrors = validate(nextValues, t);
        const updated: Errors = { ...prev };
        if (nextErrors[field]) updated[field] = nextErrors[field];
        else delete updated[field];
        return updated;
      });
    };

  const handleSubmit = async (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    if (submitting) return;

    const nextErrors = validate(values, t);
    setErrors(nextErrors);
    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }

    const accessKey = profile.web3formsKey;
    if (!accessKey) {
      setStatus("config");
      return;
    }

    setStatus("submitting");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const name = values.name.trim();
      const email = values.email.trim();
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfólio — contato de ${name}`,
          from_name: "Portfólio · Carlos Henrique Leite",
          name,
          email,
          message: values.message.trim(),
          botcheck: honeypotRef.current?.checked ?? false,
        }),
      });
      const data: unknown = await response.json().catch(() => null);
      const ok =
        response.ok &&
        typeof data === "object" &&
        data !== null &&
        (data as { success?: unknown }).success === true;
      if (!ok) throw new Error("Falha no envio");
      setValues(EMPTY_VALUES);
      setErrors({});
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const resetForm = () => {
    setValues(EMPTY_VALUES);
    setErrors({});
    setStatus("idle");
    window.requestAnimationFrame(() => nameRef.current?.focus());
  };

  if (status === "success") {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className="flex flex-col items-start gap-4 outline-none"
      >
        <span className="grid size-12 place-items-center rounded-full bg-accent text-accent-ink">
          <CheckIcon className="text-[1.4rem]" />
        </span>
        <h3 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-none tracking-[-0.015em] text-ink">
          {t.contact.form.successTitle}
        </h3>
        <p className="max-w-md text-[1.0625rem] leading-relaxed text-muted">{t.contact.form.successBody}</p>
        <Button variant="outline" className="mt-3" onClick={resetForm}>
          {t.contact.form.sendAnother}
        </Button>
      </div>
    );
  }

  const submitLabel = submitting
    ? t.contact.form.submitting
    : status === "error"
      ? t.contact.form.retry
      : t.contact.form.submit;

  return (
    <form noValidate onSubmit={handleSubmit} aria-label={t.contact.form.title}>
      {/* Honeypot do Web3Forms: invisível para pessoas, atrativo para bots. */}
      <input
        ref={honeypotRef}
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <div>
          <label htmlFor="contato-nome" className="eyebrow mb-1 block text-muted">
            {t.contact.form.name.label}
          </label>
          <input
            ref={nameRef}
            id="contato-nome"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={t.contact.form.name.placeholder}
            value={values.name}
            onChange={handleChange("name")}
            disabled={submitting}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contato-nome-erro" : undefined}
            className={fieldBase}
          />
          <FieldError id="contato-nome-erro">{errors.name}</FieldError>
        </div>

        <div>
          <label htmlFor="contato-email" className="eyebrow mb-1 block text-muted">
            {t.contact.form.email.label}
          </label>
          <input
            ref={emailRef}
            id="contato-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t.contact.form.email.placeholder}
            value={values.email}
            onChange={handleChange("email")}
            disabled={submitting}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contato-email-erro" : undefined}
            className={fieldBase}
          />
          <FieldError id="contato-email-erro">{errors.email}</FieldError>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contato-mensagem" className="eyebrow mb-1 block text-muted">
            {t.contact.form.message.label}
          </label>
          <textarea
            ref={messageRef}
            id="contato-mensagem"
            name="message"
            rows={5}
            placeholder={t.contact.form.message.placeholder}
            value={values.message}
            onChange={handleChange("message")}
            disabled={submitting}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "contato-mensagem-erro" : undefined}
            className={cn(fieldBase, "min-h-[8.5rem] resize-y")}
          />
          <FieldError id="contato-mensagem-erro">{errors.message}</FieldError>
        </div>
      </div>

      {status === "error" ? (
        <div
          role="alert"
          className="mt-7 flex items-start gap-3 rounded-[14px] border border-accent/45 bg-accent/[0.06] px-4 py-3.5"
        >
          <AlertIcon className="mt-0.5 shrink-0 text-[1.15rem] text-accent" />
          <div>
            <p className="text-[0.9375rem] font-semibold text-ink">{t.contact.form.errorTitle}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-muted">{t.contact.form.errorBody}</p>
          </div>
        </div>
      ) : null}

      {status === "config" ? (
        <div
          role="alert"
          className="mt-7 flex items-start gap-3 rounded-[14px] border border-dashed border-accent/60 bg-accent/[0.05] px-4 py-3.5"
        >
          <AlertIcon className="mt-0.5 shrink-0 text-[1.15rem] text-accent" />
          <div>
            <p className="text-[0.9375rem] font-semibold text-ink">{t.contact.form.configTitle}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-muted">{t.contact.form.configBody}</p>
          </div>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Magnetic className="inline-block w-fit">
          <button
            type="submit"
            disabled={submitting}
            aria-disabled={submitting}
            className={buttonClasses("solid", "min-w-[12rem]")}
          >
            {submitting ? (
              <span
                aria-hidden="true"
                className="size-3.5 animate-[chl-spin_0.8s_linear_infinite] rounded-full border-2 border-current border-t-transparent"
              />
            ) : null}
            {submitLabel}
          </button>
        </Magnetic>
        <p className="max-w-[19rem] text-[0.8125rem] leading-snug text-muted">{t.contact.form.privacyNote}</p>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/*  Seção                                                              */
/* ------------------------------------------------------------------ */

/** Contato: canais diretos (sem WhatsApp, por decisão do briefing) + formulário Web3Forms. */
export function Contact() {
  const { t } = useLocale();
  const hasKey = Boolean(profile.web3formsKey);

  return (
    <section
      id="contato"
      tabIndex={-1}
      aria-labelledby="contato-titulo"
      className="scroll-mt-20 border-t border-line bg-surface/40 outline-none"
    >
      <div className="shell py-24 md:py-32 lg:py-40">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index={t.contact.index}>{t.contact.label}</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="contato-titulo"
                className="mt-6 font-display text-[clamp(2.75rem,5.6vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-ink"
              >
                {renderMarkup(t.contact.heading)}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-muted">{t.contact.lede}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* Canais diretos */}
          <Reveal className="lg:col-span-5">
            <ul aria-label={t.contact.label}>
              <EmailChannel t={t} />
              <SocialChannel
                label={t.contact.channels.github}
                icon={<GitHubIcon className="text-[1.15rem]" />}
                href={profile.github}
                host={hostOf(profile.github)}
                pendingText={t.contact.linkPending}
                pendingBadge={t.badge.pending}
                externalNote={t.a11y.external}
              />
              <SocialChannel
                label={t.contact.channels.linkedin}
                icon={<LinkedInIcon className="text-[1.1rem]" />}
                href={profile.linkedin}
                host={hostOf(profile.linkedin)}
                pendingText={t.contact.linkPending}
                pendingBadge={t.badge.pending}
                externalNote={t.a11y.external}
              />
            </ul>
          </Reveal>

          {/* Formulário */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-[20px] border border-line bg-surface p-6 sm:p-9">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none tracking-[-0.015em] text-ink">
                  {t.contact.form.title}
                </h3>
                {!hasKey ? <PendingBadge>{t.contact.form.configBadge}</PendingBadge> : null}
              </div>
              <ContactForm t={t} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
