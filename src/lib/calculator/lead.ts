import type { Assessment, CalculatorInput, CalculatorLeadSnapshot } from "./types";

/**
 * Kalkylatorns konfiguration följer med till kontaktformuläret via
 * sessionStorage (rensas när fliken stängs, skickas aldrig någonstans förrän
 * besökaren själv skickar formuläret). Innehåller inga personuppgifter.
 */
const KEY = "roxem:kalkylator";

export function buildSnapshot(
  input: CalculatorInput,
  assessment: Assessment,
  mode: CalculatorLeadSnapshot["mode"],
): CalculatorLeadSnapshot {
  return {
    input,
    durationHours: Math.round(assessment.durationHours * 100) / 100,
    marketPowerMw: Math.round(assessment.marketPowerMw * 1000) / 1000,
    possibleMarkets: assessment.markets
      .filter((m) => m.fit === "mojlig" || m.fit === "begransad")
      .map((m) => m.short),
    mode,
  };
}

export function saveSnapshot(snapshot: CalculatorLeadSnapshot): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(snapshot));
  } catch {
    // Privat läge eller avstängd lagring – formuläret fungerar ändå.
  }
}

/** Rå sträng – stabil referens för useSyncExternalStore. */
export function readSnapshotRaw(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function parseSnapshot(raw: string | null): CalculatorLeadSnapshot | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as CalculatorLeadSnapshot;
  } catch {
    return null;
  }
}

export function clearSnapshot(): void {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* ignoreras */
  }
}
