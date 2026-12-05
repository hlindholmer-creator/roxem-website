import { ButtonLink } from "@/components/ui/Button";
import { PulseMark } from "@/components/brand/Logo";
import { FrequencyVisualization } from "./FrequencyVisualization";

const trust = ["Aktiv förvaltning", "Intelligent optimering", "Transparent uppföljning"];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative isolate overflow-hidden bg-midnight text-snow"
    >
      <div
        aria-hidden="true"
        className="grid-lines-dark absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className="container-site grid items-center gap-14 pt-14 pb-20 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pt-24 lg:pb-28">
        <div className="lg:col-span-7 xl:col-span-6">
          <p className="type-label flex items-center gap-3 text-orange">
            <PulseMark className="h-4 w-8" />
            Aktiv förvaltning av energilager
          </p>
          <h1 id="hero-title" className="type-display mt-6 max-w-[14ch]">
            Frigör intäktspotentialen i ditt batterilager.
          </h1>
          <p className="type-lead mt-7 max-w-[36rem] text-mist">
            Roxem optimerar ditt energilager mot elmarknadens möjligheter. Vi hanterar
            tekniken, handeln och den löpande förvaltningen, så att du kan fokusera på
            din verksamhet.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/#berakna" size="lg" arrow>
              Räkna på ditt batterilager
            </ButtonLink>
            <ButtonLink href="/#sa-fungerar-det" variant="secondary-dark" size="lg">
              Så fungerar det
            </ButtonLink>
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-line-dark pt-6 text-[0.9375rem] text-mist">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-orange" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 xl:col-span-5 xl:col-start-8">
          <FrequencyVisualization />
        </div>
      </div>
    </section>
  );
}
