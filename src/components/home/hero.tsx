import { HeroShowcase } from "./hero-showcase";

// Exact values from Figma "Section - HERO SECTION" (node 2210:896) at the 1280 frame.
// Figma blur radius is CSS blur × 2, so LAYER_BLUR 260/240 become blur(130px)/blur(120px).
// Below lg the headline steps down through sizes that exist in the design scale (36/40, 48/48);
// there are no mobile frames in Figma, so this breakpoint mapping is a layout rule, not a design value.

function ArrowForwardIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
      <path d="M9.13125 6.75H0V5.25H9.13125L4.93125 1.05L6 0L12 6L6 12L4.93125 10.95L9.13125 6.75V6.75" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor" aria-hidden>
      <path d="M1.5 15.75C1.0875 15.75 0.734375 15.6031 0.440625 15.3094C0.146875 15.0156 0 14.6625 0 14.25V6.75C0 6.3375 0.146875 5.98438 0.440625 5.69063C0.734375 5.39688 1.0875 5.25 1.5 5.25H2.25V3.75C2.25 2.7125 2.61562 1.82812 3.34687 1.09687C4.07812 0.365625 4.9625 0 6 0C7.0375 0 7.92188 0.365625 8.65312 1.09687C9.38437 1.82812 9.75 2.7125 9.75 3.75V5.25H10.5C10.9125 5.25 11.2656 5.39688 11.5594 5.69063C11.8531 5.98438 12 6.3375 12 6.75V14.25C12 14.6625 11.8531 15.0156 11.5594 15.3094C11.2656 15.6031 10.9125 15.75 10.5 15.75H1.5V15.75M1.5 14.25H10.5V14.25V14.25V6.75V6.75V6.75H1.5V6.75V6.75V14.25V14.25V14.25V14.25M6 12C6.4125 12 6.76562 11.8531 7.05937 11.5594C7.35312 11.2656 7.5 10.9125 7.5 10.5C7.5 10.0875 7.35312 9.73438 7.05937 9.44063C6.76562 9.14688 6.4125 9 6 9C5.5875 9 5.23438 9.14688 4.94063 9.44063C4.64688 9.73438 4.5 10.0875 4.5 10.5C4.5 10.9125 4.64688 11.2656 4.94063 11.5594C5.23438 11.8531 5.5875 12 6 12V12M3.75 5.25H8.25V3.75C8.25 3.125 8.03125 2.59375 7.59375 2.15625C7.15625 1.71875 6.625 1.5 6 1.5C5.375 1.5 4.84375 1.71875 4.40625 2.15625C3.96875 2.59375 3.75 3.125 3.75 3.75V5.25V5.25M1.5 14.25V14.25V14.25V6.75V6.75V6.75V6.75V6.75V6.75V14.25V14.25V14.25V14.25V14.25" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pt-20 pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-accent/70 blur-[130px] dark:h-[350px] dark:w-[700px] dark:bg-primary/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-36 -left-32 size-80 rounded-full bg-glow/60 blur-[120px] dark:bg-glow"
      />

      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-14 md:px-8">
        <div className="flex max-w-4xl flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 dark:border-primary/30 text-[11px] leading-4 font-bold tracking-widest text-primary uppercase">
            <span className="size-2 rounded-full bg-primary" aria-hidden />
            A Legal Tech Marketplace • Pakistan
          </p>

          <h1 className="mt-6 font-heading text-4xl leading-10 font-extrabold tracking-tight md:text-5xl md:leading-none lg:text-[68px] lg:leading-[1.1]">
            <span className="block">Legal Representation</span>
            You Can{" "}
            <span className="relative isolate inline-block text-primary">
              <span aria-hidden className="absolute top-[1.05em] left-0 -z-10 h-2 w-full rounded-full bg-accent dark:top-[1.078em] dark:h-1.5 dark:bg-primary/30" />
              Truly Trust
            </span>
          </h1>

          <p className="mt-6 max-w-2xl px-[0.16rem] text-lg text-body">
            Every advocate is directly verified against provincial Bar Council registries. No court
            corridor middlemen, no arbitrary hidden fees. Just certified High Court &amp; Supreme Court
            practitioners with transparent upfront pricing.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#post-brief"
              className="inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 font-heading text-sm font-bold text-primary-foreground shadow-brand transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              Start Your Matter <ArrowForwardIcon />
            </a>
            <a
              href="#post-brief"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 font-heading text-sm font-semibold text-foreground shadow-xs transition-colors hover:bg-muted dark:border-white/15 dark:bg-white/5 dark:shadow-none dark:backdrop-blur-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <span className="text-primary">
                <LockIcon />
              </span>
              Post Confidential Case
            </a>
          </div>
        </div>

        <HeroShowcase />
      </div>
    </section>
  );
}
