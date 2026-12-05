import { MarketTimescale } from "@/components/diagrams/MarketTimescale";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { otherOpportunities, reserveMarkets } from "@/content/markets";

const summary = [
  {
    term: "FCR-N och FCR-D",
    text: "Frekvenshållning. Batteriet svarar automatiskt på frekvensavvikelser – i normal drift (N) eller vid störningar (D).",
    ids: ["fcr-n", "fcr-d-upp", "fcr-d-ned"],
  },
  {
    term: "aFRR",
    text: "Automatisk återställning. För tillbaka frekvensen till 50 Hz via en styrsignal från Svenska kraftnät.",
    ids: ["afrr"],
  },
  {
    term: "mFRR",
    text: "Manuell återställning. Avlastar de automatiska reserverna vid större och längre obalanser.",
    ids: ["mfrr"],
  },
];

export function MarketOverview() {
  const minBid = (ids: string[]) =>
    Math.min(...reserveMarkets.filter((m) => ids.includes(m.id)).map((m) => m.minBidMw));

  return (
    <section aria-labelledby="marknaderna" className="on-dark section-y bg-midnight text-snow">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="marknaderna"
            index="05"
            eyebrow="Intelligent energiförvaltning"
            title="Anpassad för en elmarknad i ständig förändring."
            tone="dark"
            className="lg:col-span-7"
          />
          <p className="type-lead text-mist lg:col-span-5">
            Vilka marknader ett batterilager kan delta på beror på dess tekniska
            förmåga, avtal och prekvalificering. Marknaderna arbetar på helt olika
            tidsskalor, och var värdet finns kan förändras över tid.
          </p>
        </div>

        <div className="mt-14 border border-line-dark p-5 sm:p-8 lg:mt-16">
          <MarketTimescale />
        </div>

        <dl className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {summary.map((s) => (
            <div key={s.term} className="border-t border-line-dark-2 pt-5">
              <dt className="font-mono text-sm font-medium text-orange">{s.term}</dt>
              <dd className="mt-3 text-[0.9375rem] leading-relaxed text-mist">{s.text}</dd>
              <dd className="tabular mt-3 font-mono text-xs text-mist">
                Minsta bud {minBid(s.ids).toLocaleString("sv-SE")} MW
              </dd>
            </div>
          ))}
          <div className="border-t border-line-dark-2 pt-5">
            <dt className="font-mono text-sm font-medium text-orange">Lokal flex och elpris</dt>
            <dd className="mt-3 text-[0.9375rem] leading-relaxed text-mist">
              {otherOpportunities[0].plain.split(".")[0]}. Därtill kan lagret
              optimeras mot elpriset och dina nätavgifter.
            </dd>
          </div>
        </dl>

        <div className="mt-14 flex flex-col gap-6 border-t border-line-dark pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[40rem] text-[0.9375rem] text-mist">
            I utvärderingen kartlägger vi vilka marknader som är relevanta för just ditt
            lager – och hur mixen kan förändras när marknaderna utvecklas.
          </p>
          <ButtonLink href="/marknaden" variant="secondary-dark" arrow>
            Läs mer om elmarknaden
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
