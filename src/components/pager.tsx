"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Page switcher for the paginated lists. Only page 1's data exists (no backend), so changing page updates the
// controls and the "Showing" range and scrolls back to the list top; the cards stay the same until a data source exists.
export function Pager({
  last,
  window: shown,
  perPage,
  total,
  className,
  numberClass,
  activeClass,
  inactiveClass,
  stepClass,
  prev,
  next,
  summaryClass,
  showLast = true,
}: {
  last: number;
  window: number;
  perPage?: number;
  total?: number;
  className?: string;
  numberClass: string;
  activeClass: string;
  inactiveClass: string;
  stepClass: string;
  prev?: React.ReactNode;
  next: React.ReactNode;
  summaryClass?: string;
  showLast?: boolean;
}) {
  const [page, setPage] = useState(1);
  const ref = useRef<HTMLElement>(null);
  const go = (p: number) => {
    setPage(p);
    const list = ref.current?.parentElement;
    if (list && list.getBoundingClientRect().top < 0) list.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  // Figma's pattern: a window of `shown` pages around the current one, then "…" and the last page (Blogs) or nothing (directory).
  const start = Math.min(Math.max(1, page - shown + 2), Math.max(1, last - shown + 1));
  const nums = Array.from({ length: Math.min(shown, last) }, (_, i) => start + i);
  const tail = showLast && nums[nums.length - 1] < last;

  return (
    <nav ref={ref} aria-label="Pagination" className={className}>
      {perPage && total ? (
        <p className={summaryClass}>
          Showing <b className="font-bold text-foreground">{(page - 1) * perPage + 1} – {Math.min(page * perPage, total)}</b> of{" "}
          <b className="font-bold text-foreground">{total}</b> verified advocates
        </p>
      ) : null}
      {prev && (
        <button type="button" disabled={page === 1} onClick={() => go(page - 1)} className={cn(stepClass, "disabled:cursor-not-allowed disabled:opacity-50")}>
          {prev}
        </button>
      )}
      <div className="flex items-center gap-1.5">
        {nums.map((p) => (
          <button key={p} type="button" aria-current={p === page ? "page" : undefined} aria-label={`Page ${p}`} onClick={() => go(p)} className={cn(numberClass, p === page ? activeClass : inactiveClass)}>
            {p}
          </button>
        ))}
        {tail && (
          <>
            {nums[nums.length - 1] < last - 1 && <span className="px-1 font-heading text-xs font-semibold text-muted-foreground">…</span>}
            <button type="button" aria-label={`Page ${last}`} onClick={() => go(last)} className={cn(numberClass, inactiveClass)}>
              {last}
            </button>
          </>
        )}
        {!prev && (
          <button type="button" disabled={page === last} onClick={() => go(page + 1)} className={cn(stepClass, "disabled:cursor-not-allowed disabled:opacity-50")}>
            {next}
          </button>
        )}
      </div>
      {prev && (
        <button type="button" disabled={page === last} onClick={() => go(page + 1)} className={cn(stepClass, "disabled:cursor-not-allowed disabled:opacity-50")}>
          {next}
        </button>
      )}
    </nav>
  );
}
