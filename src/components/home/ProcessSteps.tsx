import { SectionHeading } from "@/components/ui/SectionHeading";
import { processIcons } from "@/components/ui/icons";
import { processSteps } from "@/content/process";

export function ProcessSteps() {
  return (
    <section
      id="sa-fungerar-det"
      aria-labelledby="sa-fungerar-det-rubrik"
      className="section-y scroll-mt-16 bg-card"
    >
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="sa-fungerar-det-rubrik"
            index="02"
            eyebrow="Från energilager till intäktsmöjlighet"
            title="Fyra steg. Vi hanterar komplexiteten."
            className="lg:col-span-7"
          />
          <p className="type-lead text-ink-2 lg:col-span-4 lg:col-start-9">
            Du behöver inte kunna elmarknaden. Vi tar ansvar för helheten – från
            första analys till löpande uppföljning.
          </p>
        </div>

        <ol className="relative mt-16 grid gap-0 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* Horisontell förbindelselinje på skrivbord */}
          <span
            aria-hidden="true"
            className="draw-x absolute top-6 right-0 left-0 hidden h-px bg-line-strong lg:block"
          />
          {processSteps.map((step, i) => {
            const Icon = processIcons[step.icon];
            const last = i === processSteps.length - 1;
            return (
              <li key={step.number} className="reveal relative pl-20 lg:pl-0">
                {/* Vertikal linje på mobil */}
                {!last ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-12 bottom-0 left-6 w-px bg-line-strong lg:hidden"
                  />
                ) : null}
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 z-10 grid h-12 w-12 place-items-center border bg-card lg:relative ${
                    last ? "border-orange text-orange-ink" : "border-ink text-ink"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <div className={`${last ? "" : "pb-12"} lg:pb-0 lg:pt-8`}>
                  <p className="type-label tabular text-orange-ink">
                    {step.number}
                    <span className="sr-only"> av 04</span>
                  </p>
                  <h3 className="type-h3 mt-2 text-ink">{step.title}</h3>
                  <p className="mt-3 text-ink-2 lg:pr-4">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
