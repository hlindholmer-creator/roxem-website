import Link from "next/link";
import { FrequencyBand } from "@/components/diagrams/FrequencyBand";
import { MarketTimescale } from "@/components/diagrams/MarketTimescale";
import { PowerEnergyDiagram } from "@/components/diagrams/PowerEnergyDiagram";
import { BookingCTA } from "@/components/home/BookingCTA";
import { ArticleSection } from "@/components/layout/ArticleSection";
import { PageIntro } from "@/components/layout/PageIntro";
import { TableOfContents } from "@/components/layout/TableOfContents";
import { ButtonLink } from "@/components/ui/Button";
import { reserveMarkets, SVK_SOURCE } from "@/content/markets";
import { buildMetadata, pages } from "@/lib/seo";

export const metadata = buildMetadata(pages.market);

const toc = [
  { id: "balans", label: "Varför balansen är viktig" },
  { id: "femtio-hertz", label: "Vad 50 Hz betyder" },
  { id: "batterier", label: "Hur batterier kan bidra" },
  { id: "stodtjanster", label: "Stödtjänsterna" },
  { id: "effekt-energi", label: "Effekt och energi" },
  { id: "prekvalificering", label: "Prekvalificering" },
  { id: "intakter-varierar", label: "Varför intäkterna varierar" },
  { id: "begransningar", label: "Tekniska begränsningar" },
  { id: "kallor", label: "Källor" },
];

const sources = [
  { title: "Svenska kraftnät – Om olika reserver", url: SVK_SOURCE.url },
  ...reserveMarkets.map((m) => ({ title: `Svenska kraftnät – ${m.short}`, url: m.sourceUrl })),
  {
    title: "Svenska kraftnät – BSP-avtal och tekniska krav",
    url: "https://www.svk.se/aktorsportalen/leverantoravbalanstjanster/bspavtal/",
  },
];

const directionLabel: Record<string, string> = {
  upp: "Upp",
  ned: "Ned",
  symmetrisk: "Upp och ned (symmetrisk)",
  "upp och/eller ned": "Upp och/eller ned",
};

