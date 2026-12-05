import { EnergyFlowDiagram } from "@/components/diagrams/EnergyFlowDiagram";
import { FrequencyBand } from "@/components/diagrams/FrequencyBand";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function OpportunitySection() {
  return (
    <section aria-labelledby="mojligheten" className="section-y bg-paper">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <SectionHeading
              id="mojligheten"
              index="01"
              eyebrow="Energilagret som investering"
              title="Ditt batteri kan göra mer än att lagra energi."
            />
            <div className="prose-roxem mt-8 max-w-[36rem] text-ink-2">
              <p>
                Det svenska elsystemet behöver en stabil balans mellan produktion och
                förbrukning. Batterilager kan bidra till den balansen genom att snabbt
                justera sin laddning och urladdning.
              </p>
              <p>
                Genom att tillgängliggöra den flexibiliteten på elmarknaden kan ditt
                batterilager skapa ytterligare intäktsmöjligheter.{" "}
                <strong className="font-semibold text-ink">
                  Roxem hjälper dig att ta vara på potentialen.
                </strong>
              </p>
            </div>
          </div>

          <aside
            aria-labelledby="femtio-hertz"
            className="reveal border-t border-ink pt-6 lg:col-span-5 lg:col-start-8 lg:mt-4"
          >
            <p className="type-label text-ink-2">Nominell frekvens i Norden</p>
            <p
              id="femtio-hertz"
              className="tabular mt-4 flex items-baseline gap-3 font-semibold tracking-[-0.05em] text-ink"
            >
              <span className="text-[clamp(5rem,4rem+5vw,8.5rem)] leading-[0.85]">50</span>
              <span className="text-3xl tracking-tight text-orange-ink">Hz</span>
            </p>
            <p className="type-body mt-5 max-w-[30rem] text-ink-2">
              När förbrukning och produktion är i balans ligger frekvensen på 50 Hz.
              Sjunker eller stiger den behövs resurser som snabbt kan justera sin
              effekt – precis det ett batteri är bra på.
            </p>
            <div className="mt-8">
              <FrequencyBand />
            </div>
          </aside>
        </div>

        <div className="mt-20 border-t border-line pt-12 lg:mt-24">
          <h3 className="type-heading-xs mb-8 text-ink">Så hänger det ihop</h3>
          <EnergyFlowDiagram />
        </div>
      </div>
    </section>
  );
}
