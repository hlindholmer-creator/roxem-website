"use client";

import Link from "next/link";
import { Arrow, buttonClasses } from "@/components/ui/Button";
import { IconCheck, IconInfo, IconMinus, IconWarn } from "@/components/ui/icons";
import { formatHours, formatMw, formatNumber, formatSek } from "@/lib/format";
import type { Assessment, Estimate, MarketFit } from "@/lib/calculator/types";
import { useAnimatedNumber } from "@/lib/useAnimatedNumber";

const fitMeta: Record<MarketFit, { label: string; cls: string; Icon: typeof IconCheck }> = {
  mojlig: { label: "Tekniskt möjlig", cls: "text-success-dark", Icon: IconCheck },
  begransad: { label: "Möjlig, begränsas av energi", cls: "text-orange", Icon: IconInfo },
  aggregering: { label: "Via aggregering", cls: "text-mist", Icon: IconMinus },
  "ej-tillganglig": { label: "Ej tillgänglig", cls: "text-mist", Icon: IconMinus },
};

function Figure({
  label,
  value,
  format,
  hint,
}: {
  label: string;
  value: number;
  format: (n: number) => string;
  hint: string;
}) {
  const shown = useAnimatedNumber(value);
  return (
    <div className="border-t border-line-dark-2 pt-4">
      <dt className="text-sm text-mist">{label}</dt>
      <dd className="tabular mt-1 text-[1.75rem] font-semibold tracking-tight text-snow sm:text-3xl">
        {format(shown)}
      </dd>
      <dd className="mt-1 text-xs text-mist">{hint}</dd>
    </div>
  );
}

function Range({ low, high }: { low: number; high: number }) {
  const lo = useAnimatedNumber(low);
  const hi = useAnimatedNumber(high);
  return (
    <span className="tabular">
      {formatSek(lo)} – {formatSek(hi)}
    </span>
  );
}

