"use client";

import type { ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes, InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const fieldBase =
  "w-full rounded-xl border bg-surface px-3.5 text-[0.875rem] text-ink placeholder:text-faint transition-colors duration-200 hover:border-line-strong focus:border-ink disabled:cursor-not-allowed disabled:opacity-60";
const fieldError = "border-amber";

export function FormField({
  label,
  name,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  name: string;
  hint?: ReactNode;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={`field-${name}`} className="text-[0.8125rem] font-semibold tracking-[-0.01em] text-ink">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`error-${name}`} className="mt-2 text-[0.75rem] font-medium leading-snug text-amber">
          {error}
        </p>
      ) : null}
      {hint && !error ? <p className="mt-1.5 text-[0.75rem] leading-relaxed text-faint">{hint}</p> : null}
    </div>
  );
}

export function TextInput({
  name,
  label,
  defaultValue = "",
  error,
  hint,
  className,
  ...rest
}: {
  name: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  className?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "id" | "defaultValue" | "className"> & {
    defaultValue?: string;
  }) {
  return (
    <FormField label={label} name={name} error={error} hint={hint} className={className}>
      <input
        id={`field-${name}`}
        name={name}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `error-${name}` : undefined}
        className={cn(fieldBase, "h-11", error ? fieldError : "border-line")}
        {...rest}
      />
    </FormField>
  );
}

export function TextArea({
  name,
  label,
  defaultValue = "",
  error,
  hint,
  rows = 4,
  className,
  ...rest
}: {
  name: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  rows?: number;
  className?: string;
} & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "name" | "id" | "defaultValue" | "className" | "rows"> & {
    defaultValue?: string;
  }) {
  return (
    <FormField label={label} name={name} error={error} hint={hint} className={className}>
      <textarea
        id={`field-${name}`}
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `error-${name}` : undefined}
        className={cn(fieldBase, "min-h-[6.5rem] resize-y py-3 leading-[1.65]", error ? fieldError : "border-line")}
        {...rest}
      />
    </FormField>
  );
}

export function SelectInput({
  name,
  label,
  error,
  hint,
  className,
  children,
  ...rest
}: {
  name: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, "name" | "id" | "className" | "children">) {
  return (
    <FormField label={label} name={name} error={error} hint={hint} className={className}>
      <select
        id={`field-${name}`}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `error-${name}` : undefined}
        className={cn(fieldBase, "h-11", error ? fieldError : "border-line")}
        {...rest}
      >
        {children}
      </select>
    </FormField>
  );
}

export function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[1.75rem] border border-line bg-surface p-6 sm:p-8">
      <div className="border-b border-line pb-5">
        <h2 className="text-[1.125rem] font-bold tracking-[-0.025em] text-ink">{title}</h2>
        {description ? <p className="mt-1.5 max-w-2xl text-[0.8125rem] leading-relaxed text-muted">{description}</p> : null}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function FormActions({
  busy,
  cancelHref,
  submitLabel = "Save",
  publicHref,
}: {
  busy: boolean;
  cancelHref: string;
  submitLabel?: string;
  publicHref?: string | null;
}) {
  return (
    <div className="sticky bottom-4 z-20 mt-6 flex flex-wrap items-center gap-3 rounded-[1.5rem] border border-line bg-surface/95 p-4 shadow-[0_24px_60px_-40px_rgba(23,25,27,0.5)] backdrop-blur-xl">
      <button
        type="submit"
        disabled={busy}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[0.875rem] font-semibold text-paper transition-colors hover:bg-accent hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> : null}
        {busy ? "Saving…" : submitLabel}
      </button>
      <a
        href={cancelHref}
        className="inline-flex h-11 items-center rounded-full border border-line px-5 text-[0.875rem] font-semibold text-muted transition-colors hover:border-ink/25 hover:text-ink"
      >
        Cancel
      </a>
      {publicHref ? (
        <a
          href={publicHref}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto text-[0.8125rem] font-semibold text-muted underline-offset-4 hover:text-ink hover:underline"
        >
          View on public site ↗
        </a>
      ) : null}
    </div>
  );
}
