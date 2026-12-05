import { ButtonLink } from "@/components/ui/Button";
import { PulseMark } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <section className="on-dark grid-lines-dark bg-midnight text-snow">
      <div className="container-site flex min-h-[70vh] flex-col justify-center py-24">
        <PulseMark className="h-6 w-12 text-orange" />
        <p className="type-label mt-8 text-mist">Fel 404</p>
        <h1 className="type-heading-lg mt-4 max-w-[18ch]">Sidan kunde inte hittas.</h1>
        <p className="type-lead mt-6 max-w-[32rem] text-mist">
          Länken kan vara gammal eller felstavad. Gå till startsidan eller kontakta oss
          om du letar efter något särskilt.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" arrow>
            Till startsidan
          </ButtonLink>
          <ButtonLink href="/kontakt" variant="secondary-dark">
            Kontakta oss
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
