import Image from "next/image";
import Link from "next/link";

// Figma "Section - IN-HOUSE LEGAL DIRECTORATE SHOWCASE" (node 2210:974).
// Photos sit under a white blend layer in Figma, which renders them grayscale; CSS grayscale reproduces it.
// Figma reuses Syeda Amina Kazmi's photo for Aiman Farooq; kept as designed until a real photo is supplied.
const LEADERS = [
  {
    name: "Barrister Danial Jahangir",
    role: "Head of In-House Directorate & Compliance",
    bio: "Barrister-at-Law (Lincoln’s Inn), Advocate High Court. Direct oversight over advocate compliance & constitutional benches.",
    tag: "Directorate Head",
    exp: "18+ Yrs Exp",
    roll: "Roll # SC-9481",
    badge: "WakeelConnect Partner",
    cta: "Consult Directorate",
    photo: "/images/home/danial-jahangir.jpg",
  },
  {
    name: "Syeda Amina Kazmi",
    role: "Senior Corporate & SECP Counsel",
    bio: "Former Regulatory Legal Advisor to SECP. Audits high-stakes cross-border contracts, VC term sheets, and M&A files.",
    tag: "Direct Case Supervision",
    exp: "14+ Yrs Exp",
    roll: "Roll # LHC-5120",
    badge: "Employed Legal Bench",
    cta: "Request Advisory Review",
    photo: "/images/home/syeda-amina-kazmi.jpg",
  },
  {
    name: "Ch. Tariq Mehmood Bajwa",
    role: "Director of Bar Verification & Ethics",
    bio: "Former Member Punjab Bar Council. Oversees direct registry audits, lawyer sanad validation, and disciplinary standards.",
    tag: "Bar Council Auditor",
    exp: "22+ Yrs Exp",
    roll: "Roll # PBC-1804",
    badge: "Head of Verification",
    cta: "Check Verification",
    photo: "/images/home/tariq-mehmood-bajwa.jpg",
  },
  {
    name: "Aiman Farooq",
    role: "Lead ADR & Commercial Mediation",
    bio: "Advocate High Court. Specializes in out-of-court dispute settlements, commercial arbitration, and escrow release adjudications.",
    tag: "Arbitration Lead",
    exp: "11+ Yrs Exp",
    roll: "Roll # SHC-6733",
    badge: "ADR Directorate",
    cta: "Schedule Mediation",
    photo: "/images/home/syeda-amina-kazmi.jpg",
  },
];

function ArrowIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden>
      <path d="M7.60938 5.625H0V4.375H7.60938L4.10938 0.875L5 0L10 5L5 10L4.10938 9.125L7.60938 5.625V5.625" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="12" height="15" viewBox="0 0 12 15" fill="currentColor" aria-hidden>
      <path d="M5.2125 10.1625L9.45 5.925L8.38125 4.85625L5.2125 8.025L3.6375 6.45L2.56875 7.51875L5.2125 10.1625V10.1625M6 15C4.2625 14.5625 2.82812 13.5656 1.69687 12.0094C0.565625 10.4531 0 8.725 0 6.825V2.25L6 0L12 2.25V6.825C12 8.725 11.4344 10.4531 10.3031 12.0094C9.17188 13.5656 7.7375 14.5625 6 15V15M6 13.425C7.3 13.0125 8.375 12.1875 9.225 10.95C10.075 9.7125 10.5 8.3375 10.5 6.825V3.28125L6 1.59375L1.5 3.28125V6.825C1.5 8.3375 1.925 9.7125 2.775 10.95C3.625 12.1875 4.7 13.0125 6 13.425V13.425M6 7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5" />
    </svg>
  );
}

function ShieldPersonIcon() {
  return (
    <svg width="14" height="17" viewBox="0 0 14 17" fill="currentColor" aria-hidden>
      <path d="M6.66667 16.6667C4.73611 16.1806 3.14236 15.0729 1.88542 13.3438C0.628472 11.6146 0 9.69444 0 7.58333V2.5L6.66667 0L13.3333 2.5V7.58333C13.3333 8.76389 13.1319 9.89931 12.7292 10.9896C12.3264 12.0799 11.75 13.0417 11 13.875L8.33333 11.2083C8.08333 11.3611 7.81597 11.4757 7.53125 11.5521C7.24653 11.6285 6.95833 11.6667 6.66667 11.6667C5.75 11.6667 4.96528 11.3403 4.3125 10.6875C3.65972 10.0347 3.33333 9.25 3.33333 8.33333C3.33333 7.41667 3.65972 6.63194 4.3125 5.97917C4.96528 5.32639 5.75 5 6.66667 5C7.58333 5 8.36806 5.32639 9.02083 5.97917C9.67361 6.63194 10 7.41667 10 8.33333C10 8.63889 9.96181 8.93403 9.88542 9.21875C9.80903 9.50347 9.69444 9.77778 9.54167 10.0417L10.7917 11.2917C11.0694 10.7222 11.2847 10.125 11.4375 9.5C11.5903 8.875 11.6667 8.23611 11.6667 7.58333V3.64583L6.66667 1.77083L1.66667 3.64583V7.58333C1.66667 9.26389 2.13889 10.7917 3.08333 12.1667C4.02778 13.5417 5.22222 14.4583 6.66667 14.9167C7.02778 14.8056 7.37153 14.6632 7.69792 14.4896C8.02431 14.316 8.34722 14.1111 8.66667 13.875L9.83333 15.0417C9.375 15.4167 8.87847 15.7431 8.34375 16.0208C7.80903 16.2986 7.25 16.5139 6.66667 16.6667V16.6667M6.66667 10C7.125 10 7.51736 9.83681 7.84375 9.51042C8.17014 9.18403 8.33333 8.79167 8.33333 8.33333C8.33333 7.875 8.17014 7.48264 7.84375 7.15625C7.51736 6.82986 7.125 6.66667 6.66667 6.66667C6.20833 6.66667 5.81597 6.82986 5.48958 7.15625C5.16319 7.48264 5 7.875 5 8.33333C5 8.79167 5.16319 9.18403 5.48958 9.51042C5.81597 9.83681 6.20833 10 6.66667 10V10M6.83333 8.39583V8.39583V8.39583V8.39583V8.39583V8.39583V8.39583V8.39583V8.39583V8.39583V8.39583V8.39583V8.39583V8.39583V8.39583V8.39583V8.39583" />
    </svg>
  );
}

