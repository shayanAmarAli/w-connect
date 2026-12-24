import { ConfidentialBrief } from "@/components/home/confidential-brief";
import { Directorate } from "@/components/home/directorate";
import { FeaturedAdvocates } from "@/components/home/featured-advocates";
import { FixedFeeServices } from "@/components/home/fixed-fee-services";
import { Hero } from "@/components/home/hero";
import { LegalHurdles } from "@/components/home/legal-hurdles";
import { MarqueeBanner } from "@/components/home/marquee-banner";
import { OnboardingBanner } from "@/components/home/onboarding-banner";
import { SearchConsole } from "@/components/home/search-console";
import { StatsStrip } from "@/components/home/stats-strip";
import { VerificationStandard } from "@/components/home/verification-standard";

// Section order follows Figma "Main" (node 2210:837).
export default function Home() {
  return (
    <main>
      <Hero />
      <StatsStrip />
      <Directorate />
      <SearchConsole />
      <LegalHurdles />
      <FixedFeeServices />
      <MarqueeBanner />
      <FeaturedAdvocates />
      <VerificationStandard />
      <ConfidentialBrief />
      <OnboardingBanner />
    </main>
  );
}
