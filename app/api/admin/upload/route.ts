import { NextResponse } from "next/server";

import { isAdminAuthenticated } from "@/lib/admin/auth";
import { getSupabaseAdminClient, MEDIA_BUCKET } from "@/lib/supabase";

const MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

function fail(message: string, status: number) {
  return NextResponse.json({ ok: false, message }, { status });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return fail("You need to sign in again before uploading.", 401);
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return fail(
      "Supabase Storage is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
      503,
    );
  }

  let file: File | null = null;
  try {
    const formData = await request.formData();
    const candidate = formData.get("file");
    if (candidate instanceof File) file = candidate;
  } catch {
    return fail("The upload could not be read.", 400);
  }
  if (!file) return fail("Choose an image file first.", 400);
  if (file.size === 0) return fail("The selected file is empty.", 400);
  if (file.size > MAX_BYTES) return fail("Image is too large. Maximum size is 8 MB.", 413);

  const extension = ALLOWED_TYPES[file.type];
  if (!extension) {
    return fail("Use a JPG, PNG, WebP, AVIF or GIF image.", 415);
  }

  const now = new Date();
  const folder = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const objectPath = `uploads/${folder}/${crypto.randomUUID()}.${extension}`;
  const bytes = Buffer.from(await file.arrayBuffer());

  const { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(objectPath, bytes, { contentType: file.type, upsert: false, cacheControl: "31536000" });

  if (error) {
    console.error("[admin upload] Storage error:", error.message);
    const missingBucket = /bucket not found/i.test(error.message);
    return fail(
      missingBucket
        ? "Storage bucket `portfolio-media` is missing. Run supabase/migrations/0001_init.sql first."
        : `Upload failed: ${error.message}`,
      500,
    );
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(objectPath);
  return NextResponse.json({ ok: true, url: data.publicUrl });
}
