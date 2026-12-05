"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { IconCheck, IconWarn } from "@/components/ui/icons";
import { company } from "@/config/site";
import { clearSnapshot, parseSnapshot, readSnapshotRaw } from "@/lib/calculator/lead";
import {
  batteryStatusOptions,
  fieldLabels,
  limits,
  normalizeFields,
  validateFields,
  type ContactFields,
  type FieldErrors,
  type FieldName,
} from "@/lib/contact/validation";
import { formatEnergy, formatHours, formatPower } from "@/lib/format";

type Status = "idle" | "submitting" | "success" | "error";
type ErrorKind = "not_configured" | "rate_limited" | "timing" | "generic";

const empty: ContactFields = {
  name: "",
  company: "",
  email: "",
  phone: "",
  batteryStatus: "",
  message: "",
};

const noopSubscribe = () => () => {};

export function ContactForm() {
  const [values, setValues] = useState<ContactFields>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorKind, setErrorKind] = useState<ErrorKind>("generic");
  const [honeypot, setHoneypot] = useState("");
  const [includeCalc, setIncludeCalc] = useState(true);

  const mountedAt = useRef(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mountedAt.current = performance.now();
  }, []);

  // Kalkylatorns uppgifter (om besökaren kom därifrån). Läses bara i webbläsaren.
  const rawSnapshot = useSyncExternalStore(noopSubscribe, readSnapshotRaw, () => null);
  const snapshot = useMemo(() => parseSnapshot(rawSnapshot), [rawSnapshot]);
  const calc = includeCalc ? snapshot : null;

  const batteryStatus = values.batteryStatus || (calc ? calc.input.status : "");

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
    if (status === "error") errorRef.current?.focus();
  }, [status]);

  const update = (name: FieldName, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const fields = normalizeFields({ ...values, batteryStatus });
    const found = validateFields(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          website: honeypot,
          elapsedMs: Math.round(performance.now() - mountedAt.current),
          calculator: calc,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        fields?: FieldErrors;
      };

      if (res.ok) {
        clearSnapshot();
        setStatus("success");
        return;
      }
      if (res.status === 422 && data.fields) {
        setErrors(data.fields);
        setStatus("idle");
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      setErrorKind(
        data.error === "not_configured"
          ? "not_configured"
          : res.status === 429
            ? "rate_limited"
            : data.error === "timing"
              ? "timing"
              : "generic",
      );
      setStatus("error");
    } catch {
      setErrorKind("generic");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-line bg-card p-8 sm:p-10" role="status">
        <span className="grid h-12 w-12 place-items-center bg-success text-white" aria-hidden="true">
          <IconCheck className="h-6 w-6" />
        </span>
        <h2 ref={successRef} tabIndex={-1} className="type-h2 mt-6 text-ink outline-none">
          Tack – vi har tagit emot din förfrågan.
        </h2>
        <p className="mt-4 max-w-md text-ink-2">
          Vi återkommer till {values.email} så snart vi kan. Brådskar det når du oss på{" "}
          <a href={`mailto:${company.email}`} className="text-orange-ink underline underline-offset-4">
            {company.email}
          </a>
          .
        </p>
      </div>
    );
  }

  const errorEntries = Object.entries(errors).filter(([, v]) => v) as [FieldName, string][];

  const describedBy = (name: FieldName, hint?: boolean) =>
    [hint ? `${name}-hint` : null, errors[name] ? `${name}-error` : null].filter(Boolean).join(" ") ||
    undefined;

  const label = (name: FieldName, optional = false) => (
    <label htmlFor={name} className="block font-medium text-ink">
      {fieldLabels[name]}
      {optional ? (
        <span className="ml-2 text-sm font-normal text-ink-2">(valfritt)</span>
      ) : (
        <span className="ml-1 text-orange-ink" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );

  const errorText = (name: FieldName) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-danger">
        <IconWarn className="mt-0.5 h-4 w-4 shrink-0" />
        {errors[name]}
      </p>
    ) : null;

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="formular-rubrik"
      aria-busy={status === "submitting"}
      className="relative border border-line bg-card p-6 sm:p-10"
    >
      <h2 id="formular-rubrik" className="type-h3 text-ink">
        Skicka en förfrågan
      </h2>
      <p className="mt-2 text-sm text-ink-2">
        Fält markerade med <span className="text-orange-ink">*</span> är obligatoriska.
      </p>

      {errorEntries.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 border-l-2 border-danger bg-[#fdf3f2] p-4 outline-none"
        >
          <p className="font-medium text-danger">
            {errorEntries.length === 1 ? "Ett fält behöver rättas:" : `${errorEntries.length} fält behöver rättas:`}
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            {errorEntries.map(([name, msg]) => (
              <li key={name}>
                <a href={`#${name}`} className="text-danger underline underline-offset-2">
                  {fieldLabels[name]}: {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {status === "error" ? (
        <div ref={errorRef} tabIndex={-1} role="alert" className="mt-6 border-l-2 border-danger bg-[#fdf3f2] p-4 outline-none">
          <p className="font-medium text-danger">Förfrågan kunde inte skickas.</p>
          <p className="mt-1 text-sm text-ink">
            {errorKind === "not_configured"
              ? "Formuläret är inte aktiverat ännu. "
              : errorKind === "rate_limited"
                ? "Det har skickats många förfrågningar på kort tid. Vänta en stund och försök igen, eller "
                : errorKind === "timing"
                  ? "Formuläret skickades lite för snabbt. Vänta några sekunder och försök igen, eller "
                  : "Något gick fel. Dina uppgifter finns kvar – försök igen, eller "}
            {errorKind === "not_configured" ? "Mejla oss direkt på " : "mejla oss på "}
            <a href={`mailto:${company.email}`} className="text-orange-ink underline underline-offset-2">
              {company.email}
            </a>
            .
          </p>
        </div>
      ) : null}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          {label("name")}
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            maxLength={limits.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            aria-required="true"
            className="field mt-2"
          />
          {errorText("name")}
        </div>
        <div>
          {label("company")}
          <input
            id="company"
            name="company"
            autoComplete="organization"
            value={values.company}
            maxLength={limits.company}
            onChange={(e) => update("company", e.target.value)}
            aria-invalid={errors.company ? true : undefined}
            aria-describedby={describedBy("company")}
            aria-required="true"
            className="field mt-2"
          />
          {errorText("company")}
        </div>
        <div>
          {label("email")}
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            maxLength={limits.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            aria-required="true"
            className="field mt-2"
          />
          {errorText("email")}
        </div>
        <div>
          {label("phone", true)}
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            maxLength={limits.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy("phone")}
            className="field mt-2"
          />
          {errorText("phone")}
        </div>

        <div className="sm:col-span-2">
          {label("batteryStatus")}
          <div className="relative mt-2">
            <select
              id="batteryStatus"
              name="batteryStatus"
              value={batteryStatus}
              onChange={(e) => update("batteryStatus", e.target.value)}
              aria-invalid={errors.batteryStatus ? true : undefined}
              aria-describedby={describedBy("batteryStatus")}
              aria-required="true"
              className="field appearance-none pr-10"
            >
              <option value="">Välj …</option>
              {batteryStatusOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <svg aria-hidden="true" viewBox="0 0 16 16" className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-ink-2" fill="none">
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          {errorText("batteryStatus")}
        </div>

        <div className="sm:col-span-2">
          {label("message")}
          <p id="message-hint" className="mt-1 text-sm text-ink-2">
            Berätta gärna om lagret (effekt, energi, leverantör) eller om investeringen du planerar.
          </p>
          <textarea
            id="message"
            name="message"
            rows={6}
            value={values.message}
            maxLength={limits.message}
            onChange={(e) => update("message", e.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message", true)}
            aria-required="true"
            className="field mt-2 resize-y"
          />
          {errorText("message")}
        </div>
      </div>

      {snapshot ? (
        <div className="mt-6 border border-line bg-paper p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-ink">
                {includeCalc ? "Din beräkning bifogas" : "Beräkningen bifogas inte"}
              </p>
              {includeCalc ? (
                <p className="tabular mt-1 text-sm text-ink-2">
                  {formatPower(snapshot.input.powerKw)} · {formatEnergy(snapshot.input.energyKwh)} ·{" "}
                  {formatHours(snapshot.durationHours)} varaktighet
                  {snapshot.possibleMarkets.length > 0
                    ? ` · ${snapshot.possibleMarkets.join(", ")}`
                    : ""}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => setIncludeCalc((v) => !v)}
              className="text-sm text-orange-ink underline underline-offset-4"
            >
              {includeCalc ? "Ta bort" : "Bifoga igen"}
            </button>
          </div>
        </div>
      ) : null}

      {/* Dolt fält för att stoppa automatiska inskick. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Lämna tomt</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <p className="mt-6 text-sm text-ink-2">
        Vi använder dina uppgifter för att besvara förfrågan. Läs mer i vår{" "}
        <Link href="/integritetspolicy" className="text-orange-ink underline underline-offset-4">
          integritetspolicy
        </Link>
        .
      </p>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex h-14 w-full items-center justify-center gap-3 rounded-[4px] bg-orange px-6 font-medium text-midnight transition-colors hover:bg-orange-hover disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-midnight border-t-transparent" />
            Skickar …
          </>
        ) : (
          "Skicka förfrågan"
        )}
      </button>
    </form>
  );
}
