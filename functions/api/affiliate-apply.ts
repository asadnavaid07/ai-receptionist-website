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
const CV_EXTENSIONS = /\.(pdf|doc|docx)$/i;

/**
 * Magic-byte sniffing — the browser-supplied MIME type is just a label and is
 * trivially spoofed, so we verify the file's actual binary signature instead:
 *   PDF  → "%PDF-"                (25 50 44 46 2D)
 *   DOC  → OLE compound document  (D0 CF 11 E0 A1 B1 1A E1)
 *   DOCX → ZIP container          (50 4B 03 04)
 * Anything else (executables, scripts, polyglots that don't start with these)
 * is rejected before it can reach the review queue.
 */
function sniffCvType(header: Uint8Array): string | null {
  const startsWith = (bytes: number[]) =>
    bytes.every((b, i) => header.length > i && header[i] === b);
  if (startsWith([0x25, 0x50, 0x44, 0x46, 0x2d])) return "application/pdf";
  if (startsWith([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]))
    return "application/msword";
  if (startsWith([0x50, 0x4b, 0x03, 0x04]))
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  return null;
}

/** Strip path segments and control chars so the name is safe to store/display */
function safeFileName(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? "cv";
  return base.replace(/[\x00-\x1f<>:"|?*]/g, "_").slice(0, 120) || "cv";
}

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
  // Form enforces a 1,000-char cap; note the intake schema's own promoteHow
  // limit (currently 120) still applies upstream and is surfaced to the user.
  const strengths = str("strengths").slice(0, 1000);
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

  // The intake schema accepts phone only as a string of 5+ chars, so omit the
  // key entirely when the field is left blank (null and "" are both rejected).
  const payload: Record<string, unknown> = {
    fullName,
    email,
    website: website || null,
    audienceSize,
    promoteHow: strengths || null,
    outreachTools,
    channels,
  };
  if (phone) payload.phone = phone;

  // Optional CV: real pdf / doc / docx only, ≤ 10 MB decoded.
  // The declared MIME type is untrusted — sniff the actual bytes instead.
  const cv = form.get("cv");
  if (cv instanceof File && cv.size > 0) {
    if (cv.size > MAX_CV_BYTES) {
      return json(400, { error: "CV must be 10 MB or smaller." });
    }
    if (!CV_EXTENSIONS.test(cv.name)) {
      return json(400, { error: "CV must be a PDF, DOC or DOCX file." });
    }
    const buf = await cv.arrayBuffer();
    const contentType = sniffCvType(new Uint8Array(buf.slice(0, 16)));
    if (!contentType) {
      return json(400, { error: "That file is not a valid PDF, DOC or DOCX document." });
    }
    payload.cv = {
      fileName: safeFileName(cv.name),
      contentType,
      base64: arrayBufferToBase64(buf),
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
