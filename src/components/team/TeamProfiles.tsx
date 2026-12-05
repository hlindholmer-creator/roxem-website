import Image from "next/image";
import { PulseMark } from "@/components/brand/Logo";
import { IconLinkedIn } from "@/components/ui/icons";
import { Pending } from "@/components/ui/Pending";
import { team } from "@/content/team";

/**
 * Teamprofiler. Utan verifierat porträtt visas en typografisk monogram-yta –
 * aldrig en stockbild eller genererad bild av en verklig person.
 */
export function TeamProfiles({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <ul className="grid gap-12 md:grid-cols-2 md:gap-10">
      {team.map((p) => (
        <li key={p.name} className="reveal grid grid-cols-[6.5rem_1fr] gap-6 sm:grid-cols-[9rem_1fr]">
          <div className="relative aspect-[4/5] overflow-hidden bg-midnight">
            {p.portrait ? (
              <Image
                src={p.portrait}
                alt={`Porträtt av ${p.name}`}
                fill
                sizes="(min-width: 640px) 144px, 104px"
                className="object-cover"
              />
            ) : (
              <div aria-hidden="true" className="grid-lines-dark absolute inset-0 flex flex-col justify-between p-3 sm:p-4">
                <PulseMark className="h-4 w-8 text-orange" />
                <span className="font-mono text-3xl font-medium tracking-wider text-snow sm:text-4xl">
                  {p.initials}
                </span>
              </div>
            )}
          </div>
          <div>
            <H className="type-h3 text-ink">{p.name}</H>
            {p.title ? (
              <p className="mt-1 text-sm text-orange-ink">{p.title}</p>
            ) : (
              <Pending note={`Verifierad titel för ${p.name}.`} />
            )}
            <p className="type-label mt-3 text-ink-2">
              {p.experienceYears} år {p.experienceArea}
            </p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2">{p.bio}</p>
            {p.linkedinUrl ? (
              <a
                href={p.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm text-ink underline-offset-4 hover:underline"
              >
                <IconLinkedIn className="h-4 w-4" />
                {p.name} på LinkedIn
                <span className="sr-only"> (öppnas i nytt fönster)</span>
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
