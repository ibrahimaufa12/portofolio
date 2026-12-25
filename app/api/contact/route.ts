import { contactSchema, fieldErrorsFrom, type ContactInput } from "@/lib/contact";

/**
 * Contact form endpoint.
 *
 *   GET  /api/contact   → { configured, provider, missing } so the form can
 *                         tell visitors honestly when delivery is not set up.
 *   POST /api/contact   → validates the submission and delivers it through
 *                         Resend or a webhook. It never reports success unless
 *                         the delivery provider actually accepted the message.
 *
 * Environment variables (see .env.example):
 *   RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL   → Resend delivery
 *   CONTACT_WEBHOOK_URL, CONTACT_WEBHOOK_SECRET (optional)  → webhook delivery
 */

const MAX_BODY_BYTES = 32 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const UPSTREAM_TIMEOUT_MS = 10_000;

type DeliveryConfig =
  | { provider: "resend"; apiKey: string; to: string; from: string }
  | { provider: "webhook"; url: string; secret: string | null };

const NO_STORE = { "Cache-Control": "no-store" };

function json(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { ...NO_STORE, ...headers } });
}

function readEnv(name: string) {
  const value = process.env[name];
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function getDeliveryConfig(): { config: DeliveryConfig | null; missing: string[] } {
  const apiKey = readEnv("RESEND_API_KEY");
  const to = readEnv("CONTACT_TO_EMAIL");
  const from = readEnv("CONTACT_FROM_EMAIL");

  if (apiKey && to && from) {
    return { config: { provider: "resend", apiKey, to, from }, missing: [] };
  }

  const webhookUrl = readEnv("CONTACT_WEBHOOK_URL");
  if (webhookUrl && /^https?:\/\//i.test(webhookUrl)) {
    return {
      config: { provider: "webhook", url: webhookUrl, secret: readEnv("CONTACT_WEBHOOK_SECRET") },
      missing: [],
    };
  }

  const missing: string[] = [];
  if (!apiKey) missing.push("RESEND_API_KEY");
  if (!to) missing.push("CONTACT_TO_EMAIL");
  if (!from) missing.push("CONTACT_FROM_EMAIL");
  if (!webhookUrl) missing.push("CONTACT_WEBHOOK_URL");
  return { config: null, missing };
}

/* ------------------------------------------------------------------ */
/*  Rate limiting (in-memory, per instance)                            */
/* ------------------------------------------------------------------ */

const attempts = new Map<string, number[]>();

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(key: string): { ok: true } | { ok: false; retryAfter: number } {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < RATE_WINDOW_MS);

  if (recent.length >= RATE_MAX) {
    attempts.set(key, recent);
    const retryAfter = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - recent[0])) / 1000));
    return { ok: false, retryAfter };
  }

  recent.push(now);
  attempts.set(key, recent);

  // Keep the map bounded on long-running instances.
  if (attempts.size > 5000) {
    for (const [entryKey, times] of attempts) {
      if (times.every((time) => now - time >= RATE_WINDOW_MS)) attempts.delete(entryKey);
    }
  }

  return { ok: true };
}

/* ------------------------------------------------------------------ */
/*  Delivery                                                           */
/* ------------------------------------------------------------------ */

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function packageLine(input: ContactInput) {
  if (!input.packageInterest) return "Not specified";
  return input.packageInterest === "custom"
    ? "Custom project"
    : input.packageInterest.charAt(0).toUpperCase() + input.packageInterest.slice(1);
}

function buildEmail(input: ContactInput) {
  const rows: [string, string][] = [
    ["Name", input.name],
    ["Email", input.email],
    ["Company / business", input.company || "—"],
    ["Project type", input.projectType],
    ["Estimated budget", input.budget],
    ["Package interest", packageLine(input)],
  ];

  const text = [
    "New project enquiry from the portfolio contact form.",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Project description:",
    input.message,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#17191b;line-height:1.6;max-width:640px">
      <h2 style="margin:0 0 16px;font-size:20px">New project enquiry</h2>
      <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:6px 16px 6px 0;color:#6b6f75;white-space:nowrap;vertical-align:top">${escapeHtml(label)}</td><td style="padding:6px 0;font-weight:600">${escapeHtml(value)}</td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:24px 0 8px;font-size:16px">Project description</h3>
      <p style="margin:0;white-space:pre-wrap">${escapeHtml(input.message)}</p>
    </div>
  `.trim();

  const subject = `New project enquiry — ${input.name}${input.company ? ` (${input.company})` : ""}`;
  return { subject, text, html };
}

async function deliverViaResend(
  config: Extract<DeliveryConfig, { provider: "resend" }>,
  input: ContactInput,
) {
  const { subject, text, html } = buildEmail(input);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      reply_to: input.email,
      subject,
      text,
      html,
    }),
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    cache: "no-store",
  });

  if (!response.ok) {
    const detail = (await response.text().catch(() => "")).slice(0, 300);
    throw new Error(`Resend responded with ${response.status}: ${detail}`);
  }
}

async function deliverViaWebhook(
  config: Extract<DeliveryConfig, { provider: "webhook" }>,
  input: ContactInput,
) {
  const { subject } = buildEmail(input);

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (config.secret) headers.Authorization = `Bearer ${config.secret}`;

  const response = await fetch(config.url, {
    method: "POST",
    headers,
    body: JSON.stringify({
      type: "contact.submission",
      submittedAt: new Date().toISOString(),
      subject,
      data: {
        name: input.name,
        email: input.email,
        company: input.company,
        projectType: input.projectType,
        budget: input.budget,
        packageInterest: input.packageInterest ?? "",
        message: input.message,
      },
    }),
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Webhook responded with ${response.status}`);
  }
}

/* ------------------------------------------------------------------ */
/*  Route handlers                                                     */
/* ------------------------------------------------------------------ */

export async function GET() {
  const { config, missing } = getDeliveryConfig();
  return json({
    configured: Boolean(config),
    provider: config?.provider ?? null,
    missing: config ? [] : missing,
  });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json(
      { error: "unsupported_media_type", message: "Send the form as JSON." },
      415,
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return json({ error: "payload_too_large", message: "The message is too long." }, 413);
  }

  const limit = checkRateLimit(clientKey(request));
  if (!limit.ok) {
    return json(
      {
        error: "rate_limited",
        message: "Too many messages from this connection. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return json({ error: "invalid_request", message: "The request could not be read." }, 400);
  }

  if (raw.length > MAX_BODY_BYTES) {
    return json({ error: "payload_too_large", message: "The message is too long." }, 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ error: "invalid_json", message: "The request body is not valid JSON." }, 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return json(
      {
        error: "validation_error",
        message: "Please check the highlighted fields and try again.",
        fieldErrors: fieldErrorsFrom(parsed.error),
      },
      422,
    );
  }

  const { config } = getDeliveryConfig();
  if (!config) {
    return json(
      {
        error: "not_configured",
        message:
          "This form is not connected to a delivery service yet, so your message was not sent. Email delivery still needs to be configured on the server.",
      },
      503,
    );
  }

  try {
    if (config.provider === "resend") {
      await deliverViaResend(config, parsed.data);
    } else {
      await deliverViaWebhook(config, parsed.data);
    }
  } catch (error) {
    // Log the provider failure without any secrets or the message body.
    console.error(
      "[contact] delivery failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return json(
      {
        error: "delivery_failed",
        message:
          "The message could not be delivered right now, so it was not sent. Please try again in a few minutes.",
      },
      502,
    );
  }

  return json({ ok: true, message: "Message sent." });
}
