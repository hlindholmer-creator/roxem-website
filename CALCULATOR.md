# Kalkylatorn

Kalkylatorn har två lägen. Vilket som visas styrs av om det finns ett verifierat
prisunderlag i `src/lib/calculator/assumptions.ts`.

| Läge | När | Visar |
| --- | --- | --- |
| **Teknisk förhandsbedömning** (standard) | `verifiedDataset === null` | Varaktighet, marknadseffekt, tillgängliga timmar och teknisk matchning mot Svenska kraftnäts reserver. **Inga kronor.** |
| **Indikativ intäktsbedömning** | `verifiedDataset` är satt | Allt ovan + brutto- och nettointäkt per år och månad (intervall), underlag och period. |

## Indata

Effekt (kW) och energi (kWh) hålls strikt isär – två separata fält med egna enheter.
Därtill status (befintligt/planerat), användningsområde, andel för marknaden och teknisk
tillgänglighet. Alla gränser finns i `inputLimits`.

## Teknisk bedömning – förenklad modell (`engine.ts → assessBattery`)

```
marknadseffekt  = effekt × andel för marknaden
marknadsenergi  = energi × usableEnergyShare × andel för marknaden
varaktighet     = energi ÷ effekt
energibegränsat bud:
    envägsreserv     = marknadsenergi ÷ uthållighet
    symmetrisk (FCR-N) = marknadsenergi ÷ (2 × uthållighet)
största bud     = min(marknadseffekt, energibegränsat bud)

största bud < minsta budstorlek            → "Via aggregering"
energibegränsat bud < marknadseffekt       → "Möjlig, begränsas av energi"
annars                                     → "Tekniskt möjlig"
```

Minsta budstorlek och uthållighet per reserv kommer från `src/content/markets.ts`
(Svenska kraftnät, nov 2026). Modellen tar **inte** hänsyn till: samtidig leverans på
flera marknader, laddnivåstyrning (NEM/AEM), reaktionstider, mätkrav, nätanslutning eller
avtal. Det framgår av ansvarsfriskrivningen i gränssnittet.

## Intäktsläge (`engine.ts → estimateRevenue`)

Konservativ metod – samma kapacitet kan inte säljas två gånger samtidigt, så intäkten
beräknas för den **enskilt mest värdefulla** marknaden lagret klarar:

```
brutto = största bud (MW) × tillgängliga timmar × kapacitetspris (SEK/MW,h) [låg, hög]
netto  = brutto × (1 − effektivitetsförluster − degradering) × (1 − förvaltningsavgift)
         − fasta driftkostnader
```

Belopp avrundas till hela tusental kronor och visas alltid som intervall.

## Så kopplas verifierade data in

1. Ta fram historiska kapacitetspriser per reserv, t.ex. från Svenska kraftnäts
   Mimer (https://mimer.svk.se), för en tydligt angiven period. Välj låg/hög-nivå
   med en dokumenterad metod (t.ex. 25:e och 75:e percentil av månadsmedel).
2. Fyll i Roxems faktiska avgiftsmodell och kostnadsantaganden.
3. Skapa ett `PriceDataset` med `isDemo: false`, `source` och `period`, och sätt
   `calculatorConfig.verifiedDataset` till det.
4. Låt Roxem granska och godkänna exempelresultat innan publicering.
5. Uppdatera underlaget regelbundet – marknadspriserna förändras kraftigt.

## Demoläge (endast utveckling)

`NEXT_PUBLIC_CALCULATOR_DEMO=true` aktiverar `DEMO_DATASET` med medvetet runda,
**fiktiva** värden för att testa gränssnittet. Resultatpanelen märks då
"FIKTIVA DEMOVÄRDEN". `getActiveDataset()` ignorerar demoläget när
`NODE_ENV === "production"`, och ett dataset med `isDemo: true` kan inte anges som
verifierat.

## Överlämning till kontaktformuläret

"Få en individuell bedömning" sparar indata och resultat i `sessionStorage`
(`src/lib/calculator/lead.ts`). Kontaktformuläret visar vad som bifogas och låter
besökaren ta bort det. Servern validerar uppgifterna på nytt
(`sanitizeCalculator`) och inkluderar dem i e-post/webhook.
