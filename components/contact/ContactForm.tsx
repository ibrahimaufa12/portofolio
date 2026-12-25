"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ChevronDown,
  CircleCheck,
  CircleExclamationPoint,
  Info,
  LoaderCircle,
  Send,
} from "lucide-react";

import {
  budgetOptions,
  contactSchema,
  fieldErrorsFrom,
  packageInterestOptions,
  projectTypeOptions,
} from "@/lib/contact";
import { site } from "@/data/site-config";
import type { Dictionary } from "@/data/i18n";
import { fillTemplate, localePath, type Locale } from "@/lib/i18n";
import { Button, ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type FormValues = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
  packageInterest: string;
  faxNumber: string;
};

const EMPTY_VALUES: FormValues = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  budget: "",
  message: "",
  packageInterest: "",
  faxNumber: "",
};

const BUDGET_FOR_PACKAGE: Record<string, string> = {
  starter: "Starter range",
  professional: "Professional range",
  premium: "Premium range",
  custom: "Not sure yet",
};

type FormStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; firstName: string; email: string }
  | { kind: "error"; code: string; message: string };

type ConfigState = "checking" | "configured" | "not_configured" | "unknown";

type FormCopy = Dictionary["contactForm"];

const inputBase =
  "h-[3.25rem] w-full rounded-2xl border border-line bg-surface px-4 text-[0.9375rem] text-ink placeholder:text-faint transition-colors duration-200 hover:border-line-strong focus:border-ink";
const inputError = "border-amber";

/** Replaces server/schema English messages with the active locale's copy. */
function localizeFieldErrors(
  errors: Record<string, string>,
  validation: FormCopy["validation"],
): Record<string, string> {
  const map: Record<string, string> = {
    name: validation.nameMin,
    email: validation.emailInvalid,
    projectType: validation.projectTypeRequired,
    budget: validation.budgetRequired,
    message: validation.messageMin,
    faxNumber: validation.faxInvalid,
  };
  const localized: Record<string, string> = {};
  for (const [key, value] of Object.entries(errors)) {
    localized[key] = map[key] ?? value;
  }
  return localized;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={`${id}-error`}
      className="mt-2 flex items-start gap-1.5 text-[0.8125rem] font-medium leading-snug text-amber"
    >
      <CircleExclamationPoint aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
      {message}
    </p>
  );
}

function FieldLabel({
  htmlFor,
  children,
  optionalLabel,
  optional = false,
}: {
  htmlFor: string;
  children: ReactNode;
  optionalLabel: string;
  optional?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="flex items-baseline justify-between gap-3 text-[0.875rem] font-semibold tracking-[-0.01em] text-ink"
    >
      <span>
        {children}
        {optional ? null : (
          <span aria-hidden="true" className="ml-1 text-accent-strong">
            *
          </span>
        )}
      </span>
      {optional ? (
        <span className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.12em] text-faint">
          {optionalLabel}
        </span>
      ) : null}
    </label>
  );
}

function valuesWithPackage(requestedPackage: string): FormValues {
  if (!requestedPackage) return EMPTY_VALUES;
  return {
    ...EMPTY_VALUES,
    packageInterest: requestedPackage,
    budget: BUDGET_FOR_PACKAGE[requestedPackage] ?? "",
  };
}

