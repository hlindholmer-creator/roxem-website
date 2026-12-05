import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { IconLinkedIn, IconLock } from "@/components/ui/icons";
import { footerNav } from "@/config/navigation";
import { addressLines, company } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="site-footer" className="on-dark bg-midnight text-mist">
      <div className="container-site">
        <div className="grid gap-12 border-b border-line-dark py-16 md:grid-cols-12 md:gap-8 lg:py-20">
          <div className="md:col-span-12 lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed">
              {company.description}
            </p>
          </div>

          {footerNav.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
              className="md:col-span-4 lg:col-span-2"
            >
              <h2 className="type-label text-mist-2">{group.title}</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition-colors hover:text-snow">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="md:col-span-4 lg:col-span-4">
            <h2 className="type-label text-mist-2">Kontakt</h2>
            <address className="mt-5 space-y-3 text-[0.9375rem] not-italic">
              <p>
                <a
                  href={`mailto:${company.email}`}
                  className="text-snow underline decoration-line-dark-2 underline-offset-4 transition-colors hover:decoration-orange"
                >
                  {company.email}
                </a>
              </p>
              {company.phone ? (
                <p>
                  <a href={company.phone.href} className="text-snow">
                    {company.phone.display}
                  </a>
                </p>
              ) : null}
              <p>
                {company.legalName ?? company.brandName}
                <br />
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </address>

            <div className="mt-8 border-t border-line-dark pt-6">
              <p className="text-[0.9375rem] text-mist-2">Befintlig kund?</p>
              <a
                href={company.customerPortalUrl}
                className="mt-2 inline-flex items-center gap-2 text-[0.9375rem] text-snow transition-colors hover:text-orange"
              >
                <IconLock className="h-4 w-4" />
                Logga in på kundsidan
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-8 text-sm text-mist-2 md:flex-row md:items-center md:justify-between">
          <p className="tabular">
            © {year} {company.legalName ?? company.brandName}
            {company.orgNumber ? ` · Org.nr ${company.orgNumber}` : ""}
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              <Link href="/integritetspolicy" className="transition-colors hover:text-snow">
                Integritetspolicy
              </Link>
            </li>
            <li>Inga spårningscookies</li>
            {company.linkedinUrl ? (
              <li>
                <a
                  href={company.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-snow"
                >
                  <IconLinkedIn className="h-4 w-4" />
                  LinkedIn
                  <span className="sr-only"> (öppnas i nytt fönster)</span>
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
    </footer>
  );
}
