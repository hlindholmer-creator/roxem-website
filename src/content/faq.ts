/**
 * Vanliga frågor. Svaren är medvetet generella där kommersiella villkor ännu
 * inte är bekräftade (markerade med `needsConfirmation`). Inga löften om intäkter,
 * livslängd eller marknadstillgång.
 */
export type FaqItem = {
  id: string;
  question: string;
  answer: string[];
  needsConfirmation?: boolean;
};

export const faq: FaqItem[] = [
  {
    id: "aktiv-forvaltning",
    question: "Hur fungerar aktiv förvaltning av ett batterilager?",
    answer: [
      "Vi tar ansvar för att ditt energilager deltar på de marknader där det gör mest nytta. Det innebär att vi planerar hur mycket kapacitet som kan erbjudas, lägger bud, övervakar leveransen och följer upp resultatet.",
      "Du bestämmer ramarna, till exempel hur mycket av batteriet som alltid ska vara reserverat för din egen verksamhet. Optimeringen sker inom de ramarna.",
    ],
  },
  {
    id: "intakter",
    question: "Hur mycket kan mitt batterilager generera?",
    answer: [
      "Det beror på batteriets effekt och energiinnehåll, hur mycket av kapaciteten som kan erbjudas marknaden, vilka marknader lagret kvalificerar sig för och – inte minst – prisnivåerna, som varierar kraftigt mellan år, säsonger och timmar.",
      "Därför visar vi inga generella siffror. Använd kalkylatorn för en teknisk förhandsbedömning och kontakta oss för en individuell bedömning baserad på aktuella marknadsförutsättningar.",
    ],
  },
  {
    id: "kompatibla",
    question: "Vilka batterilager är kompatibla?",
    answer: [
      "Lagret behöver kunna styras snabbt och tillförlitligt, mätas med tillräcklig noggrannhet och klara de tekniska krav som gäller för respektive marknad. Kraven skiljer sig mellan till exempel FCR och mFRR.",
      "Aktiv förvaltning erbjuds för energilager som Roxem har validerat. Vi går igenom utrustning, styrsystem och anslutning i utvärderingen.",
    ],
  },
  {
    id: "egen-anvandning",
    question: "Kan jag fortfarande använda batteriet i min egen verksamhet?",
    answer: [
      "Ja. Tjänsten är utformad för att energilagret ska skapa intäkter på flex- och stödtjänstmarknaderna samtidigt som det gör nytta i den egna verksamheten, till exempel för effekttoppskapning eller lagring av egen solel.",
      "Vi kommer överens om hur stor del av effekten och energin som ska vara reserverad för ditt eget behov, och när.",
    ],
  },
  {
    id: "livslangd",
    question: "Hur påverkas batteriets livslängd?",
    answer: [
      "All användning sliter på ett batteri, och marknadsdeltagande innebär fler cykler eller mer tid i aktiv drift. Hur mycket beror på marknad, laddnivåer och batterikemi – frekvenshållning ger till exempel ofta många små justeringar snarare än fulla cykler.",
      "Vi tar hänsyn till tillverkarens garantivillkor och driftgränser i optimeringen, och redovisar användningen så att du kan följa den över tid.",
    ],
  },
  {
    id: "ersattning",
    question: "Hur fungerar ersättningen?",
    answer: [
      "På stödtjänstmarknaderna får man i huvudsak betalt för att hålla kapacitet tillgänglig – oavsett om den faktiskt aktiveras – och i vissa fall även för den energi som aktiveras. Ersättningen bestäms av marknadspriset för varje timme eller kvart.",
      "Hur intäkterna fördelas mellan dig och Roxem och hur de redovisas framgår av avtalet. Vi går igenom upplägget i ett första samtal.",
    ],
    needsConfirmation: true,
  },
  {
    id: "kostnad",
    question: "Vad kostar Roxems tjänst?",
    answer: [
      "Villkoren beror på lagrets storlek, förutsättningar och vilket upplägg som passar dig. Vi presenterar ett konkret förslag efter en första bedömning av ditt energilager.",
    ],
    needsConfirmation: true,
  },
  {
    id: "tid",
    question: "Hur lång tid tar det att komma igång?",
    answer: [
      "Det beror främst på om lagret redan är installerat, vilka styr- och mätsystem som finns och vilka marknader det ska delta på. Prekvalificering hos Svenska kraftnät innebär tester och dokumentation som tar tid att genomföra.",
      "Efter utvärderingen får du en tidsplan för just ditt lager.",
    ],
  },
  {
    id: "kunskap",
    question: "Behöver jag själv ha kunskap om elmarknaden?",
    answer: [
      "Nej. Syftet med tjänsten är att du ska kunna äga ett energilager som skapar värde utan att själv behöva bygga kompetens om marknaderna eller administrera lagret. Du får löpande insyn och kan alltid ställa frågor.",
    ],
  },
];
