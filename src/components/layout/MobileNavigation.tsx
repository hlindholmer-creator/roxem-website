"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { primaryNav } from "@/config/navigation";
import { bookingHref, bookingIsExternal, company } from "@/config/site";
import { IconLock, IconMail } from "@/components/ui/icons";

const INERT_TARGETS = ["main-content", "site-footer"];

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  // Lås bakomliggande innehåll medan menyn är öppen.
  useEffect(() => {
    const targets = INERT_TARGETS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (open) {
      document.documentElement.style.overflow = "hidden";
      targets.forEach((el) => el.setAttribute("inert", ""));
      panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    }
    return () => {
      document.documentElement.style.overflow = "";
      targets.forEach((el) => el.removeAttribute("inert"));
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && close(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  const linkClick = () => close(false);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="on-dark -mr-2 inline-flex h-11 items-center gap-2.5 rounded-[4px] px-3 text-[0.9375rem] text-snow"
      >
        <span>{open ? "Stäng" : "Meny"}</span>
        <span aria-hidden="true" className="relative block h-3 w-5">
          <span
            className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-200 ${
              open ? "top-1.5 rotate-45" : "top-0"
            }`}
          />
          <span
            className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-200 ${
              open ? "top-1.5 -rotate-45" : "top-3"
            }`}
          />
        </span>
      </button>

      <div
        id={panelId}
        ref={panelRef}
        hidden={!open}
        className="on-dark fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-line-dark bg-midnight"
      >
        <nav aria-label="Huvudmeny" className="container-site flex min-h-full flex-col pt-6 pb-10">
          <ul className="divide-y divide-line-dark border-b border-line-dark">
            {primaryNav.map((item) => {
              const active = item.match ? pathname.startsWith(item.match) : false;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={linkClick}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-16 items-center justify-between text-2xl font-medium tracking-tight ${
                      active ? "text-orange" : "text-snow"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/kontakt"
                onClick={linkClick}
                aria-current={pathname.startsWith("/kontakt") ? "page" : undefined}
                className="flex min-h-16 items-center text-2xl font-medium tracking-tight text-snow"
              >
                Kontakt
              </Link>
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-3">
            {bookingIsExternal ? (
              <a
                href={bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center rounded-[4px] bg-orange px-6 font-medium text-midnight"
              >
                Boka ett samtal
                <span className="sr-only"> (öppnas i nytt fönster)</span>
              </a>
            ) : (
              <Link
                href={bookingHref}
                onClick={linkClick}
                className="inline-flex h-14 items-center justify-center rounded-[4px] bg-orange px-6 font-medium text-midnight"
              >
                Boka ett samtal
              </Link>
            )}
          </div>

          <div className="mt-auto space-y-4 pt-10 text-mist">
            <a href={`mailto:${company.email}`} className="flex items-center gap-3">
              <IconMail className="h-5 w-5" />
              {company.email}
            </a>
            <a
              href={company.customerPortalUrl}
              className="flex items-center gap-3"
              rel="noopener"
            >
              <IconLock className="h-5 w-5" />
              Logga in – befintlig kund
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}
