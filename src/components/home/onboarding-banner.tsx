import Link from "next/link";
import { ArrowForwardIcon } from "@/components/icons";

// Figma "Section - LAWYER ONBOARDING BANNER" (node 2210:1531).
export function OnboardingBanner() {
  return (
    <section className="border-t border-border-soft bg-secondary px-5 py-12 md:px-13 dark:bg-[#121615]">
      <div className="mx-auto flex max-w-[1176px] flex-wrap items-center justify-between gap-6 rounded-3xl border border-border bg-linear-to-r from-white via-background to-white p-6 shadow-card md:p-8 dark:border-white/15 dark:from-card dark:via-[#1a221e] dark:to-card">
        <div className="flex max-w-[672px] flex-col gap-1.5 pt-[5.5px]">
          <p className="text-xs font-bold tracking-wider text-primary uppercase">For Practising Advocates</p>
          <h2 className="pt-[2.5px] font-heading text-2xl font-extrabold text-foreground">
            Expand Your Practice Digitally Across Pakistan
          </h2>
          <p className="text-sm text-body dark:text-white/60">
            Receive verified case briefs, manage chamber consultations online, and build authentic verified Bar
            reputation.
          </p>
        </div>
        <Link
          href="/for-lawyers"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-heading text-xs font-bold text-primary-foreground shadow-brand transition-colors hover:bg-primary/90 dark:bg-white dark:text-background dark:shadow-none dark:hover:bg-white/90"
        >
          Apply to Join Roster <ArrowForwardIcon size={10.67} />
        </Link>
      </div>
    </section>
  );
}
