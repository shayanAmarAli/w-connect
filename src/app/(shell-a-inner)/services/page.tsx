import type { Metadata } from "next";
import { EscrowStrip, HowItWorks, InHouseTeam, ServiceHero, ServicesBrowser } from "@/components/our-service/sections";

export const metadata: Metadata = { title: "Our Services" };

// Figma "Our Service" (node 2282:6607), Inner look. 64px gap before the footer (frame V g64).
export default function OurServicePage() {
  return (
    <main data-look="inner" className="bg-background pb-16">
      <ServiceHero />
      <ServicesBrowser />
      <HowItWorks />
      <InHouseTeam />
      <EscrowStrip />
    </main>
  );
}
