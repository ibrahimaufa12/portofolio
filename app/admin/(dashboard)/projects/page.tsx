import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Plus } from "lucide-react";

import { AdminNotice, QueryNotice, SetupNotice } from "@/components/admin/AdminNotices";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { deleteProjectAction } from "@/lib/admin/actions";
import { adminDbReady, listAdminProjects } from "@/lib/admin/data";

export const instant = false;

export const metadata: Metadata = { title: "Work & Case Studies" };

type PageProps = {
  searchParams: Promise<{ saved?: string; deleted?: string; error?: string }>;
};

export default async function AdminProjectsPage({ searchParams }: PageProps) {
  const query = await searchParams;
  const result = await listAdminProjects();
  const rows = result.ok ? result.rows : [];

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-accent-strong">Content</p>
          <h1 className="display mt-2 text-[clamp(2.2rem,4.6vw,3.2rem)] leading-[1] text-ink">
            Work &amp; <em className="italic text-accent-strong">Case Studies.</em>
          </h1>
          <p className="mt-3 max-w-2xl text-[0.9375rem] leading-[1.7] text-muted">
            One shared project model powers both <code className="font-mono text-xs">/work</code> and{" "}
            <code className="font-mono text-xs">/case-studies</code> in English and Indonesian.
          </p>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full bg-ink px-5 text-[0.875rem] font-semibold text-paper transition-colors hover:bg-accent hover:text-charcoal sm:self-auto"
        >
          <Plus aria-hidden="true" className="size-4" />
          New project
        </Link>
      </div>

      <div className="mt-8">
        {!adminDbReady() ? <SetupNotice /> : null}
        <QueryNotice saved={query.saved} deleted={query.deleted} error={query.error} savedLabel="Project saved:" />
        {!result.ok && result.reason === "error" ? (
          <AdminNotice kind="error">
            Could not load projects: {result.message ?? "unknown database error"}. If the table is
            missing, run <code className="font-mono text-xs">supabase/migrations/0001_init.sql</code>.
          </AdminNotice>
        ) : null}
        {result.ok && rows.length === 0 ? (
          <AdminNotice kind="error">
            No projects have been added yet. Published projects appear on /work and /case-studies in
            English and Indonesian.
          </AdminNotice>
        ) : null}
      </div>

      <div className="mt-6 overflow-x-auto rounded-[1.75rem] border border-line bg-surface">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="px-5 py-4 font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] text-faint">Project</th>
              <th scope="col" className="px-5 py-4 font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] text-faint">Type</th>
              <th scope="col" className="px-5 py-4 font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] text-faint">Order</th>
              <th scope="col" className="px-5 py-4 font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] text-faint">Status</th>
              <th scope="col" className="px-5 py-4 text-right font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] text-faint">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-line last:border-b-0">
                <td className="px-5 py-4">
                  <Link href={`/admin/projects/${row.id}`} prefetch={false} className="text-[0.9375rem] font-semibold text-ink transition-colors hover:text-accent-strong">
                    {row.title_en}
                  </Link>
                  <span className="mt-0.5 block font-mono text-[0.6875rem] text-faint">/{row.slug}</span>
                </td>
                <td className="px-5 py-4 text-[0.8125rem] text-muted">
                  <span className="capitalize">{row.visual}</span>
                  {row.is_sample ? (
                    <span className="ml-2 rounded-full bg-mist px-2 py-0.5 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-muted">Sample</span>
                  ) : null}
                </td>
                <td className="px-5 py-4 font-mono text-[0.8125rem] text-muted">{row.sort_order}</td>
                <td className="px-5 py-4">
                  <span className={row.status === "published" ? "rounded-full bg-mint-soft px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-mint-deep" : "rounded-full bg-mist px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-muted"}>
                    {row.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-2">
                    {row.status === "published" ? (
                      <a
                        href={`/case-studies/${row.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${row.title_en} on the public site`}
                        title="View on public site"
                        className="inline-flex size-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-ink/25 hover:text-ink"
                      >
                        <ExternalLink aria-hidden="true" className="size-3.5" />
                      </a>
                    ) : null}
                    <Link
                      href={`/admin/projects/${row.id}`}
                      prefetch={false}
                      className="inline-flex h-9 items-center rounded-full border border-line px-4 text-[0.8125rem] font-semibold text-ink transition-colors hover:border-ink/25"
                    >
                      Edit
                    </Link>
                    <DeleteForm
                      action={deleteProjectAction}
                      id={row.id}
                      label={`Delete ${row.title_en}`}
                      confirmMessage={`Delete "${row.title_en}"? This also removes it from the public site.`}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {result.ok && rows.length === 0 ? (
          <p className="px-5 py-12 text-center text-[0.875rem] text-muted">No projects to show.</p>
        ) : null}
        {!result.ok ? (
          <p className="px-5 py-12 text-center text-[0.875rem] text-muted">
            {result.reason === "not_configured" ? "Connect Supabase to load projects." : "Projects could not be loaded."}
          </p>
        ) : null}
      </div>
    </div>
  );
}
