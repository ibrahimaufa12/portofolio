import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText, FolderKanban, Globe, Plus, TriangleAlert } from "lucide-react";

import { AdminNotice, SetupNotice } from "@/components/admin/AdminNotices";
import { adminDbReady, listAdminPosts, listAdminProjects } from "@/lib/admin/data";
import { isAdminAuthConfigured } from "@/lib/admin/auth";
import { isContentDbAdminReady } from "@/lib/content";

export const instant = false;

export const metadata: Metadata = { title: "Overview" };

function formatDate(value: string | null | undefined): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

export default async function AdminOverviewPage() {
  const [projects, posts] = await Promise.all([listAdminProjects(), listAdminPosts()]);
  const ready = adminDbReady();
  const projectRows = projects.ok ? projects.rows : [];
  const postRows = posts.ok ? posts.rows : [];
  const publishedProjects = projectRows.filter((row) => row.status === "published").length;
  const draftProjects = projectRows.length - publishedProjects;
  const publishedPosts = postRows.filter((row) => row.status === "published").length;
  const draftPosts = postRows.length - publishedPosts;

  const stats = [
    {
      label: "Work & Case Studies",
      value: projectRows.length,
      detail: `${publishedProjects} published · ${draftProjects} draft`,
      href: "/admin/projects",
      icon: FolderKanban,
    },
    {
      label: "Blog posts",
      value: postRows.length,
      detail: `${publishedPosts} published · ${draftPosts} draft`,
      href: "/admin/blog",
      icon: FileText,
    },
    {
      label: "Public site",
      value: "EN + ID",
      detail: "English at /, Indonesian at /id",
      href: "/",
      icon: Globe,
      external: true,
    },
  ];

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-accent-strong">Dashboard</p>
          <h1 className="display mt-2 text-[clamp(2.4rem,5vw,3.6rem)] leading-[1] text-ink">
            Content <em className="italic text-accent-strong">overview.</em>
          </h1>
          <p className="mt-3 max-w-xl text-[0.9875rem] leading-[1.7] text-muted">
            Work and Case Studies share one project model. Blog posts are published in English and
            Indonesian.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/admin/projects/new"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.875rem] font-semibold text-paper transition-colors hover:bg-accent hover:text-charcoal"
          >
            <Plus aria-hidden="true" className="size-4" />
            New project
          </Link>
          <Link
            href="/admin/blog/new"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-[0.875rem] font-semibold text-ink transition-colors hover:border-ink/25"
          >
            <Plus aria-hidden="true" className="size-4" />
            New article
          </Link>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {!ready ? <SetupNotice /> : null}
        {!isAdminAuthConfigured() ? (
          <AdminNotice kind="error">Admin auth is not fully configured.</AdminNotice>
        ) : null}
        {!isContentDbAdminReady() && ready ? (
          <AdminNotice kind="error">Content database configuration is incomplete.</AdminNotice>
        ) : null}
        {projects.ok && projects.rows.length === 0 ? (
          <AdminNotice kind="error">
            <span className="inline-flex items-start gap-2">
              <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber" />
              <span>
                The <code className="font-mono text-xs">projects</code> table is empty. Published
                projects appear on <code className="font-mono text-xs">/work</code> and{" "}
                <code className="font-mono text-xs">/case-studies</code> in English and Indonesian.
                Create your first project to fill those pages.
              </span>
            </span>
          </AdminNotice>
        ) : null}
        {projects.ok && projects.rows.length > 0 && publishedProjects === 0 ? (
          <AdminNotice kind="error">No projects are published yet. /work and /case-studies stay empty until you publish one.</AdminNotice>
        ) : null}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const content = (
            <>
              <span className="grid size-10 place-items-center rounded-xl bg-mist text-ink">
                <Icon aria-hidden="true" className="size-[1.1rem]" strokeWidth={1.75} />
              </span>
              <p className="eyebrow mt-5 text-faint">{stat.label}</p>
              <p className="mt-2 font-serif text-[2.5rem] leading-none tracking-[-0.02em] text-ink">
                {stat.value}
              </p>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">{stat.detail}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-ink">
                Open <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </span>
            </>
          );
          return stat.external ? (
            <a
              key={stat.label}
              href={stat.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[1.75rem] border border-line bg-surface p-6 transition-colors duration-300 hover:border-ink/20"
            >
              {content}
            </a>
          ) : (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-[1.75rem] border border-line bg-surface p-6 transition-colors duration-300 hover:border-ink/20"
            >
              {content}
            </Link>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="rounded-[1.75rem] border border-line bg-surface p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[1.05rem] font-bold tracking-[-0.02em] text-ink">Recent projects</h2>
            <Link href="/admin/projects" className="u-line text-[0.8125rem] font-semibold text-muted hover:text-ink">
              View all
            </Link>
          </div>
          {!projects.ok ? (
            <p className="mt-4 text-[0.875rem] leading-relaxed text-muted">
              {projects.reason === "not_configured"
                ? "Connect Supabase to manage projects."
                : `Could not load projects: ${projects.message ?? "unknown error"}`}
            </p>
          ) : projectRows.length === 0 ? (
            <p className="mt-4 text-[0.875rem] leading-relaxed text-muted">No projects yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {projectRows.slice(0, 5).map((row) => (
                <li key={row.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="min-w-0 flex-1">
                    <Link href={`/admin/projects/${row.id}`} className="block truncate text-[0.9375rem] font-semibold text-ink hover:text-accent-strong">
                      {row.title_en}
                    </Link>
                    <span className="mt-0.5 block truncate font-mono text-[0.6875rem] text-faint">/{row.slug}</span>
                  </span>
                  <span
                    className={
                      row.status === "published"
                        ? "rounded-full bg-mint-soft px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-mint-deep"
                        : "rounded-full bg-mist px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-muted"
                    }
                  >
                    {row.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-[1.75rem] border border-line bg-surface p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[1.05rem] font-bold tracking-[-0.02em] text-ink">Recent articles</h2>
            <Link href="/admin/blog" className="u-line text-[0.8125rem] font-semibold text-muted hover:text-ink">
              View all
            </Link>
          </div>
          {!posts.ok ? (
            <p className="mt-4 text-[0.875rem] leading-relaxed text-muted">
              {posts.reason === "not_configured"
                ? "Connect Supabase to manage blog posts."
                : `Could not load posts: ${posts.message ?? "unknown error"}`}
            </p>
          ) : postRows.length === 0 ? (
            <p className="mt-4 text-[0.875rem] leading-relaxed text-muted">
              No posts in Supabase yet. Published articles appear on /blog and /id/blog.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {postRows.slice(0, 5).map((row) => (
                <li key={row.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="min-w-0 flex-1">
                    <Link href={`/admin/blog/${row.id}`} className="block truncate text-[0.9375rem] font-semibold text-ink hover:text-accent-strong">
                      {row.title_en}
                    </Link>
                    <span className="mt-0.5 block text-[0.75rem] text-faint">{formatDate(row.published_at ?? row.created_at)}</span>
                  </span>
                  <span
                    className={
                      row.status === "published"
                        ? "rounded-full bg-mint-soft px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-mint-deep"
                        : "rounded-full bg-mist px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-muted"
                    }
                  >
                    {row.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
