import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { AdminNotice } from "@/components/admin/AdminNotices";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { adminDbReady, getAdminProject, isUuid } from "@/lib/admin/data";

export const instant = false;

export const metadata: Metadata = { title: "Edit project" };

type PageProps = { params: Promise<{ id: string }> };

export default async function EditProjectPage({ params }: PageProps) {
  const { id } = await params;
  if (!isUuid(id)) notFound();
  if (!adminDbReady()) {
    return (
      <div>
        <Link href="/admin/projects" className="inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-muted hover:text-ink">
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Work &amp; Case Studies
        </Link>
        <div className="mt-6"><AdminNotice kind="error">Supabase admin is not configured yet.</AdminNotice></div>
      </div>
    );
  }

  const row = await getAdminProject(id);
  if (!row) notFound();

  return (
    <div>
      <Link
        href="/admin/projects"
        className="inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft aria-hidden="true" className="size-3.5" />
        Work &amp; Case Studies
      </Link>
      <h1 className="display mt-5 text-[clamp(2.2rem,4.6vw,3.2rem)] leading-[1] text-ink">
        Edit <em className="italic text-accent-strong">project.</em>
      </h1>
      <p className="mt-3 max-w-2xl text-[0.9375rem] leading-[1.7] text-muted">
        Updating this entry refreshes /work, /case-studies and its case study page in both languages.
      </p>
      <ProjectForm row={row} />
    </div>
  );
}
