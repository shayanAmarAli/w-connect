import Link from "next/link";
import { cn } from "@/lib/utils";

// Figma "Footer - INSTITUTIONAL FOOTER" (node 2210:1545). Six-column grid, gap 40, brand spans two columns.
// Row height 156.5px = the link columns in Figma (16 heading + 12 gap + 88 list + 40.5 bottom padding);
// "Blogs" was added to the first column later without resizing the row, so the row stays at that height.
const COLUMNS = [
  {
    title: "For Clients",
    links: [
      { label: "Find a wakeel", href: "/find-a-wakeel" },
      { label: "Our services", href: "/services" },
      { label: "Post a problem", href: "/#post-brief" },
      { label: "How it works", href: "/services#how-it-works" },
      { label: "Blogs", href: "/blogs" },
    ],
  },
  {
    title: "For Advocates",
    links: [
      { label: "Join as a lawyer", href: "/for-lawyers" },
      { label: "Verification", href: "/bar-verification" },
      { label: "Sanad Audit Criteria", href: "/sanad-audit-criteria" },
    ],
  },
  {
    title: "Practice Areas",
    links: [
      { label: "Civil Litigation", href: "/practice-areas/civil-litigation" },
      { label: "Property Verification", href: "/practice-areas/property-verification" },
      { label: "Family & Khula", href: "/practice-areas/family-khula" },
      { label: "Corporate & SECP", href: "/practice-areas/corporate-secp" },
    ],
  },
  {
    title: "Company",
    muted: true,
    links: [
      { label: "About us", href: "/about" },
      { label: "Privacy & Policies", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Bar roll compliance", href: "/bar-roll-compliance" },
    ],
  },
];

function GavelIcon() {
  return (
    <svg width="15" height="16" viewBox="0 0 15 16" fill="currentColor" aria-hidden>
      <path d="M0 15.8333V14.1667H10V15.8333H0V15.8333M4.70833 11.7917L0 7.08333L1.75 5.29167L6.5 10L4.70833 11.7917V11.7917M10 6.5L5.29167 1.75L7.08333 0L11.7917 4.70833L10 6.5V6.5M13.8333 15L2.95833 4.125L4.125 2.95833L15 13.8333L13.8333 15V15" />
    </svg>
  );
}

function VerifiedIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden>
      <path d="M4.75 13.125L3.5625 11.125L1.3125 10.625L1.53125 8.3125L0 6.5625L1.53125 4.8125L1.3125 2.5L3.5625 2L4.75 0L6.875 0.90625L9 0L10.1875 2L12.4375 2.5L12.2188 4.8125L13.75 6.5625L12.2188 8.3125L12.4375 10.625L10.1875 11.125L9 13.125L6.875 12.2188L4.75 13.125V13.125M5.28125 11.5312L6.875 10.8438L8.5 11.5312L9.375 10.0312L11.0938 9.625L10.9375 7.875L12.0938 6.5625L10.9375 5.21875L11.0938 3.46875L9.375 3.09375L8.46875 1.59375L6.875 2.28125L5.25 1.59375L4.375 3.09375L2.65625 3.46875L2.8125 5.21875L1.65625 6.5625L2.8125 7.875L2.65625 9.65625L4.375 10.0312L5.28125 11.5312V11.5312M6.875 6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625V6.5625M6.21875 8.78125L9.75 5.25L8.875 4.34375L6.21875 7L4.875 5.6875L4 6.5625L6.21875 8.78125V8.78125" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border-soft bg-card px-5 pt-16 pb-12">
      <div className="mx-auto max-w-[1240px] md:px-8">
        <div className="grid grid-cols-2 gap-10 border-b border-border-soft pb-12 lg:auto-rows-[minmax(156.5px,auto)] lg:grid-cols-6">
          <div className="col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs">
                <GavelIcon />
              </span>
              <span className="font-heading text-xl font-extrabold text-foreground">
                Wakeel<span className="text-primary">Connect</span>
              </span>
              <span lang="ur" dir="rtl" className="pl-1 text-xs font-bold text-primary">
                وکیل کنیکٹ
              </span>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
              Pakistan&apos;s marketplace for Bar Council-verified lawyers. Find, book and work with a wakeel. No
              touts, no middlemen.
            </p>
            <p className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-body-strong">
              <span className="text-primary">
                <VerifiedIcon />
              </span>
              Provincial Bar Roll Direct Integration
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <h4 className="font-heading text-xs font-bold tracking-wider text-foreground uppercase">{col.title}</h4>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.href} className="text-xs">
                    <Link
                      href={link.href}
                      className={cn("hover:text-primary", col.muted ? "text-muted-foreground" : "text-body")}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 pt-8">
          <p className="w-full text-center lg:pr-[35.8px] text-xs text-muted-foreground">
            © 2026 WakeelConnect (Pvt) Ltd. Not a law firm; provides technological infrastructure connecting citizens
            with independent, licensed Pakistani advocates.
          </p>
        </div>
      </div>
    </footer>
  );
}
