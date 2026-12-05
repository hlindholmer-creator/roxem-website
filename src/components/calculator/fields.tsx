"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { fromLogPosition, toLogPosition } from "@/lib/format";

const inputFmt = new Intl.NumberFormat("sv-SE", {
  maximumFractionDigits: 3,
  useGrouping: false,
});

function parseNumber(s: string): number | null {
  const cleaned = s.replace(/\s| /g, "").replace(",", ".");
  if (cleaned === "" || cleaned === "." || cleaned === "-") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

/**
 * Fält för effekt eller energi: textfält + enhetsväljare + logaritmiskt reglage.
 * Värdet hanteras alltid i basenheten (kW resp. kWh).
 */
export function QuantityField({
  label,
  description,
  value,
  onChange,
  min,
  max,
  units,
  valueText,
}: {
  label: string;
  description: ReactNode;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  /** [basenhet, storenhet] t.ex. ["kW", "MW"] */
  units: [string, string];
  valueText: (v: number) => string;
}) {
  const id = useId();
  const [unitIndex, setUnitIndex] = useState<0 | 1>(0);
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const factor = unitIndex === 1 ? 1000 : 1;
  const shown = draft ?? inputFmt.format(value / factor);
  const pos = toLogPosition(value, min, max);

  const commit = (raw: string) => {
    const n = parseNumber(raw);
    if (n === null) {
      setError("Ange ett tal.");
      return;
    }
    const base = n * factor;
    if (base < min || base > max) {
      setError(
        `Ange ett värde mellan ${inputFmt.format(min / factor)} och ${inputFmt.format(max / factor)} ${units[unitIndex]}.`,
      );
      return;
    }
    setError(null);
    onChange(base);
  };

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={`${id}-input`} className="font-medium text-snow">
          {label}
        </label>
        <div role="group" aria-label={`Enhet för ${label.toLowerCase()}`} className="flex border border-line-dark-2 text-xs">
          {units.map((u, i) => (
            <button
              key={u}
              type="button"
              aria-pressed={unitIndex === i}
              onClick={() => {
                setUnitIndex(i as 0 | 1);
                setDraft(null);
                setError(null);
              }}
              className={`min-h-8 min-w-11 px-2.5 font-mono transition-colors ${
                unitIndex === i ? "bg-snow text-midnight" : "text-mist hover:text-snow"
              }`}
            >
              {u}
            </button>
          ))}
        </div>
      </div>
      <p id={`${id}-desc`} className="mt-1 text-sm text-mist">
        {description}
      </p>
      <div className="mt-3 flex items-stretch">
        <input
          id={`${id}-input`}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={shown}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-desc${error ? ` ${id}-err` : ""}`}
          onFocus={() => setDraft(inputFmt.format(value / factor))}
          onChange={(e) => {
            setDraft(e.target.value);
            commit(e.target.value);
          }}
          onBlur={() => {
            setDraft(null);
            setError(null);
          }}
          className="field-dark tabular w-full text-lg"
        />
        <span className="grid min-w-16 place-items-center border border-l-0 border-mist-2 px-3 font-mono text-sm text-mist" aria-hidden="true">
          {units[unitIndex]}
        </span>
      </div>
      {error ? (
        <p id={`${id}-err`} className="mt-2 text-sm text-danger-dark" role="alert">
          {error}
        </p>
      ) : null}
      <input
        type="range"
        min={0}
        max={1000}
        step={1}
        value={pos}
        aria-label={`${label}, reglage`}
        aria-valuetext={valueText(value)}
        onChange={(e) => {
          setDraft(null);
          setError(null);
          onChange(fromLogPosition(Number(e.target.value), min, max));
        }}
        className="range mt-2"
        style={{ "--fill": `${pos / 10}%` } as CSSProperties}
      />
      <div className="flex justify-between font-mono text-[0.6875rem] text-mist" aria-hidden="true">
        <span>{valueText(min)}</span>
        <span>{valueText(max)}</span>
      </div>
    </div>
  );
}

export function PercentField({
  label,
  description,
  value,
  onChange,
  min,
  max,
}: {
  label: string;
  description: ReactNode;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
}) {
  const id = useId();
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-medium text-snow">
          {label}
        </label>
        <output htmlFor={id} className="tabular font-mono text-lg text-snow">
          {value} %
        </output>
      </div>
      <p id={`${id}-desc`} className="mt-1 text-sm text-mist">
        {description}
      </p>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={5}
        value={value}
        aria-describedby={`${id}-desc`}
        aria-valuetext={`${value} procent`}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-1"
        style={{ "--fill": `${fill}%` } as CSSProperties}
      />
    </div>
  );
}

export function SegmentedRadio<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
}: {
  legend: string;
  name: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="font-medium text-snow">{legend}</legend>
      <div className="mt-3 grid grid-cols-2 border border-mist-2">
        {options.map((o, i) => (
          <label
            key={o.value}
            className={`relative flex min-h-12 cursor-pointer items-center justify-center px-3 text-center text-[0.9375rem] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-orange ${
              i > 0 ? "border-l border-mist-2" : ""
            } ${value === o.value ? "bg-snow font-medium text-midnight" : "text-mist hover:text-snow"}`}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
