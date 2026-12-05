const nf = (max: number, min = 0) =>
  new Intl.NumberFormat("sv-SE", {
    maximumFractionDigits: max,
    minimumFractionDigits: min,
  });

export function formatNumber(value: number, maxFractionDigits = 1): string {
  return nf(maxFractionDigits).format(value);
}

/** 1 000 kW och uppåt visas i MW. */
export function formatPower(kw: number): string {
  if (kw >= 1000) return `${nf(kw >= 10000 ? 1 : 2).format(kw / 1000)} MW`;
  return `${nf(0).format(kw)} kW`;
}

export function formatEnergy(kwh: number): string {
  if (kwh >= 1000) return `${nf(kwh >= 10000 ? 1 : 2).format(kwh / 1000)} MWh`;
  return `${nf(0).format(kwh)} kWh`;
}

export function formatMw(mw: number): string {
  return `${nf(mw < 1 ? 2 : 1).format(mw)} MW`;
}

export function formatHours(h: number): string {
  if (h < 1) return `${nf(0).format(h * 60)} min`;
  return `${nf(1).format(h)} h`;
}

/** Avrundar till hela tusental kronor – precisionen ska inte se större ut än den är. */
export function formatSek(sek: number): string {
  const rounded = Math.round(sek / 1000) * 1000;
  return `${nf(0).format(rounded)} kr`;
}

/** Logaritmisk skala för reglage som spänner över flera tiopotenser. */
export function toLogPosition(value: number, min: number, max: number, steps = 1000): number {
  const v = Math.min(max, Math.max(min, value));
  return Math.round(((Math.log(v) - Math.log(min)) / (Math.log(max) - Math.log(min))) * steps);
}

export function fromLogPosition(pos: number, min: number, max: number, steps = 1000): number {
  const raw = Math.exp(Math.log(min) + (pos / steps) * (Math.log(max) - Math.log(min)));
  return niceRound(raw);
}

/** Avrundar reglagevärden till "snälla" tal. */
export function niceRound(value: number): number {
  if (value < 100) return Math.round(value);
  if (value < 1000) return Math.round(value / 10) * 10;
  if (value < 10000) return Math.round(value / 50) * 50;
  return Math.round(value / 500) * 500;
}
