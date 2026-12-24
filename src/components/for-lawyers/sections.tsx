import Image from "next/image";
import Link from "next/link";
import { FigmaIcon } from "@/components/figma-icon";
import { cn } from "@/lib/utils";
import { MattersRange } from "./matters-range";

// Figma "For Lawyers" (2282:7638), shell B, Inner look; primary buttons are #16834A (jewel).
// Values from docs/figma-extract/read-4-for-lawyers-layers.md.
const h2Cls = "font-heading text-[28px] leading-9 font-bold tracking-[-0.9px] text-foreground md:text-[38px] md:leading-[46px]";
const eyebrow = "font-heading text-[11px] leading-[14px] font-bold tracking-[1.1px] text-primary uppercase";
const meta = "font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px]";
const body15 = "font-heading text-[15px] leading-6 text-body";
const body13 = "font-heading text-[13px] leading-5 text-body";
const title18 = "font-heading text-lg leading-[26px] font-semibold tracking-[-0.1px] text-foreground";

const STATS = [
  { icon: "2282:7714", v: "PKR 140M+", l: "Escrow Retainers Managed" },
  { icon: "2282:7723", v: "1,200+", l: "Active Advocates Onboard" },
  { icon: "2282:7732", v: "Zero", l: "Unlicensed Practice Policy" },
  { icon: "2282:7741", v: "100%", l: "Guaranteed Milestone Payouts" },
];

