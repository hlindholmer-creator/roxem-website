import type { ReserveMarket } from "@/content/markets";

export type MarketId = ReserveMarket["id"];

export type InstallationStatus = "befintligt" | "planerat";

export type UseCase =
  | "effekttoppar"
  | "solel"
  | "laddinfrastruktur"
  | "reservkraft"
  | "marknadslager"
  | "annat";

/** Allt användaren anger. Effekt (kW) och energi (kWh) hålls strikt isär. */
export type CalculatorInput = {
  /** Batteriets maximala effekt i kW. */
  powerKw: number;
  /** Batteriets energiinnehåll i kWh. */
  energyKwh: number;
  status: InstallationStatus;
  useCase: UseCase;
  /** Andel av effekt och energi som kan erbjudas marknaden (0–100). */
  marketSharePct: number;
  /** Teknisk tillgänglighet över året (0–100). */
  availabilityPct: number;
};

/**
 * Resultat per marknad i den tekniska förhandsbedömningen.
 *  - "mojlig": lagret klarar minsta budstorlek och uthållighet med full marknadseffekt
 *  - "begransad": möjlig, men budet begränsas av energiinnehållet
 *  - "aggregering": under minsta budstorlek – kan bli aktuell tillsammans med andra resurser
 *  - "ej-tillganglig": ingen kapacitet avsatt för marknaden
 */
export type MarketFit = "mojlig" | "begransad" | "aggregering" | "ej-tillganglig";

export type MarketAssessment = {
  marketId: MarketId;
  short: string;
  name: string;
  fit: MarketFit;
  /** Största möjliga bud i MW enligt den förenklade modellen. */
  maxBidMw: number;
  minBidMw: number;
  enduranceLabel: string;
  explanation: string;
};

export type Assessment = {
  /** Varaktighet vid full effekt, timmar (energi ÷ effekt). */
  durationHours: number;
  marketPowerMw: number;
  marketEnergyMwh: number;
  availableHoursPerYear: number;
  markets: MarketAssessment[];
  notes: string[];
};

export type PriceRange = { low: number; high: number };

/**
 * Prisunderlag för intäktsläget. Måste komma från verifierade, historiska
 * marknadsdata (t.ex. Svenska kraftnäts Mimer) och godkännas av Roxem.
 */
export type PriceDataset = {
  id: string;
  label: string;
  /** true = fiktiva värden för utveckling. Spärras i produktionsbyggen. */
  isDemo: boolean;
  source: string;
  period: string;
  /** Kapacitetsersättning i SEK per MW och timme, lågt/högt scenario. */
  capacityPriceSekPerMwh: Partial<Record<MarketId, PriceRange>>;
  costs: {
    /** Roxems förvaltningsavgift som andel av bruttointäkt (0–1). */
    managementFeeShare: number;
    /** Fasta driftkostnader per år (kommunikation, mätning, försäkring …), SEK. */
    fixedOpexSekPerYear: number;
    /** Kostnad för effektivitetsförluster som andel av bruttointäkt (0–1). */
    efficiencyLossShare: number;
    /** Beräknad degraderingskostnad som andel av bruttointäkt (0–1). */
    degradationShare: number;
  };
};

export type Estimate = {
  dataset: Pick<PriceDataset, "id" | "label" | "isDemo" | "source" | "period">;
  basisMarketId: MarketId;
  basisMarketShort: string;
  grossSek: PriceRange;
  netSek: PriceRange;
  monthlyNetSek: PriceRange;
};

/** Det som skickas med en förfrågan från kalkylatorn. */
export type CalculatorLeadSnapshot = {
  input: CalculatorInput;
  durationHours: number;
  marketPowerMw: number;
  possibleMarkets: string[];
  mode: "assessment" | "estimate";
};
