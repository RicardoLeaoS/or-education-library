import { HeroSection } from "@components/hero/HeroSection";
import { AudienceGrid } from "@components/sections/AudienceGrid";
import { FAQAccordion } from "@components/sections/FAQAccordion";
import { HowItWorks } from "@components/sections/HowItWorks";
import { LeadForm } from "@components/sections/LeadForm";
import { PremiumPlans } from "@components/sections/PremiumPlans";
import { ProblemsShowcase } from "@components/sections/ProblemsShowcase";
import { ResourceHighlights } from "@components/sections/ResourceHighlights";
import { SiteFooter } from "@components/sections/SiteFooter";
import { Testimonials } from "@components/sections/Testimonials";

export default function MarketingPage() {
  return (
    <main className="flex min-h-screen flex-col bg-neutral-100 text-neutral-900">
      <HeroSection />
      <AudienceGrid />
      <ProblemsShowcase />
      <HowItWorks />
      <PremiumPlans />
      <ResourceHighlights />
      <Testimonials />
      <LeadForm />
      <FAQAccordion />
      <SiteFooter />
    </main>
  );
}