export function LawyerHero() {
  return (
    <section className="relative -mt-[13px] overflow-hidden bg-page-inner pt-8 pb-12">
      <div aria-hidden className="pointer-events-none absolute -top-24 left-[576px] size-96 rounded-full bg-mint-glow/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-[368.5px] left-0 size-80 rounded-full bg-pill/30 blur-3xl" />
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-14 px-5 md:px-12">
        <div className="grid items-center gap-12 lg:min-h-[505px] lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="flex flex-col gap-2">
              <h1 className="font-heading text-4xl leading-tight font-bold tracking-[-1.3px] text-foreground md:text-[52px] md:leading-[60px]">
                Grow Your Legal Chamber <br className="hidden md:block" />With <span className="text-jewel">Verified, High-Intent</span> <br className="hidden md:block" />Clients
              </h1>
              <p lang="ur" dir="rtl" className="self-start font-serif text-[22px] leading-[30px] font-bold tracking-[-0.2px] text-muted-foreground">وکلاء کے لیے باوقار، محفوظ اور شفاف ڈیجیٹل چیمبر</p>
            </div>
            <p className="max-w-[576px] font-heading text-[17px] leading-[26px] text-body">
              Pakistan&apos;s first automated institutional legal network. Receive filtered case briefs matching your court roll, secure fees through regulated digital escrow, and manage court hearings without administrative overhead.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/#post-brief" className="inline-flex items-center gap-2.5 rounded-xl bg-jewel px-6 py-3.5 font-heading text-sm font-semibold tracking-[0.1px] text-white shadow-md">Apply for Verified Roster <FigmaIcon id="2282:7669" /></Link>
              <Link href="#earnings" className="inline-flex items-center gap-2 rounded-xl bg-surface-low px-6 py-3.5 font-heading text-sm font-semibold tracking-[0.1px] text-foreground shadow-xs"><FigmaIcon id="2282:7672" /> Calculate Chamber Earnings</Link>
            </div>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4">
              <li className={`flex items-center gap-2 ${meta} text-body`}><FigmaIcon id="2282:7678" /> Direct Punjab, Sindh &amp; Islamabad Bar Integration</li>
              <li className={`flex items-center gap-2 ${meta} text-body`}><FigmaIcon id="2282:7683" /> Digital Retainer Vaults</li>
            </ul>
          </div>
          <div className="relative h-[460px] overflow-hidden rounded-2xl bg-card shadow-2xl lg:col-span-5">
            <Image src="/images/for-lawyers/3214e6b1.jpg" alt="Pakistani advocates in a legal chamber" fill priority sizes="(min-width: 1024px) 465px, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-scrim/80 via-scrim/20 to-scrim/0" />
            <p className="absolute top-5 right-5 inline-flex items-center gap-1.5 rounded-lg bg-white/90 px-3 py-1.5 font-heading text-xs font-semibold tracking-[0.2px] text-foreground shadow-md backdrop-blur-xs">
              <FigmaIcon id="2282:7707" /> LHCBA Enrolled
            </p>
            <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/90 p-4 shadow-lg backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-pill"><FigmaIcon id="2282:7694" /></span>
                <span>
                  <span className={`block ${title18}`}>Adv. Barrister Tariq</span>
                  <span className={`block ${meta} text-muted-foreground`}>Lahore High Court Bar • 14 Yrs Roll</span>
                </span>
              </div>
              <span className={`inline-flex items-center gap-1 rounded-md bg-pill-strong px-2.5 py-1 ${meta} text-on-pill`}><FigmaIcon id="2282:7702" /> Verified</span>
            </div>
          </div>
        </div>
        <ul className="grid gap-4 rounded-2xl bg-card p-4 shadow-xs sm:grid-cols-2 xl:grid-cols-4">
          {STATS.map((s) => (
            <li key={s.l} className="flex items-center gap-3 rounded-xl bg-surface-low p-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-pill"><FigmaIcon id={s.icon} /></span>
              <span>
                <span className="block font-heading text-lg leading-[26px] font-bold tracking-[-0.1px] text-foreground">{s.v}</span>
                <span className={`block ${meta} text-body`}>{s.l}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Credentials() {
  return (
    <section className="bg-surface-low px-5 py-16 md:px-12">
      <div className="mx-auto grid max-w-[1184px] items-start gap-10 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <p className={`inline-flex items-center gap-2 rounded-full bg-pill px-3 py-1 ${meta} text-green-deep`}><FigmaIcon id="2282:7752" /> Preserving Legal Dignity</p>
          <h2 className={h2Cls}>Designed Exclusively for Licensed Practitioners of Pakistan</h2>
          <p className="font-heading text-[17px] leading-[26px] text-body">
            Unlike unvetted aggregators, WakeelConnect strictly protects the dignity of the legal profession in compliance with Legal Practitioners &amp; Bar Councils Act 1973. Every practitioner on our roster is audited for active standing, biometric verification, and chamber track record.
          </p>
          <ul className="grid w-full gap-4 pt-2 sm:grid-cols-2">
            {[
              { icon: "2282:7762", t: "Sanad Validation", d: "Automatic roll reconciliation before any client consultation can be scheduled." },
              { icon: "2282:7770", t: "Standard Retainers", d: "Clear milestone agreements and escrow backing protect your chamber from defaults." },
            ].map((c) => (
              <li key={c.t} className="flex flex-col gap-2 rounded-xl bg-card p-4 shadow-xs">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10"><FigmaIcon id={c.icon} /></span>
                <h3 className={title18}>{c.t}</h3>
                <p className={body13}>{c.d}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-2xl bg-card shadow-xl lg:col-span-5">
          <div className="relative h-80"><Image src="/images/for-lawyers/1537d961.jpg" alt="Provincial Bar Council roll records" fill sizes="(min-width: 1024px) 470px, 100vw" className="object-cover" /></div>
          <div className="flex flex-col gap-3 bg-card p-6">
            <p className="flex items-center justify-between gap-2">
              <span className="font-heading text-[11px] leading-[14px] font-bold tracking-[0.6px] text-primary uppercase">Direct Bar Integration</span>
              <span className={`${meta} text-muted-foreground`}>Real-Time Roll Sync</span>
            </p>
            <p className="font-heading text-[15px] leading-6 font-semibold text-foreground">Advocate Verification is linked directly with Provincial Bar Councils (Punjab, Sindh, KPK &amp; ICT).</p>
            <ul className="flex flex-wrap gap-2 pt-2">
              <li className={`rounded bg-pill px-2 py-1 ${meta} text-green-deep`}>High Court Rolls</li>
              <li className={`rounded bg-surface px-2 py-1 ${meta} text-foreground`}>District Bars</li>
              <li className={`rounded bg-surface px-2 py-1 ${meta} text-foreground`}>Supreme Court Advocates</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  { icon: "2282:7806", chip: "Direct Access", chipCls: "bg-surface text-primary", t: "Direct Client Briefs, No Middlemen", d: "Get pre-qualified, structured matters matching your court jurisdiction and specialty. No cold leads or unvetted queries.", link: "Structured Intake", arrow: "2282:7819" },
  { icon: "2282:7824", chip: "Escrow Guaranteed", chipCls: "bg-pill text-green-deep", t: "Protected Retainer Escrow", d: "Never chase unpaid legal fees. Clients deposit funds in advance into regulated digital escrow vaults before drafting begins.", link: "Automated Payouts", arrow: "2282:7837" },
  { icon: "2282:7842", chip: "Smart Intake", chipCls: "bg-surface text-primary", t: "Automated Vakalatnama & E-Intake", d: "Integrated digital powers of attorney, biometric client identity KYC, document vaults, and scheduled calendar slots.", link: "Digitized Chambers", arrow: "2282:7855" },
  { icon: "2282:7860", chip: "Bar Certified", chipCls: "bg-pill-strong text-on-pill", t: "Institutional Reputation Badge", d: "Display the green verified seal backed by provincial Bar Council audits. Stand out to corporate clients seeking vetted counsel.", link: "Council Verified", arrow: "2282:7873" },
];

function SectionHeader({ eyebrowText, title, text, max = "max-w-[672px]" }: { eyebrowText: string; title: string; text: string; max?: string }) {
  return (
    <div className={cn("mx-auto flex flex-col items-center gap-3 text-center", max)}>
      <p className={eyebrow}>{eyebrowText}</p>
      <h2 className={h2Cls}>{title}</h2>
      <p className={body15}>{text}</p>
    </div>
  );
}

export function WhyChoose() {
  return (
    <section className="bg-page-inner px-5 py-20 md:px-12">
      <div className="mx-auto flex max-w-[1184px] flex-col gap-12">
        <SectionHeader eyebrowText="Chamber Infrastructure" title="Why Advocates Choose WakeelConnect" text="Built with senior litigation and corporate advocates in Karachi, Lahore, and Islamabad to streamline matters from initial brief to decree." />
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {FEATURES.map((f) => (
            <li key={f.t} className="flex flex-col justify-between rounded-2xl bg-card p-6 shadow-xs">
              <div className="flex flex-col gap-4">
                <span className="flex size-12 items-center justify-center rounded-xl bg-pill"><FigmaIcon id={f.icon} /></span>
                <div className="flex flex-col items-start gap-2">
                  <span className={cn(`rounded px-2 py-0.5 ${meta}`, f.chipCls)}>{f.chip}</span>
                  <h3 className={title18}>{f.t}</h3>
                  <p className={body13}>{f.d}</p>
                </div>
              </div>
              <p className="flex items-center gap-1 pt-10 font-heading text-xs font-bold tracking-[0.2px] text-primary">{f.link} <FigmaIcon id={f.arrow} /></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const PRACTICES = ["Corporate & M&A", "Civil & Property", "Family & Guardian", "Tax & FBR Tribunals"];

export function EarningsCalculator() {
  return (
    <section id="earnings" className="scroll-mt-36 bg-surface-low px-5 py-16 md:px-12">
      {/* Figma shows one result (4 matters → PKR 384,000; range −15% / +20%). How practice, court level and matter
          count combine isn't defined, so the controls are selectable but the estimate stays Figma's sample until the
          formula is supplied. */}
      <div className="mx-auto grid max-w-[1184px] gap-12 rounded-3xl bg-card p-6 shadow-xl md:p-12 lg:min-h-[538px] lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <div className="flex flex-col gap-2">
            <p className="font-heading text-[11px] leading-[14px] font-bold tracking-[0.6px] text-primary uppercase">Interactive Practice Estimation</p>
            <h2 className={h2Cls}>Chamber Earnings Calculator</h2>
            <p className={body15}>Simulate your chamber&apos;s potential monthly retainer inflow based on your bar enrollment, practice specialty, and capacity.</p>
          </div>
          <div className="flex flex-col gap-3">
            <p className="font-heading text-sm font-semibold tracking-[0.1px] text-foreground">1. Select Primary Practice Focus</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {PRACTICES.map((p, i) => (
                <label key={p} className="cursor-pointer rounded-xl bg-surface py-3 text-center font-heading text-xs font-semibold tracking-[0.2px] text-foreground hover:bg-surface-high has-checked:bg-jewel has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
                  <input type="radio" name="practice" value={p} defaultChecked={i === 0} className="sr-only" />
                  {p}
                </label>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <p className="font-heading text-sm font-semibold tracking-[0.1px] text-foreground">2. Court Roll Enrollment</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[{ l: "High Court Advocate", icon: "2282:7903", on: true }, { l: "District & Sessions Courts", icon: "2282:7907" }].map((c) => (
                <label key={c.l} className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-surface py-3.5 font-heading text-xs font-semibold tracking-[0.2px] text-foreground hover:bg-surface-high has-checked:bg-jewel has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
                  <input type="radio" name="court" value={c.l} defaultChecked={c.on} className="sr-only" />
                  <FigmaIcon id={c.icon} /> {c.l}
                </label>
              ))}
            </div>
          </div>
          <MattersRange scaleClass={`flex justify-between gap-2 ${meta} text-muted-foreground`} />
        </div>

        <div className="relative flex flex-col gap-6 overflow-hidden rounded-2xl bg-surface p-6 shadow-lg md:p-8 lg:col-span-5 lg:self-start">
          <div aria-hidden className="pointer-events-none absolute -top-12 right-[-48px] size-40 rounded-full bg-pill/40 blur-2xl" />
          <p className="relative flex items-center justify-between gap-2">
            <span className={`rounded-full bg-pill px-3 py-1 ${meta} text-green-deep`}>Escrow Secured</span>
            <span className={`${meta} text-muted-foreground`}>Monthly Estimation</span>
          </p>
          <div className="relative flex flex-col gap-1">
            <p className="font-heading text-xs font-semibold tracking-[0.6px] text-muted-foreground uppercase">Estimated Monthly Retainer Inflow</p>
            <p className="font-heading text-4xl leading-tight font-bold tracking-[-1.3px] text-jewel md:text-[52px] md:leading-[60px]">PKR 384,000</p>
            <p className="font-heading text-sm font-semibold tracking-[0.1px] text-body">Expected range: PKR 326,400 – PKR 460,800 / month</p>
          </div>
          <div className="relative flex flex-col gap-[11.5px] rounded-xl bg-card p-4 shadow-xs">
            <p className="flex items-center justify-between gap-2">
              <span className="font-heading text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-foreground">Projected Fee Realization</span>
              <span className={`${meta} text-primary`}>98.4% (vs 54% Offline)</span>
            </p>
            <div className="h-3 overflow-hidden rounded-full bg-surface-high"><div className="h-full w-[98%] bg-primary" /></div>
            <p className={`flex items-center gap-1 ${meta} text-body`}><FigmaIcon id="2282:7948" /> Funds deposited into Habib Bank / Meezan escrow before filing</p>
          </div>
          <Link href="/#post-brief" className="relative rounded-xl bg-jewel py-3.5 text-center font-heading text-sm font-semibold tracking-[0.1px] text-white shadow-sm">Secure Your Chamber Allocation</Link>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "1", icon: "2282:7969", t: "Submit Bar Sanad & Roll", d: "Provide your Punjab, Sindh, KPK, or ICT Bar Council enrolment registration number and identity scan.", foot: "Est. 4 hours verification", footIcon: "2282:7978" },
  { n: "2", icon: "2282:7986", t: "Biometrics & Chamber Profile", d: "Complete NADRA-aligned e-KYC and configure your chamber biography, team associates, and High Court badges.", foot: "Instant digital verification", footIcon: "2282:7994" },
  { n: "3", icon: "2282:8002", t: "Specialization & Rate Schedule", d: "Define your retainer packages, court appearance fees, legal opinion hourly rates, and working calendar slots.", foot: "100% control over fees", footIcon: "2282:8011" },
  { n: "4", icon: "2282:8019", t: "Receive Briefs & Retainers", d: "Accept verified clients with upfront escrow funding. Review facts, e-sign vakalatnamas, and proceed to court.", foot: "Immediate escrow settlement", footIcon: "2282:8028", last: true },
];

export function Onboarding() {
  return (
    <section className="bg-page-inner px-5 py-20 md:px-12">
      <div className="mx-auto flex max-w-[1184px] flex-col gap-14">
        <SectionHeader max="max-w-[576px]" eyebrowText="Transparent Enrollment" title="4 Steps to Chamber Modernization" text="From provincial Bar Council verification to receiving your first pre-funded brief in under 48 hours." />
        <ol className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n} className="flex flex-col gap-4 rounded-2xl bg-card p-6 shadow-xs xl:min-h-[292px]">
              <div className="flex items-center justify-between">
                <span className={cn("flex size-10 items-center justify-center rounded-xl font-heading text-lg font-bold tracking-[-0.1px]", s.last ? "bg-jewel text-white" : "bg-pill text-green-deep")}>{s.n}</span>
                <FigmaIcon id={s.icon} />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className={title18}>{s.t}</h3>
                <p className={body13}>{s.d}</p>
              </div>
              <p className={cn("mt-auto flex items-center gap-1.5 pt-4", s.last ? "font-heading text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-primary" : `${meta} text-muted-foreground`)}><FigmaIcon id={s.footIcon} /> {s.foot}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const QUOTES = [
  { init: "MA", name: "Adv. Mian Asadullah", role: "Lahore High Court Bar Association (LHCBA)", q: "“The persistent challenge in high court practice was never legal acumen—it was chasing retainers post-drafting. WakeelConnect's digital escrow has eliminated fee uncertainty for my chamber entirely.”" },
  { init: "SN", name: "Barrister Sarah Naeem", role: "Sindh High Court & Karachi Bar Association", q: "“For corporate and contractual advisory in Karachi, overseas Pakistani clients demand structured transparency. The platform's automated identity KYC and intake sheets cut preliminary meetings by half.”" },
  { init: "UQ", name: "Adv. Usman Qureshi", role: "Islamabad Bar Association & IHC", q: "“Being verified against the Islamabad Bar Council registry gave institutional companies the instant comfort to assign their telecom and IP tribunal briefs to my practice directly.”" },
];

export function Testimonials() {
  return (
    <section className="bg-surface-low px-5 py-16 md:px-12">
      <div className="mx-auto flex max-w-[1184px] flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-[8.5px] pt-[5.5px]">
            <p className={eyebrow}>Advocate Community</p>
            <h2 className={h2Cls}>Endorsed by Leading Pakistani Counsel</h2>
          </div>
          <p className={`max-w-[448px] ${body15}`}>Hear how advocates in Lahore High Court, Karachi Bar, and Islamabad have transitioned their billing and client intake.</p>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {QUOTES.map((t) => (
            <li key={t.name} className="flex flex-col justify-between gap-6 rounded-2xl bg-card p-6 shadow-xs">
              <div className="flex flex-col gap-4">
                <div className="flex gap-1" role="img" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => <FigmaIcon key={i} id="2282:8044" />)}
                </div>
                <blockquote className={body15}>{t.q}</blockquote>
              </div>
              <div className="flex items-center gap-3 pt-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-surface font-heading text-lg leading-[26px] font-bold tracking-[-0.1px] text-primary">{t.init}</span>
                <span>
                  <span className={`block ${title18}`}>{t.name}</span>
                  <span className={`block ${meta} text-muted-foreground`}>{t.role}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="bg-page-inner px-5 py-16 md:px-12">
      <div className="relative mx-auto flex max-w-[1184px] flex-wrap items-center justify-between gap-10 overflow-hidden rounded-3xl bg-card p-6 shadow-xl md:p-12">
        <div aria-hidden className="pointer-events-none absolute top-[94px] left-[944px] size-80 rounded-full bg-pill/30 blur-3xl" />
        <div className="relative flex max-w-[672px] flex-col items-start gap-4">
          <p className={`inline-flex items-center gap-2 rounded-full bg-pill px-3 py-1 ${meta} text-green-deep`}><FigmaIcon id="2282:8114" /> Direct Enrolment Window</p>
          <h2 className={h2Cls}>Ready to Modernize Your Legal Practice?</h2>
          <p className="font-heading text-[17px] leading-[26px] text-body">Join over 1,200 verified advocates across Karachi, Lahore, Rawalpindi, and Islamabad. Application takes 3 minutes with your Bar Roll number.</p>
          <div className="flex flex-wrap items-center gap-6 pt-2 font-heading text-xs tracking-[0.2px] text-foreground">
            <a href="tel:+924235789022" className="-my-1.5 inline-flex items-center gap-2 py-1.5 font-semibold"><FigmaIcon id="2282:8123" /> Advocate Helpline: <b className="font-bold">+92 (042) 3578-9022</b></a>
            <a href="mailto:advocates@wakeelconnect.com" className="-my-1.5 inline-flex items-center gap-2 py-1.5 font-semibold"><FigmaIcon id="2282:8128" /> advocates@wakeelconnect.com</a>
          </div>
        </div>
        <div className="relative flex w-full flex-col gap-4 sm:w-[293.6px]">
          <Link href="/#post-brief" className="flex items-center justify-center gap-3 rounded-xl bg-jewel px-8 py-4 font-heading text-lg leading-[26px] font-semibold tracking-[-0.1px] text-white shadow-md">Apply for Verified Roster <FigmaIcon id="2282:8138" /></Link>
          <Link href="/for-lawyers" className="flex items-center justify-center gap-2 rounded-xl bg-surface px-6 py-3.5 font-heading text-sm font-semibold tracking-[0.1px] text-foreground"><FigmaIcon id="2282:8141" /> Download Advocate Handbook</Link>
        </div>
      </div>
    </section>
  );
}
