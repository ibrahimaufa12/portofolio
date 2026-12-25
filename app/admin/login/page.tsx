import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { LoginForm } from "@/components/admin/LoginForm";
import { LogoMark } from "@/components/navigation/Logo";
import { isAdminAuthConfigured, isAdminAuthenticated } from "@/lib/admin/auth";

export const instant = false;

export const metadata: Metadata = {
  title: "Sign in",
};

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) redirect("/admin");

  const configured = isAdminAuthConfigured();

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-5 py-14">
      <div aria-hidden="true" className="bg-dotgrid-blue pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative w-full max-w-md rounded-[2rem] border border-line bg-surface p-7 shadow-[0_40px_90px_-60px_rgba(23,25,27,0.45)] sm:p-9">
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5">
            <LogoMark className="h-8 w-auto text-ink" />
            <span className="text-[1.125rem] font-extrabold leading-none tracking-[-0.045em] text-ink">
              IBRAF
            </span>
          </div>
          <span className="rounded-full border border-line bg-paper px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">
            Admin
          </span>
        </div>

        <h1 className="display mt-8 text-[clamp(2.2rem,5vw,3rem)] leading-[1] text-ink">
          Welcome <em className="italic text-accent-strong">back.</em>
        </h1>
        <p className="mt-3 text-[0.9375rem] leading-[1.7] text-muted">
          Sign in to manage case studies, work and blog posts.
        </p>

        <LoginForm configured={configured} />

        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Back to website
        </Link>
      </div>
    </main>
  );
}
