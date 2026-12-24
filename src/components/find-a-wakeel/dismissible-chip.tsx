"use client";

import { useState } from "react";

// A filter chip whose × removes it. With `name`, it also submits its value with the surrounding form while shown.
export function DismissibleChip({ label, name, className, xClassName }: { label: string; name?: string; className: string; xClassName?: string }) {
  const [shown, setShown] = useState(true);
  if (!shown) return null;
  return (
    <span className={className}>
      {name && <input type="hidden" name={name} value={label} />}
      {label}
      <button type="button" aria-label={`Remove ${label}`} onClick={() => setShown(false)} className={`-m-2 inline-flex size-6 items-center justify-center rounded leading-none hover:text-foreground ${xClassName ?? ""}`}>
        ×
      </button>
    </span>
  );
}
