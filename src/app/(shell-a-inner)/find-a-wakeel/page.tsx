import type { Metadata } from "next";
import { Filters } from "@/components/find-a-wakeel/filters";
import { FindHero } from "@/components/find-a-wakeel/hero";
import { Results } from "@/components/find-a-wakeel/results";
import { IntakeBanner, TrustArchitecture } from "@/components/find-a-wakeel/trust-sections";

export const metadata: Metadata = { title: "Find a Wakeel" };

// Figma "Find a wakeel" (node 2282:2621), Inner look.
export default function FindAWakeelPage() {
  return (
    <main data-look="inner" className="bg-background">
      <FindHero />
      {/* Figma pads this body 40/40, but its grid frame (1199) is 20px shorter than the results column (1219), so the
          band below starts 20px under the pagination: pb-5 reproduces that. */}
      <section className="mx-auto grid max-w-[1280px] items-start gap-6 px-5 pt-10 pb-10 md:px-8 lg:grid-cols-12 lg:pb-5">
        <Filters />
        <Results />
      </section>
      <IntakeBanner />
      <TrustArchitecture />
    </main>
  );
}
