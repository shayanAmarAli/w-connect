import { Fragment } from "react";
import { cn } from "@/lib/utils";

// Figma "SCROLLING MARQUEE BANNER" (node 2210:868). Figma only has the static frame; the layer name says it
// scrolls, but no speed or direction is defined, so it renders static until that is specified. The dark frame (2210:44)
// sets the words at 30/36 and ends after "Empower ✦" (its last word slots are empty).
const WORDS = ["Advocate", "Protect", "Verify", "Defend", "Resolve", "Empower", "Bar Certified"];

export function MarqueeBanner() {
  return (
    <section
      aria-label="Advocate, protect, verify, defend, resolve, empower, bar certified"
      className="overflow-hidden border-y border-border bg-linear-to-r from-band via-band-mid-strong to-band py-6 dark:from-background dark:via-card dark:to-background"
    >
      <div aria-hidden className="flex items-center gap-8 font-heading text-2xl font-extrabold tracking-tight whitespace-nowrap uppercase dark:text-[30px] dark:leading-9 dark:tracking-[-0.8px]">
        {WORDS.map((word, i) => (
          <Fragment key={word}>
            {i > 0 && <span className="font-semibold text-primary">✦</span>}
            <span className={cn(i % 2 === 0 ? "text-primary" : "text-foreground dark:text-white/90", i === WORDS.length - 1 && "dark:hidden")}>{word}</span>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
