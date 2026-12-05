export type NavItem = {
  label: string;
  href: string;
  /** Sökväg som gör länken aktiv (aria-current="page"). */
  match?: string;
};

export const primaryNav: NavItem[] = [
  { label: "Tjänsten", href: "/tjansten", match: "/tjansten" },
  { label: "Så fungerar det", href: "/#sa-fungerar-det" },
  { label: "Elmarknaden", href: "/marknaden", match: "/marknaden" },
  { label: "Om oss", href: "/om-oss", match: "/om-oss" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Webbplats",
    items: [
      { label: "Startsida", href: "/" },
      { label: "Tjänsten", href: "/tjansten" },
      { label: "Elmarknaden", href: "/marknaden" },
      { label: "Om Roxem", href: "/om-oss" },
      { label: "Kontakt", href: "/kontakt" },
    ],
  },
  {
    title: "Tjänsten",
    items: [
      { label: "Så fungerar det", href: "/#sa-fungerar-det" },
      { label: "Räkna på ditt batterilager", href: "/#berakna" },
      { label: "Teknisk integration", href: "/tjansten#integration" },
      { label: "Uppföljning och rapportering", href: "/tjansten#rapportering" },
      { label: "Kom igång", href: "/tjansten#kom-igang" },
    ],
  },
];
