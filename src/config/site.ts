/**
 * Central företagsinformation.
 *
 * REGEL: Endast verifierade uppgifter får fyllas i här. Fält som är `null`
 * döljs automatiskt på webbplatsen. Källan anges i kommentaren för varje fält.
 * Se docs/CONTENT-DEPENDENCIES.md för vad som återstår att bekräfta med Roxem.
 */

type Phone = { display: string; href: string };

export const company = {
  /** Varumärkesnamn. Källa: roxem.se */
  brandName: "Roxem",

  /**
   * Juridiskt namn och organisationsnummer – BEKRÄFTAS AV ROXEM.
   * Bolagsregistret listar flera Roxem-bolag. Troligen avses
   * "Roxem Energy Management AB" (559424-5960 enligt allabolag.se, dec 2026),
   * men registrerad adress skiljer sig från roxem.se. Fyll i när Roxem bekräftat
   * vilket bolag som är avtalspart och personuppgiftsansvarig.
   */
  legalName: null as string | null,
  orgNumber: null as string | null,

  /** Källa: roxem.se/kontakt */
  email: "info@roxem.se",

  /** Ej publicerat på roxem.se. Fyll i när Roxem lämnat ett verifierat nummer. */
  phone: null as Phone | null,

  /** Källa: roxem.se/kontakt */
  address: {
    street: "Österlånggatan 19",
    postalCode: "542 30",
    city: "Mariestad",
    country: "Sverige",
    countryCode: "SE",
  },

  /** Ej publicerad. Fyll i med företagets LinkedIn-sida när den är bekräftad. */
  linkedinUrl: null as string | null,

  /**
   * Inloggning för befintliga kunder. Källa: roxem.se ("Kundsida").
   * OBS: Sidan ligger hos nuvarande webbplatsleverantör. Flyttas domänen till den
   * nya webbplatsen måste kundportalen få en egen adress – se docs/DEPLOYMENT.md.
   */
  customerPortalUrl: "https://www.roxem.se/kundsida",

  /** Kort beskrivning. Bygger på formuleringar från roxem.se. */
  description:
    "Roxem förvaltar batterilager aktivt mot elmarknadens stödtjänster och flexibilitetsmarknader, så att energilagret kan skapa intäkter samtidigt som det gör nytta i din verksamhet.",
};

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.roxem.se"
).replace(/\/$/, "");

/** Extern bokningstjänst. Om ingen är konfigurerad används kontaktsidan. */
export const bookingUrl: string | null =
  process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || null;

export const bookingHref = bookingUrl ?? "/kontakt#formular";
export const bookingIsExternal = bookingUrl !== null;

export const addressLines = [
  company.address.street,
  `${company.address.postalCode} ${company.address.city}`,
];
