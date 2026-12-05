import type { ReactNode } from "react";

/**
 * Rubrikblock för sektioner: etikett (mono), rubrik och ingress.
 * Etiketten är en diskret teknisk markering – inte en "badge".
 */
export function Eyebrow({
  children,
  tone = "light",
  index,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  index?: string;
}) {
  const color = tone === "dark" ? "text-orange" : "text-orange-ink";
  const rule = tone === "dark" ? "bg-orange" : "bg-orange-ink";
  return (
    <p className={`type-label flex items-center gap-3 ${color}`}>
      {index ? (
        <span className="tabular opacity-80" aria-hidden="true">
          {index}
        </span>
      ) : null}
      <span aria-hidden="true" className={`h-px w-6 ${rule}`} />
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  lead,
  tone = "light",
  as: Tag = "h2",
  id,
  className = "",
}: {
  eyebrow?: string;
  index?: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}) {
  const leadColor = tone === "dark" ? "text-mist" : "text-ink-2";
  const titleColor = tone === "dark" ? "text-snow" : "text-ink";
  return (
    <div className={className}>
      {eyebrow ? (
        <Eyebrow tone={tone} index={index}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Tag
        id={id}
        className={`${Tag === "h1" ? "type-h1" : "type-h2"} ${titleColor} ${eyebrow ? "mt-5" : ""}`}
      >
        {title}
      </Tag>
      {lead ? (
        <div className={`type-lead mt-6 max-w-[38rem] ${leadColor}`}>{lead}</div>
      ) : null}
    </div>
  );
}
