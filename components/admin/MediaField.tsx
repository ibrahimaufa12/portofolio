"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { ImageIcon, LoaderCircle, UploadCloud, X } from "lucide-react";

import { cn } from "@/lib/utils";

export function MediaField({
  name,
  label,
  defaultValue = "",
  error,
  hint,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  error?: string;
  hint?: string;
}) {
  const [value, setValue] = useState(defaultValue);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      let payload: { ok?: boolean; url?: string; message?: string } | null = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }
      if (!response.ok || !payload?.ok || !payload.url) {
        throw new Error(payload?.message ?? `Upload failed (${response.status}).`);
      }
      setValue(payload.url);
    } catch (caught) {
      setUploadError(caught instanceof Error ? caught.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div>
      <label htmlFor={`field-${name}`} className="text-[0.8125rem] font-semibold tracking-[-0.01em] text-ink">
        {label}
      </label>
      <div className={cn("mt-2 flex items-start gap-3", value ? "flex-col sm:flex-row" : "")}>
        {value ? (
          <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl border border-line bg-mist sm:w-36">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="" className="size-full object-cover" />
            <button
              type="button"
              onClick={() => setValue("")}
              aria-label={`Remove ${label}`}
              className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-ink/80 text-paper transition-colors hover:bg-ink"
            >
              <X aria-hidden="true" className="size-3" />
            </button>
          </div>
        ) : (
          <div className="hidden h-24 w-36 shrink-0 place-items-center rounded-xl border border-dashed border-line bg-paper text-faint sm:grid">
            <ImageIcon aria-hidden="true" className="size-5" />
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-2">
          <input
            id={`field-${name}`}
            name={name}
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="/images/... or upload an image"
            className={cn(
              "h-11 w-full rounded-xl border bg-surface px-3.5 text-[0.875rem] text-ink placeholder:text-faint transition-colors focus:border-ink",
              error || uploadError ? "border-amber" : "border-line",
            )}
          />
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileRef}
              id={`file-${name}`}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
              onChange={handleFile}
              className="sr-only"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-[0.75rem] font-semibold text-ink transition-colors hover:border-ink/25 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {uploading ? (
                <LoaderCircle aria-hidden="true" className="size-3.5 animate-spin" />
              ) : (
                <UploadCloud aria-hidden="true" className="size-3.5" />
              )}
              {uploading ? "Uploading…" : "Upload image"}
            </button>
            <span className="text-[0.6875rem] text-faint">JPG, PNG, WebP, AVIF or GIF · max 8 MB</span>
          </div>
        </div>
      </div>
      {uploadError ? <p className="mt-2 text-[0.75rem] font-medium leading-snug text-amber">{uploadError}</p> : null}
      {error ? <p className="mt-2 text-[0.75rem] font-medium leading-snug text-amber">{error}</p> : null}
      {hint && !error ? <p className="mt-1.5 text-[0.75rem] leading-relaxed text-faint">{hint}</p> : null}
    </div>
  );
}
