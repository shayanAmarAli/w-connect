import Image from "next/image";
import Link from "next/link";
import { FigmaIcon } from "@/components/figma-icon";
import { FormSelect } from "@/components/form-select";
import { SelectChevronIcon } from "@/components/icons";
import { ADVOCATE_SORTS } from "@/content/form-options";
import { AdvocateModal, type ModalAdvocate } from "./advocate-modal";
import { DismissibleChip } from "./dismissible-chip";
import { Pager } from "@/components/pager";

// Figma "Main - RIGHT MAIN CONTENT: DIRECTORY" (2282:2903). Photo crops: Figma crop offsets → object-position.
// Every card opens the lawyer modal (2282:6528). Figma fills it only for Barrister Danial Jahangir (`modal` below);
// the others reuse their card data, formatted the way the modal shows it.
const ADVOCATES = [
  { name: "Barrister Danial Jahangir", sub: "Advocate High Court • Lahore & Islamabad", badge: "Punjab Bar Verified", status: "Active Now", cred: "Lincoln's Inn, UK", exp: "16+ Yrs Exp", rating: "4.96", matters: "(52 matters)", price: "PKR 7,500", per: " / 45m", tags: ["Corporate & SECP", "Arbitration", "M&A Due Diligence"], photo: "9c3f9c75.jpg", pos: "50% 13.7%",
    modal: {
      photo: "/images/modal/95ccee2b.jpg",
      photoPos: "50% 50%",
      credential: "Lincoln's Inn, UK",
      sub: "Advocate High Court • Punjab Bar Council Roll # SC-9481",
      verified: { title: "Punjab Bar Council Roll # SC-9481 (Verified)", detail: "Mall Road Chambers, Lahore & Islamabad Principal Seat" },
      areas: ["Corporate & SECP", "International Arbitration", "EPC & Infrastructure Contracts", "M&A Due Diligence", "Shareholder Litigation"],
      bio: "Specialized in commercial contract disputes, SECP regulatory filings, corporate debt restructuring, and cross-border joint ventures before the Lahore and Islamabad High Courts. Represents leading domestic conglomerates and foreign joint venture entities with proven tribunal and appellate trial expertise.",
      availability: { value: "Available Tomorrow", note: "(Video Call & In-Chamber)" },
      languages: { value: "English, Urdu, Punjabi", note: "Formal Appellate English" },
    } satisfies Partial<ModalAdvocate>,
  },
  { name: "Syeda Amina Kazmi", sub: "Advocate High Court • Karachi & Islamabad", badge: "Sindh Bar Roll Verified", status: "Slot 4:30 PM", cred: "LL.M (London)", exp: "14+ Yrs Exp", rating: "4.92", matters: "(44 matters)", price: "PKR 8,500", per: " / 45m", tags: ["SECP Appellate", "Shareholder Pacts", "Fintech Advisory"], photo: "d369e40d.jpg", pos: "50% 50%" },
  { name: "Sardar Ali Khan", sub: "Advocate Supreme Court • Blue Area, ICT", badge: "Supreme Court Roll", status: "Senior ASC", cred: "Senior ASC", exp: "20+ Yrs Exp", rating: "5.0", matters: "(78 matters)", price: "PKR 15,000", per: " / Brief", tags: ["Constitutional", "Energy Disputes", "Banking Syndicates"], photo: "841e08c2.jpg", pos: "50% 50%" },
  { name: "Ch. Tariq Mehmood Bajwa", sub: "Advocate High Court • High Court Bar, Lahore", badge: "Punjab Bar Roll # PBC-1804", status: "Bar Member", cred: "Civil & Corporate", exp: "22+ Yrs Exp", rating: "4.88", matters: "(65 matters)", price: "PKR 6,000", per: " / 30m", tags: ["Property Provenance", "Commercial Tenancy", "Civil Injunctions"], photo: "c198dba6.jpg", pos: "50% 21.4%" },
];
const ACTIVE = ["Corporate & SECP", "High Court Advocate", "Video Available"];

type Advocate = (typeof ADVOCATES)[number];
// "16+ Yrs Exp" → "16+ Years Experience", " / 45m" → "/ 45 mins": the card's data in the modal's wording.
const toModal = (a: Advocate): ModalAdvocate => ({
  name: a.name,
  sub: a.sub,
  photo: `/images/find-a-wakeel/${a.photo}`,
  photoPos: a.pos,
  credential: a.cred,
  experience: a.exp.replace("Yrs Exp", "Years Experience"),
  verified: { title: a.badge },
  rating: a.rating,
  matters: a.matters,
  areas: a.tags,
  price: a.price,
  per: a.per.trim().replace(/(\d+)m$/, "$1 mins"),
  ...("modal" in a ? a.modal : {}),
});
const exploreClass = "flex w-full items-center justify-between rounded-xl bg-surface px-4 py-2.5 font-heading text-xs font-bold tracking-[0.2px] text-foreground shadow-xs hover:bg-surface-high";

