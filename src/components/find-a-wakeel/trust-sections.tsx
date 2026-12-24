import Link from "next/link";
import { FigmaIcon } from "@/components/figma-icon";

// Figma "Section - INTAKE CONVERSION SECTION" (2282:3158) and "Section - VERIFICATION INFRASTRUCTURE" (2282:3193).
// Feature cards have no auto layout in Figma; p-6 + gap-2 reproduces their 226.5px height (24+52+8+26+8+85+24).
const POINTS = [
  { icon: "2282:3174", text: "100% Escrow Retainer\nProtection" },
  { icon: "2282:3179", text: "PECA 2016 Privileged Channel" },
  { icon: "2282:3184", text: "Direct Bar Sanad Authenticity" },
];
const FEATURES = [
  { icon: "2282:3206", title: "100% Bar Roll Check", text: "Every advocate's roll serial is cross-verified directly against the official registries of Punjab, Sindh, KPK, Balochistan, and Islamabad Bar Councils." },
  { icon: "2282:3215", title: "Sanad & Degree Audit", text: "LL.B degree provenance, High Court sanads, and Bar Council practicing licenses are manually inspected by legal audit officers before activation." },
  { icon: "2282:3224", title: "Milestone Escrow Vault", text: "Retainers and consultation fees stay secure inside State Bank regulated partner escrow accounts until scheduled sessions or filings conclude." },
  { icon: "2282:3233", title: "Authenticated Reviews", text: "No manufactured feedback. Client reviews and ratings are strictly gated behind confirmed and executed digital retainer engagements." },
];

export function IntakeBanner() {
  return (
    <section className="bg-surface-low px-5 py-10 md:px-8">
      <div className="relative mx-auto flex max-w-[1216px] flex-wrap items-center justify-between gap-8 overflow-hidden rounded-3xl bg-card p-6 shadow-md md:p-10">
        <div aria-hidden className="pointer-events-none absolute top-0 left-[896px] size-80 rounded-full bg-primary/5 blur-2xl" />
        <div className="relative flex max-w-[672px] flex-col gap-2">
          <p className="inline-flex items-center gap-1.5 self-start rounded-full bg-surface px-3 py-1 font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px] text-primary">
            <FigmaIcon id="2282:3164" /> CUSTOM LEGAL DISPATCH
          </p>
          <h2 className="font-heading text-[28px] leading-9 font-bold tracking-[-0.9px] text-foreground md:text-[38px] md:leading-[46px]">
            Can&apos;t Find the Exact Specialist for Your Dispute?
          </h2>
          <p className="font-heading text-[17px] leading-[27.6px] text-body">
            Submit your confidential matter. Verified Bar Council advocates matching your legal area, jurisdiction, and fee budget will review and send structured retainer proposals within 3 hours.
          </p>
          <ul className="grid gap-2 pt-1 sm:grid-cols-3">
            {POINTS.map((p) => (
              <li key={p.text} className="flex items-center gap-1.5 font-heading text-xs font-semibold tracking-[0.2px] whitespace-pre-line text-primary">
                <FigmaIcon id={p.icon} /> {p.text}
              </li>
            ))}
          </ul>
        </div>
        <Link href="/#post-brief" className="relative inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-4 font-heading text-sm font-bold tracking-[0.1px] text-primary-foreground shadow-md hover:bg-primary/90">
          Post a Legal Brief <FigmaIcon id="2282:3192" />
        </Link>
      </div>
    </section>
  );
}

export function TrustArchitecture() {
  return (
    <section className="bg-page-inner px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-[1216px] flex-col items-center gap-10">
        <div className="flex max-w-[672px] flex-col items-center gap-[7.5px] pt-[6.5px] text-center">
          <p className="font-heading text-[11px] leading-[14px] font-bold tracking-[0.6px] text-primary uppercase">Institutional Trust Architecture</p>
          <h2 className="font-heading text-[28px] leading-9 font-bold tracking-[-0.9px] text-foreground md:text-[38px] md:leading-[46px]">
            Why Litigants &amp; Enterprises Rely on WakeelConnect
          </h2>
          <p className="font-heading text-[15px] leading-6 text-body">
            Bridging the traditional court systems of Pakistan with rigorous digital credentials and verified audit rails.
          </p>
        </div>
        <ul className="grid w-full gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {FEATURES.map((f) => (
            <li key={f.title} className="flex flex-col gap-2 rounded-2xl bg-card p-6 shadow-xs">
              <span className="pb-1">
                <span className="flex size-12 items-center justify-center rounded-xl bg-surface">
                  <FigmaIcon id={f.icon} />
                </span>
              </span>
              <h3 className="font-heading text-lg leading-[26px] font-bold tracking-[-0.1px] text-foreground">{f.title}</h3>
              <p className="font-heading text-[13px] leading-[21.1px] text-body">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
