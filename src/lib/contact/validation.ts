import { inputLimits, useCaseOptions } from "@/lib/calculator/assumptions";
import type { CalculatorLeadSnapshot } from "@/lib/calculator/types";

/** Delas av klient och server – servern validerar alltid på nytt. */

export const batteryStatusOptions = [
  { value: "befintligt", label: "Ja, ett befintligt batterilager" },
  { value: "planerat", label: "Ja, ett planerat batterilager" },
  { value: "utreder", label: "Vi utreder möjligheten" },
  { value: "annat", label: "Annat" },
] as const;

export type BatteryStatus = (typeof batteryStatusOptions)[number]["value"];

export type ContactFields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  batteryStatus: BatteryStatus | "";
  message: string;
};

export type FieldName = keyof ContactFields;
export type FieldErrors = Partial<Record<FieldName, string>>;

export const fieldLabels: Record<FieldName, string> = {
  name: "Namn",
  company: "Företag",
  email: "E-postadress",
  phone: "Telefonnummer",
  batteryStatus: "Har du ett befintligt eller planerat batterilager?",
  message: "Meddelande",
};

export const limits = {
  name: 100,
  company: 150,
  email: 254,
  phone: 30,
  message: 4000,
};

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-()]{6,30}$/;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function normalizeFields(raw: Partial<Record<FieldName, unknown>>): ContactFields {
  const status = str(raw.batteryStatus);
  return {
    name: str(raw.name),
    company: str(raw.company),
    email: str(raw.email).toLowerCase(),
    phone: str(raw.phone),
    batteryStatus: batteryStatusOptions.some((o) => o.value === status)
      ? (status as BatteryStatus)
      : "",
    message: str(raw.message),
  };
}

export function validateFields(f: ContactFields): FieldErrors {
  const e: FieldErrors = {};
  if (f.name.length < 2) e.name = "Ange ditt namn.";
  else if (f.name.length > limits.name) e.name = `Högst ${limits.name} tecken.`;

  if (f.company.length < 1) e.company = "Ange företagets namn.";
  else if (f.company.length > limits.company) e.company = `Högst ${limits.company} tecken.`;

  if (!f.email) e.email = "Ange din e-postadress.";
  else if (f.email.length > limits.email || !EMAIL_RE.test(f.email))
    e.email = "Ange en giltig e-postadress, till exempel namn@foretag.se.";

  if (f.phone && !PHONE_RE.test(f.phone))
    e.phone = "Ange ett giltigt telefonnummer eller lämna fältet tomt.";

  if (!f.batteryStatus) e.batteryStatus = "Välj det alternativ som passar bäst.";

  if (f.message.length < 10) e.message = "Skriv några ord om vad du vill ha hjälp med (minst 10 tecken).";
  else if (f.message.length > limits.message) e.message = `Högst ${limits.message} tecken.`;

  return e;
}

/** Validerar kalkylatordata från klienten. Ogiltig data kastas – den är aldrig nödvändig. */
export function sanitizeCalculator(raw: unknown): CalculatorLeadSnapshot | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const input = r.input as Record<string, unknown> | undefined;
  if (!input || typeof input !== "object") return null;

  const num = (v: unknown, min: number, max: number) =>
    typeof v === "number" && Number.isFinite(v) && v >= min && v <= max ? v : null;

  const powerKw = num(input.powerKw, inputLimits.powerKw.min, inputLimits.powerKw.max);
  const energyKwh = num(input.energyKwh, inputLimits.energyKwh.min, inputLimits.energyKwh.max);
  const marketSharePct = num(input.marketSharePct, 0, 100);
  const availabilityPct = num(input.availabilityPct, 0, 100);
  const status = input.status === "befintligt" || input.status === "planerat" ? input.status : null;
  const useCase = useCaseOptions.find((o) => o.value === input.useCase)?.value ?? null;

  if (
    powerKw === null ||
    energyKwh === null ||
    marketSharePct === null ||
    availabilityPct === null ||
    !status ||
    !useCase
  )
    return null;

  const markets = Array.isArray(r.possibleMarkets)
    ? r.possibleMarkets.filter((m): m is string => typeof m === "string" && m.length < 20).slice(0, 10)
    : [];

  return {
    input: { powerKw, energyKwh, marketSharePct, availabilityPct, status, useCase },
    durationHours: num(r.durationHours, 0, 100000) ?? energyKwh / powerKw,
    marketPowerMw: num(r.marketPowerMw, 0, 100000) ?? 0,
    possibleMarkets: markets,
    mode: r.mode === "estimate" ? "estimate" : "assessment",
  };
}
