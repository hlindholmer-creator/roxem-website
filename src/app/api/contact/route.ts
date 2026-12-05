import { NextResponse, type NextRequest } from "next/server";
import { deliverLead } from "@/lib/contact/delivery";
import { rateLimit } from "@/lib/contact/rate-limit";
import { normalizeFields, sanitizeCalculator, validateFields } from "@/lib/contact/validation";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 20_000;
const MIN_FILL_MS = 2500;
const MAX_FILL_MS = 24 * 60 * 60 * 1000;

function json(body: object, status: number, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function POST(req: NextRequest) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "unsupported_media_type" }, 415);
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "okand";
  const limit = rateLimit(ip);
  if (!limit.allowed) {
    return json({ error: "rate_limited" }, 429, { "Retry-After": String(limit.retryAfterSeconds) });
  }

  const text = await req.text();
  if (text.length > MAX_BODY_BYTES) return json({ error: "payload_too_large" }, 413);

  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(text) as Record<string, unknown>;
    if (!raw || typeof raw !== "object") throw new Error("not an object");
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  // Skräppostskydd 1: dolt fält som människor inte ser. Svara neutralt.
  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    return json({ ok: true }, 200);
  }

  // Skräppostskydd 2: orimligt snabbt ifyllt formulär. Klienten skickar
  // förfluten tid (inte en tidsstämpel) så att felställda klockor inte spelar roll.
  const elapsed = typeof raw.elapsedMs === "number" ? raw.elapsedMs : 0;
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
    return json({ error: "timing" }, 400);
  }

  const fields = normalizeFields(raw);
  const errors = validateFields(fields);
  if (Object.keys(errors).length > 0) {
    return json({ error: "validation", fields: errors }, 422);
  }

  const result = await deliverLead({
    ...fields,
    calculator: sanitizeCalculator(raw.calculator),
    receivedAt: new Date().toISOString(),
  });

  if (!result.ok) {
    return json({ error: result.reason }, result.reason === "not_configured" ? 503 : 502);
  }
  return json({ ok: true }, 200);
}

export function GET() {
  return json({ error: "method_not_allowed" }, 405, { Allow: "POST" });
}
