import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { IconLock } from "@/components/ui/icons";
import { bookingHref, bookingIsExternal, company } from "@/config/site";
import { MobileNavigation } from "./MobileNavigation";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="on-dark sticky top-0 z-50 border-b border-line-dark bg-midnight">
      <a
        href="#main-content"
        className="absolute left-4 top-3 z-[60] -translate-y-20 rounded-[4px] bg-orange px-4 py-2.5 text-sm font-medium text-midnight focus:translate-y-0"
      >
        Hoppa till innehållet
      </a>
      <div className="container-site grid h-16 grid-cols-[auto_1fr_auto] items-center gap-6">
        <Logo />

        <nav aria-label="Huvudmeny" className="hidden justify-self-center lg:block">
          <NavLinks />
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={company.customerPortalUrl}
            className="inline-flex h-10 items-center gap-2 rounded-[4px] text-[0.9375rem] text-mist transition-colors hover:text-snow"
          >
            <IconLock className="h-4 w-4" />
            Logga in
          </a>
          <span aria-hidden="true" className="h-5 w-px bg-line-dark-2" />
          <ButtonLink href={bookingHref} external={bookingIsExternal} size="sm">
            Boka ett samtal
          </ButtonLink>
        </div>

        <div className="justify-self-end lg:hidden">
          <MobileNavigation />
        </div>
      </div>
      <noscript>
        <nav aria-label="Huvudmeny (utan JavaScript)" className="container-site pb-3 lg:hidden">
          <Link href="/tjansten" className="mr-4 text-mist">Tjänsten</Link>
          <Link href="/marknaden" className="mr-4 text-mist">Elmarknaden</Link>
          <Link href="/om-oss" className="mr-4 text-mist">Om oss</Link>
          <Link href="/kontakt" className="text-mist">Kontakt</Link>
        </nav>
      </noscript>
    </header>
  );
}
