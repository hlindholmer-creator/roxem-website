import type { ComponentType, SVGProps } from "react";
import { IconBattery, IconGrid, IconRevenue, IconRoxem } from "@/components/ui/icons";

type Node = {
  index: string;
  title: string;
  lines: [string, string];
  text: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  highlight?: boolean;
};

const nodes: Node[] = [
  {
    index: "01",
    title: "Ditt batterilager",
    lines: ["Effekt och energi som kan", "erbjudas när du inte behöver dem"],
    text: "Effekt och energi som kan erbjudas när du inte själv behöver dem.",
    Icon: IconBattery,
  },
  {
    index: "02",
    title: "Roxem",
    lines: ["Prognoser, budgivning,", "styrning och övervakning"],
    text: "Prognoser, bud, styrning och övervakning.",
    Icon: IconRoxem,
    highlight: true,
  },
  {
    index: "03",
    title: "Elsystemet",
    lines: ["Stödtjänster, flexibilitet", "och elprisets variationer"],
    text: "Stödtjänster till Svenska kraftnät, lokal flexibilitet och elprisets variationer.",
    Icon: IconGrid,
  },
  {
    index: "04",
    title: "Intäkt till dig",
    lines: ["Ersättning för tillgänglig", "kapacitet – med rapportering"],
    text: "Ersättning för tillgänglig kapacitet, med löpande rapportering.",
    Icon: IconRevenue,
  },
];

const connectors = ["kapacitet", "bud", "ersättning"];

const NODE_W = 250;
const GAP = 66;
const NODE_H = 172;
const TOP = 30;

export function EnergyFlowDiagram() {
  return (
    <figure>
      {/* Skrivbord: sammanhängande diagram */}
      <svg
        viewBox={`0 0 ${4 * NODE_W + 3 * GAP} ${NODE_H + TOP + 52}`}
        className="hidden w-full lg:block"
        role="img"
        aria-label="Flöde: ditt batterilager erbjuder kapacitet, Roxem lägger bud och styr leveransen mot elsystemets marknader, och ersättningen går tillbaka till dig som intäkt med rapportering."
      >
        {nodes.map((n, i) => {
          const x = i * (NODE_W + GAP);
          return (
            <g key={n.index} transform={`translate(${x} ${TOP})`}>
              <rect
                width={NODE_W}
                height={NODE_H}
                fill={n.highlight ? "#12251d" : "#fbfaf6"}
                stroke={n.highlight ? "#ff861b" : "#ded9cd"}
                strokeWidth={n.highlight ? 1.5 : 1}
              />
              <text
                x="20"
                y="30"
                fontFamily="var(--font-geist-mono), monospace"
                fontSize="12"
                letterSpacing="1"
                fill={n.highlight ? "#ff861b" : "#9c4708"}
              >
                {n.index}
              </text>
              <n.Icon
                x={NODE_W - 44}
                y={14}
                width={26}
                height={26}
                color={n.highlight ? "#ff861b" : "#12251d"}
              />
              <text
                x="20"
                y="96"
                fontSize="21"
                fontWeight="600"
                letterSpacing="-0.3"
                fill={n.highlight ? "#f4f1ea" : "#12251d"}
              >
                {n.title}
              </text>
              <text x="20" y="124" fontSize="14" fill={n.highlight ? "#9db59a" : "#4a5a52"}>
                <tspan x="20">{n.lines[0]}</tspan>
                <tspan x="20" dy="20">
                  {n.lines[1]}
                </tspan>
              </text>
            </g>
          );
        })}

        {connectors.map((label, i) => {
          const x1 = (i + 1) * NODE_W + i * GAP + 6;
          const x2 = x1 + GAP - 14;
          const y = TOP + NODE_H / 2;
          return (
            <g key={label}>
              <line x1={x1} x2={x2} y1={y} y2={y} stroke="#9c4708" strokeWidth="1.5" className="flow-line" />
              <path d={`M${x2 - 5} ${y - 5}L${x2 + 1} ${y}L${x2 - 5} ${y + 5}`} fill="none" stroke="#9c4708" strokeWidth="1.5" />
              <text
                x={(x1 + x2) / 2}
                y={y - 12}
                textAnchor="middle"
                fontFamily="var(--font-geist-mono), monospace"
                fontSize="11"
                fill="#4a5a52"
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Återflöde: intäkten tillbaka till ägaren */}
        <path
          d={`M${3 * (NODE_W + GAP) + NODE_W / 2} ${TOP + NODE_H + 4} V${TOP + NODE_H + 30} H${NODE_W / 2} V${TOP + NODE_H + 10}`}
          fill="none"
          stroke="#ccc6b8"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <path
          d={`M${NODE_W / 2 - 5} ${TOP + NODE_H + 15}L${NODE_W / 2} ${TOP + NODE_H + 9}L${NODE_W / 2 + 5} ${TOP + NODE_H + 15}`}
          fill="none"
          stroke="#ccc6b8"
          strokeWidth="1"
        />
        <text
          x={(4 * NODE_W + 3 * GAP) / 2}
          y={TOP + NODE_H + 46}
          textAnchor="middle"
          fontFamily="var(--font-geist-mono), monospace"
          fontSize="11"
          fill="#4a5a52"
        >
          Du behåller ägandet och bestämmer ramarna för hur batteriet får användas
        </text>
      </svg>

      {/* Mobil och surfplatta: vertikal sekvens */}
      <ol className="relative space-y-0 lg:hidden">
        {nodes.map((n, i) => (
          <li key={n.index} className="relative pl-14">
            {i < nodes.length - 1 ? (
              <span aria-hidden="true" className="absolute top-12 bottom-0 left-[1.1875rem] w-px bg-orange-ink/50" />
            ) : null}
            <span
              aria-hidden="true"
              className={`absolute top-0 left-0 grid h-10 w-10 place-items-center border ${
                n.highlight ? "border-orange bg-midnight text-orange" : "border-line-strong bg-card text-ink"
              }`}
            >
              <n.Icon className="h-5 w-5" />
            </span>
            <div className={i < nodes.length - 1 ? "pb-9" : ""}>
              <p className="type-label text-orange-ink">{n.index}</p>
              <h3 className="type-h3 mt-1 text-ink">{n.title}</h3>
              <p className="type-small mt-1.5 text-ink-2">{n.text}</p>
              {i < connectors.length ? (
                <p className="mt-4 font-mono text-xs text-ink-2" aria-hidden="true">
                  ↓ {connectors[i]}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
