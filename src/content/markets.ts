/**
 * Marknadsinformation om Svenska kraftnäts reserver.
 *
 * Källa för tekniska krav: Svenska kraftnät, "Översiktlig kravbild för reserver",
 * uppdaterad november 2026, samt sidan "Om olika reserver" (granskad 28 okt 2025).
 * Kontrollera mot svk.se vid varje innehållsrevision – kraven ändras över tid.
 *
 * VIKTIGT: Listan beskriver marknaderna i sig. Den påstår INTE att Roxem är
 * prekvalificerat eller aktivt på varje marknad. Se `roxemActive` nedan.
 */

export type Direction = "upp" | "ned" | "symmetrisk" | "upp och/eller ned";

export type ReserveMarket = {
  id: "ffr" | "fcr-n" | "fcr-d-upp" | "fcr-d-ned" | "afrr" | "mfrr";
  short: string;
  name: string;
  /** Förklaring på enkel svenska. */
  plain: string;
  direction: Direction;
  /** Minsta budstorlek i MW. */
  minBidMw: number;
  /** Hur länge resursen ska kunna leverera full effekt, i timmar (förenklat). */
  enduranceHours: number;
  enduranceLabel: string;
  activationLabel: string;
  /** Aktiveringstid i sekunder (ungefärlig, för tidsaxel-diagrammet). */
  activationSeconds: number;
  /** Ungefärlig leveranslängd i sekunder (för tidsaxel-diagrammet). */
  durationSeconds: number;
  /** Om leverans kräver energi åt båda håll från ett mittläge. */
  symmetric: boolean;
  sourceUrl: string;
  /**
   * Sätts till true först när Roxem bekräftat att de levererar på marknaden.
   * Styr endast formuleringar – ingen marknad presenteras som Roxems erbjudande
   * innan detta är verifierat.
   */
  roxemActive: boolean | null;
};

export const SVK_SOURCE = {
  title: "Svenska kraftnät – Översiktlig kravbild för reserver (uppdaterad november 2026)",
  url: "https://www.svk.se/aktorsportalen/bidra-med-reserver/om-olika-reserver/",
};

export const reserveMarkets: ReserveMarket[] = [
  {
    id: "ffr",
    short: "FFR",
    name: "Snabb frekvensreserv",
    plain:
      "Hanterar de allra snabbaste frekvensfallen, när det finns lite rotationsenergi i systemet. Resursen ska reagera inom en sekund och hålla i några sekunder.",
    direction: "upp",
    minBidMw: 0.5,
    enduranceHours: 30 / 3600,
    enduranceLabel: "5 eller 30 sekunder",
    activationLabel: "0,7–1,3 s vid 49,5–49,7 Hz",
    activationSeconds: 1,
    durationSeconds: 30,
    symmetric: false,
    sourceUrl: "https://www.svk.se/aktorsportalen/bidra-med-reserver/om-olika-reserver/ffr/",
    roxemActive: null,
  },
  {
    id: "fcr-d-upp",
    short: "FCR-D upp",
    name: "Frekvenshållningsreserv, störning – uppreglering",
    plain:
      "Stabiliserar frekvensen vid driftstörningar, till exempel när en stor produktionsanläggning faller bort. Batteriet laddar ur när frekvensen sjunker mellan 49,9 och 49,5 Hz.",
    direction: "upp",
    minBidMw: 0.1,
    enduranceHours: 20 / 60,
    enduranceLabel: "Minst 20 minuter",
    activationLabel: "Linjär mellan 49,9 och 49,5 Hz",
    activationSeconds: 7,
    durationSeconds: 20 * 60,
    symmetric: false,
    sourceUrl: "https://www.svk.se/aktorsportalen/bidra-med-reserver/om-olika-reserver/fcr-d-upp/",
    roxemActive: null,
  },
  {
    id: "fcr-d-ned",
    short: "FCR-D ned",
    name: "Frekvenshållningsreserv, störning – nedreglering",
    plain:
      "Motsvarigheten åt andra hållet: när frekvensen stiger över 50,1 Hz, till exempel om en stor förbrukare kopplas bort, laddar batteriet för att ta upp överskottet.",
    direction: "ned",
    minBidMw: 0.1,
    enduranceHours: 20 / 60,
    enduranceLabel: "Minst 20 minuter",
    activationLabel: "Linjär mellan 50,1 och 50,5 Hz",
    activationSeconds: 7,
    durationSeconds: 20 * 60,
    symmetric: false,
    sourceUrl: "https://www.svk.se/aktorsportalen/bidra-med-reserver/om-olika-reserver/fcr-d-ned/",
    roxemActive: null,
  },
  {
    id: "fcr-n",
    short: "FCR-N",
    name: "Frekvenshållningsreserv, normaldrift",
    plain:
      "Jämnar ut de små, ständiga variationerna i normal drift. Batteriet laddar eller laddar ur i proportion till hur mycket frekvensen avviker inom 49,9–50,1 Hz.",
    direction: "symmetrisk",
    minBidMw: 0.1,
    enduranceHours: 1,
    enduranceLabel: "1 timme",
    activationLabel: "Linjär mellan 49,9 och 50,1 Hz",
    activationSeconds: 60,
    durationSeconds: 3600,
    symmetric: true,
    sourceUrl: "https://www.svk.se/aktorsportalen/bidra-med-reserver/om-olika-reserver/fcr-n/",
    roxemActive: null,
  },
  {
    id: "afrr",
    short: "aFRR",
    name: "Automatisk frekvensåterställningsreserv",
    plain:
      "Tar över efter frekvenshållningen och för tillbaka frekvensen till 50 Hz. Aktiveras automatiskt via en styrsignal och ska vara fullt aktiverad inom fem minuter.",
    direction: "upp och/eller ned",
    minBidMw: 1,
    enduranceHours: 1,
    enduranceLabel: "1 timme",
    activationLabel: "100 % inom 5 minuter",
    activationSeconds: 300,
    durationSeconds: 3600,
    symmetric: false,
    sourceUrl: "https://www.svk.se/aktorsportalen/bidra-med-reserver/om-olika-reserver/afrr/",
    roxemActive: null,
  },
  {
    id: "mfrr",
    short: "mFRR",
    name: "Manuell frekvensåterställningsreserv",
    plain:
      "Avlastar de automatiska reserverna och hanterar större eller längre obalanser. Aktiveras automatiserat utifrån prognoser och ska vara fullt aktiverad inom 12,5 minuter.",
    direction: "upp och/eller ned",
    minBidMw: 1,
    enduranceHours: 1,
    enduranceLabel: "1 timme (kapacitetsmarknad)",
    activationLabel: "Full aktivering inom 12,5 min",
    activationSeconds: 750,
    durationSeconds: 3600,
    symmetric: false,
    sourceUrl: "https://www.svk.se/aktorsportalen/bidra-med-reserver/om-olika-reserver/mfrr/",
    roxemActive: null,
  },
];

/** Övriga intäktsmöjligheter som inte är Svenska kraftnäts reserver. */
export const otherOpportunities = [
  {
    id: "lokal-flex",
    short: "Lokal flex",
    name: "Lokala flexibilitetsmarknader",
    plain:
      "Elnätsföretag kan köpa flexibilitet för att avlasta sitt nät i områden med kapacitetsbrist. Utbudet varierar mellan regioner och nätägare.",
  },
  {
    id: "elpris",
    short: "Elpris",
    name: "Elprisoptimering",
    plain:
      "Att ladda när elen är billig och använda eller sälja den när den är dyr. Kan kombineras med effekttoppskapning för att sänka nätavgifter.",
  },
] as const;
