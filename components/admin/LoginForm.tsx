"use client";

import { useActionState } from "react";
import { Lock, LogIn } from "lucide-react";

import { loginAction } from "@/lib/admin/actions";
import { initialAdminActionState } from "@/lib/admin/action-state";

export function LoginForm({ configured }: { configured: boolean }) {
  const [state, formAction, pending] = useActionState(loginAction, initialAdminActionState);

  return (
    <form action={formAction} className="mt-7 space-y-4">
      {!configured ? (
        <div className="rounded-2xl border border-amber/35 bg-amber-soft px-4 py-3 text-[0.8125rem] leading-relaxed text-ink/85">
          Admin login is not configured yet. Add <code className="font-mono text-xs">ADMIN_PASSWORD</code>{" "}
          and <code className="font-mono text-xs">ADMIN_SESSION_SECRET</code> to{" "}
          <code className="font-mono text-xs">.env.local</code>, then restart the server.
        </div>
      ) : null}

      <div>
        <label
          htmlFor="admin-password"
          className="text-[0.875rem] font-semibold tracking-[-0.01em] text-ink"
        >
          Password
        </label>
        <div className="relative mt-2">
          <Lock
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-faint"
          />
          <input
            id="admin-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            autoFocus
            placeholder="Enter the admin password"
            aria-invalid={state.status === "error" ? true : undefined}
            className="h-[3.25rem] w-full rounded-2xl border border-line bg-surface pl-11 pr-4 text-[0.9375rem] text-ink placeholder:text-faint transition-colors duration-200 hover:border-line-strong focus:border-ink"
          />
        </div>
      </div>

      {state.status === "error" && state.message ? (
        <p
          role="alert"
          className="rounded-2xl border border-amber/35 bg-amber-soft px-4 py-3 text-[0.8125rem] leading-relaxed text-ink/85"
        >
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending || !configured}
        className="inline-flex h-[3.25rem] w-full items-center justify-center gap-2.5 rounded-full bg-ink px-6 text-[0.9375rem] font-semibold text-paper transition-colors duration-300 hover:bg-accent hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? (
          <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : (
          <LogIn aria-hidden="true" className="size-4" />
        )}
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
