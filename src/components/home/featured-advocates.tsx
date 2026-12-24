import Image from "next/image";
import Link from "next/link";
import { ArrowForwardIcon } from "@/components/icons";
import { Eyebrow } from "./eyebrow";

// Figma "Section - FEATURED ADVOCATES DIRECTORY GRID" (node 2210:1314). Avatar widths and bar-badge right
// padding differ per card in Figma, so they are stored per advocate rather than normalised.
const ADVOCATES = [
  {
    name: "Tariq Mahmood",
    title: "Advocate High Court • 14 yrs exp.",
    bar: "Sindh\nBar",
    practice: "Property & Civil Suits",
    bio: "Specialized in Karachi land title scrutiny, sub-registrar validation, commercial lease disputes, and partition suits.",
    fee: "PKR 4,000 / call",
    photo: "/images/home/danial-jahangir.jpg",
    avatarW: 50.9,
    badgePr: 29.8,
  },
  {
    name: "Zainab Bokhari",
    title: "Advocate Supreme Court • 12 yrs exp.",
    bar: "Punjab\nBar",
    practice: "Corporate, SECP & Tax",
    bio: "LL.M (London). Advises high-growth startups, corporate governance, SECP filings, and FBR tribunal representation in Lahore.",
    fee: "PKR 7,500 / call",
    photo: "/images/home/syeda-amina-kazmi.jpg",
    avatarW: 46,
    badgePr: 22.8,
  },
  {
    name: "Haris Farooq Khan",
    title: "Advocate High Court • 9 yrs exp.",
    bar: "Islamabad\nBar",
    practice: "Family Law & Custody",
    bio: "Handling child custody settlements, khula decrees, inheritance succession partition, and discrete family arbitration.",
    fee: "PKR 3,500 / call",
    photo: "/images/home/tariq-mehmood-bajwa.jpg",
    avatarW: 47.1,
    badgePr: 21,
  },
];

export function FeaturedAdvocates() {
  return (
    <section className="bg-card px-5 py-12 md:py-16 lg:py-24 dark:bg-background">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex max-w-[538.6px] flex-col gap-1">
            <Eyebrow>Bar Council Verified Roster</Eyebrow>
            <h2 className="font-heading text-[28px] leading-9 font-extrabold tracking-tight text-foreground md:text-4xl md:leading-10">
              Featured Verified Wakeels
            </h2>
            <p className="text-sm text-body dark:text-white/60">Active provincial licenses, verified High Court rolls, and upfront consultation fees.</p>
          </div>
          <Link href="/find-a-wakeel" className="inline-flex items-center gap-2 text-xs font-bold text-primary">
            Explore all 1,200+ advocates <ArrowForwardIcon size={10.67} />
          </Link>
        </div>

        <ul className="grid gap-6 xl:grid-cols-3">
          {ADVOCATES.map((a) => (
            <li
              key={a.name}
              className="flex flex-col justify-between rounded-3xl border border-border bg-background p-6 shadow-card dark:bg-card"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="relative block h-14 shrink-0 overflow-hidden rounded-full border border-border bg-avatar-well dark:border-white/15"
                      style={{ width: a.avatarW }}
                    >
                      <Image src={a.photo} alt={a.name} fill sizes="56px" className="object-cover grayscale" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-heading text-base font-bold text-foreground">{a.name}</h3>
                      <p className="text-xs text-muted-foreground dark:text-white/60">{a.title}</p>
                    </div>
                  </div>
                  <span
                    className="shrink-0 rounded-full border border-primary/20 bg-accent py-1 pl-2.5 dark:border-primary/30 text-[10px] leading-[15px] font-bold tracking-wider whitespace-pre-line text-primary uppercase"
                    style={{ paddingRight: a.badgePr }}
                  >
                    {a.bar}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-bold text-primary">{a.practice}</p>
                  <p className="text-xs leading-relaxed text-body dark:text-white/60">{a.bio}</p>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-3 dark:bg-background">
                  <span className="text-xs text-muted-foreground dark:text-white/60">Consultation Fee</span>
                  <span className="font-heading text-xs font-bold text-foreground">{a.fee}</span>
                </div>
              </div>
              <div className="pt-4">
                <div className="flex gap-2 border-t border-border-subtle pt-6">
                  <Link
                    href="/find-a-wakeel"
                    className="flex-1 rounded-full border border-border bg-card px-3 py-2.5 text-center text-xs font-semibold text-foreground shadow-xs transition-colors hover:bg-muted dark:bg-white/5 dark:shadow-none"
                  >
                    View Profile
                  </Link>
                  <Link
                    href="/find-a-wakeel"
                    className="flex-1 rounded-full bg-primary px-3 pt-[9.5px] pb-[12.5px] text-center text-xs font-bold text-primary-foreground shadow-brand transition-colors hover:bg-primary/90"
                  >
                    Book Session
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
