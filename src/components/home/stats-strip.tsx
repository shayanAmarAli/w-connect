import { cn } from "@/lib/utils";

// Figma "Section - PROMINENT STATS STRIP" (node 2210:838): four 270px columns, gap 32, left dividers on 2–4.
const STATS = [
  { value: "1,200+", label: "Verified Advocates", note: "Checked via Bar Councils" },
  { value: "15+", label: "Practice Areas", note: "Civil, Criminal, Corporate & Tax" },
  { value: "8", label: "Major Cities", note: "Karachi, Lahore, ICT & Benches" },
  { value: "100%", label: "Escrow Protected", note: "Zero unrecorded cash" },
];

export function StatsStrip() {
  return (
    <section className="border-y border-border-soft bg-card px-5 py-12 md:px-13 dark:bg-[#121615]">
      <ul className="mx-auto grid max-w-[1176px] grid-cols-2 gap-8 lg:grid-cols-4">
        {STATS.map((stat, i) => (
          <li key={stat.label} className={cn("flex flex-col items-center gap-1 text-center", i > 0 && "lg:border-l lg:border-border-soft")}>
            <p className="font-heading text-5xl leading-none font-extrabold tracking-tight text-foreground">{stat.value}</p>
            <p className="text-sm font-bold tracking-wider text-primary uppercase dark:font-semibold">{stat.label}</p>
            <p className="text-[11px] leading-[16.5px] text-muted-foreground">{stat.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
