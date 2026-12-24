import Link from "next/link";
import { FormSelect } from "@/components/form-select";
import { CONSOLE_BENCHES, CONSOLE_PRACTICE_AREAS } from "@/content/form-options";

// Figma "Section - JURISDICTION SEARCH & FILTER CONSOLE" (node 2210:1131). 12-column grid, gap 16:
// practice area 5 cols, city 4 cols, button 3 cols. Each dropdown in Figma shows only its selected value,
// so each select has just that option until the full lists are provided.
const TRENDING = [
  "Property Registry Karachi",
  "Khula & Custody Lahore",
  "SECP Private Limited Setup",
  "High Court Bail Islamabad",
];

function ScaleIcon() {
  return (
    <svg width="14" height="13" viewBox="0 0 14 13" fill="currentColor" aria-hidden>
      <path d="M0 12.6667V11.3333H6V3.88333C5.71111 3.78333 5.46111 3.62778 5.25 3.41667C5.03889 3.20556 4.88333 2.95556 4.78333 2.66667H2.66667L4.66667 7.33333C4.66667 7.88889 4.43889 8.36111 3.98333 8.75C3.52778 9.13889 2.97778 9.33333 2.33333 9.33333C1.68889 9.33333 1.13889 9.13889 0.683333 8.75C0.227778 8.36111 0 7.88889 0 7.33333L2 2.66667H0.666667V1.33333H4.78333C4.91667 0.944444 5.15556 0.625 5.5 0.375C5.84444 0.125 6.23333 0 6.66667 0C7.1 0 7.48889 0.125 7.83333 0.375C8.17778 0.625 8.41667 0.944444 8.55 1.33333H12.6667V2.66667H11.3333L13.3333 7.33333C13.3333 7.88889 13.1056 8.36111 12.65 8.75C12.1944 9.13889 11.6444 9.33333 11 9.33333C10.3556 9.33333 9.80556 9.13889 9.35 8.75C8.89444 8.36111 8.66667 7.88889 8.66667 7.33333L10.6667 2.66667H8.55C8.45 2.95556 8.29444 3.20556 8.08333 3.41667C7.87222 3.62778 7.62222 3.78333 7.33333 3.88333V11.3333H13.3333V12.6667H0V12.6667M9.75 7.33333H12.25L11 4.43333L9.75 7.33333V7.33333M1.08333 7.33333H3.58333L2.33333 4.43333L1.08333 7.33333V7.33333M6.66667 2.66667C6.85556 2.66667 7.01389 2.60278 7.14167 2.475C7.26944 2.34722 7.33333 2.18889 7.33333 2C7.33333 1.81111 7.26944 1.65278 7.14167 1.525C7.01389 1.39722 6.85556 1.33333 6.66667 1.33333C6.47778 1.33333 6.31944 1.39722 6.19167 1.525C6.06389 1.65278 6 1.81111 6 2C6 2.18889 6.06389 2.34722 6.19167 2.475C6.31944 2.60278 6.47778 2.66667 6.66667 2.66667V2.66667" />
    </svg>
  );
}

