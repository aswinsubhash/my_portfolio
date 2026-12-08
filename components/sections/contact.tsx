"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useReducedMotion,
} from "motion/react";
import { useTheme } from "next-themes";
import {
  Check,
  CheckCircle,
  CircleNotch,
  Copy,
  PaperPlaneTilt,
  ShieldCheck,
  WarningCircle,
} from "@phosphor-icons/react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { Section } from "@/components/ui/section";
import { Reveal, EDITORIAL_EASE, SPRING_TACTILE } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";
import { useContent } from "@/lib/useContent";
import {
  createContactSchema,
  getContactFieldErrors,
  initialContactValues,
  validateContactField,
  CONTACT_LIMITS,
  type ContactField,
  type ContactFieldErrors,
  type ContactValues,
} from "@/lib/contact-form";
import { submitContact } from "@/app/actions/contact";

const fieldOrder: ContactField[] = ["name", "email", "subject", "message"];
const allFields: ContactField[] = [...fieldOrder, "turnstileToken"];

export function Contact() {
  const { personal, ui } = useContent();
  const ct = ui.contact;
  const reduce = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const [values, setValues] = React.useState<ContactValues>(initialContactValues);
  const [touched, setTouched] = React.useState<Partial<Record<ContactField, boolean>>>({});
  const [serverFieldErrors, setServerFieldErrors] = React.useState<ContactFieldErrors>({});
  const [formError, setFormError] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const [pending, startTransition] = React.useTransition();
  const [shakeNonce, setShakeNonce] = React.useState(0);
  const [emailCopied, setEmailCopied] = React.useState(false);
  const turnstileRef = React.useRef<TurnstileInstance>(null);

  const schema = React.useMemo(() => createContactSchema(ct.validation), [ct.validation]);

  // Derive per-field validity from Zod directly (reward-early, fixes >4000 max bug)
  const fieldValidity: Record<"name" | "email" | "subject" | "message", boolean> = {
    name: validateContactField("name", values.name, ct.validation) === undefined,
    email: validateContactField("email", values.email, ct.validation) === undefined,
    subject: validateContactField("subject", values.subject, ct.validation) === undefined,
    message: validateContactField("message", values.message, ct.validation) === undefined,
  };
  const validCount = (["name", "email", "subject", "message"] as const).filter(
    (f) => fieldValidity[f],
  ).length;

  // Derive fieldErrors purely from touched + serverFieldErrors (no useEffect, auto re-translates on lang switch)
  const fieldErrors: ContactFieldErrors = {};
  for (const f of allFields) {
    if (serverFieldErrors[f]) {
      fieldErrors[f] = serverFieldErrors[f];
    } else if (touched[f]) {
      const msg = validateContactField(f, values[f], ct.validation);
      if (msg) fieldErrors[f] = msg;
    }
  }

  const resetTurnstile = React.useCallback(() => {
    turnstileRef.current?.reset();
    setValues((current) => ({ ...current, turnstileToken: "" }));
  }, []);

  const focusFirstError = React.useCallback((errors: ContactFieldErrors) => {
    const firstField = fieldOrder.find((field) => errors[field]);
    if (!firstField) return;
    document.getElementById(`contact-${firstField}`)?.focus();
  }, []);

  const handleChange = (field: ContactField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setFormError("");
    if (serverFieldErrors[field]) {
      setServerFieldErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  };

  const handleBlur = (field: ContactField) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(false);
    setFormError("");
    setTouched({ name: true, email: true, subject: true, message: true, turnstileToken: true });

    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const errors = getContactFieldErrors(parsed.error);
      setServerFieldErrors({});
      setShakeNonce((n) => n + 1);
      const hasTextFieldError = fieldOrder.some((f) => errors[f]);
      if (hasTextFieldError) {
        focusFirstError(errors);
      } else if (errors.turnstileToken) {
        document.getElementById("contact-turnstile")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
      return;
    }

    setServerFieldErrors({});
    startTransition(() => {
      void (async () => {
        try {
          const result = await submitContact(parsed.data);
          if (result.status === "ok") {
            setSent(true);
            setValues(initialContactValues);
            setTouched({});
            setServerFieldErrors({});
            resetTurnstile();
            return;
          }
          const errors = result.fieldErrors ?? {};
          setServerFieldErrors(errors);
          if (Object.keys(errors).length) {
            focusFirstError(errors);
          } else {
            setFormError(result.message);
          }
          setShakeNonce((n) => n + 1);
          resetTurnstile();
        } catch {
          setFormError(ct.sendError);
          resetTurnstile();
        }
      })();
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in non-secure contexts.
    }
  };

  const turnstileError = fieldErrors.turnstileToken;
  const turnstileVerified = Boolean(values.turnstileToken) && !turnstileError;

  return (
    <Section
      id="contact"
      eyebrow={ct.eyebrow}
      title={ct.title}
      description={ct.desc}
    >
      <Reveal variant="fadeUp" delay={0.1} className="w-full max-w-2xl">
        <div className="surface-panel p-6 sm:p-8">
          {/* Header with readiness indicator */}
          <div className="relative mb-6 flex items-start justify-between gap-4 border-b border-border pb-5">
            <div className="flex flex-col gap-1.5">
              <h3 className="font-display text-xl font-semibold tracking-[var(--ls-title)] text-fg">
                {ct.sendMessage}
              </h3>
              <p className="text-sm leading-relaxed text-fg-muted">{ct.sendMessageDesc}</p>
            </div>
            {!sent && (
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] tabular-nums",
                  validCount === 4
                    ? "border-success/35 bg-success/10 text-success"
                    : "border-border bg-bg-elev/70 text-fg-subtle",
                )}
              >
                {validCount === 4 && (
                  <CheckCircle size={13} weight="fill" aria-hidden="true" />
                )}
                {validCount}/4 {validCount === 4 ? ct.fieldsReady : ""}
              </span>
            )}
            {!sent && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-px h-[1.5px] overflow-hidden"
              >
                <motion.span
                  initial={false}
                  animate={{
                    scaleX: validCount / 4,
                    backgroundColor: validCount === 4 ? "var(--color-success)" : "var(--color-accent)",
                  }}
                  transition={{ duration: reduce ? 0.01 : 0.35, ease: EDITORIAL_EASE }}
                  className="block h-full origin-left rtl:origin-right"
                />
              </span>
            )}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <motion.div
                key="ok"
                initial={{ opacity: 0, y: 12, scale: reduce ? 1 : 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12 }}
                className="flex flex-col items-center gap-4 py-10 text-center"
                role="status"
                aria-live="polite"
              >
                <motion.span
                  initial={{ scale: reduce ? 1 : 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 380, damping: 20, delay: 0.05 }}
                  className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-success/40 bg-success/10"
                >
                  <svg viewBox="0 0 24 24" className="h-7 w-7 text-success" fill="none" aria-hidden="true">
                    <motion.path
                      d="M4 12.5l5.2 5.2L20 6.5"
                      stroke="currentColor"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: reduce ? 0.01 : 0.55, delay: reduce ? 0 : 0.25, ease: "easeOut" }}
                    />
                  </svg>
                </motion.span>
                <h3 className="font-display text-xl font-bold tracking-[var(--ls-title)] text-fg">
                  {ct.sent}
                </h3>
                <p className="max-w-xs text-sm text-fg-muted">{ct.sentDesc}</p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-2 inline-flex h-10 items-center justify-center rounded-full border border-border-strong bg-bg-elev px-5 text-sm font-medium text-fg transition-colors hover:border-accent/50"
                >
                  {ct.sendAnother}
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label={ct.fields.name}
                    name="name"
                    value={values.name}
                    placeholder={ct.placeholders.name}
                    autoComplete="name"
                    error={fieldErrors.name}
                    valid={fieldValidity.name}
                    shakeNonce={shakeNonce}
                    reduce={reduce}
                    onBlur={handleBlur}
                    onChange={handleChange}
                  />
                  <Field
                    label={ct.fields.email}
                    name="email"
                    type="email"
                    inputMode="email"
                    value={values.email}
                    placeholder={ct.placeholders.email}
                    autoComplete="email"
                    spellCheck={false}
                    error={fieldErrors.email}
                    valid={fieldValidity.email}
                    shakeNonce={shakeNonce}
                    reduce={reduce}
                    onBlur={handleBlur}
                    onChange={handleChange}
                  />
                </div>
                <Field
                  label={ct.fields.subject}
                  name="subject"
                  value={values.subject}
                  placeholder={ct.placeholders.subject}
                  autoComplete="off"
                  error={fieldErrors.subject}
                  valid={fieldValidity.subject}
                  shakeNonce={shakeNonce}
                  reduce={reduce}
                  onBlur={handleBlur}
                  onChange={handleChange}
                />
                <Field
                  label={ct.fields.message}
                  name="message"
                  value={values.message}
                  placeholder={ct.placeholders.message}
                  textarea
                  autoComplete="off"
                  error={fieldErrors.message}
                  valid={fieldValidity.message}
                  shakeNonce={shakeNonce}
                  reduce={reduce}
                  charCount={values.message.trim().length}
                  minChars={CONTACT_LIMITS.messageMin}
                  maxChars={CONTACT_LIMITS.messageMax}
                  minHint={ct.minCharsHint}
                  onBlur={handleBlur}
                  onChange={handleChange}
                />

                {/* Turnstile container — reserves height on SSR + client for zero CLS */}
                {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && (
                  <div
                    id="contact-turnstile"
                    className={cn(
                      "rounded-[var(--radius-control)] border p-2.5 transition-colors",
                      turnstileError
                        ? "border-danger/60 bg-danger/[0.04]"
                        : turnstileVerified
                          ? "border-success/35 bg-success/[0.03]"
                          : "border-border bg-bg-soft/20",
                    )}
                  >
                    {turnstileVerified && (
                      <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-success">
                        <ShieldCheck size={13} weight="fill" aria-hidden="true" />
                        {ct.verified}
                      </div>
                    )}
                    <div className="min-h-[65px]">
                      {mounted && resolvedTheme && (
                        <Turnstile
                          ref={turnstileRef}
                          key={resolvedTheme}
                          siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
                          onSuccess={(token) => handleChange("turnstileToken", token)}
                          onExpire={() => handleChange("turnstileToken", "")}
                          options={{
                            theme: resolvedTheme === "dark" ? "dark" : "light",
                            size: "flexible",
                          }}
                        />
                      )}
                    </div>
                  </div>
                )}

                <AnimatePresence initial={false}>
                  {turnstileError && (
                    <TurnstileError
                      error={turnstileError}
                      shakeNonce={shakeNonce}
                      reduce={reduce}
                    />
                  )}
                </AnimatePresence>

                <AnimatePresence initial={false}>
                  {formError && (
                    <motion.div
                      role="alert"
                      initial={{ opacity: 0, y: reduce ? 0 : -4, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, y: reduce ? 0 : -4, height: 0 }}
                      transition={{ duration: reduce ? 0.01 : 0.2, ease: EDITORIAL_EASE }}
                      className="flex items-center gap-2 overflow-hidden rounded-[var(--radius-control)] border border-danger/35 bg-danger/[0.07] px-3.5 py-2.5 text-xs font-medium text-danger"
                    >
                      <WarningCircle size={14} weight="fill" aria-hidden="true" className="shrink-0" />
                      {formError}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  data-print-hide
                  disabled={pending}
                  className="mt-1 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-accent-strong px-8 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.98] disabled:opacity-60 sm:w-auto"
                >
                  {pending ? (
                    <>
                      <CircleNotch size={14} weight="bold" aria-hidden="true" className="animate-spin" />
                      {ct.sending}
                    </>
                  ) : (
                    <>
                      {ct.send}
                      <PaperPlaneTilt size={14} weight="bold" aria-hidden="true" />
                    </>
                  )}
                </button>

                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border/70 pt-4 text-xs text-fg-subtle">
                  <span>{ct.directEmailPrompt}</span>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={emailCopied ? ct.emailCopied : personal.email}
                    className="inline-flex items-center gap-1.5 font-mono text-fg-muted transition-colors hover:text-accent"
                  >
                    <span>{personal.email}</span>
                    <AnimatePresence mode="wait" initial={false}>
                      {emailCopied ? (
                        <motion.span key="copied-email" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={SPRING_TACTILE} className="inline-flex items-center gap-1 text-success">
                          <Check size={12} weight="bold" aria-hidden="true" />
                          {ct.emailCopied}
                        </motion.span>
                      ) : (
                        <motion.span key="copy-email" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} className="inline-flex text-fg-subtle">
                          <Copy size={12} weight="bold" aria-hidden="true" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </Section>
  );
}

function useShakeOnError(
  shakeNonce: number,
  hasError: boolean,
  reduce: boolean | null,
) {
  const controls = useAnimationControls();
  const lastShakenRef = React.useRef(0);

  React.useEffect(() => {
    if (shakeNonce > lastShakenRef.current && hasError && !reduce) {
      lastShakenRef.current = shakeNonce;
      void controls.start({
        x: [0, -5, 5, -3, 3, 0],
        transition: { duration: 0.34, ease: "easeInOut" },
      });
    }
  }, [shakeNonce, hasError, reduce, controls]);

  return controls;
}

function TurnstileError({
  error,
  shakeNonce,
  reduce,
}: {
  error: string;
  shakeNonce: number;
  reduce: boolean | null;
}) {
  const controls = useShakeOnError(shakeNonce, Boolean(error), reduce);

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : -4, height: 0 }}
      animate={{ opacity: 1, y: 0, height: "auto" }}
      exit={{ opacity: 0, y: reduce ? 0 : -4, height: 0 }}
      transition={{ duration: reduce ? 0.01 : 0.2, ease: EDITORIAL_EASE }}
      className="overflow-hidden"
    >
      <motion.div
        animate={controls}
        className="flex items-start gap-1.5 text-xs font-medium text-danger"
      >
        <WarningCircle size={13} weight="fill" aria-hidden="true" className="mt-0.5 shrink-0" />
        <span>{error}</span>
      </motion.div>
    </motion.div>
  );
}

