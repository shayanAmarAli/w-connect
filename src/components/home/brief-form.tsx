"use client";

import { FormSelect } from "@/components/form-select";
import { SelectChevronIcon, SendIcon } from "@/components/icons";
import { BRIEF_CATEGORIES } from "@/content/form-options";

// Fields from Figma (node 2210:1497). No submission endpoint is defined yet, so submit is held in the browser:
// a brief must not be sent anywhere (or put in the URL) until the backend for it exists.
const field =
  "w-full rounded-xl border border-border bg-background dark:border-white/15 dark:bg-card dark:shadow-none px-3.5 text-xs text-foreground shadow-xs placeholder:text-muted-foreground/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";
const label = "text-xs font-semibold text-body-strong dark:text-white/70";

export function BriefForm() {
  return (
    <form className="flex flex-col gap-3.5" onSubmit={(e) => e.preventDefault()}>
      <div className="flex flex-col gap-1">
        <label htmlFor="brief-category" className={label}>
          Matter Category
        </label>
        <FormSelect
          id="brief-category"
          name="category"
          options={BRIEF_CATEGORIES}
          className={`${field} py-3 pr-[14.4px]`}
          icon={<span className="flex text-chevron"><SelectChevronIcon /></span>}
        />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex flex-1 flex-col gap-1">
          <label htmlFor="brief-city" className={label}>
            City / District
          </label>
          <input id="brief-city" name="city" placeholder="e.g. Lahore or Karachi" className={`${field} pt-3 pb-[13px] leading-[15px]`} />
        </div>
        <div className="flex flex-1 flex-col gap-1">
          <label htmlFor="brief-budget" className={label}>
            Target Budget (PKR)
          </label>
          <input id="brief-budget" name="budget" placeholder="e.g. PKR 15,000 - 40,000" className={`${field} pt-3 pb-[13px] leading-[15px]`} />
        </div>
      </div>
      <div className="flex flex-col gap-1 pb-1.5">
        <label htmlFor="brief-summary" className={label}>
          Summary of Your Situation
        </label>
        <textarea
          id="brief-summary"
          name="summary"
          placeholder="Briefly describe facts, current stage (FIR, notice, suit), and desired outcome..."
          className={`${field} h-[70px] resize-none pt-2.5 pb-[26px] leading-4`}
        />
      </div>
      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-center font-heading md:px-0 text-xs font-bold text-primary-foreground shadow-brand transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        Submit Briefing for Advocate Proposals
        <span className="shrink-0">
          <SendIcon />
        </span>
      </button>
    </form>
  );
}