export function ContactForm({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const copy = dict.contactForm;
  const searchParams = useSearchParams();
  /* `?package=starter|professional|premium|custom` (from the Services CTAs)
     preselects the matching budget range. Read it during render so the first
     paint already has the right values — no effect needed. */
  const requestedParam = searchParams.get("package") ?? "";
  const requestedPackage = (packageInterestOptions as readonly string[]).includes(requestedParam)
    ? requestedParam
    : "";
  const [values, setValues] = useState<FormValues>(() =>
    valuesWithPackage(requestedPackage),
  );
  const [appliedPackage, setAppliedPackage] = useState(requestedPackage);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });
  const [configState, setConfigState] = useState<ConfigState>("checking");
  const successRef = useRef<HTMLDivElement>(null);

  /* If the query changes without remounting, apply the new package once. */
  if (requestedPackage !== appliedPackage) {
    setAppliedPackage(requestedPackage);
    if (requestedPackage) {
      setValues((previous) => ({
        ...previous,
        packageInterest: requestedPackage,
        budget: BUDGET_FOR_PACKAGE[requestedPackage] || previous.budget,
      }));
    }
  }

  /* Ask the backend whether email delivery is set up. */
  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const response = await fetch("/api/contact", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`status ${response.status}`);
        const data: { configured?: boolean } = await response.json();
        setConfigState(data.configured ? "configured" : "not_configured");
      } catch {
        if (!controller.signal.aborted) setConfigState("unknown");
      }
    })();
    return () => controller.abort();
  }, []);

  /* Move focus to the confirmation when the message was really delivered. */
  useEffect(() => {
    if (status.kind === "success") successRef.current?.focus();
  }, [status.kind]);

  const submitting = status.kind === "submitting";
  const interestLabel = values.packageInterest
    ? copy.packageLabels[values.packageInterest as keyof typeof copy.packageLabels] ??
      values.packageInterest
    : null;

  function handleChange(field: keyof FormValues) {
    return (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      const value = event.target.value;
      setValues((previous) => ({ ...previous, [field]: value }));
      if (fieldErrors[field]) {
        setFieldErrors((previous) => {
          const next = { ...previous };
          delete next[field];
          return next;
        });
      }
    };
  }

  function handleBlur(field: keyof FormValues) {
    if (field === "faxNumber" || field === "packageInterest") return;
    const result = contactSchema.safeParse(values);
    if (result.success) return;
    const errors = localizeFieldErrors(fieldErrorsFrom(result.error), copy.validation);
    const message = errors[field];
    if (message) setFieldErrors((previous) => ({ ...previous, [field]: message }));
  }

  function clearInterest() {
    setValues((previous) => ({ ...previous, packageInterest: "" }));
  }

  function resetForm() {
    setValues(EMPTY_VALUES);
    setFieldErrors({});
    setStatus({ kind: "idle" });
    /* The success panel is replaced by the empty form on the next commit. */
    window.setTimeout(() => document.getElementById("contact-name")?.focus(), 0);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const errors = localizeFieldErrors(fieldErrorsFrom(parsed.error), copy.validation);
      setFieldErrors(errors);
      setStatus({ kind: "idle" });
      const firstInvalid = Object.keys(errors)[0];
      if (firstInvalid) {
        document.getElementById(`contact-${firstInvalid}`)?.focus();
      }
      return;
    }

    setFieldErrors({});
    setStatus({ kind: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      let payload: {
        ok?: boolean;
        error?: string;
        message?: string;
        fieldErrors?: Record<string, string>;
      } | null = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (response.ok && payload?.ok) {
        setStatus({
          kind: "success",
          firstName: parsed.data.name.split(/\s+/)[0] ?? parsed.data.name,
          email: parsed.data.email,
        });
        return;
      }

      if (response.status === 422 && payload?.fieldErrors) {
        setFieldErrors(localizeFieldErrors(payload.fieldErrors, copy.validation));
        setStatus({
          kind: "error",
          code: "validation_error",
          message: copy.errors.validation,
        });
        return;
      }

      if (response.status === 503 && payload?.error === "not_configured") {
        setConfigState("not_configured");
        setStatus({
          kind: "error",
          code: "not_configured",
          message: copy.errors.notConfigured,
        });
        return;
      }

      if (response.status === 429) {
        setStatus({
          kind: "error",
          code: "rate_limited",
          message: copy.errors.rateLimited,
        });
        return;
      }

      setStatus({
        kind: "error",
        code: payload?.error ?? "delivery_failed",
        message: copy.errors.fallback,
      });
    } catch {
      setStatus({
        kind: "error",
        code: "network_error",
        message: copy.errors.network,
      });
    }
  }

  /* ---------------------------------------------------------------- */
  /*  Success                                                         */
  /* ---------------------------------------------------------------- */

  if (status.kind === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-[2rem] border border-line bg-surface p-7 focus:outline-none sm:p-10"
      >
        <span className="grid size-14 place-items-center rounded-2xl bg-lime text-charcoal">
          <CircleCheck aria-hidden="true" className="size-7" strokeWidth={1.75} />
        </span>
        <p className="eyebrow mt-7 text-accent-strong">{copy.success.eyebrow}</p>
        <h2 className="display mt-3 text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[1] text-ink">
          {copy.success.titleBefore}
          {status.firstName}.{" "}
          <em className="italic text-accent-strong">{copy.success.titleItalic}</em>
        </h2>
        <p className="mt-5 max-w-lg text-[1.0125rem] leading-[1.78] text-muted">
          {fillTemplate(copy.success.textBefore, {
            reader: site.name.split(" ")[0] ?? site.name,
          })}
          <span className="font-semibold text-ink">{status.email}</span>
          {fillTemplate(copy.success.textAfter, {
            responseTimeInline: dict.site.responseTimeInline,
          })}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button type="button" variant="outline" icon={false} onClick={resetForm}>
            {copy.success.another}
          </Button>
          <ButtonLink href={localePath(locale, "/work")} variant="primary">
            {copy.success.browseWork}
          </ButtonLink>
        </div>
      </div>
    );
  }

  /* ---------------------------------------------------------------- */
  /*  Form                                                            */
  /* ---------------------------------------------------------------- */

  return (
    <div>
      {configState === "not_configured" ? (
        <div
          role="status"
          className="mb-7 flex items-start gap-3.5 rounded-[1.5rem] border border-amber/30 bg-amber-soft p-5 text-[0.875rem] leading-relaxed text-ink/85"
        >
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber" />
          <div>
            <p className="font-semibold text-ink">{copy.notConfigured.title}</p>
            <p className="mt-1.5">
              {copy.notConfigured.part1}
              <code className="font-mono text-[0.75rem] text-ink">RESEND_API_KEY</code>
              {copy.notConfigured.part2}
              <code className="font-mono text-[0.75rem] text-ink">CONTACT_TO_EMAIL</code>
              {copy.notConfigured.part3}
              <code className="font-mono text-[0.75rem] text-ink">CONTACT_FROM_EMAIL</code>
              {copy.notConfigured.part4}
              <code className="font-mono text-[0.75rem] text-ink">CONTACT_WEBHOOK_URL</code>
              {copy.notConfigured.part5}
              <code className="font-mono text-[0.75rem] text-ink">.env.example</code>
              {copy.notConfigured.part6}
            </p>
          </div>
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-label={copy.formAria}
        className="relative space-y-6"
      >
        {interestLabel ? (
          <div className="flex flex-wrap items-center gap-2 text-[0.8125rem] font-medium text-muted">
            <span className="inline-flex items-center gap-2 rounded-full bg-mint-soft px-3.5 py-2 text-ink">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-strong" />
              {copy.interest.prefix}
              <span className="font-semibold">{interestLabel}</span>
              <button
                type="button"
                onClick={clearInterest}
                className="ml-1 rounded-full px-1.5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-muted underline-offset-2 hover:text-ink hover:underline"
              >
                {copy.interest.clear}
              </button>
            </span>
            <span>{copy.interest.note}</span>
          </div>
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="contact-name" optionalLabel={copy.fields.company.optional}>
              {copy.fields.name.label}
            </FieldLabel>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder={copy.fields.name.placeholder}
              value={values.name}
              onChange={handleChange("name")}
              onBlur={() => handleBlur("name")}
              aria-invalid={fieldErrors.name ? true : undefined}
              aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
              className={cn("mt-2", inputBase, fieldErrors.name && inputError)}
            />
            <FieldError id="contact-name" message={fieldErrors.name} />
          </div>

          <div>
            <FieldLabel htmlFor="contact-email" optionalLabel={copy.fields.company.optional}>
              {copy.fields.email.label}
            </FieldLabel>
            <input
              id="contact-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={copy.fields.email.placeholder}
              value={values.email}
              onChange={handleChange("email")}
              onBlur={() => handleBlur("email")}
              aria-invalid={fieldErrors.email ? true : undefined}
              aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
              className={cn("mt-2", inputBase, fieldErrors.email && inputError)}
            />
            <FieldError id="contact-email" message={fieldErrors.email} />
          </div>
        </div>

        <div>
          <FieldLabel
            htmlFor="contact-company"
            optional
            optionalLabel={copy.fields.company.optional}
          >
            {copy.fields.company.label}
          </FieldLabel>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={copy.fields.company.placeholder}
            value={values.company}
            onChange={handleChange("company")}
            onBlur={() => handleBlur("company")}
            aria-invalid={fieldErrors.company ? true : undefined}
            aria-describedby={fieldErrors.company ? "contact-company-error" : undefined}
            className={cn("mt-2", inputBase, fieldErrors.company && inputError)}
          />
          <FieldError id="contact-company" message={fieldErrors.company} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="contact-projectType" optionalLabel={copy.fields.company.optional}>
              {copy.fields.projectType.label}
            </FieldLabel>
            <div className="relative mt-2">
              <select
                id="contact-projectType"
                name="projectType"
                value={values.projectType}
                onChange={handleChange("projectType")}
                onBlur={() => handleBlur("projectType")}
                aria-invalid={fieldErrors.projectType ? true : undefined}
                aria-describedby={fieldErrors.projectType ? "contact-projectType-error" : undefined}
                className={cn(
                  "appearance-none pr-11",
                  values.projectType ? "text-ink" : "text-muted",
                  inputBase,
                  fieldErrors.projectType && inputError,
                )}
              >
                <option value="" disabled>
                  {copy.fields.projectType.placeholder}
                </option>
                {projectTypeOptions.map((option, index) => (
                  <option key={option} value={option}>
                    {copy.projectTypeLabels[index] ?? option}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted"
              />
            </div>
            <FieldError id="contact-projectType" message={fieldErrors.projectType} />
          </div>

          <div>
            <FieldLabel htmlFor="contact-budget" optionalLabel={copy.fields.company.optional}>
              {copy.fields.budget.label}
            </FieldLabel>
            <div className="relative mt-2">
              <select
                id="contact-budget"
                name="budget"
                value={values.budget}
                onChange={handleChange("budget")}
                onBlur={() => handleBlur("budget")}
                aria-invalid={fieldErrors.budget ? true : undefined}
                aria-describedby={fieldErrors.budget ? "contact-budget-error" : undefined}
                className={cn(
                  "appearance-none pr-11",
                  values.budget ? "text-ink" : "text-muted",
                  inputBase,
                  fieldErrors.budget && inputError,
                )}
              >
                <option value="" disabled>
                  {copy.fields.budget.placeholder}
                </option>
                {budgetOptions.map((option, index) => (
                  <option key={option} value={option}>
                    {copy.budgetLabels[index] ?? option}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted"
              />
            </div>
            <FieldError id="contact-budget" message={fieldErrors.budget} />
            <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
              {copy.fields.budget.helpBefore}
              <Link
                href={`${localePath(locale, "/services")}#packages`}
                className="u-line font-medium text-ink"
              >
                {copy.fields.budget.helpLink}
              </Link>
              {copy.fields.budget.helpAfter}
            </p>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-3">
            <FieldLabel htmlFor="contact-message" optionalLabel={copy.fields.company.optional}>
              {copy.fields.message.label}
            </FieldLabel>
            <span
              aria-hidden="true"
              className={cn(
                "font-mono text-[0.625rem] tabular-nums tracking-[0.08em]",
                values.message.length > 3800 ? "text-amber" : "text-faint",
              )}
            >
              {values.message.length} / 4000
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            maxLength={4000}
            placeholder={copy.fields.message.placeholder}
            value={values.message}
            onChange={handleChange("message")}
            onBlur={() => handleBlur("message")}
            aria-invalid={fieldErrors.message ? true : undefined}
            aria-describedby={
              fieldErrors.message ? "contact-message-error contact-message-hint" : "contact-message-hint"
            }
            className={cn(
              "mt-2 min-h-[10.5rem] w-full resize-y rounded-2xl border border-line bg-surface px-4 py-3.5 text-[0.9375rem] leading-[1.7] text-ink placeholder:text-faint transition-colors duration-200 hover:border-line-strong focus:border-ink",
              fieldErrors.message && inputError,
            )}
          />
          <p id="contact-message-hint" className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
            {copy.fields.message.hint}
          </p>
          <FieldError id="contact-message" message={fieldErrors.message} />
        </div>

        {/* Honeypot: hidden from people, tempting to bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="contact-faxNumber">Leave this field empty</label>
          <input
            id="contact-faxNumber"
            name="faxNumber"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.faxNumber}
            onChange={handleChange("faxNumber")}
          />
        </div>

        {status.kind === "error" ? (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-[1.25rem] border border-amber/35 bg-amber-soft p-4 text-[0.875rem] leading-relaxed text-ink/85 sm:p-5"
          >
            <CircleExclamationPoint
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-amber"
            />
            <div>
              <p className="font-semibold text-ink">{copy.error.title}</p>
              <p className="mt-1">{status.message}</p>
              {status.code === "not_configured" ? (
                <p className="mt-1.5 text-[0.8125rem] text-ink/70">
                  {copy.error.devNoteBefore}
                  <code className="font-mono text-[0.75rem]">{copy.error.devNoteCode}</code>
                  {copy.error.devNoteAfter}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-[0.8125rem] leading-relaxed text-muted">
            {copy.footer.privacy}
          </p>
          <Button
            type="submit"
            variant="accent"
            size="lg"
            icon={false}
            disabled={submitting}
            className="shrink-0"
          >
            {submitting ? (
              <LoaderCircle aria-hidden="true" className="size-[1.15em] animate-spin" />
            ) : (
              <Send aria-hidden="true" className="size-[1.05em]" />
            )}
            {submitting ? copy.footer.sending : copy.footer.submit}
          </Button>
        </div>

        <p aria-live="polite" className="sr-only">
          {submitting ? copy.footer.sendingSr : ""}
        </p>
      </form>
    </div>
  );
}
