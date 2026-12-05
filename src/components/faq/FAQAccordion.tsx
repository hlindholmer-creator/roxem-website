import { IconPlus } from "@/components/ui/icons";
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
            <h3 className="type-heading-xs text-ink group-hover:text-orange-ink">
              {item.question}
            </h3>
            <span
              aria-hidden="true"
              className="faq-icon grid h-8 w-8 shrink-0 place-items-center border border-field text-ink"
            >
              <IconPlus />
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