export function CalculatorResults({
  assessment,
  estimate,
  onRequest,
}: {
  assessment: Assessment;
  estimate: Estimate | null;
  onRequest: () => void;
}) {
  const possible = assessment.markets.filter(
    (m) => m.fit === "mojlig" || m.fit === "begransad",
  ).length;

  return (
    <div className="border border-line-dark-2 bg-midnight">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-dark-2 px-5 py-4 sm:px-7">
        <h3 className="type-label text-snow">
          {estimate ? "Indikativ intäktsbedömning" : "Teknisk förhandsbedömning"}
        </h3>
        {estimate?.dataset.isDemo ? (
          <span className="border border-orange px-2 py-1 font-mono text-[0.6875rem] font-semibold tracking-wide text-orange">
            FIKTIVA DEMOVÄRDEN
          </span>
        ) : (
          <span className="font-mono text-[0.6875rem] text-mist">Förenklad modell</span>
        )}
      </div>

      <div className="px-5 py-6 sm:px-7 sm:py-7">
        <dl className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-3 min-[420px]:gap-4">
          <Figure
            label="Varaktighet"
            value={assessment.durationHours}
            format={formatHours}
            hint="Energi ÷ effekt"
          />
          <Figure
            label="Marknadseffekt"
            value={assessment.marketPowerMw}
            format={formatMw}
            hint="Effekt × andel för marknaden"
          />
          <Figure
            label="Tillgängliga timmar"
            value={assessment.availableHoursPerYear}
            format={(n) => formatNumber(n, 0)}
            hint="Per år"
          />
        </dl>

        <div className="mt-8">
          <h4 className="text-sm font-medium text-snow">
            Svenska kraftnäts reserver – teknisk matchning
          </h4>
          <p className="mt-1 text-xs text-mist">
            {possible} av {assessment.markets.length} reserver är tekniskt möjliga med
            angivna värden.
          </p>
          <ul className="mt-4 divide-y divide-line-dark border-y border-line-dark">
            {assessment.markets.map((m) => {
              const meta = fitMeta[m.fit];
              return (
                <li
                  key={m.marketId}
                  className="grid grid-cols-[4.75rem_1fr] gap-x-3 gap-y-1 py-3 sm:grid-cols-[5.5rem_1fr_auto]"
                >
                  <span className="font-mono text-sm font-medium text-snow">{m.short}</span>
                  <span className={`flex items-start gap-2 text-sm ${meta.cls}`}>
                    <meta.Icon className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      {meta.label}
                      <span className="mt-0.5 block text-xs text-mist">{m.explanation}</span>
                    </span>
                  </span>
                  <span className="tabular col-start-2 text-xs text-mist sm:col-start-3 sm:row-start-1 sm:text-right sm:text-sm">
                    {m.fit === "mojlig" || m.fit === "begransad" ? (
                      <>
                        <span className="sr-only">Största bud: </span>
                        upp till {formatMw(m.maxBidMw)}
                      </>
                    ) : (
                      <span aria-hidden="true">–</span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {assessment.notes.length > 0 ? (
          <ul className="mt-5 space-y-2">
            {assessment.notes.map((n) => (
              <li key={n} className="flex gap-2.5 text-sm text-mist">
                <IconWarn className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                {n}
              </li>
            ))}
          </ul>
        ) : null}

        {estimate ? (
          <div className="mt-8 border-t border-line-dark-2 pt-6">
            <dl className="grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-mist">Bruttointäkt per år</dt>
                <dd className="mt-1 text-xl font-semibold text-snow">
                  <Range low={estimate.grossSek.low} high={estimate.grossSek.high} />
                </dd>
              </div>
              <div>
                <dt className="text-sm text-mist">Uppskattad nettointäkt per år</dt>
                <dd className="mt-1 text-xl font-semibold text-orange">
                  <Range low={estimate.netSek.low} high={estimate.netSek.high} />
                </dd>
                <dd className="mt-1 text-xs text-mist">
                  Motsvarar <Range low={estimate.monthlyNetSek.low} high={estimate.monthlyNetSek.high} /> per månad
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-mist">
              Beräknat på {estimate.basisMarketShort}, den enskilt mest värdefulla
              marknaden enligt underlaget. Netto efter effektivitetsförluster,
              degradering, förvaltningsavgift och fasta driftkostnader. Underlag:{" "}
              {estimate.dataset.source} ({estimate.dataset.period}).
            </p>
          </div>
        ) : (
          <div className="mt-8 border-l-2 border-orange bg-navy px-5 py-4">
            <h4 className="font-medium text-snow">Varför visar vi inga kronor här?</h4>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              Intäkterna avgörs av marknadspriser som varierar kraftigt mellan år,
              säsonger och timmar, och av hur ditt lager faktiskt får användas. En
              generell siffra riskerar att bli missvisande. I en individuell
              bedömning räknar vi på ditt lager med aktuella marknadsdata och skiljer
              på brutto- och nettointäkt.
            </p>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/kontakt#formular"
            onClick={onRequest}
            className={`${buttonClasses("primary", "lg")} w-full sm:w-auto`}
          >
            <span>Få en individuell bedömning</span>
            <Arrow />
          </Link>
          <p className="text-xs text-mist sm:max-w-[14rem]">
            Dina värden följer med till förfrågan. Inga uppgifter sparas förrän du
            skickar.
          </p>
        </div>
      </div>

      <p className="border-t border-line-dark-2 px-5 py-4 text-xs leading-relaxed text-mist sm:px-7">
        Bedömningen är indikativ och bygger på en förenklad modell av Svenska
        kraftnäts tekniska krav (minsta budstorlek och uthållighet). Den ersätter inte
        prekvalificering och tar inte hänsyn till styrsystem, mätning, nätanslutning
        eller avtal. {estimate ? "Eventuella intäktsuppskattningar beror på marknadsförhållanden och utgör ingen garanti för framtida intäkter." : "Framtida intäkter beror på marknadsförhållanden och kan inte garanteras."}
      </p>
    </div>
  );
}
