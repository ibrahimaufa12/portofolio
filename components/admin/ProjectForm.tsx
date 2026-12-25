"use client";

import { useActionState, useTransition, type FormEvent } from "react";

import type { AdminProjectRow } from "@/lib/content";
import { initialAdminActionState } from "@/lib/admin/action-state";
import { saveProjectAction } from "@/lib/admin/actions";
import {
  formatInlineList,
  formatLineList,
  PROJECT_VISUALS,
} from "@/lib/admin/schemas";
import { FormActions, FormSection, SelectInput, TextArea, TextInput } from "@/components/admin/FormField";
import { MediaField } from "@/components/admin/MediaField";

type ContentFieldConfig = {
  base: string;
  label: string;
  kind: "input" | "textarea" | "lines";
  rows?: number;
  half?: boolean;
  required?: boolean;
  hint?: string;
};

const CONTENT_FIELDS: ContentFieldConfig[] = [
  { base: "title", label: "Title", kind: "input", half: true, required: true },
  { base: "category", label: "Category", kind: "input", half: true, required: true },
  { base: "summary", label: "Summary", kind: "textarea", rows: 3, required: true },
  { base: "description", label: "Description", kind: "textarea", rows: 3 },
  { base: "duration", label: "Duration", kind: "input", half: true },
  { base: "project_type", label: "Project type", kind: "input", half: true },
  { base: "industry", label: "Industry", kind: "input", half: true },
  { base: "role", label: "Role", kind: "input", half: true },
  { base: "overview", label: "Overview", kind: "textarea", rows: 4 },
  { base: "problem", label: "Problem", kind: "textarea", rows: 4 },
  { base: "goals", label: "Goals", kind: "lines", rows: 4, hint: "One goal per line." },
  { base: "strategy", label: "Strategy", kind: "textarea", rows: 4 },
  { base: "design_direction", label: "Design direction", kind: "textarea", rows: 4 },
  { base: "development", label: "Development", kind: "textarea", rows: 4 },
  { base: "solution", label: "Solution", kind: "textarea", rows: 4 },
  { base: "deliverables", label: "Deliverables", kind: "lines", rows: 4, hint: "One deliverable per line." },
  { base: "results", label: "Results quote", kind: "textarea", rows: 2, hint: "Optional. Leave blank to hide the results section." },
];

function valuesFromRow(row?: AdminProjectRow | null): Record<string, string> {
  return {
    slug: row?.slug ?? "",
    status: row?.status ?? "draft",
    sort_order: String(row?.sort_order ?? 0),
    demo_brand: row?.demo_brand ?? "",
    year: row?.year ?? String(new Date().getFullYear()),
    visual: row?.visual ?? "business",
    live_url: row?.live_url ?? "",
    cover: row?.cover ?? "",
    desktop_image: row?.desktop_image ?? "",
    mobile_image: row?.mobile_image ?? "",
    technologies: formatInlineList(row?.technologies),

    title_en: row?.title_en ?? "",
    title_id: row?.title_id ?? "",
    category_en: row?.category_en ?? "",
    category_id: row?.category_id ?? "",
    summary_en: row?.summary_en ?? "",
    summary_id: row?.summary_id ?? "",
    description_en: row?.description_en ?? "",
    description_id: row?.description_id ?? "",
    duration_en: row?.duration_en ?? "",
    duration_id: row?.duration_id ?? "",
    project_type_en: row?.project_type_en ?? "",
    project_type_id: row?.project_type_id ?? "",
    industry_en: row?.industry_en ?? "",
    industry_id: row?.industry_id ?? "",
    role_en: row?.role_en ?? "",
    role_id: row?.role_id ?? "",
    overview_en: row?.overview_en ?? "",
    overview_id: row?.overview_id ?? "",
    problem_en: row?.problem_en ?? "",
    problem_id: row?.problem_id ?? "",
    goals_en: formatLineList(row?.goals_en),
    goals_id: formatLineList(row?.goals_id),
    strategy_en: row?.strategy_en ?? "",
    strategy_id: row?.strategy_id ?? "",
    design_direction_en: row?.design_direction_en ?? "",
    design_direction_id: row?.design_direction_id ?? "",
    development_en: row?.development_en ?? "",
    development_id: row?.development_id ?? "",
    solution_en: row?.solution_en ?? "",
    solution_id: row?.solution_id ?? "",
    deliverables_en: formatLineList(row?.deliverables_en),
    deliverables_id: formatLineList(row?.deliverables_id),
    results_en: row?.results_en ?? "",
    results_id: row?.results_id ?? "",
  };
}

