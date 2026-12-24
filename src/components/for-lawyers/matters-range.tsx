"use client";

import { useState } from "react";

// Step 3 of the earnings calculator: a real range input (Figma draws only the #DBE5DC track at 4 matters).
export function MattersRange({ scaleClass }: { scaleClass: string }) {
  const [n, setN] = useState(4);
  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center justify-between gap-2">
        <label htmlFor="matters" className="font-heading text-sm font-semibold tracking-[0.1px] text-foreground">3. Target Retainer Matters / Month</label>
        <output htmlFor="matters" className="font-heading text-lg leading-[26px] font-bold tracking-[-0.1px] text-primary">
          {n} {n === 1 ? "Matter" : "Matters"}
        </output>
      </p>
      <input id="matters" name="matters" type="range" min={1} max={12} value={n} onChange={(e) => setN(Number(e.target.value))} className="-my-2 h-6 w-full cursor-pointer accent-jewel" />
      <p aria-hidden className={scaleClass}>
        <span>1 Matter (Part-time)</span>
        <span>6 Matters (Chamber Core)</span>
        <span>12 Matters (Full Firm)</span>
      </p>
    </div>
  );
}
