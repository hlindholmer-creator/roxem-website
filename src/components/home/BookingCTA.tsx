import { PulseMark } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { IconMail, IconPhone, IconPin } from "@/components/ui/icons";
import { Pending } from "@/components/ui/Pending";
import { addressLines, bookingHref, bookingIsExternal, company } from "@/config/site";

export function BookingCTA({
  title = "Låt oss hitta potentialen i ditt energilager.",
  text = "Har du ett befintligt batterilager eller planerar du en ny investering? Vi hjälper dig att förstå vilka möjligheter som finns utifrån dina förutsättningar.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="kontakta-oss" className="on-dark relative isolate overflow-hidden bg-midnight text-snow">
      <div aria-hidden="true" className="grid-lines-dark absolute inset-0 -z-10 [mask-image:linear-gradient(to_top,black,transparent)]" />
      <div className="container-site section-y grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <PulseMark className="h-6 w-12 text-orange" />
          <h2 id="kontakta-oss" className="type-h2 mt-8 max-w-[18ch]">
            {title}
          </h2>
          <p className="type-lead mt-6 max-w-[36rem] text-mist">{text}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={bookingHref} external={bookingIsExternal} size="lg" arrow>
              Boka ett samtal
            </ButtonLink>
            <ButtonLink href="/kontakt" variant="secondary-dark" size="lg">
              Kontakta oss
            </ButtonLink>
          </div>
          <div className="mt-6 max-w-md">
            <Pending note="Är det första samtalet kostnadsfritt? Bekräfta i så fall formuleringen ”Ett första samtal är kostnadsfritt och förutsättningslöst.”" />
          </div>
        </div>

        <address className="self-end border-t border-line-dark pt-8 not-italic lg:col-span-4 lg:col-start-9 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <p className="type-label text-mist">Direktkontakt</p>
          <ul className="mt-6 space-y-5">
            <li className="flex gap-4">
              <IconMail className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
              <a href={`mailto:${company.email}`} className="text-lg underline decoration-line-dark-2 underline-offset-4 hover:decoration-orange">
                {company.email}
              </a>
            </li>
            {company.phone ? (
              <li className="flex gap-4">
                <IconPhone className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
                <a href={company.phone.href} className="text-lg">
                  {company.phone.display}
                </a>
              </li>
            ) : null}
            <li className="flex gap-4 text-mist">
              <IconPin className="mt-0.5 h-5 w-5 shrink-0 text-orange" />
              <span>
                {addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </address>
      </div>
    </section>
  );
}