export function Directorate() {
  return (
    <section className="relative overflow-hidden border-b border-border-soft bg-secondary px-5 py-12 md:py-16 lg:py-20 dark:bg-background dark:lg:py-14">
      <div aria-hidden className="pointer-events-none absolute top-[275.8px] -left-20 hidden size-96 rounded-full bg-primary/10 blur-[130px] dark:block" />
      <div className="relative mx-auto flex max-w-[1240px] flex-col gap-10 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-3xl flex-col gap-3">
            <p className="inline-flex items-center gap-2 self-start rounded-full border border-primary/20 bg-accent px-3.5 py-1.5 dark:border-primary/30 text-[11px] leading-4 font-bold tracking-widest text-primary uppercase">
              <span className="size-2 rounded-full bg-primary" aria-hidden />
              Institutional Directorate • Owned &amp; Governed by WakeelConnect
            </p>
            <h2 className="font-heading text-[28px] leading-9 font-extrabold tracking-tight text-foreground md:text-4xl md:leading-10 lg:text-[42px]">
              Direct Oversight by Our Own <span className="text-primary">In-House Legal Directorate</span>
            </h2>
            <p className="text-base text-body">
              Every advocate onboarding, case milestone escrow, and High Court pleading is actively audited by
              WakeelConnect’s permanent in-house bench of seasoned Bar leaders and constitutional advocates.
            </p>
          </div>
          <p className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-2 text-xs font-medium text-body-strong shadow-card dark:border-white/15 dark:font-normal">
            <span className="text-primary">
              <ShieldCheckIcon />
            </span>
            Full Institutional Liability &amp; Escrow Guarantee
          </p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {LEADERS.map((leader) => (
            <li
              key={leader.name}
              className="flex flex-col justify-between rounded-3xl border border-border bg-card p-5 shadow-card dark:border-white/15 dark:shadow-xl"
            >
              <div className="flex flex-col gap-4">
                <div className="relative h-48 overflow-hidden rounded-2xl bg-photo-well">
                  <Image
                    src={leader.photo}
                    alt={leader.name}
                    fill
                    sizes="(min-width: 1024px) 237px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover grayscale"
                  />
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-black/0 dark:from-black/80" />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-white/90 px-2.5 py-1 dark:border-primary/40 dark:bg-black/70 text-[10px] leading-[15px] font-bold tracking-wider text-primary uppercase shadow-xs backdrop-blur-md">
                    <span className="size-1.5 rounded-full bg-primary" aria-hidden />
                    {leader.tag}
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-full bg-primary px-2 py-0.5 text-[10px] leading-[15px] font-bold text-primary-foreground shadow-xs">
                    {leader.exp}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div>
                    <h3 className="font-heading text-base font-bold text-foreground">{leader.name}</h3>
                    <p className="text-xs font-semibold text-primary">{leader.role}</p>
                  </div>
                  <p className="text-xs leading-relaxed text-body dark:text-white/60">{leader.bio}</p>
                  <div className="flex items-center justify-between gap-4 border-t border-border-subtle pt-2 dark:pt-1">
                    <span className="font-mono text-[11px] leading-[16.5px] text-muted-foreground">{leader.roll}</span>
                    <span className="text-[11px] leading-[16.5px] font-bold text-primary dark:font-medium">{leader.badge}</span>
                  </div>
                </div>
              </div>
              <Link
                href="/find-a-wakeel"
                className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-2.5 text-xs font-bold text-foreground transition-colors hover:bg-accent"
              >
                {leader.cta} <ArrowIcon />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-start gap-4 rounded-3xl border border-border bg-card p-5 shadow-card md:flex-row md:items-center md:justify-between dark:border-primary/30 dark:bg-linear-to-r dark:from-band-mid dark:via-card dark:to-band">
          <div className="flex min-w-0 flex-1 items-center gap-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-accent text-primary dark:border-primary/40 dark:bg-primary/20">
              <ShieldPersonIcon />
            </span>
            <p className="pr-[13px] text-xs leading-relaxed text-body-strong">
              <strong className="font-bold text-foreground">Institutional Backing Guarantee:</strong> Unlike open
              unmoderated boards, WakeelConnect’s internal legal chamber directly oversees fee escrows, quality of
              written court filings, and dispute mediation.
            </p>
          </div>
          <Link
            href="/governance-charter"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-xs transition-colors hover:bg-primary/90 dark:shadow-brand"
          >
            Read Governance Charter <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
