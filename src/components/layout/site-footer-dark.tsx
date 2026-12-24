import Link from "next/link";
import { FigmaIcon } from "@/components/figma-icon";

// Figma "Footer - DARK PROFESSIONAL FOOTER" (node 2210:710), shown on Home in dark mode only. 12-column grid, gap 40:
// brand 4 columns, link columns 2 each. Links without a page yet point at planned URLs, like the light footer.
const COLUMNS = [
  {
    title: "For Clients",
    links: [
      { label: "Find a Wakeel", href: "/find-a-wakeel" },
      { label: "Fixed Packages", href: "/services" },
      { label: "Post Case Brief", href: "/#post-brief" },
      { label: "Bar Verification", href: "/bar-verification" },
    ],
  },
  {
    title: "For Advocates",
    links: [
      { label: "Join Advocate Roster", href: "/for-lawyers" },
      { label: "Sanad Audit Criteria", href: "/sanad-audit-criteria" },
      { label: "Fee Escrow System", href: "/fee-escrow" },
      { label: "Code of Ethics", href: "/code-of-ethics" },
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
    title: "Jurisdictions",
    links: [
      { label: "Sindh High Court", href: "/find-a-wakeel?city=Karachi" },
      { label: "Lahore High Court", href: "/find-a-wakeel?city=Lahore" },
      { label: "Islamabad High Court", href: "/find-a-wakeel?city=Islamabad%20(ICT)" },
      { label: "Peshawar High Court", href: "/find-a-wakeel?city=Peshawar" },
    ],
  },
];

export function SiteFooterDark() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0d0c] px-5 pt-16 pb-12">
      <div className="mx-auto max-w-[1240px] md:px-8">
        <div className="grid grid-cols-2 gap-10 border-b border-white/10 pb-12 sm:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 flex flex-col gap-4 sm:col-span-4">
            <div className="flex items-center gap-3">
              <span className="font-heading text-xl leading-7 font-extrabold text-white">
                Wakeel<span className="text-[#2ce080]">Connect</span>
              </span>
              <span lang="ur" dir="rtl" className="pl-1 text-xs font-semibold text-[#2ce080]">
                وکیل کنیکٹ
              </span>
            </div>
            <p className="max-w-96 text-xs leading-[19.5px] text-white/60">
              WakeelConnect is Pakistan&apos;s premier technology network for Bar Council-verified advocates. Streamlined
              consultations, transparent fees, and escrow milestone security.
            </p>
            <p className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/80">
              <FigmaIcon id="2210:726" />
              Provincial Bar Roll Direct Integration
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-3 lg:col-span-2 lg:pb-[40.5px]">
              <h4 className="font-heading text-xs font-bold tracking-[0.6px] text-white uppercase">{col.title}</h4>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label} className="text-xs">
                    <Link href={link.href} className="text-white/70 hover:text-[#2ce080]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-white/50 lg:max-w-[849.1px] lg:pr-[35.8px]">
            © 2026 WakeelConnect (Pvt) Ltd. Not a law firm; provides technological infrastructure connecting citizens with
            independent, licensed Pakistani advocates.
          </p>
          {/* Figma sets these links in two lines each (Privacy / Policy …). */}
          <nav aria-label="Legal" className="flex shrink-0 items-center gap-4 text-xs text-white/70">
            <Link href="/privacy" className="lg:pr-[34.4px] hover:text-[#2ce080]">Privacy<br />Policy</Link>
            <Link href="/terms" className="lg:pr-[42.7px] hover:text-[#2ce080]">Terms of<br />Service</Link>
            <Link href="/bar-roll-compliance" className="lg:pr-[42.2px] hover:text-[#2ce080]">Bar Roll<br />Compliance</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
