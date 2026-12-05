import { caseStudies, metrics, partners, strengths } from "@/content/credibility";
import { team } from "@/content/team";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Modulär trovärdighetssektion. Visar bara verifierat innehåll:
 *  - mätvärden med `value` (döljs annars)
 *  - godkända kundcase och partners (döljs annars)
 *  - dokumenterad erfarenhet och arbetssätt (alltid)
 */
export function CredibilitySection() {
  const verifiedMetrics = metrics.filter((m) => m.value !== null && m.source !== null);
  const publishedCases = caseStudies.filter((c) => c.approvedForPublication);

  return (
    <section aria-labelledby="erfarenhet" className="section-y bg-card">
      <div className="container-site">
        <SectionHeading
          id="erfarenhet"
          index="06"
          eyebrow="Erfarenhet och arbetssätt"
          title="Byggt på erfarenhet. Utformat för framtidens energisystem."
          className="max-w-[52rem]"
        />

        {verifiedMetrics.length > 0 ? (
          <dl className="mt-16 grid gap-10 border-t border-ink pt-10 sm:grid-cols-3">
            {verifiedMetrics.map((m) => (
              <div key={m.id}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="tabular text-6xl font-semibold tracking-tight text-ink">
                  {m.value}
                  {m.unit ? <span className="ml-1 text-2xl text-orange-ink">{m.unit}</span> : null}
                </dd>
                <dd className="mt-2 text-ink-2">{m.label}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className="mt-16 grid gap-14 border-t border-ink pt-10 lg:grid-cols-12 lg:gap-10">
          <dl className="space-y-10 lg:col-span-5">
            {team.map((p) => (
              <div key={p.name} className="reveal">
                <dt className="sr-only">{p.name}</dt>
                <dd className="tabular text-[clamp(3.5rem,3rem+2vw,5rem)] leading-none font-semibold tracking-[-0.04em] text-ink">
                  {p.experienceYears}
                  <span className="ml-2 text-2xl font-medium tracking-tight text-orange-ink">år</span>
                </dd>
                <dd className="mt-3 text-ink-2">
                  {p.experienceArea} – <span className="text-ink">{p.name}</span>
                </dd>
              </div>
            ))}
          </dl>

          <ul className="divide-y divide-line border-y border-line lg:col-span-6 lg:col-start-7">
            {strengths.map((s, i) => (
              <li key={s.title} className="reveal grid gap-2 py-7 sm:grid-cols-[3rem_1fr]">
                <span className="tabular font-mono text-xs text-orange-ink" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="type-h3 text-ink">{s.title}</h3>
                  <p className="mt-2 text-ink-2">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {publishedCases.length > 0 ? (
          <div className="mt-16 space-y-10">
            {publishedCases.map((c) => (
              <article key={c.customer} className="border-l-2 border-orange pl-6">
                <h3 className="type-h3 text-ink">{c.customer}</h3>
                <p className="mt-2 text-ink-2">{c.summary}</p>
                {c.quote ? (
                  <blockquote className="mt-4 text-xl tracking-tight text-ink">
                    ”{c.quote.text}”
                    <footer className="mt-2 text-sm text-ink-2">
                      {c.quote.author}, {c.quote.role}
                    </footer>
                  </blockquote>
                ) : null}
              </article>
            ))}
          </div>
        ) : null}

        {partners.length > 0 ? (
          <div className="mt-16 border-t border-line pt-8">
            <p className="type-label text-ink-2">Samarbetspartners</p>
            <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-4 text-ink">
              {partners.map((p) => (
                <li key={p.name}>{p.name}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
