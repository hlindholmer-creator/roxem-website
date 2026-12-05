import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevenueCalculator } from "./RevenueCalculator";

export function CalculatorSection() {
  return (
    <section
      id="berakna"
      aria-labelledby="berakna-rubrik"
      className="on-dark section-y scroll-mt-16 bg-navy text-snow"
    >
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="berakna-rubrik"
            index="03"
            eyebrow="Beräkna potentialen"
            title="Vad kan ditt batterilager generera?"
            tone="dark"
            className="lg:col-span-7"
          />
          <p className="type-lead text-mist lg:col-span-5">
            Utforska förutsättningarna för ditt energilager och få en bättre bild av
            dess möjliga intäktspotential. Ange effekt och energi – de är två olika
            saker och avgör tillsammans vilka marknader som är möjliga.
          </p>
        </div>
        <div className="mt-14 lg:mt-16">
          <RevenueCalculator />
        </div>
      </div>
    </section>
  );
}
