/**
 * Trovärdighetsmoduler.
 *
 * REGEL: Inga siffror, kundcase, partners, certifieringar eller kvalifikationer
 * får hittas på. Ett mått med `value: null` visas inte. När alla mått saknar
 * värde döljs hela sifferraden och sektionen visar i stället dokumenterad
 * erfarenhet och arbetssätt.
 */

export type Metric = {
  id: string;
  value: string | null;
  unit?: string;
  label: string;
  /** Källa / underlag – krävs innan värdet publiceras. */
  source: string | null;
};

export const metrics: Metric[] = [
  { id: "mw", value: null, unit: "MW", label: "under aktiv förvaltning", source: null },
  { id: "assets", value: null, label: "anslutna batterilager", source: null },
  { id: "qualifications", value: null, label: "prekvalificerade marknader", source: null },
];

export type CaseStudy = {
  customer: string;
  summary: string;
  quote?: { text: string; author: string; role: string };
  approvedForPublication: boolean;
};

/** Endast godkända, verkliga kundcase. Tom lista → modulen visas inte. */
export const caseStudies: CaseStudy[] = [];

/** Partners, certifieringar och kvalifikationer – endast verifierade. */
export const partners: { name: string; url?: string }[] = [];

/** Dokumenterade styrkor (källa: roxem.se). */
export const strengths = [
  {
    title: "Kunskap om stödtjänstmarknaden",
    text: "Roxem har med sig kompetens om energisystemet och om Svenska kraftnäts behov och marknad för frekvensreglerande stödtjänster.",
  },
  {
    title: "Validerade energilager",
    text: "Aktiv förvaltning erbjuds för energilager som Roxem har validerat. Det ger en tydlig utgångspunkt för både teknik och affär.",
  },
  {
    title: "Nytta i den egna verksamheten",
    text: "Målet är en bra mix av intäkter på flex- och stödtjänstmarknaderna, samtidigt som batteriet fortsätter att göra nytta för din verksamhet.",
  },
] as const;