function CityIcon() {
  return (
    <svg width="12" height="13" viewBox="0 0 12 13" fill="currentColor" aria-hidden>
      <path d="M0 12.6667V3.33333H4V2L6 0L8 2V6H12V12.6667H0V12.6667M1.33333 11.3333H2.66667V10H1.33333V11.3333V11.3333M1.33333 8.66667H2.66667V7.33333H1.33333V8.66667V8.66667M1.33333 6H2.66667V4.66667H1.33333V6V6M5.33333 11.3333H6.66667V10H5.33333V11.3333V11.3333M5.33333 8.66667H6.66667V7.33333H5.33333V8.66667V8.66667M5.33333 6H6.66667V4.66667H5.33333V6V6M5.33333 3.33333H6.66667V2H5.33333V3.33333V3.33333M9.33333 11.3333H10.6667V10H9.33333V11.3333V11.3333M9.33333 8.66667H10.6667V7.33333H9.33333V8.66667V8.66667" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="10" height="7" viewBox="0 0 10 7" fill="currentColor" aria-hidden>
      <path d="M5 6.16667L0 1.16667L1.16667 0L5 3.83333L8.83333 0L10 1.16667L5 6.16667V6.16667" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="currentColor" aria-hidden>
      <path d="M13.8333 15L8.58333 9.75C8.16667 10.0833 7.6875 10.3472 7.14583 10.5417C6.60417 10.7361 6.02778 10.8333 5.41667 10.8333C3.90278 10.8333 2.62153 10.309 1.57292 9.26042C0.524305 8.21181 0 6.93056 0 5.41667C0 3.90278 0.524305 2.62153 1.57292 1.57292C2.62153 0.524305 3.90278 0 5.41667 0C6.93056 0 8.21181 0.524305 9.26042 1.57292C10.309 2.62153 10.8333 3.90278 10.8333 5.41667C10.8333 6.02778 10.7361 6.60417 10.5417 7.14583C10.3472 7.6875 10.0833 8.16667 9.75 8.58333L15 13.8333L13.8333 15V15M5.41667 9.16667C6.45833 9.16667 7.34375 8.80208 8.07292 8.07292C8.80208 7.34375 9.16667 6.45833 9.16667 5.41667C9.16667 4.375 8.80208 3.48958 8.07292 2.76042C7.34375 2.03125 6.45833 1.66667 5.41667 1.66667C4.375 1.66667 3.48958 2.03125 2.76042 2.76042C2.03125 3.48958 1.66667 4.375 1.66667 5.41667C1.66667 6.45833 2.03125 7.34375 2.76042 8.07292C3.48958 8.80208 4.375 9.16667 5.41667 9.16667V9.16667" />
    </svg>
  );
}

function SelectField({ id, label, icon, options, span }: { id: string; label: string; icon: React.ReactNode; options: readonly string[]; span: string }) {
  return (
    <div className={`flex flex-col gap-1.5 ${span}`}>
      <label htmlFor={id} className="flex items-center gap-1.5 text-xs font-semibold text-body dark:text-white/60">
        <span className="text-primary">{icon}</span>
        {label}
      </label>
      <FormSelect
        id={id}
        name={id}
        options={options}
        className="rounded-2xl border border-border bg-card py-3 pr-4 pl-4 text-sm text-foreground shadow-xs focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none dark:border-white/20 dark:bg-background dark:shadow-none"
        icon={<span className="flex text-muted-foreground dark:text-white/60"><ChevronIcon /></span>}
      />
    </div>
  );
}

export function SearchConsole() {
  return (
    <section className="bg-background px-5 py-12 md:px-13">
      <div className="mx-auto flex max-w-[1176px] flex-col gap-5 rounded-3xl border border-border bg-card p-6 shadow-card md:p-8 dark:border-white/15 dark:shadow-[0_20px_60px_0_rgb(0_0_0/0.6)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-heading text-base font-bold text-foreground">
            <span className="size-2.5 rounded-full bg-primary" aria-hidden />
            Find Legal Counsel by Jurisdiction &amp; Matter
          </h2>
          <p className="rounded-full border border-primary/20 bg-accent px-3 py-1 text-xs font-semibold text-primary dark:border-primary/30">
            Real-time provincial Bar query
          </p>
        </div>

        <form action="/find-a-wakeel" className="grid grid-cols-1 gap-4 pt-1 lg:grid-cols-12">
          <SelectField id="practice" label="Select Legal Practice Area" icon={<ScaleIcon />} options={CONSOLE_PRACTICE_AREAS} span="lg:col-span-5" />
          <SelectField id="bench" label="High Court Bench / District" icon={<CityIcon />} options={CONSOLE_BENCHES} span="lg:col-span-4" />
          <div className="flex items-end pt-5 lg:col-span-3">
            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary font-heading text-sm font-bold text-primary-foreground shadow-brand transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <SearchIcon /> Search Advocates
            </button>
          </div>
        </form>

        <div className="flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4">
          <span className="text-xs font-medium text-body-strong dark:text-white/70">Trending searches:</span>
          {TRENDING.map((term) => (
            <Link
              key={term}
              href={`/find-a-wakeel?q=${encodeURIComponent(term)}`}
              className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-body-strong transition-colors hover:bg-accent dark:text-white/90"
            >
              {term}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
