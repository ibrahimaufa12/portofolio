import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";

import { AdminNav } from "@/components/admin/AdminNav";
import { LogoMark } from "@/components/navigation/Logo";
import { logoutAction } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";

export const instant = false;

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4 sm:px-8">
          <Link href="/admin" className="inline-flex items-center gap-2.5">
            <LogoMark className="h-7 w-auto text-ink" />
            <span className="text-[1.0625rem] font-extrabold leading-none tracking-[-0.045em] text-ink">
              IBRAF
            </span>
            <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted">
              Admin
            </span>
          </Link>

          <div className="order-last w-full lg:order-none lg:w-auto">
            <AdminNav />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-[0.8125rem] font-semibold text-muted transition-colors hover:border-ink/20 hover:text-ink"
            >
              <ExternalLink aria-hidden="true" className="size-3.5" />
              <span className="hidden sm:inline">View site</span>
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-[0.8125rem] font-semibold text-muted transition-colors hover:border-amber/40 hover:text-amber"
              >
                <LogOut aria-hidden="true" className="size-3.5" />
                <span className="hidden sm:inline">Log out</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">{children}</main>
    </div>
  );
}
