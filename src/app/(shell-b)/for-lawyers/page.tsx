import type { Metadata } from "next";
import { Credentials, EarningsCalculator, FinalCta, LawyerHero, Onboarding, Testimonials, WhyChoose } from "@/components/for-lawyers/sections";

export const metadata: Metadata = { title: "For Lawyers" };

// Figma "For Lawyers" (node 2282:7638): Main padding-top 112 sits 13px under the 125px header band; 64px gap before the footer.
export default function ForLawyersPage() {
  return (
    <main data-look="inner" className="bg-background pb-16">
      <LawyerHero />
      <Credentials />
      <WhyChoose />
      <EarningsCalculator />
      <Onboarding />
      <Testimonials />
      <FinalCta />
    </main>
  );
}
