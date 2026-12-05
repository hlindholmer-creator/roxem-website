/**
 * Illustrerar hur optimeringen arbetar inom ramar: en del av effekten är
 * reserverad för den egna verksamheten, och laddnivån hålls inom ett
 * arbetsfönster. Procentsatserna är ett EXEMPEL, inte en rekommendation.
 */
const power = [
  { label: "Egen verksamhet", share: 35, cls: "bg-ink text-snow" },
  { label: "Marginal", share: 10, cls: "bg-[repeating-linear-gradient(135deg,#ccc6b8_0_2px,transparent_2px_6px)] text-ink" },
  { label: "Erbjuds marknaden", share: 55, cls: "bg-orange text-midnight" },
];

const soc = [
  { label: "Undre gräns", share: 10, cls: "bg-[repeating-linear-gradient(135deg,#ccc6b8_0_2px,transparent_2px_6px)]" },
  { label: "Arbetsfönster", share: 80, cls: "bg-card" },
  { label: "Övre gräns", share: 10, cls: "bg-[repeating-linear-gradient(135deg,#ccc6b8_0_2px,transparent_2px_6px)]" },
];

export function CapacityAllocation() {
  return (
    <figure className="border border-line bg-paper p-5 sm:p-8">
      <div
        role="img"
        aria-label="Exempel: 35 procent av effekten är reserverad för den egna verksamheten, 10 procent är marginal och 55 procent erbjuds marknaden. Laddnivån hålls inom ett arbetsfönster mellan 10 och 90 procent."
      >
        <div aria-hidden="true">
          <p className="type-label text-ink-2">Effekt</p>
          <div className="mt-3 flex h-12 w-full overflow-hidden border border-ink/80">
            {power.map((p) => (
              <div
                key={p.label}
                className={`flex items-center overflow-hidden px-2 text-caption font-medium whitespace-nowrap sm:px-3 sm:text-small ${p.cls}`}
                style={{ width: `${p.share}%` }}
              >
                <span className="truncate">{p.share >= 30 ? p.label : ""}</span>
              </div>
            ))}
          </div>
          <div className="type-caption mt-2 flex text-ink-2">
            {power.map((p) => (
              <span key={p.label} style={{ width: `${p.share}%` }} className="tabular truncate pr-2">
                {p.share} %{p.share < 30 ? ` ${p.label.toLowerCase()}` : ""}
              </span>
            ))}
          </div>

          <p className="type-label mt-8 text-ink-2">Laddnivå</p>
          <div className="mt-3 flex h-12 w-full overflow-hidden border border-ink/80">
            {soc.map((s) => (
              <div
                key={s.label}
                className={`flex items-center justify-center text-caption font-medium text-ink sm:text-small ${s.cls}`}
                style={{ width: `${s.share}%` }}
              >
                {s.share >= 30 ? s.label : ""}
              </div>
            ))}
          </div>
          <div className="type-caption tabular relative mt-2 h-4 text-ink-2">
            <span className="absolute left-0">0 %</span>
            <span className="absolute left-[10%] -translate-x-1/2">10 %</span>
            <span className="absolute left-[90%] -translate-x-1/2">90 %</span>
            <span className="absolute right-0 hidden sm:block">100 %</span>
          </div>
        </div>
      </div>
      <figcaption className="type-small mt-6 text-ink-2">
        Exempel. Fördelningen bestäms individuellt för varje lager utifrån din
        verksamhet, batteritillverkarens villkor och marknadens krav.
      </figcaption>
    </figure>
  );
}
