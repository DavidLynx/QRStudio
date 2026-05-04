import { BenefitsSection } from "./BenefitsSection";
import { DifferentiationSection } from "./DifferentiationSection";
import { FAQSection } from "./FAQSection";
import { FutureSection } from "./FutureSection";
import { HeroSection } from "./HeroSection";
import { HowItWorksSection } from "./HowItWorksSection";
import { PortfolioNoteSection } from "./PortfolioNoteSection";
import { StaticQRSection } from "./StaticQRSection";
import { UseCasesSection } from "./UseCasesSection";

export function LandingContent() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
      <HeroSection />
      <BenefitsSection />
      <HowItWorksSection />
      <StaticQRSection />
      <UseCasesSection />
      <DifferentiationSection />
      <FutureSection />
      <FAQSection />
      <PortfolioNoteSection />
    </div>
  );
}
