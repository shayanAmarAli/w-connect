import Image from "next/image";
import Link from "next/link";
import { FigmaIcon } from "@/components/figma-icon";
import { HeldForm } from "@/components/held-form";
import { FilterCount, FilterEmpty, FilterItem, FilterProvider, FilterSearch, FilterTabs } from "@/components/filter-list";
import { Pager } from "@/components/pager";
import { cn } from "@/lib/utils";

// Figma "Blogs" (2282:8285), shell B, Inner look. Values from docs/figma-extract/read-1-layers.md.
const meta11 = "font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px]";

export function BlogHero() {
  return (
    <section className="relative overflow-hidden pt-4 pb-8">
      <div aria-hidden className="pointer-events-none absolute -top-32 -left-20 size-96 rounded-full bg-pill/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-20 left-[800px] size-[480px] rounded-full bg-pill-strong/20 blur-3xl" />
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-6 px-5 md:px-12">
        <div className="grid items-end gap-8 xl:grid-cols-12">
          <div className="flex flex-col gap-3 xl:col-span-8">
            <div className="flex flex-col gap-4">
              <h1 className="font-heading text-4xl leading-tight font-bold tracking-[-1.3px] text-foreground md:text-[52px] md:leading-[60px]">Legal Insights &amp; Precedents</h1>
              <p lang="ur" dir="rtl" className="self-start font-serif text-[22px] leading-[30px] font-bold tracking-[-0.2px] text-muted-foreground">قانونی مضامین اور عدالتی نظائر</p>
            </div>
            <p className="max-w-[672px] font-heading text-[17px] leading-[26px] text-body">
              Authoritative breakdowns of statutory developments, Supreme Court judgments, FBR circulars, and SECP frameworks rendered clear and actionable by practicing Pakistani barristers.
            </p>
          </div>
          <dl className="flex items-center justify-between gap-2 rounded-xl bg-surface-low p-3 shadow-xs sm:justify-end sm:gap-6 sm:p-4 xl:col-span-4">
            {[
              { v: "850+", l: "Cited\nPrecedents", c: "text-primary" },
              { v: "120+", l: "Advocate\nAuthors", c: "text-foreground" },
              { v: "100%", l: "Bar-\nVerified", c: "text-green-alt" },
            ].map((s, i) => (
              <div key={s.v} className="flex items-center gap-2 sm:gap-6">
                {i > 0 && <span aria-hidden className="h-10 w-[0.7px] bg-outline-soft/40" />}
                <div className="flex flex-col-reverse">
                  <dt className="font-heading text-[11px] leading-[14px] font-bold tracking-[0.6px] whitespace-pre-line text-muted-foreground uppercase">{s.l}</dt>
                  <dd className={cn("font-heading text-[28px] leading-9 font-bold tracking-[-0.4px]", s.c)}>{s.v}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <article className="overflow-hidden rounded-2xl bg-card pt-4 shadow-md">
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-between bg-card p-6 md:p-10 lg:col-span-5">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="shrink-0 rounded bg-pill/60 py-1 pr-[36.5px] pl-2.5 font-heading text-xs font-semibold tracking-[0.2px] text-green-deep">SECP Regulations<br />2026</span>
                  <span lang="ur" dir="rtl" className="text-right font-serif text-lg leading-[26px] font-bold tracking-[-0.1px] text-primary">ایس ای سی پی رجسٹریشن اور قانونی تقاضے</span>
                </div>
                <h2 className="font-heading text-[28px] leading-9 font-bold tracking-[-0.9px] text-foreground md:text-[38px] md:leading-[47.5px]">
                  Understanding SECP Compliance in 2026: A Step-by-Step Guide for Pakistani Startups &amp; SMEs
                </h2>
                <p className="line-clamp-3 font-heading text-[15px] leading-6 text-body">
                  The Securities and Exchange Commission of Pakistan has overhauled digital beneficial ownership filings and statutory audit thresholds. Here is how newly incorporated private…
                </p>
                <div className="flex flex-col gap-2 rounded-xl bg-surface-low p-3.5">
                  <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.2px] text-primary"><FigmaIcon id="2282:8350" /> Key Legal Highlights Inside</p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {["Form 29 Digital Submission", "Ultimate Beneficial Owner (UBO)", "Foreign Investment Escrow", "Annual Return Deadlines"].map((h) => (
                      <li key={h} className="flex items-center gap-1.5 font-heading text-[13px] leading-5 text-body"><span className="size-1.5 shrink-0 rounded-full bg-primary" />{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="-mx-6 mt-6 -mb-6 flex flex-wrap items-center justify-between gap-4 rounded-b-2xl bg-surface-high/40 p-6 md:-mx-10 md:-mb-10 md:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-[37px] items-center justify-center rounded-xl bg-jewel font-heading text-lg leading-[26px] font-bold tracking-[-0.1px] text-white shadow-xs">DJ</span>
                  <div>
                    <p className="flex items-center gap-1.5 font-heading text-lg leading-[26px] font-semibold tracking-[-0.1px] text-foreground"><span>Barrister Danial<br />Jahangir</span> <FigmaIcon id="2282:8375" /></p>
                    <p className="font-heading text-xs font-semibold tracking-[0.2px] text-muted-foreground">Advocate High Court • 8 min<br />read</p>
                  </div>
                </div>
                <Link href="/blogs" className="inline-flex items-center gap-2 rounded-xl bg-jewel px-5 py-3 font-heading text-sm font-semibold tracking-[0.1px] text-white shadow-xs">Read Full Analysis <FigmaIcon id="2282:8382" /></Link>
              </div>
            </div>
            <div className="relative order-first min-h-80 lg:col-span-7 lg:min-h-[741.5px]">
              <Image src="/images/blogs/b7652c75.jpg" alt="Advocate reviewing SECP compliance documents" fill sizes="(min-width: 1024px) 691px, 100vw" className="object-cover" />
              <div className="absolute top-6 left-6 flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-white/90 px-3.5 py-1.5 font-heading text-[11px] leading-[14px] font-bold tracking-[0.6px] text-primary uppercase shadow-xs backdrop-blur-md">Editor&apos;s Pick • Corporate Law</span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-scrim/85 px-3 py-1.5 font-heading text-[11px] leading-[14px] tracking-[0.4px] text-white backdrop-blur-md"><FigmaIcon id="2282:8390" /> Trending in IHC &amp; SHC</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

const TOPICS = ["All Insights", "Property & Real Estate", "Family Law & Khula", "Tax & FBR IRIS", "Corporate & Startups", "Court Procedures & Bail", "Workplace Rights"];

function TopicBar() {
  return (
    <div className="bg-page-inner/95 py-4 shadow-[0_1px_6px_0_rgb(0_0_0/0.03)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 md:px-12 lg:flex-row lg:items-center lg:justify-between">
        <FilterTabs
          tabs={TOPICS}
          label="Topics"
          className="-mx-1 flex gap-2 overflow-x-auto px-1 lg:max-w-[880px] md:flex-wrap md:overflow-visible"
          tabClass="shrink-0 rounded-xl px-4 py-2 font-heading text-xs font-semibold tracking-[0.2px] whitespace-nowrap"
          activeClass="bg-jewel text-white shadow-xs"
          inactiveClass="bg-surface-high text-body hover:bg-surface"
        />
        <label className="relative block w-full lg:w-72">
          <span className="absolute top-2.5 left-3"><FigmaIcon id="2282:8731" /></span>
          <FilterSearch aria-label="Search publications" placeholder="Search by law, section or topic..." className="w-full rounded-xl bg-card py-[11px] pr-4 pl-10 font-heading text-[13px] text-foreground shadow-xs placeholder:text-muted-foreground" />
        </label>
      </div>
    </div>
  );
}

const ARTICLES = [
  { cat: "Property Law", topic: "Property & Real Estate", tag: "PLRA Integrated", tagCls: "bg-scrim/80 text-page-inner", photo: "e1b35ff6.jpg", read: "6 min read", date: "March 24, 2026", title: "How to Verify Property Provenance and Land Records in Lahore & Karachi", text: "Navigating the Punjab Land Records Authority (PLRA) versus the Sindh Board of Revenue e-stamping portal.…", init: "AK", avCls: "bg-pill text-green-deep", name: "Adv. Ahsan Khan", role: "LHC Bar Member", arrow: "2282:8438" },
  { cat: "Family Law", topic: "Family Law & Khula", tag: "Urdu Guide Included", tagCls: "bg-green-alt text-white", photo: "2680ed3d.jpg", read: "5 min read", date: "March 20, 2026", title: "Muslim Family Law Ordinance: The Complete Procedure for Talaq & Khula in Pakistan", text: "A comprehensive breakdown of Section 7 & 8 requirements: Union Council reconciliation timelines,…", init: "SM", avCls: "bg-pill-strong text-on-pill", name: "Adv. Sadia Malik", role: "Islamabad Bar Roll", arrow: "2282:8470" },
  { cat: "Tax & FBR", topic: "Tax & FBR IRIS", tag: "ATL 2026/27", tagCls: "bg-surface-high text-foreground", photo: "6a364fde.jpg", read: "7 min read", date: "March 18, 2026", title: "Becoming an Active Filer in Pakistan: Common Tax Pitfalls and FBR IRIS Guide", text: "Avoid punitive 100% withholding surcharges on banking transactions and real estate purchases. What", init: "MS", avCls: "bg-mist text-ink-alt", name: "M. Shiraz (FCA, LL.B)", role: "Senior Tax Counsel", arrow: "2282:8502" },
  { cat: "Civil Law", topic: "Property & Real Estate", tag: "Overseas Pakistanis", tagCls: "bg-pill font-semibold text-green-deep", photo: "8a29f561.jpg", read: "6 min read", date: "March 15, 2026", title: "Power of Attorney (Mukhtar Nama): General vs Special & How to Avoid Misuse", text: "Crucial safeguards for non-resident Pakistanis delegating real estate powers. Embassy verification…", init: "BA", avCls: "bg-jewel text-white", name: "Adv. Bilal Abbasi", role: "Rawalpindi Bar", arrow: "2282:8534" },
  { cat: "Criminal & Commercial", topic: "Court Procedures & Bail", tag: "Critical Precedent", tagCls: "bg-alert-bg font-semibold text-alert", photo: "f38a69b2.jpg", read: "8 min read", date: "March 11, 2026", title: "Cheque Dishonour Under Section 489-F PPC: Legal Remedies & FIR Process", text: "When does a bounced business cheque constitute a non-bailable offense under Pakistani criminal statutes?", init: "ZQ", avCls: "bg-pill text-green-deep", name: "Barrister Zaid Qureshi", role: "Advocate Supreme Court", arrow: "2282:8566" },
  { cat: "Employment Law", topic: "Workplace Rights", tag: "FTO & Ombudsperson", tagCls: "bg-surface-high font-semibold text-foreground", photo: "3f83ed3a.jpg", read: "5 min read", date: "March 08, 2026", title: "Workplace Harassment Laws in Pakistan: Rights of Employees Under the 2010 Act", text: "Statutory standing of the Federal and Provincial Ombudsperson offices. How internal standing inquiry…", init: "FN", avCls: "bg-mint-glow text-on-pill", name: "Adv. Fatima Noor", role: "Sindh High Court Bar", arrow: "2282:8598" },
];

function ArticleGrid() {
  return (
    <div className="flex flex-col gap-8 lg:col-span-8">
      <div className="flex flex-wrap items-center justify-between gap-3 px-2">
        <div className="flex items-center gap-2">
          <h2 className="font-heading text-lg leading-[26px] font-bold tracking-[-0.1px] text-foreground">Legal Publications</h2>
          <FilterCount noun="Article" className={`rounded-full bg-pill px-2 py-0.5 ${meta11} text-green-deep`} />
        </div>
        <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.2px]"><span className="text-muted-foreground">Sort:</span><span className="text-primary">Most Recent Judgments</span></p>
      </div>
      {/* Figma's card grid is 1497 tall: 3 rows of 483 with the 476.3 cards top-aligned. */}
      <ul className="grid gap-6 sm:grid-cols-2 xl:auto-rows-[minmax(483px,auto)] xl:items-start">
        {ARTICLES.map((a) => (
          <FilterItem key={a.title} id={a.title}>
            <li className="flex flex-col overflow-hidden rounded-2xl bg-card shadow-xs">
              <div className="relative h-52">
                <Image src={`/images/blogs/${a.photo}`} alt="" fill sizes="(min-width: 1024px) 377px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                <span className={`absolute top-[13px] left-3 rounded-lg bg-white/90 px-3 py-[4.5px] ${meta11} text-primary shadow-xs backdrop-blur-xs`}>{a.cat}</span>
                <span className={cn(`absolute right-3 bottom-3 rounded px-2.5 py-[4.5px] ${meta11}`, a.tagCls)}>{a.tag}</span>
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                <div className="flex flex-col gap-2.5">
                  <p className={`flex items-center gap-2 ${meta11} text-muted-foreground`}><span>{a.read}</span><span aria-hidden>•</span><span>{a.date}</span></p>
                  <h3 className="font-heading text-lg leading-[26px] font-semibold tracking-[-0.1px] text-foreground">{a.title}</h3>
                  <p className="line-clamp-2 font-heading text-[13px] leading-5 text-body">{a.text}</p>
                </div>
                <div className="flex items-center justify-between gap-3 pt-4">
                  <div className="flex items-center gap-2.5">
                    <span className={cn("flex size-8 items-center justify-center rounded-full font-heading text-xs font-semibold tracking-[0.2px]", a.avCls)}>{a.init}</span>
                    <span>
                      <span className="block font-heading text-xs font-semibold tracking-[0.2px] text-foreground">{a.name}</span>
                      <span className={`block ${meta11} text-muted-foreground`}>{a.role}</span>
                    </span>
                  </div>
                  <Link href="/blogs" aria-label={`Read: ${a.title}`} className="flex rounded-lg px-2 pt-2 pb-[15px] hover:bg-surface-low"><FigmaIcon id={a.arrow} /></Link>
                </div>
              </div>
            </li>
          </FilterItem>
        ))}
      </ul>
      <FilterEmpty className="rounded-2xl bg-card p-6 text-center font-heading text-[13px] leading-5 text-body shadow-xs">No publications match this topic or search yet.</FilterEmpty>
      <Pager
        last={14}
        window={3}
        className="flex flex-wrap items-center justify-between gap-3 px-2 pt-6"
        numberClass="flex size-9 items-center justify-center rounded-xl font-heading text-xs tracking-[0.2px]"
        activeClass="bg-primary font-bold text-primary-foreground"
        inactiveClass="bg-surface font-semibold text-body hover:bg-surface-high"
        stepClass="inline-flex items-center gap-2 rounded-xl bg-surface px-4 py-2 font-heading text-xs font-semibold tracking-[0.2px] text-body hover:bg-surface-high"
        prev={<><FigmaIcon id="2282:8602" /> Previous</>}
        next={<>Next <FigmaIcon id="2282:8618" /></>}
      />
    </div>
  );
}

const CIRCULARS = [
  { court: "Supreme Court of Pakistan", cls: "text-primary", when: "2 hours ago", text: "SCMR Vol 3: New Full Bench ruling on arbitration…" },
  { court: "Lahore High Court", cls: "text-green-alt", when: "Yesterday", text: "Practice Directions for Commercial Division e-…" },
  { court: "Sindh High Court", cls: "text-primary", when: "3 days ago", text: "Roster of sitting benches notified for Karachi,…" },
];

function Sidebar() {
  return (
    <aside className="flex min-w-0 flex-col gap-6 lg:col-span-4">
      <div className="flex flex-col gap-5 rounded-2xl bg-linear-to-br from-white to-surface-low p-7 shadow-xs">
        <span className="flex size-12 items-center justify-center rounded-xl bg-jewel shadow-xs"><FigmaIcon id="2282:8623" /></span>
        <div className="flex flex-col items-start gap-2">
          <span className={`rounded-full bg-pill px-2.5 py-0.5 ${meta11} text-green-deep`}>2-Hour Response SLA</span>
          <h3 className="font-heading text-[22px] leading-[27.5px] font-bold tracking-[-0.2px] text-foreground">Have a Specific Question About These Legal Topics?</h3>
          <p className="font-heading text-[13px] leading-5 text-body">Post an anonymous brief. Verified advocates of Lahore, Sindh, and Islamabad High Courts will review your case facts and propose verified consultations.</p>
        </div>
        <HeldForm className="flex flex-col gap-3">
          <label className="flex items-center gap-2 rounded-xl bg-card p-3">
            <FigmaIcon id="2282:8635" />
            <input name="question" aria-label="Your legal question" placeholder={'e.g., "Need legal notice drafted for delayed possession in DHA Phase 6"'} className="min-w-0 flex-1 bg-transparent font-heading text-[13px] leading-5 text-foreground outline-none placeholder:text-muted-foreground" />
          </label>
          <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-jewel px-4 py-3.5 font-heading text-sm font-semibold tracking-[0.1px] text-white shadow-xs">Post Your Legal Question <FigmaIcon id="2282:8642" /></button>
        </HeldForm>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <p className={`flex items-center gap-1 ${meta11} text-muted-foreground`}><FigmaIcon id="2282:8646" /> 100% Confidential</p>
          <p className={`flex items-center gap-1 ${meta11} text-muted-foreground`}><FigmaIcon id="2282:8650" /> Retainer Escrow Protected</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl bg-card p-6 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-surface-high"><FigmaIcon id="2282:8656" /></span>
          <div>
            <h3 className="font-heading text-lg leading-[26px] font-semibold tracking-[-0.1px] text-foreground">The Wakeel Digest</h3>
            <p className={`${meta11} text-muted-foreground`}>Friday Morning Intelligence</p>
          </div>
        </div>
        <p className="font-heading text-[13px] leading-5 text-body">Stay ahead of newly published Supreme Court judgments, statutory statutory amendments, SROs, and provincial tax circulars delivered weekly.</p>
        <HeldForm className="flex flex-col gap-2.5">
          <input type="email" name="email" aria-label="Email address" placeholder="Enter your advocate or business email..." className="rounded-xl bg-surface px-3.5 py-[13px] font-heading text-[13px] text-foreground placeholder:text-muted-foreground" />
          <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-green-alt px-4 py-2.5 font-heading text-xs font-semibold tracking-[0.2px] text-white">Subscribe to Legal Brief <FigmaIcon id="2282:8672" /></button>
        </HeldForm>
        <p className={`flex gap-1.5 ${meta11} text-muted-foreground`}><FigmaIcon id="2282:8675" />Strict anti-spam policy. One email per Friday. Unsubscribe anytime.</p>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl bg-card p-6 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-sm font-bold tracking-[0.7px] text-foreground uppercase">Court Circulars &amp; Rolls</h3>
          <span className="font-heading text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-primary">Live Feed</span>
        </div>
        <ul className="flex flex-col gap-3">
          {CIRCULARS.map((c) => (
            <li key={c.court} className="flex flex-col gap-1 rounded-xl bg-surface-low p-3">
              <p className="flex items-center justify-between gap-2">
                <span className={cn("font-heading text-[11px] leading-[14px] font-semibold tracking-[0.4px]", c.cls)}>{c.court}</span>
                <span className={`${meta11} text-muted-foreground`}>{c.when}</span>
              </p>
              <p className="truncate font-heading text-[13px] leading-5 text-foreground">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

// Topic → card mapping is ours (Figma shows only the "All Insights" state); "Corporate & Startups" has no grid card yet.
const FILTER_ITEMS = Object.fromEntries(ARTICLES.map((a) => [a.title, { tags: [a.topic], text: [a.title, a.text, a.cat, a.tag, a.name].join(" ") }]));

export function BlogBrowser() {
  return (
    <FilterProvider items={FILTER_ITEMS} all={TOPICS[0]}>
      <TopicBar />
      <BlogBody />
    </FilterProvider>
  );
}

function BlogBody() {
  return (
    <section className="mx-auto grid max-w-[1280px] items-start gap-8 px-5 py-10 md:px-12 lg:grid-cols-12">
      <ArticleGrid />
      <Sidebar />
    </section>
  );
}
