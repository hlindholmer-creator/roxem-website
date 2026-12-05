import Link from "next/link";
import { ArticleSection } from "@/components/layout/ArticleSection";
import { PageIntro } from "@/components/layout/PageIntro";
import { Pending } from "@/components/ui/Pending";
import { addressLines, company } from "@/config/site";
import { buildMetadata, pages } from "@/lib/seo";

export const metadata = buildMetadata(pages.privacy);

/**
 * STRUKTUR FÖR INTEGRITETSPOLICY – kräver granskning av Roxem (gärna med
 * juridiskt stöd) innan publicering. Avsnitt som är beroende av Roxems
 * faktiska behandling är markerade med <Pending>.
 */
export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        crumb="Integritetspolicy"
        path="/integritetspolicy"
        eyebrow="Integritet"
        title="Så behandlar vi dina personuppgifter."
        lead="Vi samlar bara in de uppgifter som behövs för att kunna svara dig, och vi använder inga spårningscookies."
      />

      <div className="bg-card">
        <div className="container-site py-16 lg:py-24">
          <div className="mx-auto max-w-[46rem]">
            <Pending note="Hela policyn är ett strukturerat utkast. Den ska granskas av Roxem innan publicering. Markerade avsnitt kräver uppgifter om Roxems faktiska behandling." />

            <ArticleSection id="ansvarig" index="01" title="Personuppgiftsansvarig">
              <p>
                Personuppgiftsansvarig för behandlingen som beskrivs här är{" "}
                {company.legalName ?? company.brandName}
                {company.orgNumber ? ` (org.nr ${company.orgNumber})` : ""},{" "}
                {addressLines.join(", ")}. Du når oss på{" "}
                <a href={`mailto:${company.email}`}>{company.email}</a>.
              </p>
              <Pending note="Juridiskt bolagsnamn och organisationsnummer för den personuppgiftsansvarige (company.legalName / company.orgNumber)." />
            </ArticleSection>

            <ArticleSection id="uppgifter" index="02" title="Vilka uppgifter vi behandlar">
              <p>När du kontaktar oss via formuläret på webbplatsen behandlar vi:</p>
              <ul>
                <li>namn, företag och e-postadress</li>
                <li>telefonnummer, om du väljer att lämna det</li>
                <li>om du har ett befintligt eller planerat batterilager</li>
                <li>ditt meddelande</li>
                <li>
                  värden från kalkylatorn (effekt, energi, användning med mera), om du
                  väljer att bifoga dem
                </li>
              </ul>
              <p>
                För att skydda formuläret mot missbruk används din IP-adress tillfälligt
                för att begränsa antalet inskick. Den sparas inte tillsammans med din
                förfrågan.
              </p>
            </ArticleSection>

            <ArticleSection id="andamal" index="03" title="Varför vi behandlar uppgifterna">
              <p>
                Vi använder uppgifterna för att besvara din förfrågan, ge en bedömning
                av ditt energilager och, om du vill, inleda ett samarbete.
              </p>
              <p>
                Den rättsliga grunden är vårt berättigade intresse av att kunna svara
                på förfrågningar och föra affärsdialoger, eller – när det är aktuellt –
                att vidta åtgärder inför ett avtal på din begäran.
              </p>
              <Pending note="Bekräfta rättslig grund och om uppgifterna används för något ytterligare ändamål (t.ex. nyhetsutskick – kräver i så fall samtycke)." />
            </ArticleSection>

            <ArticleSection id="lagring" index="04" title="Hur länge vi sparar uppgifterna">
              <Pending
                note="Ange konkret lagringstid för förfrågningar som inte leder till avtal, och för kunduppgifter."
                fallback={
                  <p>
                    Vi sparar uppgifterna så länge det behövs för att hantera din
                    förfrågan och en eventuell fortsatt affärsrelation, och raderar dem
                    därefter.
                  </p>
                }
              />
            </ArticleSection>

            <ArticleSection id="mottagare" index="05" title="Vilka som kan ta del av uppgifterna">
              <p>
                Uppgifterna behandlas av Roxem. Vi anlitar leverantörer för drift av
                webbplatsen och för att ta emot förfrågningar. De behandlar uppgifterna
                för vår räkning och får inte använda dem för egna syften. Vi säljer
                aldrig personuppgifter.
              </p>
              <Pending note="Lista faktiska personuppgiftsbiträden (t.ex. Vercel för drift, Resend eller CRM för förfrågningar) och om uppgifter överförs utanför EU/EES samt med vilket skydd (t.ex. EU:s standardavtalsklausuler eller Data Privacy Framework)." />
            </ArticleSection>

            <ArticleSection id="cookies" index="06" title="Cookies och lokal lagring">
              <p>
                Webbplatsen använder inga cookies för spårning, analys eller
                marknadsföring.
              </p>
              <p>
                Om du använder kalkylatorn och går vidare till kontaktformuläret sparas
                dina värden tillfälligt i webbläsarens sessionslagring, så att de kan
                följa med din förfrågan. De lämnar inte din enhet förrän du skickar
                formuläret, och raderas när du stänger fliken.
              </p>
              <Pending note="Om webbanalys eller andra tredjepartstjänster läggs till senare måste detta avsnitt uppdateras och samtycke inhämtas där det krävs." />
            </ArticleSection>

            <ArticleSection id="rattigheter" index="07" title="Dina rättigheter">
              <p>Du har rätt att:</p>
              <ul>
                <li>få veta vilka uppgifter vi behandlar om dig (registerutdrag)</li>
                <li>få felaktiga uppgifter rättade</li>
                <li>få uppgifter raderade, när de inte längre behövs</li>
                <li>begära att behandlingen begränsas</li>
                <li>invända mot behandling som grundar sig på berättigat intresse</li>
                <li>få ut uppgifter du själv lämnat i ett maskinläsbart format</li>
              </ul>
              <p>
                Kontakta oss på <a href={`mailto:${company.email}`}>{company.email}</a>{" "}
                om du vill använda dina rättigheter. Är du missnöjd med hur vi
                behandlar dina uppgifter kan du vända dig till{" "}
                <a href="https://www.imy.se" target="_blank" rel="noopener noreferrer">
                  Integritetsskyddsmyndigheten (IMY)
                  <span className="sr-only"> (öppnas i nytt fönster)</span>
                </a>
                .
              </p>
            </ArticleSection>

            <ArticleSection id="andringar" index="08" title="Ändringar">
              <p>
                Vi kan komma att uppdatera policyn. Den senaste versionen finns alltid
                på den här sidan.
              </p>
              <Pending note="Ange datum för senaste uppdatering när policyn är fastställd." />
              <p>
                Har du frågor? <Link href="/kontakt">Kontakta oss</Link>.
              </p>
            </ArticleSection>
          </div>
        </div>
      </div>
    </>
  );
}
