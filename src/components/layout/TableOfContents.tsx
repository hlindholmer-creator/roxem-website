export function TableOfContents({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="Innehåll på sidan" className="lg:sticky lg:top-28">
      <p className="type-label text-ink-2">På sidan</p>
      <ol className="mt-4 border-l border-line">
        {items.map((item, i) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="type-small -ml-px flex items-baseline gap-3 border-l border-transparent py-1.5 pl-4 text-ink-2 transition-colors hover:border-orange-ink hover:text-ink"
            >
              <span className="type-data-sm text-orange-ink" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
