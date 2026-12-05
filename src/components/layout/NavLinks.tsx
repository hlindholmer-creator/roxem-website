"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav } from "@/config/navigation";

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {primaryNav.map((item) => {
        const active = item.match ? pathname.startsWith(item.match) : false;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`on-dark relative inline-flex h-10 items-center rounded-[4px] px-3.5 text-[0.9375rem] transition-colors duration-150 hover:text-snow ${
                active ? "text-snow" : "text-mist"
              }`}
            >
              {item.label}
              {active ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3.5 -bottom-[13px] h-0.5 bg-orange"
                />
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
