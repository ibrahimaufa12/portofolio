import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { AdminNotice } from "@/components/admin/AdminNotices";
import { PostForm } from "@/components/admin/PostForm";
import { adminDbReady } from "@/lib/admin/data";

export const instant = false;

export const metadata: Metadata = { title: "New article" };

export default function NewPostPage() {
  return (
    <div>
      <Link
        href="/admin/blog"
        className="inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft aria-hidden="true" className="size-3.5" />
        Blog
      </Link>
      <h1 className="display mt-5 text-[clamp(2.2rem,4.6vw,3.2rem)] leading-[1] text-ink">
        New <em className="italic text-accent-strong">article.</em>
      </h1>
      <p className="mt-3 max-w-2xl text-[0.9375rem] leading-[1.7] text-muted">
        Write once in English and optionally add an Indonesian translation.
      </p>

      {!adminDbReady() ? (
        <div className="mt-6">
          <AdminNotice kind="error">
            Connect Supabase before creating articles. The form stays disabled until the database is
            configured.
          </AdminNotice>
        </div>
      ) : null}

      <PostForm />
    </div>
  );
}
