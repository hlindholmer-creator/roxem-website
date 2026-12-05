"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import {
  defaultInput,
  getActiveDataset,
  inputLimits,
  useCaseOptions,
} from "@/lib/calculator/assumptions";
import { assessBattery, estimateRevenue } from "@/lib/calculator/engine";
import { buildSnapshot, saveSnapshot } from "@/lib/calculator/lead";
import type { CalculatorInput, InstallationStatus, UseCase } from "@/lib/calculator/types";
import { formatEnergy, formatHours, formatPower } from "@/lib/format";
import { CalculatorResults } from "./CalculatorResults";
import { PercentField, QuantityField, SegmentedRadio } from "./fields";

const statusOptions: { value: InstallationStatus; label: string }[] = [
  { value: "befintligt", label: "Befintligt lager" },
  { value: "planerat", label: "Planerat lager" },
];

export function RevenueCalculator() {
  const [input, setInput] = useState<CalculatorInput>(defaultInput);
  const deferred = useDeferredValue(input);
  const dataset = useMemo(() => getActiveDataset(), []);

  const assessment = useMemo(() => assessBattery(deferred), [deferred]);
  const estimate = useMemo(
    () => (dataset ? estimateRevenue(assessment, dataset) : null),
    [assessment, dataset],
  );

  // Kort, fördröjd sammanfattning för skärmläsare (inte vid varje animationsbildruta).
  const [announcement, setAnnouncement] = useState("");
  useEffect(() => {
    const possible = assessment.markets.filter(
      (m) => m.fit === "mojlig" || m.fit === "begransad",
    ).length;
    const t = window.setTimeout(() => {
      setAnnouncement(
        `Varaktighet ${formatHours(assessment.durationHours)}. ${possible} av ${assessment.markets.length} reserver tekniskt möjliga.`,
      );
    }, 700);
    return () => window.clearTimeout(t);
  }, [assessment]);

  const set = <K extends keyof CalculatorInput>(key: K, value: CalculatorInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: value }));

  const onRequest = () =>
    saveSnapshot(buildSnapshot(input, assessment, estimate ? "estimate" : "assessment"));

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <form
        className="space-y-9 lg:col-span-5"
        onSubmit={(e) => e.preventDefault()}
        aria-label="Uppgifter om ditt batterilager"
      >
        <QuantityField
          label="Effekt"
          description="Hur mycket batteriet kan ladda eller ladda ur per ögonblick."
          value={input.powerKw}
          onChange={(v) => set("powerKw", v)}
          min={inputLimits.powerKw.min}
          max={inputLimits.powerKw.max}
          units={["kW", "MW"]}
          valueText={formatPower}
        />
        <QuantityField
          label="Energi"
          description="Hur mycket energi batteriet kan lagra."
          value={input.energyKwh}
          onChange={(v) => set("energyKwh", v)}
          min={inputLimits.energyKwh.min}
          max={inputLimits.energyKwh.max}
          units={["kWh", "MWh"]}
          valueText={formatEnergy}
        />

        <SegmentedRadio
          legend="Status"
          name="status"
          value={input.status}
          options={statusOptions}
          onChange={(v) => set("status", v)}
        />

        <div>
          <label htmlFor="calc-usecase" className="font-medium text-snow">
            Primärt användningsområde
          </label>
          <div className="relative mt-3">
            <select
              id="calc-usecase"
              value={input.useCase}
              onChange={(e) => set("useCase", e.target.value as UseCase)}
              className="field-dark w-full appearance-none pr-10"
            >
              {useCaseOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-mist"
              fill="none"
            >
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

        <PercentField
          label="Andel för marknaden"
          description="Din uppskattning av hur stor del av batteriet som kan erbjudas marknaden när ditt eget behov är tillgodosett."
          value={input.marketSharePct}
          onChange={(v) => set("marketSharePct", v)}
          min={inputLimits.marketSharePct.min}
          max={inputLimits.marketSharePct.max}
        />
        <PercentField
          label="Teknisk tillgänglighet"
          description="Andel av årets timmar som lagret är i drift och kan leverera."
          value={input.availabilityPct}
          onChange={(v) => set("availabilityPct", v)}
          min={inputLimits.availabilityPct.min}
          max={inputLimits.availabilityPct.max}
        />
      </form>

      <div className="lg:col-span-7">
        <div className="lg:sticky lg:top-24">
          <CalculatorResults
            assessment={assessment}
            estimate={estimate}
            onRequest={onRequest}
          />
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
