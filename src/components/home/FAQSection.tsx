import Link from "next/link";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { company } from "@/config/site";

export function FAQSection() {
  return (
    <section aria-labelledby="fragor" className="section-y bg-card">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="fragor"
              index="08"
              eyebrow="Frågor och svar"
              title="Vanliga frågor om batterilager och intäkter."
            />
            <p className="mt-6 text-ink-2">
              Hittar du inte svaret?{" "}
              <Link href="/kontakt" className="text-orange-ink underline underline-offset-4">
                Kontakta oss
              </Link>{" "}
              eller mejla{" "}
              <a href={`mailto:${company.email}`} className="text-orange-ink underline underline-offset-4">
                {company.email}
              </a>
              .
            </p>
          </div>
        </div>
        <div className="lg:col-span-8">
          <FAQAccordion />
        </div>
      </div>
    </section>
  );
}
