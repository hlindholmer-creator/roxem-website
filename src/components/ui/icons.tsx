import type { ComponentType, SVGProps } from "react";

/**
 * Egna linjeikoner, ritade på 24×24 för att hänga ihop med pulslinjen i
 * logotypen – inga generiska ikonbibliotek.
 *
 * Storlekar (prop `size`):
 *  - "interface" 16 px: knappar, listmarkörer, FAQ-växlar, kontaktuppgifter
 *  - "feature"   20 px: symbol i en 40 × 40 px ruta (se FeatureIcon)
 *  - ett tal i px för diagram med egen geometri
 * Linjen räknas om så att den alltid ritas ca 1,25 px bred, oavsett storlek.
 */
export type IconSize = "interface" | "feature" | number;
const ICON_PX = { interface: 16, feature: 20 } as const;
const STROKE_PX = 1.25;

export type IconProps = Omit<SVGProps<SVGSVGElement>, "width" | "height"> & {
  size?: IconSize;
};
export type IconComponent = ComponentType<IconProps>;

function Svg({ children, size = "interface", className = "", ...props }: IconProps) {
  const px = typeof size === "number" ? size : ICON_PX[size];
  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={(STROKE_PX * 24) / px}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className}`}
      {...props}
    >
      {children}
    </svg>
  );
}

/**
 * 40 × 40 px ruta med en 20 px symbol. `tone` styr färgen och används bara
 * när den bär betydelse: "accent" för Roxems egen roll, "success" för kvittens.
 */
export function FeatureIcon({
  icon: Icon,
  tone = "light",
  className = "",
}: {
  icon: IconComponent;
  tone?: "light" | "dark" | "accent" | "success";
  className?: string;
}) {
  const tones = {
    light: "border-ink bg-card text-ink",
    dark: "border-line-dark-2 bg-midnight text-snow",
    accent: "border-orange bg-midnight text-orange",
    success: "border-success bg-success text-white",
  } as const;
  return (
    <span
      aria-hidden="true"
      className={`grid h-10 w-10 shrink-0 place-items-center border ${tones[tone]} ${className}`}
    >
      <Icon size="feature" />
    </span>
  );
}

export function IconArrowRight(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M4 12h15M14 7l5 5-5 5" />
    </Svg>
  );
}

export function IconChevronDown(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M6 9.5l6 6 6-6" />
    </Svg>
  );
}

/** Utvärdering: batteri under lupp/mätning */
export function IconEvaluate(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="3" y="6" width="13" height="9" rx="1" />
      <path d="M16 9h1.5v3H16" />
      <path d="M6 10.5h2l1-2 1.5 4 1-2H13" />
      <circle cx="17.5" cy="17.5" r="2.75" />
      <path d="M19.5 19.5L21.5 21.5" />
    </Svg>
  );
}

/** Integration: två noder som kopplas ihop */
export function IconIntegrate(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="2.5" y="8" width="6" height="8" rx="1" />
      <rect x="15.5" y="8" width="6" height="8" rx="1" />
      <path d="M8.5 12h7" />
      <path d="M11 9.5L13 12l-2 2.5" />
      <path d="M5.5 5V8M18.5 5v3M5.5 16v3M18.5 16v3" />
    </Svg>
  );
}

/** Optimering: frekvenskurva med målvärde */
export function IconOptimize(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M2.5 12h19" strokeDasharray="1.5 2.5" />
      <path d="M2.5 12c1.5-4 3-4 4.5 0s3 5 4.5 1.5S14.5 9 16 11.5s2.5 1 3 .5 1.5-.2 2.5 0" />
      <path d="M18 4.5h3.5V8" />
      <path d="M21.5 4.5L17 9" />
    </Svg>
  );
}

/** Uppföljning: rapport med stapeldiagram */
export function IconReport(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M4 3.5h11l5 5v12H4z" />
      <path d="M15 3.5v5h5" />
      <path d="M8 17.5v-3M11.5 17.5v-5.5M15 17.5v-2" />
    </Svg>
  );
}

export function IconBattery(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="3" y="5" width="15" height="14" rx="1.5" />
      <path d="M18 9.5h2.5v5H18" />
      <path d="M11.5 8l-3 4.5h4l-3 4" />
    </Svg>
  );
}

export function IconGrid(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M12 2.5L7 21.5M12 2.5l5 19M8.5 15.5h7M9.7 10.5h4.6M5 6.5h14M12 2.5v4" />
    </Svg>
  );
}

export function IconRoxem(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M2 13h4l1.2-2.5 1.6 4 2.4-9 2.8 12 2.2-8 1.4 4.5 1.2-1H22" />
    </Svg>
  );
}

export function IconRevenue(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M3 20.5h18" />
      <path d="M5.5 16.5l4.5-4.5 3.5 3 6-6.5" />
      <path d="M15.5 8.5h4v4" />
    </Svg>
  );
}

export function IconMail(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="3" y="5.5" width="18" height="13" rx="1" />
      <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
    </Svg>
  );
}

export function IconPin(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.25" />
    </Svg>
  );
}

export function IconPhone(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M5 3.5h3.5l1.5 4-2 1.5a11 11 0 0 0 7 7l1.5-2 4 1.5V19a1.5 1.5 0 0 1-1.5 1.5A16.5 16.5 0 0 1 3.5 5 1.5 1.5 0 0 1 5 3.5z" />
    </Svg>
  );
}

export function IconCalendar(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <path d="M8 13.5h2M12 13.5h2M8 16.5h2" />
    </Svg>
  );
}

export function IconLock(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="5" y="10.5" width="14" height="10" rx="1" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </Svg>
  );
}

export function IconExternal(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M14 4h6v6M20 4l-8.5 8.5" />
      <path d="M18 14v5.5a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-13a.5.5 0 0 1 .5-.5H10" />
    </Svg>
  );
}

export function IconCheck(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M4.5 12.5l5 5 10-11" />
    </Svg>
  );
}

export function IconWarn(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M12 3.5l9.5 16.5h-19z" />
      <path d="M12 10v4.5M12 17.2v.3" />
    </Svg>
  );
}

export function IconInfo(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5M12 7.8v.3" />
    </Svg>
  );
}

export function IconLink(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M9.5 14.5l5-5" />
      <path d="M11 6.5l1.5-1.5a4 4 0 0 1 5.5 5.5L16.5 12M13 17.5L11.5 19a4 4 0 0 1-5.5-5.5L7.5 12" />
    </Svg>
  );
}

export function IconPlus(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M12 5v14M5 12h14" />
    </Svg>
  );
}

export function IconMinus(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M5 12h14" />
    </Svg>
  );
}

export function IconPause(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M9 6v12M15 6v12" />
    </Svg>
  );
}

export function IconPlay(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M8 5.5v13l10-6.5z" />
    </Svg>
  );
}

export function IconLinkedIn(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7.5 10.5v6M7.5 7.5v.2M11 16.5v-6M11 13c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5v3.5" />
    </Svg>
  );
}

export const processIcons = {
  evaluate: IconEvaluate,
  integrate: IconIntegrate,
  optimize: IconOptimize,
  report: IconReport,
};