function ContentFields({
  locale,
  values,
  errors,
}: {
  locale: "en" | "id";
  values: Record<string, string>;
  errors: Record<string, string>;
}) {
  const suffix = `_${locale}`;
  const languageName = locale === "en" ? "English" : "Indonesian";
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {CONTENT_FIELDS.map((field) => {
        const name = `${field.base}${suffix}`;
        const label = `${field.label} (${languageName})${field.required ? " *" : ""}`;
        const className = field.half ? "" : "sm:col-span-2";
        const hint =
          field.hint ??
          (locale === "id" && field.required
            ? "Required for Indonesian pages. If the other Indonesian fields are left blank, Indonesian pages fall back to English."
            : locale === "id" && !field.required
              ? "Leave blank to fall back to the English text."
              : undefined);
        if (field.kind === "textarea" || field.kind === "lines") {
          return (
            <TextArea
              key={name}
              name={name}
              label={label}
              defaultValue={values[name] ?? ""}
              error={errors[name]}
              hint={hint}
              rows={field.rows ?? 4}
              className={className}
            />
          );
        }
        return (
          <TextInput
            key={name}
            name={name}
            label={label}
            defaultValue={values[name] ?? ""}
            error={errors[name]}
            hint={hint}
            className={className}
          />
        );
      })}
    </div>
  );
}

export function ProjectForm({ row }: { row?: AdminProjectRow | null }) {
  const values = valuesFromRow(row);
  const [state, formAction, pending] = useActionState(saveProjectAction, initialAdminActionState);
  const [isTransitioning, startTransition] = useTransition();
  const busy = pending || isTransitioning;
  const errors = state.fieldErrors ?? {};
  const isEditing = Boolean(row?.id);
  const publicHref =
    row?.status === "published" && row.slug ? `/case-studies/${row.slug}` : null;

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
        description="Draft entries stay hidden from the public site. Published entries appear on /work and /case-studies in both languages."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <TextInput
            name="slug"
            label="Slug *"
            defaultValue={values.slug}
            error={errors.slug}
            hint="Lowercase URL segment, e.g. online-store. Changing it changes the public URL."
            placeholder="online-store"
            required
          />
          <SelectInput name="status" label="Status" defaultValue={values.status} error={errors.status}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </SelectInput>
          <TextInput
            name="year"
            label="Year *"
            defaultValue={values.year}
            error={errors.year}
            placeholder="2026"
            required
          />
          <SelectInput name="visual" label="Visual style" defaultValue={values.visual} error={errors.visual}>
            {PROJECT_VISUALS.map((visual) => (
              <option key={visual} value={visual}>
                {visual.charAt(0).toUpperCase() + visual.slice(1)}
              </option>
            ))}
          </SelectInput>
          <TextInput
            name="sort_order"
            label="Sort order"
            type="number"
            min={0}
            max={9999}
            defaultValue={values.sort_order}
            error={errors.sort_order}
            hint="Lower numbers appear first in Work and Case Studies."
          />
        </div>

        <div className="mt-6 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-paper px-4 py-3.5">
            <input
              type="checkbox"
              name="is_sample"
              defaultChecked={row?.is_sample ?? false}
              className="mt-0.5 size-4 accent-[var(--c-accent-strong)]"
            />
            <span>
              <span className="block text-[0.8125rem] font-semibold text-ink">Sample / demo project</span>
              <span className="mt-1 block text-[0.75rem] leading-relaxed text-muted">
                Shows the “Sample” notice and asks visitors not to treat it as a live client result.
              </span>
            </span>
          </label>
          <TextInput
            name="demo_brand"
            label="Demo brand (optional)"
            defaultValue={values.demo_brand}
            error={errors.demo_brand}
            hint="Displayed in the sample disclosure when this is a concept brand."
            placeholder="e.g. Northwind Supply"
          />
          <TextInput
            name="live_url"
            label="Live URL (optional)"
            type="url"
            defaultValue={values.live_url}
            error={errors.live_url}
            hint="Leave blank to show “not linked” instead of a visit button."
            placeholder="https://example.com"
          />
          <TextInput
            name="technologies"
            label="Technologies"
            defaultValue={values.technologies}
            error={errors.technologies}
            hint="Comma-separated, e.g. Next.js, TypeScript, Tailwind CSS, Supabase."
            placeholder="Next.js, TypeScript, Tailwind CSS"
          />
        </div>
      </FormSection>

      <FormSection
        title="Media"
        description="Upload images to Supabase Storage or enter a local /images path. Uploads are stored in the public portfolio-media bucket."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          <MediaField
            name="cover"
            label="Cover image *"
            defaultValue={values.cover}
            error={errors.cover}
            hint="Used on cards, the work gallery and case study hero."
          />
          <MediaField
            name="desktop_image"
            label="Desktop screenshot (optional)"
            defaultValue={values.desktop_image}
            error={errors.desktop_image}
            hint="Shown inside the browser frame in the screenshots section."
          />
          <MediaField
            name="mobile_image"
            label="Mobile screenshot (optional)"
            defaultValue={values.mobile_image}
            error={errors.mobile_image}
            hint="Shown inside the phone frame next to the desktop screenshot."
          />
        </div>
      </FormSection>

      <FormSection
        title="English content"
        description="Primary content shown at /work and /case-studies. Fields marked * are required."
      >
        <ContentFields locale="en" values={values} errors={errors} />
      </FormSection>

      <FormSection
        title="Indonesian content (Bahasa Indonesia)"
        description="Shown at /id/work and /id/case-studies. Blank Indonesian fields fall back to the English text."
      >
        <ContentFields locale="id" values={values} errors={errors} />
      </FormSection>

      <FormActions
        busy={busy}
        cancelHref="/admin/projects"
        submitLabel={isEditing ? "Save changes" : "Create project"}
        publicHref={publicHref}
      />
    </form>
  );
}
