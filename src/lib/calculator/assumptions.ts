import type { CalculatorInput, PriceDataset, UseCase } from "./types";

/**
 * Kalkylatorns antaganden.
 *
 * LÄGEN
 *  - "assessment": teknisk förhandsbedömning utan kronor. Används så länge
 *    `verifiedDataset` är null. Detta är produktionsläget tills Roxem levererat
 *    verifierade prisdata.
 *  - "estimate": visar intäktsintervall (brutto/netto) baserat på `verifiedDataset`.
 *
 * Se docs/CALCULATOR.md för hur ett verifierat dataset tas fram och granskas.
 */
export const calculatorConfig = {
  hoursPerYear: 8760,
  /**
   * Andel av nominell energi som räknas som användbar i bedömningen.
   * 1 = nominellt värde. Sätt t.ex. 0,9 om Roxem vill räkna med ett
   * begränsat laddnivåfönster.
   */
  usableEnergyShare: 1,
  /** Verifierat prisunderlag från Roxem. null → bedömningsläge. */
  verifiedDataset: null as PriceDataset | null,
};

/**
 * FIKTIVA DEMOVÄRDEN – ENDAST FÖR UTVECKLING.
 * Talen är medvetet runda och saknar koppling till verkliga priser.
 * De kan bara aktiveras med NEXT_PUBLIC_CALCULATOR_DEMO=true i en
 * utvecklingsmiljö och spärras alltid i produktionsbyggen.
 */
export const DEMO_DATASET: PriceDataset = {
  id: "demo",
  label: "FIKTIVA DEMOVÄRDEN – inte marknadsdata",
  isDemo: true,
  source: "Påhittade värden för att testa gränssnittet",
  period: "–",
  capacityPriceSekPerMwh: {
    "fcr-n": { low: 100, high: 200 },
    "fcr-d-upp": { low: 100, high: 200 },
    "fcr-d-ned": { low: 100, high: 200 },
    afrr: { low: 100, high: 200 },
    mfrr: { low: 100, high: 200 },
  },
  costs: {
    managementFeeShare: 0.1,
    fixedOpexSekPerYear: 10000,
    efficiencyLossShare: 0.1,
    degradationShare: 0.1,
  },
};

export function getActiveDataset(): PriceDataset | null {
  if (calculatorConfig.verifiedDataset) {
    if (calculatorConfig.verifiedDataset.isDemo) {
      throw new Error("Ett demodataset får inte anges som verifierat underlag.");
    }
    return calculatorConfig.verifiedDataset;
  }
  if (
    process.env.NODE_ENV !== "production" &&
    process.env.NEXT_PUBLIC_CALCULATOR_DEMO === "true"
  ) {
    return DEMO_DATASET;
  }
  return null;
}

export const useCaseOptions: { value: UseCase; label: string }[] = [
  { value: "effekttoppar", label: "Kapa effekttoppar" },
  { value: "solel", label: "Lagra egen solel" },
  { value: "laddinfrastruktur", label: "Stötta laddinfrastruktur" },
  { value: "reservkraft", label: "Reservkraft" },
  { value: "marknadslager", label: "Renodlat marknadslager" },
  { value: "annat", label: "Annat / vet inte ännu" },
];

/** Startvärden – användarens egna uppskattningar ersätter dem. */
export const defaultInput: CalculatorInput = {
  powerKw: 500,
  energyKwh: 1000,
  status: "befintligt",
  useCase: "effekttoppar",
  marketSharePct: 80,
  availabilityPct: 90,
};

export const inputLimits = {
  powerKw: { min: 10, max: 50000 },
  energyKwh: { min: 10, max: 200000 },
  marketSharePct: { min: 0, max: 100 },
  availabilityPct: { min: 50, max: 100 },
} as const;
