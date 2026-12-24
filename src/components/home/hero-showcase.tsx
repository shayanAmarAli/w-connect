import Image from "next/image";
import Link from "next/link";

// Figma "Framed Showcase Visual with Floating Trust Widgets" (node 2210:927).
// Figma blur radius is CSS blur × 2: background blur 24/48 → backdrop-blur-md/xl, layer blur 24 → blur-md.

function StarIcon() {
  return (
    <svg width="14" height="13" viewBox="0 0 14 13" fill="currentColor" aria-hidden>
      <path d="M4.56667 9.88333L6.66667 8.61667L8.76667 9.9L8.21667 7.5L10.0667 5.9L7.63333 5.68333L6.66667 3.41667L5.7 5.66667L3.26667 5.88333L5.11667 7.5L4.56667 9.88333V9.88333M2.55 12.6667L3.63333 7.98333L0 4.83333L4.8 4.41667L6.66667 0L8.53333 4.41667L13.3333 4.83333L9.7 7.98333L10.7833 12.6667L6.66667 10.1833L2.55 12.6667V12.6667M6.66667 6.83333V6.83333V6.83333V6.83333V6.83333V6.83333V6.83333V6.83333V6.83333V6.83333V6.83333V6.83333" />
    </svg>
  );
}

export function HeroShowcase() {
  return (
    <div className="flex w-full max-w-5xl flex-col items-center gap-2">
      <div className="w-full rounded-t-[48px] rounded-b-[36px] border border-border bg-card p-5 shadow-elevated-lg dark:border-white/15 dark:bg-linear-to-b dark:from-[#1e2522] dark:via-card dark:to-[#121615]">
        <div className="relative h-[500px] overflow-hidden rounded-t-[36px] rounded-b-3xl bg-stage">
          {/* Source image in Figma is 351×256, shown at 981×715, so it is soft in the design too. */}
          <Image
            src="/images/home/sardar-ali-khan.png"
            alt="Advocate Sardar Ali Khan seated at his desk in front of law books"
            fill
            priority
            sizes="(min-width: 1024px) 982px, 100vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/75 via-black/0 to-black/20 dark:from-background dark:to-black/30" />

          <p className="absolute top-6 left-6 inline-flex items-center gap-2 rounded-full border border-border-soft bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-md backdrop-blur-md dark:border-white/15 dark:bg-black/60 dark:font-normal dark:shadow-none">
            <span className="text-primary" aria-hidden>
              ✦
            </span>
            Active Supreme Court Standing
          </p>

          <div className="absolute top-[66px] right-6 w-[130px] sm:top-6 rounded-2xl border border-border-soft bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md dark:border-white/20 dark:bg-black/75">
            <div className="flex items-center gap-1 text-star" role="img" aria-label="5 out of 5 stars">
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
            </div>
            <p className="pt-0.5 text-right font-heading text-base font-extrabold text-foreground">14+ Years</p>
            <p className="text-right text-[10px] leading-[15px] font-bold tracking-wider text-muted-foreground uppercase dark:font-semibold dark:tracking-normal dark:text-white/60">
              Bar Experience
            </p>
          </div>

          <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-white/95 p-5 shadow-xl backdrop-blur-xl dark:border-white/20 dark:bg-card/90 dark:shadow-2xl">
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground shadow-xs dark:border dark:border-white/30 dark:bg-linear-to-br dark:from-primary dark:to-[#0d6538]">
                SA
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-heading text-lg font-bold text-foreground">Sardar Ali Khan</h4>
                  <span className="rounded-full border border-primary/30 bg-accent px-2.5 py-0.5 dark:bg-primary/20 text-[10px] leading-[15px] font-bold tracking-wider text-primary uppercase">
                    Punjab &amp; SC Bar
                  </span>
                </div>
                <p className="text-xs text-muted-foreground dark:text-white/60">
                  Advocate Supreme Court of Pakistan • Corporate &amp; Constitutional Benches
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <p className="pr-2 text-xs font-semibold text-body-strong">
                Session Fee: <span className="font-bold text-foreground">PKR 7,500</span>
              </p>
              <Link
                href="/find-a-wakeel"
                className="rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-xs transition-colors hover:bg-primary/90"
              >
                Consult Advocate
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="h-2 w-4/5 rounded-full bg-primary/10 blur-md dark:bg-primary/20" />
    </div>
  );
}
