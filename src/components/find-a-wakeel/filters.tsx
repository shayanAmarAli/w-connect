import { FigmaIcon } from "@/components/figma-icon";

// Figma "Aside - LEFT SIDEBAR: FILTERS" (2282:2734). Every control is a native input inside one <form>, so they toggle
// and "Reset All" (type=reset) restores the Figma defaults without client state. Filtering results needs a backend.
const AREAS = [
  { label: "Civil Litigation & Land", n: 68 },
  { label: "Banking & Financial Writs", n: 29 },
  { label: "Constitutional & High Court Writs", n: 34 },
  { label: "Criminal Defense & Bail", n: 48 },
  { label: "IP & Trademarks (IPO Pakistan)", n: 19 },
];
const COURTS = [
  { label: "Supreme Court Advocates (10+ Yrs)", n: 16 },
  { label: "High Court Advocates (5+ Yrs)", n: 38, on: true },
  { label: "District & Sessions Courts", n: 24 },
];
const FEES = ["Under PKR 3,000", "PKR 3,000 — PKR 6,000", "PKR 6,000 — PKR 12,000", "PKR 12,000+ (Senior Advocates)"];
const LANGS = [{ l: "Urdu", on: true }, { l: "English", on: true }, { l: "Punjabi" }, { l: "Sindhi" }, { l: "Pashto" }];

const groupTitle = "font-heading text-xs font-bold tracking-[0.6px] text-foreground uppercase";

export function Filters() {
  return (
    <aside className="flex flex-col gap-4 lg:col-span-4">
      <form aria-label="Filters" className="flex flex-col gap-4 rounded-2xl bg-card p-4 shadow-xs">
        <div className="flex items-center justify-between border-b border-surface pb-2">
          <div className="flex items-center gap-1">
            <FigmaIcon id="2282:2739" />
            <h2 className="font-heading text-lg leading-[26px] font-bold tracking-[-0.1px] text-foreground">Filters</h2>
            <span className="rounded-full bg-pill px-2 py-0.5 font-heading text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-green-deep">4 Active</span>
          </div>
          <button type="reset" className="-my-1.5 py-1.5 font-heading text-[11px] leading-[14px] font-medium tracking-[0.4px] text-primary underline">Reset All</button>
        </div>

        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-surface-low p-2">
          <span className="flex flex-col">
            <span className="font-heading text-xs font-bold tracking-[0.2px] text-foreground">Bar Sanad Only</span>
            <span className="font-heading text-[13px] leading-5 text-body">Exclude advocates pending roll sync</span>
          </span>
          <input type="checkbox" role="switch" defaultChecked className="peer sr-only" />
          <span aria-hidden className="relative h-6 w-11 shrink-0 rounded-full bg-outline-soft transition-colors peer-checked:bg-primary peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50 after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5" />
        </label>

        <fieldset className="flex flex-col gap-1">
          <legend className={groupTitle}>Practice Areas</legend>
          <div className="flex flex-col gap-1 pt-1">
            {[{ label: "Corporate & Commercial", n: 42, on: true }, ...AREAS].map((a) => (
              <label key={a.label} className="flex h-9 cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 hover:bg-surface-low has-checked:bg-surface has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
                <input type="radio" name="area" value={a.label} defaultChecked={"on" in a} className="peer sr-only" />
                <span className="flex items-center gap-2 font-heading text-[15px] leading-6 text-foreground peer-checked:font-medium peer-checked:text-primary">
                  <FigmaIcon id={"on" in a ? "2282:2763" : "2282:2771"} /> {a.label}
                </span>
                <span className="font-heading text-[11px] leading-[14px] font-bold tracking-[0.4px] text-muted-foreground">{a.n}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-1 border-t border-surface pt-1">
          <legend className={`${groupTitle} pt-1`}>Court Level &amp; Seniority</legend>
          <div className="flex flex-col gap-1.5 pt-1">
            {COURTS.map((c) => (
              <label key={c.label} className="flex cursor-pointer items-center justify-between p-1">
                <span className="flex items-center gap-2 font-heading text-[13px] leading-5 text-foreground has-checked:font-semibold">
                  <input type="checkbox" name="court" value={c.label} defaultChecked={c.on} className="size-4 accent-primary" />
                  {c.label}
                </span>
                <span className={c.on ? "font-heading text-[13px] leading-5 font-bold text-primary" : "font-heading text-[13px] leading-5 text-muted-foreground"}>{c.n}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-1 border-t border-surface pt-1">
          <legend className={`${groupTitle} pt-1`}>Consultation Format</legend>
          <div className="flex gap-1 pt-1">
            {[{ l: "Video / Phone", icon: "2282:2841", on: true }, { l: "In-Chamber", icon: "2282:2846" }].map((x) => (
              <label key={x.l} className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-surface py-2 font-heading text-xs font-semibold tracking-[0.2px] text-foreground has-checked:bg-primary has-checked:text-primary-foreground has-checked:shadow-xs has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
                <input type="radio" name="format" value={x.l} defaultChecked={x.on} className="sr-only" />
                <FigmaIcon id={x.icon} /> {x.l}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-1 border-t border-surface pt-1">
          <div className="flex items-center justify-between pt-1">
            <legend className={groupTitle}>Fee Range (PKR)</legend>
            <span className="font-heading text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-primary">Per Consultation</span>
          </div>
          <div className="flex flex-col gap-1.5 pt-1">
            {FEES.map((f, i) => (
              <label key={f} className="flex cursor-pointer items-center gap-2 py-0.5 font-heading text-[13px] leading-5 text-foreground has-checked:font-semibold has-checked:text-primary">
                <input type="radio" name="fee" value={f} defaultChecked={i === 2} className="size-[13px] accent-primary" />
                {f}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-1 border-t border-surface pt-1">
          <legend className={`${groupTitle} pt-1`}>Spoken Languages</legend>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {LANGS.map((x) => (
              <label key={x.l} className="group inline-flex cursor-pointer items-center gap-1 rounded-lg bg-surface-low px-2.5 py-1 font-heading text-xs font-semibold tracking-[0.2px] text-body has-checked:bg-surface has-checked:pt-[3.5px] has-checked:pb-[4.5px] has-checked:text-primary has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
                <input type="checkbox" name="lang" value={x.l} defaultChecked={x.on} className="sr-only" />
                {x.l}
                <span className="hidden group-has-checked:inline-flex"><FigmaIcon id="2282:2882" /></span>
              </label>
            ))}
          </div>
        </fieldset>
      </form>

      <div className="flex gap-2 rounded-2xl bg-card p-4 shadow-xs">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface">
          <FigmaIcon id="2282:2896" />
        </span>
        <div className="max-w-[196.5px]">
          <h3 className="font-heading text-sm font-bold tracking-[0.1px] text-foreground">WakeelSafe Retainer Escrow</h3>
          <p className="pt-[3px] font-heading text-[13px] leading-[19.5px] text-body">
            Consultation and retainer fees are never released until your scheduled session or milestone brief is acknowledged.
          </p>
        </div>
      </div>
    </aside>
  );
}
