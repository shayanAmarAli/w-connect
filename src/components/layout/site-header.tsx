import Image from "next/image";
import Link from "next/link";
import { MenuLinks, NavPills } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

// Figma "Header - FLOATING PILL NAVBAR" (node 2210:1622 home, 2282:7588 inner pages).
// Home overlaps the content by 18px (11px in the dark frame, 2210:787); inner pages don't. Nav links come from
// nav-links.tsx (per page). Home also gets the light/dark toggle and, in dark, the logo on black (2211:1664).

function ArrowForwardIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="currentColor" aria-hidden>
      <path d="M8.11667 6H0V4.66667H8.11667L4.38333 0.933333L5.33333 0L10.6667 5.33333L5.33333 10.6667L4.38333 9.73333L8.11667 6V6" />
    </svg>
  );
}

export function SiteHeader({ overlap = false }: { overlap?: boolean }) {
  return (
    <header className={cn("relative z-10 px-5", overlap && "-mb-[18px] dark:-mb-[11px]")}>
      <div className="mx-auto max-w-[1240px] md:px-6">
        <div className="flex items-center justify-between gap-4 rounded-full border border-border-soft bg-card/95 px-5 py-3 shadow-elevated backdrop-blur-xl dark:bg-card/90">
          <Link href="/" className="min-w-0 shrink">
            <Image
              src="/images/wakeel-connect-logo.png"
              alt="Wakeel Connect"
              width={186}
              height={60}
              priority
              className="aspect-[31/10] h-auto w-[186px] dark:hidden"
            />
            {overlap && (
              <Image
                src="/images/home/wakeel-connect-logo-dark.png"
                alt="Wakeel Connect"
                width={182}
                height={53}
                priority
                className="hidden aspect-[182/53] h-auto w-[182px] dark:block"
              />
            )}
          </Link>

          <NavPills />

          <div className="flex shrink-0 items-center gap-2.5">
            {overlap && <ThemeToggle />}
            <Link href="/login" className="hidden px-3 py-1.5 text-xs font-semibold text-body-strong sm:block">
              Log in
            </Link>
            <Link
              href="/#post-brief"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-heading text-xs font-bold text-primary-foreground shadow-brand transition-colors hover:bg-primary/90"
            >
              Post a Brief <ArrowForwardIcon />
            </Link>
            {/* Proposed (no Figma design): below xl the nav pills don't fit, so they move into this menu. */}
            <details className="group relative xl:hidden">
              <summary
                aria-label="Menu"
                className="flex size-9 cursor-pointer list-none items-center justify-center rounded-full border border-border-soft bg-secondary text-body-strong [&::-webkit-details-marker]:hidden"
              >
                <svg width="18" height="18" viewBox="120 -840 720 720" fill="currentColor" aria-hidden className="group-open:hidden">
                  <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z" />
                </svg>
                <svg width="14" height="14" viewBox="200 -760 560 560" fill="currentColor" aria-hidden className="hidden group-open:block">
                  <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z" />
                </svg>
              </summary>
              <nav
                aria-label="Main"
                className="absolute top-full right-0 mt-3 flex w-56 flex-col gap-1 rounded-3xl border border-border-soft bg-card p-1.5 shadow-elevated"
              >
                <MenuLinks />
              </nav>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}
