import { SVK_SOURCE } from "@/content/markets";

/**
 * Tidsskalor för olika marknader – från bråkdelar av sekunder till ett dygn.
 * Logaritmisk tidsaxel. Bygger på Svenska kraftnäts kravbild (nov 2026).
 * Visar ingen prisdata och inga realtidsvärden.
 */
const MIN = 0.5;
const MAX = 86400;
const pos = (s: number) =>
  ((Math.log10(s) - Math.log10(MIN)) / (Math.log10(MAX) - Math.log10(MIN))) * 100;

const ticks: { s: number; label: string }[] = [
  { s: 1, label: "1 s" },
  { s: 10, label: "10 s" },
  { s: 60, label: "1 min" },
  { s: 600, label: "10 min" },
  { s: 3600, label: "1 h" },
  { s: 86400, label: "1 dygn" },
];

type Row = { name: string; from: number; to: number; note: string; accent?: boolean };

const rows: Row[] = [
  { name: "FFR", from: 0.7, to: 30, note: "Reagerar inom ~1 s, håller 5–30 s" },
  { name: "FCR-D", from: 2, to: 1200, note: "Sekunder, minst 20 min uthållighet", accent: true },
  { name: "FCR-N", from: 5, to: 3600, note: "Kontinuerlig reglering, 1 h uthållighet", accent: true },
  { name: "aFRR", from: 30, to: 3600, note: "Fullt aktiverad inom 5 min" },
  { name: "mFRR", from: 750, to: 3600, note: "Fullt aktiverad inom 12,5 min" },
  { name: "Elpris", from: 900, to: 86400, note: "Kvartar och timmar över dygnet" },
];

const cols = "grid grid-cols-[3.75rem_1fr] gap-4 md:grid-cols-[15rem_1fr]";

export function MarketTimescale() {
  return (
    <figure>
      <div
        role="img"
        aria-label="Tidsskalor: FFR reagerar inom ungefär en sekund och håller 5 till 30 sekunder. FCR-D och FCR-N arbetar från sekunder upp till 20 minuter respektive en timme. aFRR aktiveras fullt inom 5 minuter och mFRR inom 12,5 minuter. Elprisoptimering sker över kvartar och timmar under dygnet."
      >
        <div className="space-y-2.5" aria-hidden="true">
          {rows.map((r) => (
            <div key={r.name} className={`${cols} items-center`}>
              <div className="leading-tight">
                <span className="font-mono text-sm text-snow">{r.name}</span>
                <span className="mt-0.5 hidden text-xs text-mist md:block">{r.note}</span>
              </div>
              <div className="relative h-10">
                {ticks.map((t) => (
                  <span
                    key={t.s}
                    className="absolute top-0 bottom-0 w-px bg-line-dark"
                    style={{ left: `${pos(t.s)}%` }}
                  />
                ))}
                <span
                  className={`absolute top-2 bottom-2 ${
                    r.accent ? "bg-orange" : "border border-mist/70 bg-white/[0.06]"
                  }`}
                  style={{ left: `${pos(r.from)}%`, width: `${pos(r.to) - pos(r.from)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className={`${cols} mt-2`} aria-hidden="true">
          <span />
          <div className="relative h-5">
            {ticks.map((t) => (
              <span
                key={t.s}
                className={`absolute font-mono text-[0.6875rem] whitespace-nowrap text-mist ${
                  t.s === 86400 ? "-translate-x-full" : "-translate-x-1/2"
                } ${t.s === 10 || t.s === 600 ? "hidden sm:block" : ""}`}
                style={{ left: `${pos(t.s)}%` }}
              >
                {t.label}
              </span>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-6 text-xs leading-relaxed text-mist">
        Förenklad illustration av tidsskalor (logaritmisk axel). Orange markerar
        frekvenshållning, där batterier ofta är tekniskt väl lämpade. Bygger på{" "}
        <a href={SVK_SOURCE.url} className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">
          Svenska kraftnäts kravbild<span className="sr-only"> (öppnas i nytt fönster)</span>
        </a>
        . Ingen pris- eller realtidsdata.
      </figcaption>
    </figure>
  );
}