type FieldProps = {
  label: string;
  name: ContactField;
  value: string;
  placeholder: string;
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  autoComplete?: string;
  spellCheck?: boolean;
  textarea?: boolean;
  error?: string;
  valid?: boolean;
  shakeNonce: number;
  reduce: boolean | null;
  charCount?: number;
  minChars?: number;
  maxChars?: number;
  minHint?: string;
  onBlur: (field: ContactField) => void;
  onChange: (field: ContactField, value: string) => void;
};

function Field({
  label,
  name,
  value,
  placeholder,
  type = "text",
  inputMode,
  autoComplete,
  spellCheck,
  textarea,
  error,
  valid,
  shakeNonce,
  reduce,
  charCount,
  minChars,
  maxChars,
  minHint,
  onBlur,
  onChange,
}: FieldProps) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const controls = useShakeOnError(shakeNonce, Boolean(error), reduce);

  const base = cn(
    "block w-full rounded-[var(--radius-control)] border bg-bg-soft/35 px-4 py-2.5 pe-10 text-sm text-fg placeholder:text-fg-subtle/70 transition-colors duration-150 focus:outline-none focus:ring-2",
    error
      ? "border-danger/70 bg-danger/[0.04] focus:border-danger focus:ring-danger/20"
      : valid
        ? "border-success/40 bg-bg-soft/35 hover:border-success/55 focus:border-accent focus:bg-bg-card/60 focus:ring-accent/20"
        : "border-border-strong hover:border-fg-subtle/40 focus:border-accent focus:bg-bg-card/60 focus:ring-accent/20",
  );

  const showCounter = textarea && charCount !== undefined && minChars !== undefined && maxChars !== undefined;
  const trimmedLen = charCount ?? 0;
  const safeMin = minChars ?? 1;
  const safeMax = maxChars ?? 1;
  const counterColor = error
    ? "text-danger"
    : trimmedLen === 0
      ? "text-fg-subtle/70"
      : trimmedLen < safeMin
        ? "text-fg-subtle"
        : trimmedLen > safeMax
          ? "text-danger"
          : trimmedLen > safeMax * 0.9
            ? "text-amber-500"
            : "text-success/80";

  const iconPosition = textarea ? "top-3" : "top-1/2 -translate-y-1/2";

  return (
    <label htmlFor={id} className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <span
          className={cn(
            "text-xs font-medium",
            error ? "text-danger" : "text-fg-muted",
          )}
        >
          {label}
        </span>
        {showCounter && (
          <span className={cn("font-mono text-[11px] tabular-nums", counterColor)}>
            {trimmedLen < safeMin && trimmedLen > 0
              ? `${trimmedLen}/${safeMin} · ${minHint}`
              : `${trimmedLen.toLocaleString()} / ${safeMax.toLocaleString()}`}
          </span>
        )}
      </div>

      <motion.div animate={controls} className="relative">
        {textarea ? (
          <textarea
            id={id}
            name={name}
            value={value ?? ""}
            placeholder={placeholder}
            rows={5}
            autoComplete={autoComplete}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            onBlur={() => onBlur(name)}
            onChange={(e) => onChange(name, e.target.value)}
            className={cn(base, "resize-y")}
          />
        ) : (
          <input
            id={id}
            name={name}
            type={type}
            inputMode={inputMode}
            value={value ?? ""}
            placeholder={placeholder}
            autoComplete={autoComplete}
            spellCheck={spellCheck}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            onBlur={() => onBlur(name)}
            onChange={(e) => onChange(name, e.target.value)}
            className={base}
          />
        )}

        {/* Trailing status icon */}
        <AnimatePresence mode="wait" initial={false}>
          {error ? (
            <motion.span
              key="err-icon"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={SPRING_TACTILE}
              className={cn("pointer-events-none absolute end-3.5 text-danger", iconPosition)}
            >
              <WarningCircle size={16} weight="fill" aria-hidden="true" />
            </motion.span>
          ) : valid ? (
            <motion.span
              key="ok-icon"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={SPRING_TACTILE}
              className={cn("pointer-events-none absolute end-3.5 text-success", iconPosition)}
            >
              <CheckCircle size={16} weight="fill" aria-hidden="true" />
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence initial={false}>
        {error && (
          <motion.span
            key="err"
            id={errorId}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: reduce ? 0 : -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: reduce ? 0 : -4, height: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.2, ease: EDITORIAL_EASE }}
            className="flex items-start gap-1.5 overflow-hidden text-xs font-medium text-danger"
          >
            <WarningCircle size={13} weight="fill" aria-hidden="true" className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}
