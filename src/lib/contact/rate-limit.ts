/**
 * Enkel hastighetsbegränsning i minnet (per serverinstans).
 *
 * På Vercel kan flera instanser köras parallellt, så skyddet är "best effort".
 * För starkare skydd: aktivera Vercel Firewall rate limiting eller byt till en
 * delad lagring (t.ex. Upstash Redis). Se docs/DEPLOYMENT.md.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

export function rateLimit(key: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    hits.set(key, recent);
    return { allowed: false, retryAfterSeconds: Math.ceil((WINDOW_MS - (now - oldest)) / 1000) };
  }

  recent.push(now);
  hits.set(key, recent);

  // Håll minnet litet.
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }
  return { allowed: true, retryAfterSeconds: 0 };
}
