"use client";

import { useActionState, useTransition, type FormEvent } from "react";

import type { AdminPostRow } from "@/lib/content";
import { initialAdminActionState } from "@/lib/admin/action-state";
import { savePostAction } from "@/lib/admin/actions";
import { formatInlineList } from "@/lib/admin/schemas";
import { FormActions, FormSection, SelectInput, TextArea, TextInput } from "@/components/admin/FormField";
import { MediaField } from "@/components/admin/MediaField";

function dateInputValue(value: string | null | undefined): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

export function PostForm({ row }: { row?: AdminPostRow | null }) {
  const values = {
    slug: row?.slug ?? "",
    status: row?.status ?? "draft",
    published_at: dateInputValue(row?.published_at),
    cover: row?.cover ?? "",
    tags: formatInlineList(row?.tags),
    title_en: row?.title_en ?? "",
    title_id: row?.title_id ?? "",
    excerpt_en: row?.excerpt_en ?? "",
    excerpt_id: row?.excerpt_id ?? "",
    body_en: row?.body_en ?? "",
    body_id: row?.body_id ?? "",
  };
  const [state, formAction, pending] = useActionState(savePostAction, initialAdminActionState);
  const [isTransitioning, startTransition] = useTransition();
  const busy = pending || isTransitioning;
  const errors = state.fieldErrors ?? {};
  const isEditing = Boolean(row?.id);
  const publicHref = row?.status === "published" && row.slug ? `/blog/${row.slug}` : null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => formAction(data));
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
      <input type="hidden" name="id" value={row?.id ?? ""} />

      {state.status === "error" && state.message ? (
        <div
          role="alert"
          className="rounded-2xl border border-amber/35 bg-amber-soft px-4 py-3.5 text-[0.875rem] leading-relaxed text-ink/85"
        >
          <strong className="font-semibold text-ink">Could not save.</strong> {state.message}
        </div>
      ) : null}

      <FormSection
        title="Publishing"
        description="Drafts stay hidden from the public blog. Published articles are listed by publish date, newest first."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <TextInput
            name="slug"
            label="Slug *"
            defaultValue={values.slug}
            error={errors.slug}
            hint="Lowercase URL segment, e.g. choosing-the-right-pages."
            placeholder="choosing-the-right-pages"
            required
          />
          <SelectInput name="status" label="Status" defaultValue={values.status} error={errors.status}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </SelectInput>
          <TextInput
            name="published_at"
            label="Publish date"
            type="date"
            defaultValue={values.published_at}
            error={errors.published_at}
            hint="Leave blank when publishing to use the current date."
          />
          <TextInput
            name="tags"
            label="Tags"
            defaultValue={values.tags}
            error={errors.tags}
            hint="Comma-separated, e.g. Web Design, Strategy."
            placeholder="Web Design, Strategy"
          />
        </div>
        <div className="mt-6 border-t border-line pt-6">
          <MediaField
            name="cover"
            label="Cover image (optional)"
            defaultValue={values.cover}
            error={errors.cover}
            hint="Shown on blog cards and at the top of the article. Recommended 16:9."
          />
        </div>
      </FormSection>

      <FormSection title="English content" description="Primary article shown on /blog. Title and body are required.">
        <div className="space-y-5">
          <TextInput
            name="title_en"
            label="Title (English) *"
            defaultValue={values.title_en}
            error={errors.title_en}
            required
          />
          <TextArea
            name="excerpt_en"
            label="Excerpt (English)"
            defaultValue={values.excerpt_en}
            error={errors.excerpt_en}
            rows={3}
            hint="Short summary shown on cards and below the title. Also used as the meta description."
          />
          <TextArea
            name="body_en"
            label="Body (English) *"
            defaultValue={values.body_en}
            error={errors.body_en}
            rows={16}
            required
            hint={
              <>
                Simple formatting: <code className="font-mono text-[0.6875rem]"># Heading</code>,{" "}
                <code className="font-mono text-[0.6875rem]">## Subheading</code>,{" "}
                <code className="font-mono text-[0.6875rem]">- list item</code>,{" "}
                <code className="font-mono text-[0.6875rem]">**bold**</code>. Separate blocks with a blank line.
              </>
            }
          />
        </div>
      </FormSection>

      <FormSection
        title="Indonesian content (Bahasa Indonesia)"
        description="Shown on /id/blog. Blank fields fall back to the English article."
      >
        <div className="space-y-5">
          <TextInput
            name="title_id"
            label="Title (Indonesian)"
            defaultValue={values.title_id}
            error={errors.title_id}
          />
          <TextArea
            name="excerpt_id"
            label="Excerpt (Indonesian)"
            defaultValue={values.excerpt_id}
            error={errors.excerpt_id}
            rows={3}
          />
          <TextArea
            name="body_id"
            label="Body (Indonesian)"
            defaultValue={values.body_id}
            error={errors.body_id}
            rows={16}
            hint="Leave blank to fall back to the English body. If only some fields are translated, each blank field falls back independently."
          />
        </div>
      </FormSection>

      <FormActions
        busy={busy}
        cancelHref="/admin/blog"
        submitLabel={isEditing ? "Save changes" : "Create article"}
        publicHref={publicHref}
      />
    </form>
  );
}
