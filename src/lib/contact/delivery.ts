import { useCaseOptions } from "@/lib/calculator/assumptions";
import type { CalculatorLeadSnapshot } from "@/lib/calculator/types";
import { batteryStatusOptions, type ContactFields } from "./validation";

/**
 * Leverans av förfrågningar. Körs ENDAST på servern (importeras bara av
 * app/api/contact/route.ts). Hemligheter läses från miljövariabler.
 *
 * Stödda vägar (minst en måste vara konfigurerad):
 *  - Resend (e-post):  RESEND_API_KEY + CONTACT_FROM_EMAIL (+ CONTACT_TO_EMAIL)
 *  - Webhook (CRM):    LEAD_WEBHOOK_URL (+ LEAD_WEBHOOK_SECRET)
 */

export type Lead = ContactFields & {
  calculator: CalculatorLeadSnapshot | null;
  receivedAt: string;
};

export type DeliveryResult =
  | { ok: true; channels: string[] }
  | { ok: false; reason: "not_configured" | "failed" };

export function isDeliveryConfigured(): boolean {
  return Boolean(
    (process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL) ||
      process.env.LEAD_WEBHOOK_URL,
  );
}

function calculatorLines(c: CalculatorLeadSnapshot): string[] {
  const useCase = useCaseOptions.find((o) => o.value === c.input.useCase)?.label ?? c.input.useCase;
  return [
    "",
    "— Från kalkylatorn —",
    `Effekt: ${c.input.powerKw.toLocaleString("sv-SE")} kW`,
    `Energi: ${c.input.energyKwh.toLocaleString("sv-SE")} kWh`,
    `Varaktighet: ${c.durationHours.toLocaleString("sv-SE", { maximumFractionDigits: 2 })} h`,
    `Status: ${c.input.status}`,
    `Användning: ${useCase}`,
    `Andel för marknaden: ${c.input.marketSharePct} %`,
    `Teknisk tillgänglighet: ${c.input.availabilityPct} %`,
    `Marknadseffekt: ${c.marketPowerMw.toLocaleString("sv-SE", { maximumFractionDigits: 3 })} MW`,
    `Tekniskt möjliga reserver: ${c.possibleMarkets.join(", ") || "inga"}`,
    `Läge: ${c.mode === "estimate" ? "intäktsuppskattning" : "teknisk bedömning"}`,
  ];
}

export function formatLeadText(lead: Lead): string {
  const status =
    batteryStatusOptions.find((o) => o.value === lead.batteryStatus)?.label ?? lead.batteryStatus;
  return [
    `Ny förfrågan via roxem.se (${lead.receivedAt})`,
    "",
    `Namn: ${lead.name}`,
    `Företag: ${lead.company}`,
    `E-post: ${lead.email}`,
    `Telefon: ${lead.phone || "–"}`,
    `Batterilager: ${status}`,
    "",
    "Meddelande:",
    lead.message,
    ...(lead.calculator ? calculatorLines(lead.calculator) : []),
  ].join("\n");
}

async function sendResend(lead: Lead): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || "info@roxem.se";
  if (!key || !from) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: lead.email,
      subject: `Förfrågan från ${lead.company} – ${lead.name}`,
      text: formatLeadText(lead),
    }),
    signal: AbortSignal.timeout(8000),
  });
  return res.ok;
}

async function sendWebhook(lead: Lead): Promise<boolean> {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return false;
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (process.env.LEAD_WEBHOOK_SECRET) {
    headers.Authorization = `Bearer ${process.env.LEAD_WEBHOOK_SECRET}`;
  }
  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ source: "roxem.se", ...lead }),
    signal: AbortSignal.timeout(8000),
  });
  return res.ok;
}

export async function deliverLead(lead: Lead): Promise<DeliveryResult> {
  if (!isDeliveryConfigured()) return { ok: false, reason: "not_configured" };

  const attempts: [string, () => Promise<boolean>][] = [];
  if (process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL) attempts.push(["resend", () => sendResend(lead)]);
  if (process.env.LEAD_WEBHOOK_URL) attempts.push(["webhook", () => sendWebhook(lead)]);

  const results = await Promise.allSettled(attempts.map(([, fn]) => fn()));
  const delivered = attempts
    .filter((_, i) => {
      const r = results[i];
      return r !== undefined && r.status === "fulfilled" && r.value === true;
    })
    .map(([name]) => name);

  if (delivered.length === 0) {
    console.error("[kontakt] Leverans misslyckades för samtliga kanaler", {
      channels: attempts.map(([n]) => n),
      errors: results.map((r) => (r.status === "rejected" ? String(r.reason) : "non-2xx")),
    });
    return { ok: false, reason: "failed" };
  }
  return { ok: true, channels: delivered };
}
