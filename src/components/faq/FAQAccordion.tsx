import { faq } from "@/content/faq";

/**
 * Tillgängligt dragspel med inbyggda <details>/<summary>: fungerar med
 * tangentbord och skärmläsare utan JavaScript. Mjuk öppning via CSS där
 * webbläsaren stöder det.
 */
export function FAQAccordion() {
  return (
    <div className="border-t border-ink">
      {faq.map((item) => (
        <details key={item.id} id={`fraga-${item.id}`} className="faq-item group border-b border-line">
          <summary className="flex min-h-16 items-start justify-between gap-6 py-5 text-left">
            <h3 className="text-lg font-medium tracking-tight text-ink group-hover:text-orange-ink sm:text-xl">
              {item.question}
            </h3>
            <span
              aria-hidden="true"
              className="faq-icon mt-1 grid h-7 w-7 shrink-0 place-items-center border border-line-strong text-ink"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>
          </summary>
          <div className="max-w-[44rem] space-y-3 pb-7 text-ink-2">
            {item.answer.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
