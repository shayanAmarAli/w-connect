"use client";

import { createContext, useContext, useState } from "react";
import { cn } from "@/lib/utils";

// Client-side tab + search filtering over a static list. The cards stay server-rendered: each is passed to
// <FilterItem> as children and shown or hidden by id, so icons (server-only) and markup don't move to the client.
type Items = Record<string, { tags: string[]; text: string }>;
type State = { all: string; tab: string; setTab: (t: string) => void; query: string; setQuery: (q: string) => void; visible: string[] };
const Ctx = createContext<State | null>(null);

function useFilter() {
  const s = useContext(Ctx);
  if (!s) throw new Error("Filter components must be inside <FilterProvider>");
  return s;
}

export function FilterProvider({ items, all, children }: { items: Items; all: string; children: React.ReactNode }) {
  const [tab, setTab] = useState(all);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const visible = Object.keys(items).filter((id) => (tab === all || items[id].tags.includes(tab)) && (!q || items[id].text.toLowerCase().includes(q)));
  return <Ctx.Provider value={{ all, tab, setTab, query, setQuery, visible }}>{children}</Ctx.Provider>;
}

export function FilterItem({ id, children }: { id: string; children: React.ReactNode }) {
  return useFilter().visible.includes(id) ? children : null;
}

export function FilterTabs({ tabs, label, className, tabClass, activeClass, inactiveClass }: { tabs: readonly string[]; label: string; className?: string; tabClass: string; activeClass: string; inactiveClass: string }) {
  const { tab, setTab } = useFilter();
  return (
    <div role="tablist" aria-label={label} className={className}>
      {tabs.map((t) => (
        <button key={t} type="button" role="tab" aria-selected={t === tab} onClick={() => setTab(t)} className={cn(tabClass, t === tab ? activeClass : inactiveClass)}>
          {t}
        </button>
      ))}
    </div>
  );
}

export function FilterSearch(props: Omit<React.ComponentProps<"input">, "value" | "onChange" | "type">) {
  const { query, setQuery } = useFilter();
  return <input {...props} type="search" value={query} onChange={(e) => setQuery(e.target.value)} />;
}

export function FilterCount({ noun, className }: { noun: string; className?: string }) {
  const n = useFilter().visible.length;
  return <span className={className}>{`${n} ${noun}${n === 1 ? "" : "s"}`}</span>;
}

export function FilterEmpty({ children, className }: { children: React.ReactNode; className?: string }) {
  return useFilter().visible.length === 0 ? <p className={className}>{children}</p> : null;
}
