import type { Metadata } from "next";
import Link from "next/link";
import { ArrowForwardIcon, LockIcon } from "@/components/icons";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = { title: "Page not found" };

// No Figma design for a 404: built from the Home hero's existing pieces (pill, heading scale, glow, buttons) and the
// shared header/footer. Several footer links point at pages still to be designed, so the copy covers both cases.
const LINKS = [
  { label: "Find a Wakeel", href: "/find-a-wakeel", text: "Bar Council-verified advocates by city and practice area" },
  { label: "Our Services", href: "/services", text: "Fixed-fee legal work, handled by our in-house panel" },
  { label: "For Lawyers", href: "/for-lawyers", text: "Join the verified roster and receive client briefs" },
  { label: "Legal Insights", href: "/blogs", text: "Guides and precedents from practising advocates" },
];

export default function NotFound() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main className="relative overflow-hidden px-5 pt-16 pb-20 md:pt-20 md:pb-24">
        <div aria-hidden className="pointer-events-none absolute top-10 left-1/2 h-[360px] w-[720px] max-w-full -translate-x-1/2 rounded-full bg-accent/70 blur-[130px]" />
        <div aria-hidden className="pointer-events-none absolute top-36 -left-32 size-80 rounded-full bg-glow/60 blur-[120px]" />

        <div className="relative mx-auto flex max-w-[1176px] flex-col items-center gap-14">
          <div className="flex max-w-2xl flex-col items-center text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-[11px] leading-4 font-bold tracking-widest text-primary uppercase">
              <span className="size-2 rounded-full bg-primary" aria-hidden />
              Error 404 • Page not found
            </p>
            <h1 className="mt-6 font-heading text-4xl leading-10 font-extrabold tracking-tight text-foreground md:text-5xl md:leading-none">
              This page isn&apos;t <span className="text-primary">on the roll</span>
            </h1>
            <p className="mt-6 text-lg text-body">
              The link may be mistyped, or the page may still be in preparation. Everything else on WakeelConnect is a
              click away.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 font-heading text-sm font-bold text-primary-foreground shadow-brand transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                Back to Home <ArrowForwardIcon />
              </Link>
              <Link
                href="/#post-brief"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 font-heading text-sm font-semibold text-foreground shadow-xs transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <span className="text-primary">
                  <LockIcon />
                </span>
                Post a Confidential Brief
              </Link>
            </div>
          </div>

          <ul className="grid w-full gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex h-full flex-col gap-1.5 rounded-3xl border border-border bg-card p-5 shadow-card transition-colors hover:border-primary/30"
                >
                  <span className="flex items-center justify-between gap-2 font-heading text-base font-bold text-foreground">
                    {link.label}
                    <span className="text-primary transition-transform group-hover:translate-x-0.5">
                      <ArrowForwardIcon size={10.67} />
                    </span>
                  </span>
                  <span className="text-xs leading-relaxed text-body">{link.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
