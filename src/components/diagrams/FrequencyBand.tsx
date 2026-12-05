import { SVK_SOURCE } from "@/content/markets";

/**
 * Frekvensband där olika reserver aktiveras.
 * Källa: Svenska kraftnät, Översiktlig kravbild för reserver (nov 2026).
 */
const MIN = 49.4;
const MAX = 50.6;
const pos = (f: number) => ((f - MIN) / (MAX - MIN)) * 100;

const ticks = [49.5, 49.7, 49.9, 50.0, 50.1, 50.3, 50.5];

type Band = { label: string; from: number; to: number; tone: "orange" | "outline" | "soft" };

const rows: { name: string; bands: Band[] }[] = [
  { name: "Normaldrift", bands: [{ label: "FCR-N", from: 49.9, to: 50.1, tone: "orange" }] },
  {
    name: "Störning",
    bands: [
      { label: "FCR-D upp", from: 49.5, to: 49.9, tone: "outline" },
      { label: "FCR-D ned", from: 50.1, to: 50.5, tone: "outline" },
    ],
  },
  { name: "Snabbt fall", bands: [{ label: "FFR", from: 49.5, to: 49.7, tone: "soft" }] },
];

const fmt = (f: number) => f.toFixed(1).replace(".", ",");

/* Med 12 px etiketter får grannetiketterna kring 50,0 inte plats (0,1 Hz ≈ 30 px).
   Under 640 px visas 49,5 / 50,0 / 50,5; därefter alla utom 50,0, som redan
   markeras av den orange mittlinjen. Steg 5 ser över axeln. */
const tickVisibility = (t: number) =>
  t === 50 ? "sm:hidden" : t === 49.5 || t === 50.5 ? "" : "hidden sm:block";

export function FrequencyBand({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const text = dark ? "text-mist" : "text-ink-2";
  const strong = dark ? "text-snow" : "text-ink";
  const rule = dark ? "bg-line-dark-2" : "bg-line-strong";

  const toneCls: Record<Band["tone"], string> = {
    orange: "bg-orange text-midnight",
    outline: dark
      ? "border border-mist/60 text-snow bg-white/5"
      : "border border-ink/40 text-ink bg-card",
    soft: dark ? "bg-navy-2 text-snow border border-line-dark-2" : "bg-ink text-snow",
  };

  return (
    <figure>
      <div
        role="img"
        aria-label="Frekvensband: FCR-N aktiveras mellan 49,9 och 50,1 hertz. FCR-D upp aktiveras mellan 49,9 och 49,5 hertz och FCR-D ned mellan 50,1 och 50,5 hertz. FFR hanterar snabba fall ner mot 49,5–49,7 hertz."
      >
        <div className="space-y-2.5">
          {rows.map((row) => (
            <div key={row.name} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 sm:grid-cols-[6.5rem_1fr]">
              <span className={`type-caption ${text}`} aria-hidden="true">
                {row.name}
              </span>
              <div className="relative h-8">
                <span aria-hidden="true" className={`absolute top-1/2 h-px w-full ${rule}`} />
                <span
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 w-px bg-orange"
                  style={{ left: `${pos(50)}%` }}
                />
                {row.bands.map((b) => (
                  <span
                    key={b.label}
                    aria-hidden="true"
                    className={`type-data-sm absolute top-0 bottom-0 flex items-center justify-center overflow-hidden rounded-[2px] font-medium whitespace-nowrap ${toneCls[b.tone]}`}
                    style={{ left: `${pos(b.from)}%`, width: `${pos(b.to) - pos(b.from)}%` }}
                  >
                    {b.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-[5.5rem_1fr] gap-3 sm:grid-cols-[6.5rem_1fr]" aria-hidden="true">
          <span className={`type-caption ${text}`}>Hz</span>
          <div className="relative h-5">
            {ticks.map((t) => (
              <span
                key={t}
                className={`type-data-sm absolute -translate-x-1/2 ${
                  t === 50 ? strong + " font-medium" : text
                } ${tickVisibility(t)}`}
                style={{ left: `${pos(t)}%` }}
              >
                {fmt(t)}
              </span>
            ))}
          </div>
        </div>
      </div>
      <figcaption className={`type-caption mt-4 ${text}`}>
        Aktiveringsintervall enligt{" "}
        <a
          href={SVK_SOURCE.url}
          className="underline underline-offset-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          Svenska kraftnät
          <span className="sr-only"> (öppnas i nytt fönster)</span>
        </a>
        , kravbild uppdaterad november 2026.
      </figcaption>
    </figure>
  );
}
