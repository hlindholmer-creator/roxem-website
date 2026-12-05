import Link from "next/link";
import { CapacityAllocation } from "@/components/diagrams/CapacityAllocation";
import { BookingCTA } from "@/components/home/BookingCTA";
import { JsonLd } from "@/components/JsonLd";
import { ArticleSection, InlineCTA } from "@/components/layout/ArticleSection";
import { PageIntro } from "@/components/layout/PageIntro";
import { TableOfContents } from "@/components/layout/TableOfContents";
import { ButtonLink } from "@/components/ui/Button";
import { Pending } from "@/components/ui/Pending";
import { bookingHref, bookingIsExternal } from "@/config/site";
import { buildMetadata, pages, serviceJsonLd } from "@/lib/seo";

export const metadata = buildMetadata(pages.service);

const toc = [
  { id: "aktiv-forvaltning", label: "Vad aktiv förvaltning innebär" },
  { id: "integration", label: "Teknisk integration" },
  { id: "marknadsdeltagande", label: "Marknadsdeltagande" },
  { id: "optimering", label: "Löpande optimering" },
  { id: "kontroll", label: "Din kontroll och tillgänglighet" },
  { id: "rapportering", label: "Övervakning och rapportering" },
  { id: "livslangd", label: "Batteriets livslängd" },
  { id: "kommersiellt", label: "Kommersiellt upplägg" },
  { id: "kom-igang", label: "Kom igång" },
];

const onboarding = [
  {
    title: "Uppgifter om lagret",
    text: "Effekt, energiinnehåll, batterikemi, växelriktare och styrsystem, samt hur lagret är anslutet till elnätet.",
  },
  {
    title: "Mätning och kommunikation",
    text: "Marknaderna ställer krav på mätnoggrannhet, upplösning och säker kommunikation. Vi går igenom vad som finns och vad som behövs.",
  },
  {
    title: "Driftvillkor",
    text: "Hur mycket av lagret som ska vara reserverat för din verksamhet, och vilka gränser tillverkarens garanti sätter.",
  },
  {
    title: "Prekvalificering",
    text: "Innan ett lager får leverera stödtjänster ska det testas och godkännas enligt Svenska kraftnäts krav för respektive reserv.",
  },
];

