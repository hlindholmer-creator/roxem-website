import type { ReactNode } from "react";

/**
 * Markerar innehåll som väntar på bekräftelse från Roxem.
 *
 * - Utveckling: visas som en tydlig streckad markering så att inget glöms.
 * - Produktion: markeringen renderas aldrig. `fallback` (en neutral, sann
 *   formulering) visas i stället, eller ingenting.
 *
 * Använd inte inuti <p> – komponenten renderar blockelement.
 */
export function Pending({
  note,
  fallback = null,
}: {
  note: string;
  fallback?: ReactNode;
}) {
  if (process.env.NODE_ENV === "production") return <>{fallback}</>;
  return (
    <div
      role="note"
      className="my-2 rounded-[3px] border border-dashed border-orange-ink/70 bg-orange-wash px-3 py-2 font-mono text-xs leading-relaxed text-orange-ink"
    >
      <strong className="font-semibold">BEKRÄFTAS AV ROXEM:</strong> {note}
      {fallback ? (
        <div className="mt-2 border-t border-orange-ink/30 pt-2 font-sans text-sm text-ink-2">
          <span className="font-mono text-xs text-orange-ink">Visas i produktion:</span>
          {fallback}
        </div>
      ) : null}
    </div>
  );
}
