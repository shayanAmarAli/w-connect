import { Fragment } from "react";
import { cn } from "@/lib/utils";

// Figma "SCROLLING MARQUEE BANNER" (node 2210:868). Figma only has the static frame; the layer name says it
// scrolls, but no speed or direction is defined, so it renders static until that is specified.
const WORDS = ["Advocate", "Protect", "Verify", "Defend", "Resolve", "Empower", "Bar Certified"];

export function MarqueeBanner() {
  return (
    <section
      aria-label="Advocate, protect, verify, defend, resolve, empower, bar certified"
      className="overflow-hidden border-y border-border bg-linear-to-r from-band via-band-mid-strong to-band py-6"
    >
      <div aria-hidden className="flex items-center gap-8 font-heading text-2xl font-extrabold tracking-tight whitespace-nowrap uppercase">
        {WORDS.map((word, i) => (
          <Fragment key={word}>
            {i > 0 && <span className="font-semibold text-primary">✦</span>}
            <span className={cn(i % 2 === 0 ? "text-primary" : "text-foreground")}>{word}</span>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
