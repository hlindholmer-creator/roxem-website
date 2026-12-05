# Uppgifter som Roxem behöver bekräfta eller leverera

Webbplatsen fungerar utan dessa uppgifter – saknade fält döljs eller visar en neutral,
sann formulering. Men de behövs för att sidan ska bli komplett. I utvecklingsläge
(`npm run dev`) syns varje öppen punkt som en streckad **BEKRÄFTAS AV ROXEM**-ruta.

## Verifierat från roxem.se (december 2026)

| Uppgift | Värde | Var |
| --- | --- | --- |
| E-post | info@roxem.se | `src/config/site.ts` |
| Adress | Österlånggatan 19, 542 30 Mariestad | `src/config/site.ts` |
| Kundsida | https://www.roxem.se/kundsida | `src/config/site.ts` |
| Team | Johan Magnusson, Jonas Palmér – biografier | `src/content/team.ts` |
| Tjänstefakta | Aktiv förvaltning erbjuds för energilager som Roxem validerat | `src/content/process.ts`, FAQ |

## Måste bekräftas före lansering

| # | Uppgift | Var den används | Fil |
| --- | --- | --- | --- |
| 1 | **Juridiskt bolagsnamn och organisationsnummer.** Registret visar flera Roxem-bolag; troligen *Roxem Energy Management AB, 559424-5960* (allabolag.se), men registrerad adress skiljer sig från roxem.se. | Sidfot, integritetspolicy, strukturerad data | `src/config/site.ts` |
| 2 | **Integritetspolicy:** personuppgiftsansvarig, rättslig grund, lagringstid, personuppgiftsbiträden (t.ex. Vercel, Resend/CRM), tredjelandsöverföring, datum. Bör granskas juridiskt. | `/integritetspolicy` | `src/app/integritetspolicy/page.tsx` |
| 3 | **Kundportalens adress efter flytt.** `/kundsida` ligger hos nuvarande leverantör och försvinner när domänen pekas om. | Sidhuvud, sidfot, kontakt | `src/config/site.ts` |
| 4 | **Officiell logotyp som SVG.** Nuvarande logotyp är återskapad i kod efter PNG-filen. | Sidhuvud, sidfot, favicon, OG-bild | `src/components/brand/Logo.tsx`, `src/app/icon.svg` |
| 5 | **Leveransväg för formuläret** (Resend-konto + verifierad avsändardomän, eller CRM-webhook). | `/kontakt` | `.env` – se `DEPLOYMENT.md` |

## Rekommenderas

| # | Uppgift | Fil |
| --- | --- | --- |
| 6 | Titlar för Johan och Jonas | `src/content/team.ts` |
| 7 | Porträtt med rätt att publicera (minst ett befintligt kommer från Mariestadstidningen) | `public/team/` + `src/content/team.ts` |
| 8 | Telefonnummer | `src/config/site.ts` |
| 9 | LinkedIn (företag och/eller personer) | `src/config/site.ts`, `src/content/team.ts` |
| 10 | Bokningslänk (Calendly, Microsoft Bookings …) | `NEXT_PUBLIC_BOOKING_URL` |
| 11 | Faktisk introduktionsprocess (de fyra stegen) | `src/content/process.ts` |
| 12 | Ansvarsfördelning kund/Roxem ("Ditt fokus / Roxems fokus") | `src/components/home/ValueProposition.tsx` |
| 13 | Ersättningsmodell, avtalstid, kostnader – FAQ "Hur fungerar ersättningen?" och "Vad kostar tjänsten?" (`needsConfirmation`) | `src/content/faq.ts`, `/tjansten#kommersiellt` |
| 14 | Hur kunden ändrar tillgänglighet; vad som rapporteras på kundsidan | `/tjansten` |
| 15 | Vilka marknader Roxem är prekvalificerat/aktivt på (`roxemActive`) | `src/content/markets.ts` |
| 16 | Verifierade mätvärden (MW under förvaltning, antal lager), kundcase, partners | `src/content/credibility.ts` |
| 17 | Om första samtalet är kostnadsfritt | `src/components/home/BookingCTA.tsx` |
| 18 | Värderingar på Om oss (förslag: Transparens, Precision, Långsiktighet) | `src/app/om-oss/page.tsx` |
| 19 | Verifierat prisunderlag för kalkylatorns intäktsläge | `docs/CALCULATOR.md` |

## Källor för marknadsinformation

Tekniska krav (minsta bud, aktivering, uthållighet) kommer från Svenska kraftnät,
*Översiktlig kravbild för reserver*, uppdaterad november 2026. Kontrollera mot
svk.se vid varje innehållsrevision: `src/content/markets.ts`.
