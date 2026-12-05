/**
 * Språkkonfiguration.
 *
 * Första versionen publiceras på svenska. Arkitekturen är förberedd för engelska:
 * återkommande innehåll ligger i src/content/ och företagsdata i src/config/.
 * För att lägga till engelska:
 *   1. Lägg till "en" i `locales`.
 *   2. Flytta sidorna till app/[locale]/ och läs innehåll per språk.
 *   3. Lägg till `alternates.languages` i src/lib/seo.ts.
 */
export const locales = ["sv"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "sv";

export const htmlLang: Record<Locale, string> = { sv: "sv" };
export const ogLocale: Record<Locale, string> = { sv: "sv_SE" };
