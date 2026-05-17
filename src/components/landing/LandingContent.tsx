import { CompactFAQ } from "./CompactFAQ";
import { DavidLinksSection } from "./DavidLinksSection";
import { DifferentiationSection } from "./DifferentiationSection";
import { FeatureGrid } from "./FeatureGrid";
import { HowItWorksPreview } from "./HowItWorksPreview";
import { LandingCTA } from "./LandingCTA";
import { MainHero } from "./MainHero";
import { PortfolioNoteSection } from "./PortfolioNoteSection";
import { StaticQRSection } from "./StaticQRSection";
import { UseCasesPreview } from "./UseCasesPreview";

export function LandingContent() {
  return (
    <>
      <MainHero />
      <FeatureGrid />
      <HowItWorksPreview />
      <StaticQRSection />
      <UseCasesPreview />
      <DifferentiationSection />
      <CompactFAQ />
      <DavidLinksSection />
      <PortfolioNoteSection />
      <LandingCTA />
    </>
  );
}