export default function ServicePage() {
  return (
    <>
      <PageIntro
        crumb="Tjänsten"
        path="/tjansten"
        eyebrow="Aktiv förvaltning av energilager"
        title="Ett energilager som arbetar – utan att du behöver driva det."
        lead="Vi tar hand om teknik, marknad och uppföljning, så att ditt batterilager kan skapa intäkter samtidigt som det gör nytta i din verksamhet."
      />

      <div className="bg-card">
        <div className="container-site grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <aside className="min-w-0 lg:col-span-3">
            <TableOfContents items={toc} />
          </aside>

          <article className="min-w-0 lg:col-span-8 lg:col-start-5">
            <ArticleSection id="aktiv-forvaltning" index="01" title="Vad aktiv förvaltning innebär">
              <p>
                Ett batterilager kan göra mer än att kapa effekttoppar eller lagra egen
                solel. När det inte behövs för din verksamhet kan dess flexibilitet
                erbjudas elsystemet – mot ersättning.
              </p>
              <p>
                Att göra det i praktiken kräver prognoser, budgivning, styrning i
                realtid, uppföljning av leveranser och kontakt med flera parter. Aktiv
                förvaltning betyder att Roxem tar ansvar för det arbetet åt dig, för
                energilager som vi har validerat.
              </p>
            </ArticleSection>

            <ArticleSection id="integration" index="02" title="Teknisk integration">
              <p>
                Lagret behöver kunna ta emot styrsignaler, rapportera mätvärden och
                reagera tillräckligt snabbt för de marknader det ska delta på. Vi
                kartlägger befintlig utrustning och hjälper till att ansluta lagret
                till de tekniska system och marknadsprocesser som krävs.
              </p>
              <p>
                Vilka anpassningar som behövs varierar mellan olika lager och
                leverantörer. Det klarläggs i utvärderingen, innan något åtagande görs.
              </p>
            </ArticleSection>

            <ArticleSection id="marknadsdeltagande" index="03" title="Marknadsdeltagande">
              <p>
                Svenska kraftnät köper flera typer av reserver för att hålla
                frekvensen nära 50 Hz. De skiljer sig åt i hur snabbt resursen ska
                reagera, hur länge den ska kunna leverera och hur stora bud som krävs.
                Därtill finns lokala flexibilitetsmarknader och möjligheten att
                optimera mot elpriset.
              </p>
              <ul>
                <li>Alla lager kan inte delta på alla marknader – tekniken avgör.</li>
                <li>Varje reserv kräver godkänd prekvalificering.</li>
                <li>Vilken mix som ger mest värde förändras över tid.</li>
              </ul>
              <p>
                Läs mer om de olika reserverna på sidan{" "}
                <Link href="/marknaden">Elmarknaden och stödtjänster</Link>.
              </p>
            </ArticleSection>

            <ArticleSection id="optimering" index="04" title="Löpande optimering inom tydliga ramar">
              <p>
                Optimeringen handlar om att välja var lagrets kapacitet gör mest nytta,
                timme för timme – men alltid inom de ramar vi kommit överens om. Ett
                bud som ser lönsamt ut är inget värt om det krockar med din
                verksamhets behov eller sliter onödigt på batteriet.
              </p>
              <p>
                Därför utgår vi från tre slags begränsningar: hur mycket effekt och
                energi som ska vara reserverad för dig, vilka laddnivåer och
                driftgränser tillverkaren tillåter, och vilka tekniska krav marknaden
                ställer.
              </p>
            </ArticleSection>

            <div className="-mt-6 mb-16">
              <CapacityAllocation />
            </div>

            <InlineCTA
              title="Vill du veta vad som gäller för ditt lager?"
              text="Börja med en teknisk förhandsbedömning, eller prata direkt med oss."
            >
              <ButtonLink href="/#berakna" variant="secondary-dark">
                Räkna på ditt lager
              </ButtonLink>
              <ButtonLink href={bookingHref} external={bookingIsExternal}>
                Boka ett samtal
              </ButtonLink>
            </InlineCTA>

            <div className="mt-16">
              <ArticleSection id="kontroll" index="05" title="Din kontroll och tillgänglighet">
                <p>
                  Du äger lagret och bestämmer ramarna. Vi kommer överens om hur stor
                  del som alltid ska finnas tillgänglig för din verksamhet, och vid
                  vilka tider. Behöver ramarna ändras – till exempel vid en ny
                  produktionslinje eller en säsongsvariation – justerar vi
                  planeringen.
                </p>
                <Pending note="Hur och med vilken framförhållning kunden kan ändra tillgängligheten (t.ex. via kundsidan eller kontakt) – beskriv den faktiska rutinen." />
              </ArticleSection>

              <ArticleSection id="rapportering" index="06" title="Övervakning och rapportering">
                <p>
                  Du ska kunna se vad lagret gör och vad det ger. Befintliga kunder har
                  tillgång till en kundsida där uppföljningen samlas.
                </p>
                <Pending note="Vilka uppgifter rapporteras (drift, leveranser, intäkter, cykler) och hur ofta? Komplettera när innehållet på kundsidan är bekräftat." />
              </ArticleSection>

              <ArticleSection id="livslangd" index="07" title="Batteriets livslängd">
                <p>
                  All användning påverkar ett batteri. Marknadsdeltagande innebär mer
                  aktiv drift, och hur stor påverkan blir beror på marknad,
                  laddnivåer, temperatur och batterikemi.
                </p>
                <p>
                  Vi tar hänsyn till tillverkarens garantivillkor och driftgränser i
                  optimeringen, och väger intäkten mot slitaget. Vi lovar inte att
                  degradering uteblir – men vi gör den synlig och hanterbar.
                </p>
              </ArticleSection>

              <ArticleSection id="kommersiellt" index="08" title="Kommersiellt upplägg">
                <p>
                  Upplägget anpassas efter lagret och dina förutsättningar. Vi
                  presenterar ett konkret förslag efter en första bedömning, så att du
                  kan fatta beslut på riktiga siffror.
                </p>
                <Pending note="Beskriv ersättningsmodellen (t.ex. andel av intäkt, fast avgift eller kombination), avtalstid och vem som bär vilka kostnader." />
              </ArticleSection>

              <section
                id="kom-igang"
                aria-labelledby="kom-igang-rubrik"
                className="scroll-mt-24 border-t border-line pt-10"
              >
                <p className="type-label text-orange-ink" aria-hidden="true">
                  09
                </p>
                <h2 id="kom-igang-rubrik" className="type-heading-sm mt-3 text-ink">
                  Kom igång: vad vi behöver veta
                </h2>
                <p className="type-body-lg mt-7 max-w-[40rem] text-ink-2">
                  I utvärderingen går vi igenom fyra områden. Du behöver inte ha alla
                  svar innan vi hörs – mycket tar vi fram tillsammans.
                </p>
                <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                  {onboarding.map((o, i) => (
                    <li key={o.title} className="border-t border-ink pt-5">
                      <p className="type-label tabular text-orange-ink">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="type-heading-xs mt-2 text-ink">{o.title}</h3>
                      <p className="type-body mt-2 text-ink-2">{o.text}</p>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </article>
        </div>
      </div>

      <BookingCTA />
      <JsonLd data={serviceJsonLd()} />
    </>
  );
}
