# Driftsättning

Webbplatsen är byggd för Vercel men fungerar på alla plattformar som kör Next.js 16
(Node.js ≥ 20.9). Alla sidor förrenderas statiskt; endast `/api/contact` körs på servern.

## 1. Vercel

1. Lägg koden i ett Git-repo och importera det i Vercel (Framework: Next.js).
2. Lägg in miljövariabler (Settings → Environment Variables), se nedan.
3. Deploya. Förhandsversioner får automatiskt `Disallow: /` i robots.txt.

## 2. Miljövariabler

| Variabel | Krävs | Beskrivning |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Ja | `https://www.roxem.se` – canonical, sitemap, OG |
| `RESEND_API_KEY` | En leveransväg krävs | API-nyckel från resend.com |
| `CONTACT_FROM_EMAIL` | med Resend | Verifierad avsändare, t.ex. `Roxem webb <webb@roxem.se>` |
| `CONTACT_TO_EMAIL` | Nej | Mottagare, standard `info@roxem.se`. Flera separeras med komma |
| `LEAD_WEBHOOK_URL` | En leveransväg krävs | Alternativ/komplement: CRM- eller automationswebhook (JSON) |
| `LEAD_WEBHOOK_SECRET` | Nej | Skickas som `Authorization: Bearer …` |
| `NEXT_PUBLIC_BOOKING_URL` | Nej | Extern bokningslänk. Tom → "Boka ett samtal" leder till kontaktsidan |
| `NEXT_PUBLIC_CALCULATOR_DEMO` | Nej | Endast utveckling. Ignoreras i produktion |

Hemligheter får aldrig ha prefixet `NEXT_PUBLIC_`.

**Utan leveransväg** svarar `/api/contact` med 503 och formuläret visar ett ärligt
felmeddelande med e-postadressen. Inget inskick bekräftas som lyckat om det inte
levererats.

### Resend (rekommenderat för e-post)

1. Skapa konto, lägg till domänen `roxem.se` och lägg in DNS-posterna (SPF/DKIM).
2. Skapa API-nyckel med endast sändrättighet.
3. Sätt `RESEND_API_KEY` och `CONTACT_FROM_EMAIL`.

## 3. Skydd mot skräppost

- Dolt fält (honeypot) och minsta ifyllnadstid (2,5 s).
- Hastighetsbegränsning: 5 förfrågningar per IP och 10 minuter, **per serverinstans**.
  För starkare skydd: aktivera Vercel Firewall → Rate Limiting på `/api/contact`, eller
  byt `src/lib/contact/rate-limit.ts` mot delad lagring (t.ex. Upstash Redis).
- Validering sker alltid på servern; kroppen begränsas till 20 kB.

## 4. Domän och kundportalen – VIKTIGT

Kundsidan `https://www.roxem.se/kundsida` ligger hos nuvarande webbplatsleverantör
(Snowfire). När `www.roxem.se` pekas om till den nya webbplatsen slutar den adressen att
fungera. Innan DNS-bytet:

1. Ge kundportalen en egen adress (t.ex. `kund.roxem.se`) hos nuvarande leverantör, eller
   flytta den.
2. Uppdatera `company.customerPortalUrl` i `src/config/site.ts`.
3. Lägg eventuellt en redirect från `/kundsida` till den nya adressen i `next.config.ts`.

## 5. Bygga i begränsade miljöer

Bygget hämtar inga externa resurser (typsnitten är självhostade). Turbopack startar
PostCSS i en hjälpprocess som lyssnar på en lokal port; i sandlådor som blockerar det
kan `npx next build --webpack` användas.

## 6. Rekommenderade nästa steg

- Strikt Content-Security-Policy med nonce (via `proxy.ts`).
- Cookiefri webbanalys (t.ex. Vercel Web Analytics eller Plausible) – uppdatera
  integritetspolicyn först.
- Engelsk version enligt `src/config/i18n.ts`.
- Lighthouse/PageSpeed-mätning mot produktionsdomänen.
