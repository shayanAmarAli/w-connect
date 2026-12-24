import Link from "next/link";
import { FigmaIcon } from "@/components/figma-icon";
import { FormSelect } from "@/components/form-select";
import { DismissibleChip } from "./dismissible-chip";
import { SelectChevronIcon } from "@/components/icons";
import { FIND_CITIES } from "@/content/form-options";

// Figma "Find a wakeel" (2282:2621) → "Top Ambient Glow Gradient" (2282:2656).
const TRENDING = ["Corporate & SECP", "Arbitration & ADR", "Property & Land Disputes", "Tax & FBR Appeals", "Civil Litigation", "Family & Khula", "Banking & Finance"];

export function FindHero() {
  return (
    <section className="relative overflow-hidden bg-surface-low/60 pb-10">
      <div aria-hidden className="pointer-events-none absolute -top-32 -left-20 size-96 rounded-full bg-primary/5 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-10 left-[800px] size-[480px] rounded-full bg-green-alt/5 blur-3xl" />
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-4 px-5 pt-6 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 font-heading text-xs font-semibold tracking-[0.2px] text-body">
            <Link href="/">Home</Link>
            <FigmaIcon id="2282:2665" />
            <span>Find a Wakeel</span>
            <FigmaIcon id="2282:2669" />
            <span className="text-foreground">Corporate &amp; Commercial Law</span>
          </nav>
          <p className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 shadow-xs">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-primary opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            <span className="font-heading text-[11px] leading-[14px] font-bold tracking-[0.6px] text-primary uppercase">
              Verified Bar Directory • Pakistan
            </span>
          </p>
        </div>

        <div className="flex max-w-3xl flex-col gap-1">
          <h1 className="font-heading text-[28px] leading-9 font-bold tracking-[-0.9px] text-foreground md:text-[38px] md:leading-[46px]">
            Find the Right Lawyer for Your Legal Matter
          </h1>
          <p className="font-heading text-[17px] leading-[27.6px] text-body">
            Connect with qualified High Court &amp; Supreme Court advocates verified against official provincial Bar
            Council rolls. Secure consultations, transparent fee structures, and milestone escrow protection.
          </p>
        </div>

        <form action="/find-a-wakeel" className="grid grid-cols-1 items-center gap-2 rounded-2xl bg-card px-4 pt-6 pb-4 shadow-md lg:grid-cols-12">
          <label htmlFor="find-q" className="flex items-center gap-2 rounded-xl bg-surface-low px-4 py-2.5 lg:col-span-6">
            <FigmaIcon id="2282:2688" />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-heading text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-body">Practice Area or Legal Dispute</span>
              <span className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <DismissibleChip
                  label="Corporate & Commercial Law"
                  name="area"
                  className="inline-flex items-center gap-1.5 rounded-md bg-surface px-2 py-0.5 font-heading text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-primary"
                  xClassName="text-muted-foreground"
                />
                <input
                  id="find-q"
                  name="q"
                  placeholder="or search terms (e.g. FBR, SECP, Land Title)"
                  className="min-w-0 flex-1 bg-transparent pt-px pb-0.5 font-heading text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
                />
              </span>
            </span>
          </label>
          <label className="flex items-center gap-2 rounded-xl bg-surface-low px-4 py-2.5 lg:col-span-4">
            <FigmaIcon id="2282:2703" />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-heading text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-body">City / Bench Seat</span>
              <FormSelect
                name="city"
                options={FIND_CITIES}
                className="bg-transparent py-0.5 pr-1 pl-1 font-heading text-[15px] leading-[21px] text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                popupClassName="font-heading"
                icon={<span className="flex text-muted-foreground"><SelectChevronIcon /></span>}
              />
            </span>
          </label>
          <button type="submit" className="flex h-12 items-center justify-center gap-1 rounded-xl bg-primary font-heading text-sm font-semibold tracking-[0.1px] text-primary-foreground shadow-xs hover:bg-primary/90 lg:col-span-2">
            <FigmaIcon id="2282:2712" /> Search Bar
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-1">
          <span className="pr-1 font-heading text-[11px] leading-[14px] font-semibold tracking-[0.6px] text-body uppercase">Trending:</span>
          {TRENDING.map((t) => (
            <Link key={t} href={`/find-a-wakeel?q=${encodeURIComponent(t)}`} className="rounded-lg bg-card px-3 py-1 font-heading text-xs font-semibold tracking-[0.2px] text-foreground shadow-xs hover:bg-surface">
              {t}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
