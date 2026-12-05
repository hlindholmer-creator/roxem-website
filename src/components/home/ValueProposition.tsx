import { SectionHeading } from "@/components/ui/SectionHeading";

const yours = [
  "Din kärnverksamhet",
  "Dina operativa behov",
  "Dina investeringsbeslut",
  "Uppföljning av energilagrets resultat",
];

const ours = [
  "Teknisk integration",
  "Marknadsanalys",
  "Löpande optimering",
  "Hantering av relevanta marknadsprocesser",
  "Rapportering och uppföljning",
];

export function ValueProposition() {
  return (
    <section aria-labelledby="vardet" className="section-y bg-paper">
      <div className="container-site">
        <SectionHeading
          id="vardet"
          index="04"
          eyebrow="Ett enklare sätt att äga energilager"
          title="Du äger batteriet. Vi hanterar komplexiteten."
          lead="Att delta på elmarknadens stödtjänstmarknader kräver prognoser, budgivning, styrning, prekvalificering och uppföljning – varje dag. Med Roxem behöver du inte bygga den kompetensen själv."
        />

        <div className="mt-16 grid border-t border-ink lg:grid-cols-2">
          <div className="reveal py-10 lg:pr-14">
            <p className="type-label text-ink-2">Ditt fokus</p>
            <ul className="mt-6 divide-y divide-line">
              {yours.map((item, i) => (
                <li key={item} className="flex items-baseline gap-5 py-4">
                  <span className="tabular font-mono text-xs text-ink-2" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xl tracking-tight text-ink">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal on-dark relative bg-midnight px-6 py-10 text-snow sm:px-10 lg:px-14">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-orange" />
            <p className="type-label text-orange">Roxems fokus</p>
            <ul className="mt-6 divide-y divide-line-dark">
              {ours.map((item, i) => (
                <li key={item} className="flex items-baseline gap-5 py-4">
                  <span className="tabular font-mono text-xs text-mist" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xl tracking-tight">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 max-w-[44rem] text-ink-2">
          Resultatet är ett energilager som arbetar för dig – och som fortsätter att
          göra nytta i den egna verksamheten – utan att du behöver ha all kompetens om
          marknaderna eller administrera lagret själv.
        </p>
      </div>
    </section>
  );
}
