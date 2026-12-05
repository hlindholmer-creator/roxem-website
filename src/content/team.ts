/**
 * Teamet. Biografierna återger uppgifter från roxem.se (december 2026).
 * Titlar, porträtt och LinkedIn-länkar saknas i befintligt material och är
 * därför `null` – de visas automatiskt när de fyllts i.
 *
 * Porträtt: lägg filen i /public/team/ och ange sökvägen i `portrait`.
 * Kontrollera bildrättigheterna (minst ett befintligt porträtt kommer från
 * Mariestadstidningen).
 */
export type TeamMember = {
  name: string;
  initials: string;
  title: string | null;
  /** Antal år enligt roxem.se, t.ex. "30+" */
  experienceYears: string;
  /** Område, t.ex. "inom energisystem" */
  experienceArea: string;
  bio: string;
  portrait: string | null;
  linkedinUrl: string | null;
};

export const team: TeamMember[] = [
  {
    name: "Johan Magnusson",
    initials: "JM",
    title: null,
    experienceYears: "30+",
    experienceArea: "inom energisystem, kraftverk och industri",
    bio: "Johan har över 30 års erfarenhet av energisystem. Han har haft ledande positioner inom energibolag, varit med och startat stora kraftverk och arbetat med energifrågor i stora industrier. Senast har han varit med och tagit fram modellerna för batterilageraffären i Sverige.",
    portrait: null,
    linkedinUrl: null,
  },
  {
    name: "Jonas Palmér",
    initials: "JP",
    title: null,
    experienceYears: "30",
    experienceArea: "inom teknikbolag, elektronik och mjukvara",
    bio: "Jonas har 30 års erfarenhet från teknikbolag som Agama, Nokia och Epishine, och bred erfarenhet av internationella affärer och tekniska system inom elektronik och mjukvara.",
    portrait: null,
    linkedinUrl: null,
  },
];
