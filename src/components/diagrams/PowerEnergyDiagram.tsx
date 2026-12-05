/**
 * Effekt × tid = energi. Två batterier med samma energiinnehåll (2 MWh) men
 * olika effekt: ytan är densamma, formen avgör vilka marknader som passar.
 */
export function PowerEnergyDiagram() {
  // Skala: 1 h = 150 px, 1 MW = 70 px
  const H = 150;
  const MW = 70;
  const base = 190;
  return (
    <figure className="border border-line bg-card p-5 sm:p-8">
      {/* Etiketterna är ritade i viewBox-enheter (12–15). Diagrammet visas därför
          aldrig smalare än sin viewBox (skala ≥ 1, text ≥ 12 px) och rullar i sidled
          på smala skärmar. Steg 5 ser över geometrin. */}
      <div
        className="overflow-x-auto"
        role="region"
        aria-label="Diagram: effekt och energi"
        tabIndex={0}
      >
        <svg
          viewBox="0 0 640 250"
          className="w-full min-w-[40rem]"
          role="img"
          aria-label="Två batterier med samma energi, 2 megawattimmar. Det ena har 1 megawatt effekt och räcker 2 timmar. Det andra har 2 megawatt effekt och räcker 1 timme."
        >
          {/* Axlar för A */}
          <g transform="translate(40 0)">
            <line x1="0" y1={base} x2={2 * H + 10} y2={base} stroke="#ccc6b8" />
            <line x1="0" y1={base} x2="0" y2="30" stroke="#ccc6b8" />
            <rect x="0" y={base - MW} width={2 * H} height={MW} fill="#f6e4d2" stroke="#9c4708" strokeWidth="1.5" />
            <text x={H} y={base - MW / 2 + 5} textAnchor="middle" fontSize="15" fontWeight="600" fill="#12251d">
              2 MWh
            </text>
            <text x="-8" y={base - MW + 4} textAnchor="end" fontSize="12" fill="#4a5a52" fontFamily="var(--font-geist-mono), monospace">1 MW</text>
            <text x={2 * H} y={base + 20} textAnchor="middle" fontSize="12" fill="#4a5a52" fontFamily="var(--font-geist-mono), monospace">2 h</text>
            <text x="0" y="20" fontSize="13" fontWeight="600" fill="#12251d">A · Lägre effekt, längre tid</text>
          </g>
          {/* Axlar för B */}
          <g transform="translate(380 0)">
            <line x1="0" y1={base} x2={H + 80} y2={base} stroke="#ccc6b8" />
            <line x1="0" y1={base} x2="0" y2="30" stroke="#ccc6b8" />
            <rect x="0" y={base - 2 * MW} width={H} height={2 * MW} fill="#ff861b" stroke="#9c4708" strokeWidth="1.5" />
            <text x={H / 2} y={base - MW + 5} textAnchor="middle" fontSize="15" fontWeight="600" fill="#12251d">
              2 MWh
            </text>
            <text x="-8" y={base - 2 * MW + 4} textAnchor="end" fontSize="12" fill="#4a5a52" fontFamily="var(--font-geist-mono), monospace">2 MW</text>
            <text x={H} y={base + 20} textAnchor="middle" fontSize="12" fill="#4a5a52" fontFamily="var(--font-geist-mono), monospace">1 h</text>
            <text x="0" y="20" fontSize="13" fontWeight="600" fill="#12251d">B · Högre effekt, kortare tid</text>
          </g>
          <text x="320" y="242" textAnchor="middle" fontSize="12" fill="#4a5a52" fontFamily="var(--font-geist-mono), monospace">
            effekt (MW) × tid (h) = energi (MWh)
          </text>
        </svg>
      </div>
      <figcaption className="type-small mt-5 text-ink-2">
        Samma energi, olika form. Lager B kan erbjuda dubbelt så mycket effekt men
        räcker hälften så länge – det påverkar vilka reserver som passar.
      </figcaption>
    </figure>
  );
}
