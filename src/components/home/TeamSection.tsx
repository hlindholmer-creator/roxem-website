import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TeamProfiles } from "@/components/team/TeamProfiles";

export function TeamSection() {
  return (
    <section aria-labelledby="teamet" className="section-y bg-paper">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="teamet"
            index="07"
            eyebrow="Teamet"
            title="Erfarenhet bakom varje beslut."
          />
          <ButtonLink href="/om-oss" variant="secondary-light" arrow className="self-start lg:self-auto">
            Lär känna Roxem
          </ButtonLink>
        </div>
        <div className="mt-14 border-t border-ink pt-12">
          <TeamProfiles />
        </div>
      </div>
    </section>
  );
}
