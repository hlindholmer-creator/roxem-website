import Link from "next/link";

/**
 * Roxem-logotypen: ordbild + orange pulslinje.
 *
 * INTERIMSVERSION: återskapad i kod efter befintlig logotyp på roxem.se
 * (endast PNG finns tillgänglig). Ersätt med Roxems officiella vektorfil
 * (SVG) när den levererats – se docs/CONTENT-DEPENDENCIES.md.
 */
export function PulseMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M1 13.5h9.5l2.3-4.2 2.6 6.4 4.2-14 4.8 19.6 3.9-14.2 2.4 7.6 2.1-3.4H47"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const word = tone === "light" ? "text-snow" : "text-ink";
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="Roxem – till startsidan"
    >
      <span
        className={`text-[1.3rem] font-medium leading-none tracking-[0.16em] ${word}`}
      >
        ROXEM
      </span>
      <PulseMark className="h-5 w-10 text-orange transition-transform duration-300 group-hover:translate-x-0.5" />
    </Link>
  );
}
