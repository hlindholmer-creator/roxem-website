/**
 * Introduktionsprocessen på startsidan.
 * BEKRÄFTAS AV ROXEM: stegen bygger på uppdragsbeskrivningen samt roxem.se
 * ("Aktiv förvaltning … kan erbjudas till dem som har ett av Roxem validerat
 * energilager"). Justera när Roxem bekräftat den faktiska processen.
 */
export type ProcessStep = {
  number: string;
  title: string;
  text: string;
  icon: "evaluate" | "integrate" | "optimize" | "report";
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Utvärdering",
    text: "Vi analyserar ditt batterilagers förutsättningar, kapacitet och användningsområden, och validerar att det passar för aktiv förvaltning.",
    icon: "evaluate",
  },
  {
    number: "02",
    title: "Integration",
    text: "Vi hjälper till att ansluta energilagret till relevanta tekniska system och marknadsprocesser.",
    icon: "integrate",
  },
  {
    number: "03",
    title: "Aktiv optimering",
    text: "Vi hanterar den löpande optimeringen utifrån tillgänglighet, marknadsförutsättningar och överenskomna driftvillkor.",
    icon: "optimize",
  },
  {
    number: "04",
    title: "Intäkter och uppföljning",
    text: "Du får insyn i energilagrets prestation, drift och ekonomiska utfall.",
    icon: "report",
  },
];
