import { CalculatorSection } from "@/components/calculator/CalculatorSection";
import { BookingCTA } from "@/components/home/BookingCTA";
import { CredibilitySection } from "@/components/home/CredibilitySection";
import { FAQSection } from "@/components/home/FAQSection";
import { Hero } from "@/components/home/Hero";
import { MarketOverview } from "@/components/home/MarketOverview";
import { OpportunitySection } from "@/components/home/OpportunitySection";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { TeamSection } from "@/components/home/TeamSection";
import { ValueProposition } from "@/components/home/ValueProposition";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, faqJsonLd, pages } from "@/lib/seo";

export const metadata = buildMetadata(pages.home);

export default function HomePage() {
  return (
    <>
      <Hero />
      <OpportunitySection />
      <ProcessSteps />
      <CalculatorSection />
      <ValueProposition />
      <MarketOverview />
      <CredibilitySection />
      <TeamSection />
      <FAQSection />
      <BookingCTA />
      <JsonLd data={faqJsonLd()} />
    </>
  );
}
