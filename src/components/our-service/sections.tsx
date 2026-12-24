import Image from "next/image";
import Link from "next/link";
import { FigmaIcon } from "@/components/figma-icon";
import { cn } from "@/lib/utils";
import { FilterEmpty, FilterItem, FilterProvider, FilterSearch, FilterTabs } from "@/components/filter-list";
import { CATEGORIES, SERVICES, type Service } from "./services-data";

// Figma "Our Service" (2282:6607), Inner look. Values from docs/figma-extract/read-3-our-service-layers.md.
const label11 = "font-heading text-[11px] leading-[14px] font-bold tracking-[0.6px] uppercase";
const orderBtn = "inline-flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 font-heading text-sm font-semibold tracking-[0.1px] text-primary-foreground shadow-xs hover:bg-primary/90";

const METRICS = [
  { icon: "2282:6630", title: "In-House Panel", sub: "Direct High Court oversight" },
  { icon: "2282:6639", title: "100% Escrow Retainer", sub: "Released on satisfaction" },
  { icon: "2282:6648", title: "Zero Hidden Fees", sub: "No corridor surcharges" },
  { icon: "2282:6657", title: "Guaranteed Delivery", sub: "Within promised workdays" },
];

export function ServiceHero() {
  return (
    <section className="relative px-5 pt-8 pb-14 md:px-12">
      <div aria-hidden className="pointer-events-none absolute top-0 left-1/2 h-72 w-[min(960px,100%)] -translate-x-1/2 rounded-full bg-linear-to-b from-pill-strong/20 via-primary/5 to-primary/0 blur-3xl" />
      <div className="relative mx-auto flex max-w-[1184px] flex-col items-center text-center">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-surface-high px-3.5 py-1.5 shadow-xs">
          <span className="size-2 rounded-full bg-primary" aria-hidden />
          <span className={`${label11} text-body`}>Fixed-Fee Managed Legal Services • Guaranteed Pricing</span>
        </p>
        <h1 className="mb-6 max-w-[896px] font-heading text-4xl leading-tight font-bold tracking-[-1.3px] text-foreground md:min-h-[124px] md:text-[52px] md:leading-[60px]">
          Our services done for you, <span className="text-primary">start to finish</span>
        </h1>
        <p className="max-w-[657px] font-heading text-[17px] leading-[27.6px] text-body md:min-h-14">
          These aren&apos;t marketplace listings. WakeelConnect&apos;s own panel handles the work, our team manages every order, and the price you see is the exact price you pay.
        </p>
        <ul className="mt-[39.3px] grid w-full max-w-[1024px] gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m) => (
            <li key={m.title} className="flex min-h-[92px] items-center gap-3.5 rounded-xl bg-card px-4 py-4 text-left shadow-xs">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface-low"><FigmaIcon id={m.icon} /></span>
              <span>
                <span className="block font-heading text-sm font-bold tracking-[0.1px] text-foreground">{m.title}</span>
                <span className="block font-heading text-[13px] leading-5 text-body">{m.sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CategoryBar() {
  return (
    <section className="px-5 pb-8 md:px-12">
      <div className="mx-auto flex max-w-[1184px] flex-col gap-4 rounded-2xl bg-card p-5 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <FilterTabs
          tabs={CATEGORIES}
          label="Service categories"
          className="-mx-1 flex overflow-x-auto px-1 lg:max-w-[808px] md:flex-wrap md:gap-y-1 md:overflow-visible"
          tabClass="shrink-0 rounded-lg py-2 font-heading text-sm font-semibold tracking-[0.1px] whitespace-nowrap"
          activeClass="bg-primary px-4 text-primary-foreground shadow-xs"
          inactiveClass="px-3.5 text-body hover:bg-surface-low"
        />
        <label className="relative block w-full lg:w-80">
          <span className="absolute top-2.5 left-3.5"><FigmaIcon id="2282:6683" /></span>
          <FilterSearch aria-label="Search fixed services" placeholder="Search fixed services (e.g. SECP, Rent)..." className="w-full rounded-xl bg-page-inner py-[11px] pr-4 pl-10 font-heading text-[13px] text-foreground shadow-xs placeholder:text-body/60" />
        </label>
      </div>
    </section>
  );
}

function ServiceCard({ s }: { s: Service }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-card shadow-xs">
      <div className="relative h-40">
        <Image src={`/images/our-service/${s.photo}`} alt="" fill sizes="(min-width: 1024px) 379px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-scrim/60 via-scrim/0 to-scrim/0" />
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px] shadow-xs backdrop-blur-md", s.tag.strong ? "bg-pill/90 text-green-deep" : "bg-surface/90 text-primary")}>
            <FigmaIcon id={s.tag.icon} /> {s.tag.label}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-page-inner/90 px-2.5 py-1 font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px] text-foreground shadow-xs backdrop-blur-md">
            <FigmaIcon id={s.time.icon} /> {s.time.label}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-2 px-6 pt-6 pb-8">
        <div className="flex items-start justify-between gap-3">
          <h2 className={cn("font-heading text-[22px] font-semibold tracking-[-0.2px] text-foreground", s.tightTitle ? "leading-[27.5px]" : "leading-[30px]")}>{s.title}</h2>
          <span lang="ur" dir="rtl" className="pt-1 text-right font-serif text-xs font-bold text-muted-foreground">{s.urdu}</span>
        </div>
        <p className="font-heading text-[15px] leading-6 text-body">{s.text}</p>
        <div className="flex flex-col gap-3 rounded-xl bg-surface-low px-4 pt-8 pb-4">
          <h3 className={`${label11} text-foreground`}>{s.deliverablesTitle ?? "Included Deliverables"}</h3>
          <ul className="flex flex-col gap-2">
            {s.deliverables.map((d) => (
              <li key={d} className="flex gap-2.5 font-heading text-[13px] leading-5 text-body"><FigmaIcon id="2282:6713" className="pt-0.5" />{d}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between gap-4 px-6 pb-6">
        <div>
          <p className={`${label11} text-body`}>{s.feeLabel ?? "All-Inclusive Fee"}</p>
          <p className="font-heading text-[28px] leading-9 font-bold tracking-[-0.4px] text-foreground">{s.fee}</p>
        </div>
        <Link href="/#post-brief" className={orderBtn}>Order Service <FigmaIcon id="2282:6735" /></Link>
      </div>
    </article>
  );
}

const EOBI_DELIVERABLES = ["EOBI employer establishment dossier compilation", "Employee roll formatting and PI-01 data review", "Liaison and application submission assistance", "Registration Certificate & digital login handover"];

const EOBI = "EOBI Registration & Old-Age Benefits";
const FILTER_ITEMS = {
  ...Object.fromEntries(SERVICES.map((s) => [s.title, { tags: s.categories, text: [s.title, s.urdu, s.tag.label, s.text, ...s.deliverables].join(" ") }])),
  [EOBI]: { tags: ["Corporate & SECP"], text: `${EOBI} employer registration worker enrollment statutory compliance` },
};

export function ServicesBrowser() {
  return (
    <FilterProvider items={FILTER_ITEMS} all={CATEGORIES[0]}>
      <CategoryBar />
      <ServicesGrid />
    </FilterProvider>
  );
}

function ServicesGrid() {
  return (
    <section className="px-5 py-6 md:px-12">
      <div className="mx-auto grid max-w-[1184px] gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <FilterItem key={s.title} id={s.title}>
            <ServiceCard s={s} />
          </FilterItem>
        ))}
        <FilterEmpty className="rounded-2xl bg-card p-6 text-center font-heading text-[13px] leading-5 text-body shadow-xs sm:col-span-2 lg:col-span-3">No fixed-fee services match this category or search yet.</FilterEmpty>
        <FilterItem id={EOBI}>
          <article className="flex flex-col overflow-hidden rounded-2xl bg-card shadow-xs sm:col-span-2 lg:col-span-3">
            <div className="relative h-56">
              <Image src="/images/our-service/331afc3d.jpg" alt="" fill sizes="(min-width: 1184px) 1184px, 100vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-scrim/80 via-scrim/30 to-scrim/0" />
              <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-pill/95 px-3 py-1.5 font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px] text-green-deep shadow-xs backdrop-blur-md"><FigmaIcon id="2282:7149" /> Statutory Compliance</span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-page-inner/90 px-3 py-1.5 font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px] text-foreground shadow-xs backdrop-blur-md"><FigmaIcon id="2282:7153" /> 5 working days</span>
              </div>
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-2">
                <div className="flex flex-wrap items-end gap-3">
                  <h2 className="font-heading text-[22px] leading-8 font-bold tracking-[-0.4px] text-white drop-shadow-sm md:text-[28px] md:leading-9">EOBI Registration &amp; Old-Age Benefits</h2>
                  <span lang="ur" dir="rtl" className="font-serif text-xs font-bold text-mist drop-shadow-sm">ای او بی آئی رجسٹریشن</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-scrim/60 px-2.5 py-1 font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px] text-pill-strong backdrop-blur-md"><FigmaIcon id="2282:7164" /> Official Dossier Filing</span>
              </div>
            </div>
            <div className="grid gap-8 p-6 md:p-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-6 lg:col-span-7">
                <p className="font-heading text-[17px] leading-[26px] text-body">
                  Complete assistance for Employees&apos; Old-Age Benefits Institution (EOBI) employer registration and worker enrollment. Includes dossier assembly, portal submissions, and follow-up until registration certificate issuance.
                </p>
                <p className="flex items-center gap-3 rounded-xl bg-surface p-3.5 font-heading text-[13px] leading-5 text-body">
                  <FigmaIcon id="2282:7175" />
                  <span><b className="font-bold">Statutory Notice:</b> Any applicable official government challans, portal fees, or registration taxes are billed at actuals directly to EOBI.</span>
                </p>
              </div>
              <div className="flex flex-col justify-between gap-6 rounded-2xl bg-surface-low p-6 lg:col-span-5">
                <div className="flex flex-col gap-4">
                  <h3 className={`${label11} text-foreground`}>Statutory Deliverables</h3>
                  <ul className="flex flex-col gap-2.5">
                    {EOBI_DELIVERABLES.map((d) => (
                      <li key={d} className="flex gap-2.5 font-heading text-[13px] leading-5 text-body"><FigmaIcon id="2282:7184" className="pt-0.5" />{d}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-outline-soft/30 pt-4">
                  <div>
                    <p className={`${label11} text-body`}>Professional Fee</p>
                    <p className="font-heading text-[32px] leading-[46px] font-bold tracking-[-0.9px] text-foreground md:text-[38px]">PKR 30,000</p>
                  </div>
                  <Link href="/#post-brief" className={cn(orderBtn, "gap-2 px-6 py-3")}>Order Service <FigmaIcon id="2282:7204" /></Link>
                </div>
              </div>
            </div>
          </article>
        </FilterItem>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "01", icon: "2282:7222", title: "Submit Your Instructions", text: "Complete a structured 5-minute online brief and securely upload supporting documentation. We immediately place your fee in our State Bank-compliant escrow vault.", foot: "256-Bit Encrypted Vault", footIcon: "2282:7231" },
  { n: "02", icon: "2282:7240", title: "Vetted by In-House Panel", text: "Your task is directly assigned to licensed High Court advocates on our internal panel. Every draft is cross-verified against Pakistani statutory codes and Bar regulations.", foot: "Bar Council Roll Audited", footIcon: "2282:7250" },
  { n: "03", icon: "2282:7259", title: "Delivered on Time", text: "Download your finalized PDF and Word documents, ready for e-Stamp printing or official dispatch. Included revision round ensures 100% alignment before funds release.", foot: "Guaranteed Revisions", footIcon: "2282:7268" },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-8">
      <div className="bg-surface-low px-5 py-16 md:px-12">
        <div className="mx-auto flex max-w-[1184px] flex-col items-center gap-14">
          <div className="flex max-w-[672px] flex-col items-center gap-2 text-center">
            <p className="font-heading text-[11px] leading-[14px] font-bold tracking-[1.1px] text-primary uppercase">Managed Execution Pipeline</p>
            <h2 className="font-heading text-[28px] leading-9 font-bold tracking-[-0.9px] text-foreground md:text-[38px] md:leading-[46px]">How Managed Fixed-Fee Services Work</h2>
            <p className="pt-1 font-heading text-[15px] leading-6 text-body">From brief intake to stamp-paper delivery, every step is shielded by our legal ops team.</p>
          </div>
          <ol className="grid w-full gap-8 md:grid-cols-3">
            {STEPS.map((s) => (
              <li key={s.n} className="flex flex-col justify-between rounded-2xl bg-card p-8 shadow-xs md:min-h-[343.9px]">
                <div>
                  <div className="flex items-center justify-between pb-6">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-surface font-heading text-lg leading-[26px] font-bold tracking-[-0.1px] text-primary">{s.n}</span>
                    <FigmaIcon id={s.icon} />
                  </div>
                  <h3 className="pb-3 font-heading text-lg leading-[26px] font-semibold tracking-[-0.1px] text-foreground">{s.title}</h3>
                  <p className="font-heading text-[15px] leading-[24.4px] text-body">{s.text}</p>
                </div>
                <p className="flex items-center gap-2 pt-4 font-heading text-xs font-semibold tracking-[0.2px] text-primary"><FigmaIcon id={s.footIcon} /> {s.foot}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function InHouseTeam() {
  return (
    <section className="px-5 py-12 md:px-12">
      <div className="mx-auto grid max-w-[1184px] items-center gap-10 rounded-3xl bg-card p-6 shadow-md md:p-12 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full bg-pill px-3 py-1 font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px] text-green-deep"><FigmaIcon id="2282:7277" /> ENTERPRISE &amp; COMPLEX TRANSACTIONS</p>
          <h2 className="pb-[0.8px] font-heading text-[28px] leading-9 font-bold tracking-[-0.9px] text-foreground md:text-[38px] md:leading-[47.5px]">Need a bespoke contract or corporate retainer?</h2>
          <p className="font-heading text-[17px] leading-[27.6px] text-body">If your matter involves multi-party arbitration, cross-border technology licensing, or ongoing corporate counsel across provincial jurisdictions, request a tailored fixed scope from our In-House Directorate.</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link href="/#post-brief" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-heading text-sm font-semibold tracking-[0.1px] text-primary-foreground shadow-md hover:bg-primary/90">Request a Custom Scope &amp; Quote <FigmaIcon id="2282:7290" /></Link>
            <Link href="/#post-brief" className="inline-flex items-center gap-2 rounded-xl bg-surface px-5 py-3.5 font-heading text-sm font-semibold tracking-[0.1px] text-foreground"><FigmaIcon id="2282:7293" /> Talk to In-House Legal Lead</Link>
          </div>
        </div>
        <div className="relative h-[322.5px] overflow-hidden rounded-2xl shadow-lg lg:col-span-5">
          <Image src="/images/our-service/4c23c029.jpg" alt="WakeelConnect advocate panel" fill sizes="(min-width: 1024px) 430px, 100vw" className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-scrim/80 via-scrim/0 to-scrim/0" />
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-xl bg-page-inner/90 p-4 shadow-xs backdrop-blur-md">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary"><FigmaIcon id="2282:7303" /></span>
            <span>
              <span className="block font-heading text-sm font-bold tracking-[0.1px] text-foreground">Advocate Panel Directorate</span>
              <span className="block font-heading text-[13px] leading-5 text-body">Sindh &amp; Lahore High Court Rolls</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

const BADGES = [
  { icon: "2282:7323", label: "SBP Compliant" },
  { icon: "2282:7328", label: "Punjab & Sindh Bar Aligned" },
  { icon: "2282:7333", label: "Money-Back Timeline" },
];

export function EscrowStrip() {
  return (
    <section className="px-5 py-8 md:px-12">
      <div className="mx-auto flex max-w-[1184px] flex-wrap items-center justify-between gap-6 rounded-2xl bg-surface-high p-6">
        <div className="flex items-center gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary shadow-xs"><FigmaIcon id="2282:7314" /></span>
          <div className="max-w-[500px]">
            <h2 className="font-heading text-lg leading-[26px] font-bold tracking-[-0.1px] text-foreground">State Bank Regulated Escrow Protection</h2>
            <p className="font-heading text-[13px] leading-5 text-body">Payments are secured in escrow accounts and only disbursed upon timely delivery &amp; completed review.</p>
          </div>
        </div>
        <ul className="flex flex-wrap items-center gap-6">
          {BADGES.map((b) => (
            <li key={b.label} className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.2px] text-foreground"><FigmaIcon id={b.icon} /> {b.label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
