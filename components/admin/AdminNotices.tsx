export type NoticeKind = "success" | "error";

export function AdminNotice({ kind = "success", children }: { kind?: NoticeKind; children: React.ReactNode }) {
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className={
        kind === "error"
          ? "mb-6 rounded-2xl border border-amber/35 bg-amber-soft px-4 py-3 text-[0.875rem] leading-relaxed text-ink/85"
          : "mb-6 rounded-2xl border border-accent-strong/25 bg-mint-soft px-4 py-3 text-[0.875rem] leading-relaxed text-ink/85"
      }
    >
      {children}
    </div>
  );
}

export function SetupNotice() {
  return (
    <AdminNotice kind="error">
      <strong className="font-semibold">Supabase admin is not connected.</strong> Add{" "}
      <code className="font-mono text-xs">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
      <code className="font-mono text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> and{" "}
      <code className="font-mono text-xs">SUPABASE_SERVICE_ROLE_KEY</code> to{" "}
      <code className="font-mono text-xs">.env.local</code>, then run{" "}
      <code className="font-mono text-xs">supabase/migrations/0001_init.sql</code> in the Supabase SQL editor.
    </AdminNotice>
  );
}

const ERROR_MESSAGES: Record<string, string> = {
  invalid: "The request was invalid. Try again from the list.",
  config: "Supabase is not configured. Check the environment variables.",
  delete: "The entry could not be deleted. Check the Supabase logs and try again.",
};

export function QueryNotice({
  saved,
  deleted,
  error,
  savedLabel = "Saved",
}: {
  saved?: string;
  deleted?: string;
  error?: string;
  savedLabel?: string;
}) {
  if (error) return <AdminNotice kind="error">{ERROR_MESSAGES[error] ?? "Something went wrong. Please try again."}</AdminNotice>;
  if (deleted) return <AdminNotice>Entry deleted and public pages refreshed.</AdminNotice>;
  if (saved) {
    return (
      <AdminNotice>
        {savedLabel} <strong className="font-semibold">{saved}</strong>. Public pages were refreshed.
      </AdminNotice>
    );
  }
  return null;
}
