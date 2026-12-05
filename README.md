# Roxem – webbplats

Ny webbplats för Roxem (roxem.se): aktiv förvaltning av batterilager mot elmarknadens
stödtjänst- och flexibilitetsmarknader.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 4 ·
självhostade typsnitt (Poppins för rubriker, Inter för brödtext, Geist Mono för etiketter) · inga UI- eller animationsbibliotek.

## Kom igång

```bash
npm install
cp .env.example .env.local   # fyll i värden, se nedan
npm run dev                  # http://localhost:3000
```

| Kommando            | Gör                                          |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Utvecklingsserver (visar "BEKRÄFTAS"-markeringar) |
| `npm run build`     | Produktionsbygge                             |
| `npm run start`     | Kör produktionsbygget                        |
| `npm run typecheck` | TypeScript-kontroll                          |
| `npm run lint`      | ESLint (Next core-web-vitals + TypeScript)   |
| `npm run check`     | Allt ovan i följd                            |

## Struktur

```
src/
  app/                    Sidor (/, /tjansten, /marknaden, /om-oss, /kontakt, /integritetspolicy),
                          api/contact, sitemap, robots, OG-bild, ikon
  config/                 site.ts (företagsdata, URL:er), navigation.ts, i18n.ts
  content/                Återkommande innehåll: marknader (SvK-data), process, team, FAQ, trovärdighet
  lib/calculator/         Beräkningsmotor, antaganden, typer, överlämning till kontaktformuläret
  lib/contact/            Validering (delad klient/server), leverans (Resend/webhook), rate limit
  lib/seo.ts              Titlar, beskrivningar, canonical, Open Graph, strukturerad data
  components/             layout/, home/, calculator/, contact/, diagrams/, faq/, team/, ui/, brand/
docs/
  CONTENT-DEPENDENCIES.md Vad Roxem behöver bekräfta eller leverera
  CALCULATOR.md           Hur kalkylatorn räknar och hur verifierade data kopplas in
  DEPLOYMENT.md           Driftsättning, miljövariabler, DNS och kundportalen
```

## Principer

- **Inga påhittade fakta.** Allt företagsspecifikt ligger i `src/config` och `src/content`.
  Fält som är `null` döljs automatiskt. Text som väntar på bekräftelse omges av
  `<Pending>` – synlig som streckad markering i utveckling, aldrig i produktion.
- **Kalkylatorn visar inga kronor** förrän Roxem levererat verifierade prisdata
  (`docs/CALCULATOR.md`).
- **Formuläret låtsas aldrig lyckas.** Utan konfigurerad leveransväg svarar API:t 503
  och besökaren hänvisas till e-post.
- **Tillgänglighet:** semantisk HTML, synligt fokus, tangentbordsnavigering, skip-länk,
  `prefers-reduced-motion`, pausbar animation, kontrollerade kontraster (se `globals.css`).
