"use client";

import { useState } from "react";
import { IconPause, IconPlay } from "@/components/ui/icons";

/**
 * Principskiss: nätfrekvensen varierar kring 50 Hz och ett batteri som levererar
 * frekvenshållning svarar motriktat. Kurvan är syntetisk (summa av sinusvågor)
 * och periodisk så att den kan rulla sömlöst. Den visar ALDRIG verkliga data.
 */
const W = 600;
const STEP = 2.5;
const COMPONENTS: [k: number, amp: number, phase: number][] = [
  [2, 0.032, 0.4],
  [3, 0.024, 1.9],
  [5, 0.016, 0.7],
  [7, 0.011, 2.6],
  [11, 0.007, 1.2],
  [17, 0.004, 0.3],
  [29, 0.0025, 2.2],
];

function deviation(x: number): number {
  let d = 0;
  for (const [k, a, p] of COMPONENTS) d += a * Math.sin((2 * Math.PI * k * x) / W + p);
  return d; // Hz, ungefär ±0,09
}

function buildPath(map: (dev: number) => number): string {
  const parts: string[] = [];
  for (let x = 0; x <= 2 * W; x += STEP) {
    parts.push(`${x === 0 ? "M" : "L"}${x.toFixed(1)} ${map(deviation(x % W)).toFixed(2)}`);
  }
  return parts.join("");
}

// Frekvensplot: höjd 100, mitten 50, ±0,1 Hz = ±40.
const FREQ_PATH = buildPath((d) => 50 - d * 400);
// Responsplot: höjd 60, mitten 30, motriktad respons.
const RESP_PATH = buildPath((d) => 30 + d * 240);

export function FrequencyVisualization() {
  const [paused, setPaused] = useState(false);

  return (
    <figure
      data-paused={paused}
      className="relative border border-line-dark bg-navy/80"
      aria-labelledby="freq-caption"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line-dark px-5 py-3">
        <p className="type-label text-mist">Nordiska elsystemet</p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="on-dark -mr-2 inline-flex h-9 items-center gap-2 rounded-[4px] px-2 text-xs text-mist transition-colors hover:text-snow motion-reduce:hidden"
        >
          {paused ? <IconPlay className="h-4 w-4" /> : <IconPause className="h-4 w-4" />}
          <span>{paused ? "Spela upp" : "Pausa"}</span>
          <span className="sr-only"> animationen</span>
        </button>
      </div>

      <div
        role="img"
        aria-label="Principskiss: elnätets frekvens varierar kring 50 hertz inom ett normalband på plus minus 0,1 hertz. Batteriets effekt svarar motriktat – det laddar ur när frekvensen sjunker och laddar när den stiger."
        className="px-5 pt-5 pb-4"
      >
        {/* Frekvens */}
        <div className="flex items-baseline justify-between">
          <p className="text-[0.8125rem] text-snow">Frekvens</p>
          <p className="type-label tabular text-orange">
            f<sub className="text-[0.65em]">0</sub> = 50,00 Hz
          </p>
        </div>
        <div className="mt-3 grid grid-cols-[3.25rem_1fr] gap-3">
          <div className="tabular relative font-mono text-[0.6875rem] text-mist" aria-hidden="true">
            <span className="absolute top-[10%] -translate-y-1/2">50,1</span>
            <span className="absolute top-1/2 -translate-y-1/2 text-snow">50,0</span>
            <span className="absolute top-[90%] -translate-y-1/2">49,9</span>
          </div>
          <div className="relative h-36 overflow-hidden sm:h-40">
            <svg
              viewBox={`0 0 ${W} 100`}
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <rect x="0" y="10" width={W} height="80" fill="rgb(255 134 27 / 0.05)" />
              <line x1="0" x2={W} y1="10" y2="10" stroke="#4a5a52" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <line x1="0" x2={W} y1="90" y2="90" stroke="#4a5a52" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <line x1="0" x2={W} y1="50" y2="50" stroke="#ff861b" strokeOpacity="0.6" strokeWidth="1" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
              <g className="trace-track">
                <path d={FREQ_PATH} fill="none" stroke="#9db59a" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
              </g>
            </svg>
          </div>
        </div>

        {/* Batterirespons */}
        <div className="mt-6 flex items-baseline justify-between border-t border-line-dark pt-4">
          <p className="text-[0.8125rem] text-snow">Batteriets respons</p>
          <p className="type-label text-mist">Effekt</p>
        </div>
        <div className="mt-3 grid grid-cols-[3.25rem_1fr] gap-3">
          <div className="flex flex-col justify-between font-mono text-[0.625rem] leading-tight text-mist" aria-hidden="true">
            <span>Urladd.</span>
            <span>Laddn.</span>
          </div>
          <div className="relative h-20 overflow-hidden">
            <svg
              viewBox={`0 0 ${W} 60`}
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <line x1="0" x2={W} y1="30" y2="30" stroke="#4a5a52" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <g className="trace-track">
                <path d={RESP_PATH} fill="none" stroke="#ff861b" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
              </g>
            </svg>
          </div>
        </div>
      </div>

      <figcaption
        id="freq-caption"
        className="border-t border-line-dark px-5 py-3 text-xs leading-relaxed text-mist"
      >
        Principskiss – inte realtidsdata. När frekvensen avviker från 50 Hz kan ett
        batteri svara på bråkdelen av en sekund.
      </figcaption>
    </figure>
  );
}
