import type { Metadata } from "next";
import { company, siteUrl } from "@/config/site";
import { defaultLocale, ogLocale } from "@/config/i18n";
import { faq } from "@/content/faq";

export type PageSeo = {
  title: string;
  description: string;
  path: `/${string}` | "/";
};

/** Unika titlar och beskrivningar per sida – samlade på ett ställe. */
export const pages = {
  home: {
    title: "Aktiv förvaltning av batterilager och stödtjänster",
    description:
      "Roxem hjälper företag att skapa intäkter från sina batterilager på elmarknadens stödtjänst- och flexibilitetsmarknader. Vi hanterar tekniken, handeln och förvaltningen.",
    path: "/",
  },
  service: {
    title: "Tjänsten – aktiv förvaltning av energilager",
    description:
      "Så fungerar Roxems förvaltning av batterilager: teknisk integration, marknadsdeltagande, löpande optimering, rapportering och hänsyn till batteriets livslängd.",
    path: "/tjansten",
  },
  market: {
    title: "Elmarknaden och stödtjänster – så kan batterilager bidra",
    description:
      "Varför elsystemet behöver balans, vad 50 Hz betyder och hur batterilager kan leverera stödtjänster som FCR, aFRR och mFRR. Förklarat på enkel svenska med källor.",
    path: "/marknaden",
  },
  about: {
    title: "Om Roxem",
    description:
      "Roxem är ett svenskt energiförvaltningsbolag i Mariestad med lång erfarenhet av energisystem, teknik och batterilageraffären.",
    path: "/om-oss",
  },
  contact: {
    title: "Kontakt – boka ett samtal om ditt energilager",
    description:
      "Kontakta Roxem för en individuell bedömning av ditt befintliga eller planerade batterilager.",
    path: "/kontakt",
  },
  privacy: {
    title: "Integritetspolicy",
    description: "Så behandlar Roxem personuppgifter som lämnas via webbplatsen.",
    path: "/integritetspolicy",
  },
} satisfies Record<string, PageSeo>;

export function buildMetadata(page: PageSeo): Metadata {
  const url = `${siteUrl}${page.path === "/" ? "" : page.path}`;
  return {
    title: page.path === "/" ? { absolute: `Roxem – ${page.title}` } : page.title,
    description: page.description,
    alternates: { canonical: url || "/" },
    openGraph: {
      type: "website",
      url,
      siteName: company.brandName,
      title: page.title,
      description: page.description,
      locale: ogLocale[defaultLocale],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: company.legalName ?? company.brandName,
    alternateName: company.brandName,
    url: siteUrl,
    email: company.email,
    ...(company.phone ? { telephone: company.phone.display } : {}),
    ...(company.orgNumber ? { taxID: company.orgNumber } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressCountry: company.address.countryCode,
    },
    ...(company.linkedinUrl ? { sameAs: [company.linkedinUrl] } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: company.brandName,
    inLanguage: "sv-SE",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function serviceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Aktiv förvaltning av batterilager",
    serviceType: "Förvaltning av energilager mot stödtjänst- och flexibilitetsmarknader",
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: { "@type": "Country", name: "Sverige" },
    url: `${siteUrl}/tjansten`,
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer.join(" ") },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}
