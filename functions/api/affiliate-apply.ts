/**
 * Cloudflare Pages Function — POST /api/affiliate-apply
 *
 * Same-origin intake for the affiliate application form on callacy.com.
 * The browser posts multipart form data here; this function builds the JSON
 * payload, HMAC-SHA256 signs it with AFFILIATE_INGEST_SECRET (server-side
 * only — never shipped to the browser), and forwards it to the Callacy
 * platform's superadmin review queue:
 *
 *   POST https://affiliate.callacy.com/api/affiliate/applications/intake
 *   x-callacy-ts:  <Date.now() in ms>
 *   x-callacy-sig: hex HMAC_SHA256(`${ts}.${sha256hex(rawJsonBody)}`, SECRET)
 *
 * The intake endpoint can only insert a *pending* application row. This
 * function fails closed (503) when the secret is not configured.
 *
 * Set AFFILIATE_INGEST_SECRET in the Cloudflare Pages project settings
 * (Settings → Environment variables, Production + Preview), and keep the
 * same value in the Callacy platform's secrets.
 */

interface Env {
  AFFILIATE_INGEST_SECRET?: string;
}

interface EventContext<E> {
  request: Request;
  env: E;
}

type PagesFunction<E> = (context: EventContext<E>) => Response | Promise<Response>;

const INTAKE_URL = "https://affiliate.callacy.com/api/affiliate/applications/intake";

const MAX_CV_BYTES = 10 * 1024 * 1024; // 10 MB
const CV_TYPES: Record<string, string> = {
  "application/pdf": "application/pdf",
  "application/msword": "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

const AUDIENCE_LABELS: Record<string, string> = {
  lt10: "Under 10 clients per month",
  "10-30": "10 to 30 clients per month",
  "30-100": "30 to 100 clients per month",
  gt100: "Over 100 clients per month",
};

// ─── crypto helpers (Web Crypto — Workers/Pages runtime) ─────────────────────

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sha256Hex(text: string): Promise<string> {
  return toHex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
}

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return toHex(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message)));
}

/** base64-encode an ArrayBuffer without blowing the call stack on large files */
function arrayBufferToBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = "";
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  }
  return btoa(binary);
}

// ─── route ────────────────────────────────────────────────────────────────────

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.AFFILIATE_INGEST_SECRET) {
    return json(503, { error: "Affiliate intake is not configured." });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json(400, { error: "Expected multipart form data." });
  }

  const str = (k: string): string => {
    const v = form.get(k);
    return typeof v === "string" ? v.trim() : "";
  };

  const firstName = str("firstName");
  const lastName = str("lastName");
  const fullName = [firstName, lastName].filter(Boolean).join(" ");
  const email = str("email");
  const phone = str("phone");
  const website = str("website");
  const audienceSize = AUDIENCE_LABELS[str("audienceSize")] ?? null;
  const outreachTools = str("outreachTools") === "callacy" ? "callacy" : "own";

  let channels: string[] = [];
  try {
    const parsed = JSON.parse(str("channels") || "[]");
    if (Array.isArray(parsed)) channels = parsed.filter((c) => typeof c === "string");
  } catch {
    /* keep [] */
  }

  if (!fullName || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json(400, { error: "A full name and a valid email are required." });
  }

  const payload: Record<string, unknown> = {
    fullName,
    email,
    phone: phone || null,
    website: website || null,
    audienceSize,
    promoteHow: null,
    outreachTools,
    channels,
  };

  // Optional CV: pdf / doc / docx only, ≤ 10 MB decoded
  const cv = form.get("cv");
  if (cv instanceof File && cv.size > 0) {
    const contentType = CV_TYPES[cv.type];
    if (!contentType) {
      return json(400, { error: "CV must be a PDF, DOC or DOCX file." });
    }
    if (cv.size > MAX_CV_BYTES) {
      return json(400, { error: "CV must be 10 MB or smaller." });
    }
    payload.cv = {
      fileName: cv.name,
      contentType,
      base64: arrayBufferToBase64(await cv.arrayBuffer()),
    };
  }

  const raw = JSON.stringify(payload);
  const ts = Date.now().toString();
  const bodySha = await sha256Hex(raw);
  const sig = await hmacSha256Hex(env.AFFILIATE_INGEST_SECRET, `${ts}.${bodySha}`);

  let upstream: globalThis.Response;
  try {
    upstream = await fetch(INTAKE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-callacy-ts": ts,
        "x-callacy-sig": sig,
      },
      body: raw,
    });
  } catch {
    return json(502, { error: "Could not reach the application service. Please try again." });
  }

  const body = await upstream.json().catch(() => ({}));
  return json(upstream.status, body);
};

// Fail closed for anything that is not a POST
export const onRequest: PagesFunction<Env> = async ({ request }) => {
  if (request.method !== "POST") return json(405, { error: "Method not allowed." });
  return json(400, { error: "Bad request." });
};
