import { ContactForm } from "@/components/contact/ContactForm";
import { PageIntro } from "@/components/layout/PageIntro";
import { ButtonLink } from "@/components/ui/Button";
import { IconCalendar, IconLock, IconMail, IconPhone, IconPin } from "@/components/ui/icons";
import { Pending } from "@/components/ui/Pending";
import { addressLines, bookingUrl, company } from "@/config/site";
import { team } from "@/content/team";
import { buildMetadata, pages } from "@/lib/seo";

export const metadata = buildMetadata(pages.contact);

export default function ContactPage() {
  return (
    <>
      <PageIntro
        crumb="Kontakt"
        path="/kontakt"
        eyebrow="Kontakt"
        title="Vi hjälper dig att hitta rätt möjligheter för ditt energilager."
      />

      <section aria-label="Kontaktuppgifter och formulär" className="bg-paper">
        <div className="container-site grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-4">
            <p className="type-lead text-ink">
              Har du ett befintligt batterilager eller planerar du en investering?
              Berätta kort om dina förutsättningar så återkommer vi med hur vi kan
              hjälpa till.
            </p>

            {bookingUrl ? (
              <div className="mt-10 border-t border-ink pt-6">
                <p className="flex items-center gap-3 font-medium text-ink">
                  <IconCalendar className="h-5 w-5 text-orange-ink" />
                  Hellre ett samtal direkt?
                </p>
                <ButtonLink href={bookingUrl} external className="mt-4" arrow>
                  Boka en tid
                </ButtonLink>
              </div>
            ) : null}

            <address className="mt-10 space-y-6 border-t border-ink pt-6 not-italic">
              <div className="flex gap-4">
                <IconMail className="mt-1 h-5 w-5 shrink-0 text-orange-ink" />
                <div>
                  <p className="text-sm text-ink-2">E-post</p>
                  <a href={`mailto:${company.email}`} className="text-lg text-ink underline decoration-line-strong underline-offset-4 hover:decoration-orange-ink">
                    {company.email}
                  </a>
                </div>
              </div>
              {company.phone ? (
                <div className="flex gap-4">
                  <IconPhone className="mt-1 h-5 w-5 shrink-0 text-orange-ink" />
                  <div>
                    <p className="text-sm text-ink-2">Telefon</p>
                    <a href={company.phone.href} className="text-lg text-ink">
                      {company.phone.display}
                    </a>
                  </div>
                </div>
              ) : (
                <Pending note="Verifierat telefonnummer saknas – fyll i company.phone i src/config/site.ts." />
              )}
              <div className="flex gap-4">
                <IconPin className="mt-1 h-5 w-5 shrink-0 text-orange-ink" />
                <div>
                  <p className="text-sm text-ink-2">Adress</p>
                  <p className="text-ink">
                    {company.legalName ?? company.brandName}
                    {addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm text-ink-2">Kontaktpersoner</p>
                <p className="text-ink">{team.map((t) => t.name).join(" och ")}</p>
              </div>
            </address>

            <div className="mt-10 border-t border-line pt-6">
              <p className="text-sm text-ink-2">Befintlig kund?</p>
              <a href={company.customerPortalUrl} className="mt-1 inline-flex items-center gap-2 text-ink underline-offset-4 hover:underline">
                <IconLock className="h-4 w-4" />
                Logga in på kundsidan
              </a>
            </div>
          </div>

          <div id="formular" className="scroll-mt-24 lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