export function Results() {
  return (
    <div className="flex flex-col gap-4 lg:col-span-8">
      <div className="flex flex-col gap-2 rounded-2xl bg-card p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex max-w-[504px] flex-col gap-0.5">
            <h2 className="font-heading text-[22px] leading-[30px] font-bold tracking-[-0.2px] text-foreground">42 Advocates Found for Corporate &amp; Commercial Law</h2>
            <p className="font-heading text-[13px] leading-5 text-body">Active licenses verified with Punjab Bar Council, Sindh Bar Council &amp; Islamabad High Court Bar.</p>
          </div>
          <div className="flex items-center gap-1">
            <span className="font-heading text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-body uppercase">Sort by:</span>
            <FormSelect
              name="sort"
              aria-label="Sort by"
              options={ADVOCATE_SORTS}
              className="w-[193px] rounded-xl bg-surface-low py-1.5 pr-3 pl-4 font-heading text-xs leading-[17px] font-semibold tracking-[0.2px] text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              popupClassName="font-heading"
              icon={<span className="flex text-muted-foreground"><SelectChevronIcon /></span>}
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1 border-t border-surface pt-1">
          <span className="font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px] text-muted-foreground">Active Filters:</span>
          {ACTIVE.map((f) => (
            <DismissibleChip key={f} label={f} className="inline-flex items-center gap-1.5 rounded-lg bg-surface px-2.5 py-1 font-heading text-xs font-semibold tracking-[0.2px] text-foreground" />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-surface-low p-4 shadow-xs">
        <div className="flex max-w-[391px] gap-2">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-card shadow-xs">
            <FigmaIcon id="2282:2936" />
          </span>
          <div>
            <h3 className="font-heading text-sm font-bold tracking-[0.1px] text-foreground">Complex High Court Matter or Cross-Border Deal?</h3>
            <p className="pt-0.5 font-heading text-[13px] leading-5 text-body">
              WakeelConnect In-House Legal Directorate provides case-auditing, chamber team assembly, and institutional retainer custody.
            </p>
          </div>
        </div>
        <Link href="/#post-brief" className="inline-flex items-center gap-1 rounded-xl bg-card px-4 py-2 font-heading text-xs font-bold tracking-[0.2px] text-primary shadow-xs">
          Consult Directorate Head <FigmaIcon id="2282:2947" />
        </Link>
      </div>

      <ul className="grid gap-4 md:grid-cols-2">
        {ADVOCATES.map((a) => (
          <li key={a.name} className="flex flex-col overflow-hidden rounded-3xl bg-card shadow-xs">
            <div className="relative h-64 bg-surface">
              <Image src={`/images/find-a-wakeel/${a.photo}`} alt={a.name} fill sizes="(min-width: 768px) 394px, 100vw" className="object-cover" style={{ objectPosition: a.pos }} />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-black/0" />
              <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px] text-primary shadow-xs backdrop-blur-md">
                  <FigmaIcon id="2282:2956" /> {a.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px] text-white backdrop-blur-md">
                  <span className="size-2 rounded-full bg-pill-strong" /> {a.status}
                </span>
              </div>
              <div className="absolute inset-x-4 bottom-3 flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-pill px-2 py-0.5 font-heading text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-green-deep">{a.cred}</span>
                  <span className="font-heading text-xs leading-[18px] font-medium text-white opacity-90">{a.exp}</span>
                </div>
                <h3 className="pt-0.5 font-heading text-lg leading-[22.5px] font-bold tracking-[-0.1px] text-white">{a.name}</h3>
                <p className="font-heading text-[13px] leading-5 text-white/80">{a.sub}</p>
              </div>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-2 bg-card p-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="flex items-center gap-1.5">
                    <FigmaIcon id="2282:2977" />
                    <span className="font-heading text-sm font-bold tracking-[0.1px] text-foreground">{a.rating}</span>
                    <span className="font-heading text-[13px] leading-5 text-muted-foreground">{a.matters}</span>
                  </p>
                  <p className="text-right">
                    <span className="font-heading text-lg leading-[26px] font-bold tracking-[-0.1px] text-primary">{a.price}</span>
                    <span className="font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px] text-muted-foreground">{a.per}</span>
                  </p>
                </div>
                <ul className="flex flex-wrap gap-1">
                  {a.tags.map((t) => (
                    <li key={t} className="rounded-md bg-surface-low px-2 py-0.5 font-heading text-xs leading-[18px] text-body">{t}</li>
                  ))}
                </ul>
              </div>
              <AdvocateModal advocate={toModal(a)} triggerClassName={exploreClass} trigger={<>Explore Details <FigmaIcon id="2282:2996" /></>} />
            </div>
          </li>
        ))}
      </ul>

      <Pager
        last={11}
        window={4}
        showLast={false}
        perPage={4}
        total={42}
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-card p-4 shadow-xs"
        summaryClass="font-heading text-[13px] leading-5 text-body"
        numberClass="flex size-9 items-center justify-center rounded-xl font-heading text-xs"
        activeClass="bg-primary font-bold text-primary-foreground"
        inactiveClass="bg-surface-low font-semibold text-foreground hover:bg-surface"
        stepClass="flex h-9 items-center gap-1 rounded-xl bg-surface-low px-3 font-heading text-xs font-semibold text-foreground hover:bg-surface"
        next={<>Next <FigmaIcon id="2282:3157" /></>}
      />
    </div>
  );
}
