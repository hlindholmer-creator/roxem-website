import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { breadcrumbJsonLd } from "@/lib/seo";

export function PageIntro({
  eyebrow,
  title,
  lead,
  crumb,
  path,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumb: string;
  path: string;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-midnight text-snow">
      <div
        aria-hidden="true"
        className="grid-lines-dark absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />
      <div className="container-site pt-10 pb-16 sm:pt-12 lg:pb-24">
        <nav aria-label="Brödsmulor">
          <ol className="type-small flex items-center gap-2 text-mist">
            <li>
              <Link href="/" className="hover:text-snow">
                Startsida
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-snow">
              {crumb}
            </li>
          </ol>
        </nav>
        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
            <h1 className="type-heading-lg mt-eyebrow-heading max-w-[20ch]">{title}</h1>
          </div>
          {lead ? <div className="type-lead text-mist lg:col-span-4">{lead}</div> : null}
        </div>
        {children}
      </div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Startsida", path: "/" },
          { name: crumb, path },
        ])}
      />
    </section>
  );
}
