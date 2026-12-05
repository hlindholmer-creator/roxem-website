import type { ReactNode } from "react";

/** Avsnitt i längre innehållssidor: nummer, rubrik och brödtext. */
export function ArticleSection({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-rubrik`} className="scroll-mt-24 border-t border-line pt-10 pb-16 first:border-t-ink">
      <p className="type-label tabular text-orange-ink" aria-hidden="true">
        {index}
      </p>
      <h2 id={`${id}-rubrik`} className="type-h2 mt-3 max-w-[24ch] text-ink">
        {title}
      </h2>
      <div className="prose-roxem mt-7 max-w-[40rem] text-ink-2">{children}</div>
    </section>
  );
}

export function InlineCTA({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <aside className="on-dark my-6 grid gap-6 bg-midnight p-7 text-snow sm:p-9 md:grid-cols-[1fr_auto] md:items-center">
      <div>
        <p className="type-h3">{title}</p>
        <p className="mt-2 text-[0.9375rem] text-mist">{text}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">{children}</div>
    </aside>
  );
}