export default function MarketPage() {
  return (
    <>
      <PageIntro
        crumb="Elmarknaden"
        path="/marknaden"
        eyebrow="Elmarknaden och stödtjänster"
        title="Så håller elsystemet balansen – och så kan ditt batteri bidra."
        lead="En genomgång på enkel svenska av frekvens, stödtjänster och vad som avgör om ett batterilager kan delta."
      />

      <div className="bg-card">
        <div className="container-site grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <aside className="min-w-0 lg:col-span-3">
            <TableOfContents items={toc} />
          </aside>

          <article className="min-w-0 lg:col-span-8 lg:col-start-5">
            <ArticleSection id="balans" index="01" title="Varför balansen är viktig">
              <p>
                El kan inte lagras i själva nätet. I varje ögonblick måste lika mycket
                el produceras som förbrukas. Blir det obalans – för att ett kraftverk
                löser ut, vinden mojnar eller förbrukningen ökar snabbt – syns det
                direkt i nätets frekvens.
              </p>
              <p>
                Svenska kraftnät är systemansvarig för elen i Sverige och ansvarar för
                att balansen upprätthålls. För det köper man olika typer av reserver
                från elmarknadens aktörer, huvudsakligen genom budgivning på de så
                kallade balansmarknaderna.
              </p>
            </ArticleSection>

            <ArticleSection id="femtio-hertz" index="02" title="Vad 50 Hz betyder">
              <p>
                Det nordiska elsystemet arbetar med en nominell frekvens på 50 hertz.
                Är förbrukningen större än produktionen sjunker frekvensen; är
                produktionen större stiger den. Ju större avvikelse, desto fler
                reserver aktiveras.
              </p>
            </ArticleSection>
            <div className="-mt-8 mb-16 border border-line bg-paper p-5 sm:p-8">
              <FrequencyBand />
            </div>

            <ArticleSection id="batterier" index="03" title="Hur batterier kan bidra">
              <p>
                Ett batteri kan gå från laddning till urladdning på bråkdelen av en
                sekund och utan bränsle. Det gör batterilager tekniskt väl lämpade för
                de snabba reserverna, där resursen ska svara automatiskt på
                frekvensavvikelser.
              </p>
              <p>
                Begränsningen är energiinnehållet: ett batteri kan bara leverera så
                länge det har laddning kvar – eller ta emot så länge det inte är fullt.
                Därför spelar både effekt och energi roll.
              </p>
            </ArticleSection>

            <ArticleSection id="stodtjanster" index="04" title="Stödtjänsterna i korthet">
              <p>
                Stödtjänster – eller reserver – är kapacitet som Svenska kraftnät köper
                för att hålla frekvensen stabil. Ersättningen är i huvudsak för att
                kapaciteten hålls tillgänglig, och i vissa fall även för aktiverad
                energi. Tabellen sammanfattar de tekniska kraven.
              </p>
            </ArticleSection>
            <div className="-mt-8 mb-6">
              <div
                className="overflow-x-auto border border-line"
                role="region"
                aria-labelledby="reserv-tabell"
                tabIndex={0}
              >
                <table className="type-small w-full min-w-[44rem] border-collapse text-left">
                  <caption id="reserv-tabell" className="sr-only">
                    Tekniska krav för Svenska kraftnäts reserver, november 2026
                  </caption>
                  <thead className="bg-paper">
                    <tr className="border-b border-line">
                      {["Reserv", "Riktning", "Minsta bud", "Aktivering", "Uthållighet"].map((h) => (
                        <th key={h} scope="col" className="type-label px-4 py-3 font-medium text-ink-2">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {reserveMarkets.map((m) => (
                      <tr key={m.id} className="border-b border-line last:border-0 align-top">
                        <th scope="row" className="px-4 py-4 font-normal">
                          <span className="type-data block text-ink">{m.short}</span>
                          <span className="type-small mt-1 block text-ink-2">{m.name}</span>
                        </th>
                        <td className="px-4 py-4 text-ink-2">{directionLabel[m.direction]}</td>
                        <td className="tabular px-4 py-4 whitespace-nowrap text-ink">
                          {m.minBidMw.toLocaleString("sv-SE")} MW
                        </td>
                        <td className="px-4 py-4 text-ink-2">{m.activationLabel}</td>
                        <td className="px-4 py-4 text-ink-2">{m.enduranceLabel}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="type-small mt-3 text-ink-2">
                Källa:{" "}
                <a href={SVK_SOURCE.url} className="text-orange-ink underline underline-offset-2" target="_blank" rel="noopener noreferrer">
                  {SVK_SOURCE.title}
                  <span className="sr-only"> (öppnas i nytt fönster)</span>
                </a>
                . Förenklad sammanfattning – fullständiga krav finns i Svenska
                kraftnäts avtal och tekniska dokument.
              </p>
            </div>

            <div className="my-16">
              <ul className="space-y-8">
                {reserveMarkets.map((m) => (
                  <li key={m.id} className="grid gap-2 sm:grid-cols-[7rem_1fr]">
                    <span className="type-data text-orange-ink">{m.short}</span>
                    <p className="text-ink-2">{m.plain}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="on-dark mb-16 bg-midnight p-5 text-snow sm:p-8">
              <p className="type-label mb-6 text-mist">Tidsskalor</p>
              <MarketTimescale />
            </div>

            <ArticleSection id="effekt-energi" index="05" title="Effekt och energi är olika saker">
              <p>
                <strong className="text-ink">Effekt</strong> (kW eller MW) är hur
                mycket el batteriet kan leverera eller ta emot i varje ögonblick.{" "}
                <strong className="text-ink">Energi</strong> (kWh eller MWh) är hur
                mycket el det kan lagra. Energi delat med effekt ger hur länge
                batteriet kan leverera på full effekt.
              </p>
              <p>
                Reserverna ställer krav på båda: en minsta budstorlek i effekt och en
                uthållighet i tid. Ett lager med hög effekt men kort varaktighet kan
                därför passa vissa reserver bättre än andra.
              </p>
            </ArticleSection>
            <div className="-mt-8 mb-16">
              <PowerEnergyDiagram />
            </div>

            <ArticleSection id="prekvalificering" index="06" title="Vad prekvalificering innebär">
              <p>
                Innan en resurs får leverera en reserv måste den visa att den klarar
                kraven. Prekvalificeringen omfattar tester av hur snabbt och exakt
                resursen reagerar, krav på mätning och kommunikation samt
                dokumentation. Den görs per reserv och leverantören av
                balanstjänster behöver ha avtal med Svenska kraftnät.
              </p>
              <p>
                Små resurser kan ofta delta genom att aggregeras – flera lager
                samordnas och budas tillsammans.
              </p>
            </ArticleSection>

            <ArticleSection id="intakter-varierar" index="07" title="Varför intäkterna varierar">
              <ul>
                <li>
                  <strong className="text-ink">Utbud och efterfrågan.</strong> När fler
                  batterier ansluts till samma marknad sjunker ofta priserna där.
                </li>
                <li>
                  <strong className="text-ink">Systemets behov.</strong> Behovet av
                  reserver förändras med elproduktionens sammansättning, väder och
                  säsong.
                </li>
                <li>
                  <strong className="text-ink">Regelverk.</strong> Produkter, krav och
                  marknadsmodeller utvecklas, till exempel genom nordisk och europeisk
                  harmonisering.
                </li>
                <li>
                  <strong className="text-ink">Tillgänglighet.</strong> Ett lager
                  tjänar bara när det faktiskt är tillgängligt för marknaden.
                </li>
              </ul>
              <p>
                Historiska intäkter är därför ingen garanti för framtida intäkter. Det
                är också skälet till att vi inte publicerar generella intäktssiffror.
              </p>
            </ArticleSection>

            <ArticleSection id="begransningar" index="08" title="Tekniska begränsningar som påverkar">
              <ul>
                <li>Effekt och energi – avgör budstorlek och uthållighet.</li>
                <li>Reaktionstid och noggrannhet i styrsystem och växelriktare.</li>
                <li>Mätning och kommunikation enligt marknadens krav.</li>
                <li>Nätanslutningens kapacitet.</li>
                <li>Tillverkarens driftgränser och garantivillkor.</li>
                <li>Hur mycket kapacitet den egna verksamheten behöver.</li>
              </ul>
              <p>
                Vill du se hur ditt lager står sig mot reservernas grundkrav?{" "}
                <Link href="/#berakna">Gör en teknisk förhandsbedömning</Link>.
              </p>
            </ArticleSection>

            <section id="kallor" aria-labelledby="kallor-rubrik" className="scroll-mt-24 border-t border-line pt-10">
              <p className="type-label text-orange-ink" aria-hidden="true">
                09
              </p>
              <h2 id="kallor-rubrik" className="type-heading-sm mt-3 text-ink">
                Källor
              </h2>
              <ul className="mt-7 space-y-3">
                {sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} className="text-orange-ink underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                      {s.title}
                      <span className="sr-only"> (öppnas i nytt fönster)</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="type-small mt-6 text-ink-2">
                Uppgifterna kontrollerades mot Svenska kraftnät i december 2026.
                Kraven uppdateras regelbundet.
              </p>
              <div className="mt-10">
                <ButtonLink href="/kontakt" variant="secondary-light" arrow>
                  Prata med oss om ditt lager
                </ButtonLink>
              </div>
            </section>
          </article>
        </div>
      </div>

      <BookingCTA />
    </>
  );
}
