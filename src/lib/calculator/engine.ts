import { reserveMarkets } from "@/content/markets";
import { calculatorConfig, inputLimits } from "./assumptions";
import type {
  Assessment,
  CalculatorInput,
  Estimate,
  MarketAssessment,
  MarketFit,
  PriceDataset,
} from "./types";

/**
 * Roxems beräkningsmotor.
 *
 * Rena funktioner utan sidoeffekter – samma kod körs i webbläsaren och kan
 * testas isolerat. Modellen är en FÖRENKLAD SCREENING och ersätter inte
 * Roxems individuella analys eller Svenska kraftnäts prekvalificering.
 *
 * Förenklingar (dokumenterade i docs/CALCULATOR.md):
 *  1. Marknadseffekt = effekt × andel avsatt för marknaden.
 *  2. Marknadsenergi = energi × användbar andel × andel avsatt för marknaden.
 *  3. Största bud begränsas av uthållighetskravet:
 *       envägsprodukt:   energi ÷ uthållighet
 *       symmetrisk:      energi ÷ (2 × uthållighet)   (måste klara båda riktningar
 *                                                     från ett mittläge)
 *  4. Under minsta budstorlek → "kan bli aktuell via aggregering".
 *  5. Ingen hänsyn till samtidig leverans på flera marknader, laddnivåstyrning,
 *     nätanslutning, mätkrav eller avtalsvillkor.
 */

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function sanitizeInput(input: CalculatorInput): CalculatorInput {
  return {
    ...input,
    powerKw: clamp(input.powerKw, inputLimits.powerKw.min, inputLimits.powerKw.max),
    energyKwh: clamp(input.energyKwh, inputLimits.energyKwh.min, inputLimits.energyKwh.max),
    marketSharePct: clamp(input.marketSharePct, inputLimits.marketSharePct.min, inputLimits.marketSharePct.max),
    availabilityPct: clamp(input.availabilityPct, inputLimits.availabilityPct.min, inputLimits.availabilityPct.max),
  };
}

function explain(fit: MarketFit, minBidMw: number, enduranceLabel: string): string {
  switch (fit) {
    case "mojlig":
      return `Klarar minsta bud (${formatMw(minBidMw)}) och uthållighetskravet (${enduranceLabel.toLowerCase()}).`;
    case "begransad":
      return `Möjlig, men budet begränsas av energiinnehållet (krav: ${enduranceLabel.toLowerCase()}).`;
    case "aggregering":
      return `Under minsta bud på ${formatMw(minBidMw)}. Kan bli aktuell tillsammans med andra resurser.`;
    case "ej-tillganglig":
      return "Ingen kapacitet avsatt för marknaden.";
  }
}

function formatMw(mw: number): string {
  return `${mw.toLocaleString("sv-SE", { maximumFractionDigits: 2 })} MW`;
}

export function assessBattery(rawInput: CalculatorInput): Assessment {
  const input = sanitizeInput(rawInput);
  const share = input.marketSharePct / 100;
  const powerMw = input.powerKw / 1000;
  const energyMwh = input.energyKwh / 1000;

  const marketPowerMw = powerMw * share;
  const marketEnergyMwh = energyMwh * calculatorConfig.usableEnergyShare * share;
  const durationHours = energyMwh / powerMw;
  const availableHoursPerYear =
    calculatorConfig.hoursPerYear * (input.availabilityPct / 100);

  const markets: MarketAssessment[] = reserveMarkets.map((m) => {
    const energyLimitedMw =
      marketEnergyMwh / ((m.symmetric ? 2 : 1) * m.enduranceHours);
    const maxBidMw = Math.max(0, Math.min(marketPowerMw, energyLimitedMw));

    let fit: MarketFit;
    if (marketPowerMw <= 0) fit = "ej-tillganglig";
    else if (maxBidMw < m.minBidMw) fit = "aggregering";
    else if (energyLimitedMw < marketPowerMw) fit = "begransad";
    else fit = "mojlig";

    return {
      marketId: m.id,
      short: m.short,
      name: m.name,
      fit,
      maxBidMw: fit === "ej-tillganglig" ? 0 : maxBidMw,
      minBidMw: m.minBidMw,
      enduranceLabel: m.enduranceLabel,
      explanation: explain(fit, m.minBidMw, m.enduranceLabel),
    };
  });

  const notes: string[] = [];
  if (durationHours < 0.25) {
    notes.push(
      "Mycket kort varaktighet. Kontrollera att effekt (kW) och energi (kWh) är rätt angivna.",
    );
  } else if (durationHours > 12) {
    notes.push(
      "Ovanligt lång varaktighet för ett batterilager. Kontrollera att effekt (kW) och energi (kWh) är rätt angivna.",
    );
  }
  if (input.status === "planerat") {
    notes.push(
      "För ett planerat lager kan dimensioneringen fortfarande påverka vilka marknader som blir aktuella. Det går att ta med i utvärderingen.",
    );
  }
  if (input.useCase === "reservkraft") {
    notes.push(
      "Reservkraft kräver att en viss energimängd alltid finns kvar. Det minskar normalt hur mycket som kan erbjudas marknaden.",
    );
  }

  return {
    durationHours,
    marketPowerMw,
    marketEnergyMwh,
    availableHoursPerYear,
    markets,
    notes,
  };
}

/**
 * Intäktsuppskattning – körs ENDAST när ett prisunderlag finns.
 *
 * Konservativ metod: intäkten beräknas för den enskilt mest värdefulla
 * marknaden lagret klarar, inte summan av flera marknader (samma kapacitet
 * kan inte säljas två gånger samtidigt).
 *
 *   brutto = största bud (MW) × tillgängliga timmar × kapacitetspris (SEK/MW,h)
 *   netto  = brutto × (1 − effektivitetsförluster − degradering)
 *            × (1 − förvaltningsavgift) − fasta driftkostnader
 */
export function estimateRevenue(
  assessment: Assessment,
  dataset: PriceDataset,
): Estimate | null {
  let best: { id: MarketAssessment; low: number; high: number } | null = null;

  for (const m of assessment.markets) {
    if (m.fit !== "mojlig" && m.fit !== "begransad") continue;
    const price = dataset.capacityPriceSekPerMwh[m.marketId];
    if (!price) continue;
    const low = m.maxBidMw * assessment.availableHoursPerYear * price.low;
    const high = m.maxBidMw * assessment.availableHoursPerYear * price.high;
    if (!best || high > best.high) best = { id: m, low, high };
  }
  if (!best) return null;

  const c = dataset.costs;
  const toNet = (gross: number) =>
    gross * (1 - c.efficiencyLossShare - c.degradationShare) * (1 - c.managementFeeShare) -
    c.fixedOpexSekPerYear;

  const netLow = toNet(best.low);
  const netHigh = toNet(best.high);

  return {
    dataset: {
      id: dataset.id,
      label: dataset.label,
      isDemo: dataset.isDemo,
      source: dataset.source,
      period: dataset.period,
    },
    basisMarketId: best.id.marketId,
    basisMarketShort: best.id.short,
    grossSek: { low: best.low, high: best.high },
    netSek: { low: netLow, high: netHigh },
    monthlyNetSek: { low: netLow / 12, high: netHigh / 12 },
  };
}
