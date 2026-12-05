import { BookingCTA } from "@/components/home/BookingCTA";
import { PageIntro } from "@/components/layout/PageIntro";
import { Pending } from "@/components/ui/Pending";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TeamProfiles } from "@/components/team/TeamProfiles";
import { company } from "@/config/site";
import { buildMetadata, pages } from "@/lib/seo";

export const metadata = buildMetadata(pages.about);

const principles = [
  {
    title: "Transparens",
    text: "Du ska förstå vad ditt lager gör, varför och vad det ger. Vi redovisar hellre osäkerheter än lovar för mycket.",
  },
  {
    title: "Precision",
    text: "Stödtjänstmarknaderna kräver exakta leveranser. Vi arbetar noggrant med teknik, data och uppföljning.",
  },
  {
    title: "Långsiktighet",
    text: "Ett energilager är en investering över många år. Vi väger dagens intäkter mot batteriets livslängd och din verksamhets behov.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        crumb="Om oss"
        path="/om-oss"
        eyebrow="Om Roxem"
        title="Energikunnande för en elektrifierad värld."
        lead={`${company.brandName} är ett svenskt energiförvaltningsbolag med bas i ${company.address.city}. Vi hjälper ägare av batterilager att skapa värde på elmarknadens stödtjänst- och flexibilitetsmarknader.`}
      />

      <section aria-labelledby="varfor" className="section-y bg-paper">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <SectionHeading
            id="varfor"
            eyebrow="Varför Roxem finns"
            title="En ung marknad behöver erfarna förvaltare."
            className="lg:col-span-5"
          />
          <div className="prose-roxem text-ink-2 lg:col-span-6 lg:col-start-7">
            <p className="type-lead text-ink">
              Marknaden för stödtjänster är ung, och det är Roxem också. Men in i bolaget
              har vi med oss lång erfarenhet av energisystem och kunskap om Svenska
              kraftnäts behov och marknad för frekvensreglerande stödtjänster.
            </p>
            <p>
              Med Roxem vill vi ge företag möjlighet att tjäna pengar på effektiva
              batterilösningar som också kan användas för att effektivisera
              energianvändningen i den egna verksamheten.
            </p>
            <p>
              Elsystemet förändras snabbt. Mer väder­beroende produktion och ökad
              elektrifiering gör flexibilitet allt viktigare – och batterilager är en
              av de resurser som kan leverera den.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="arbetssatt" className="section-y bg-card">
        <div className="container-site">
          <SectionHeading
            id="arbetssatt"
            eyebrow="Så arbetar vi"
            title="Teknik och affär i samma hand."
            lead="Vi förenar förståelse för elsystemets fysik med erfarenhet av teknikbolag och affärsutveckling. Det gör att vi kan se till helheten – både den tekniska leveransen och den ekonomiska uppföljningen."
          />
          <div className="mt-6 max-w-xl">
            <Pending note="Principerna nedan är ett förslag från webbprojektet. Bekräfta, justera eller ersätt med Roxems egna värderingar." />
          </div>
          <ul className="mt-14 grid border-t border-ink md:grid-cols-3">
            {principles.map((p, i) => (
              <li
                key={p.title}
                className={`py-8 md:px-8 md:first:pl-0 md:last:pr-0 ${i > 0 ? "border-t border-line md:border-t-0 md:border-l" : ""}`}
              >
                <p className="type-label tabular text-orange-ink">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="type-heading-xs mt-3 text-ink">{p.title}</h3>
                <p className="mt-3 text-ink-2">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="team-rubrik" className="section-y bg-paper">
        <div className="container-site">
          <SectionHeading
            id="team-rubrik"
            eyebrow="Teamet"
            title="Människorna bakom Roxem."
            lead="Tillsammans har vi mer än sex decennier av erfarenhet från energibolag, kraftverk, industri och internationella teknikbolag."
          />
          <div className="mt-14 border-t border-ink pt-12">
            <TeamProfiles />
          </div>
        </div>
      </section>

      <BookingCTA
        title="Vill du veta mer om hur vi arbetar?"
        text="Berätta om ditt energilager eller din planerade investering, så återkommer vi."
      />
    </>
  );
}
