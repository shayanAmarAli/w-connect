import Image from "next/image";
import Link from "next/link";
import { ArrowForwardIcon, VerifiedIcon } from "@/components/icons";

// Figma "Section - OUR SERVICES: NUMBERED FIXED-FEE DELIVERABLES" (node 2210:1230): 12 cols / gap 40 (6+6).
const SERVICES = ["Property Title Verification", "SECP Company Registration", "Legal Notice Drafting", "Commercial Tenancy Contract"];

export function FixedFeeServices() {
  return (
    <section className="border-y border-border-soft bg-secondary px-5 py-12 md:px-13 md:py-16 lg:py-20 dark:bg-[#121615]">
      <div className="mx-auto grid max-w-[1176px] items-start gap-10 lg:grid-cols-12">
        <div className="flex flex-col gap-6 pt-px lg:col-span-6">
          <p className="self-start rounded-full border border-primary/20 bg-accent px-4 py-1 font-heading text-xs font-extrabold tracking-wider text-primary uppercase dark:border-transparent dark:bg-primary dark:text-primary-foreground">
            Our Services
          </p>
          <h2 className="font-heading text-[28px] leading-9 font-extrabold tracking-tight text-foreground md:text-4xl md:leading-10">
            Standardized, Fixed-Fee Deliverables
          </h2>
          <p className="text-sm text-body">Clear deliverables with milestone-based escrow. No vague billings or unexpected fees.</p>
          <ol className="flex flex-col gap-3 pt-2">
            {SERVICES.map((service, i) => (
              <li key={service}>
                <Link
                  href="/services"
                  className="flex items-center justify-between gap-4 rounded-full border border-border bg-card p-4 shadow-card transition-colors hover:bg-accent"
                >
                  <span className="flex items-center gap-4">
                    <span className="pl-2 font-heading text-xs font-extrabold text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-heading text-sm font-bold text-foreground">{service}</span>
                  </span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary dark:text-white/80">
                    <ArrowForwardIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-6">
          <div className="relative h-72 overflow-hidden rounded-2xl bg-photo-well">
            <Image
              src="/images/home/tariq-mehmood-bajwa.jpg"
              alt="Verified advocate during a legal consultation"
              fill
              sizes="(min-width: 1024px) 518px, 100vw"
              className="object-cover opacity-90 grayscale dark:opacity-80"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/50 via-black/0 to-black/0 dark:from-card dark:via-card/0" />
            <p className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-white/95 px-3 py-1.5 text-xs font-semibold text-foreground shadow-xs backdrop-blur-md dark:border-white/20 dark:bg-black/70 dark:font-normal">
              <span className="text-primary">
                <VerifiedIcon />
              </span>
              Escrow Protection
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex flex-1 flex-col gap-[7px] rounded-2xl border border-border bg-background p-4">
              <p className="text-xs font-medium text-muted-foreground dark:font-normal dark:text-white/60">Average Turnaround</p>
              <p className="py-1 font-heading text-2xl font-extrabold text-foreground">48 Hours</p>
              <Link href="/services" className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                See deliverables <ArrowForwardIcon size={9.33} />
              </Link>
            </div>
            <Link
              href="/#post-brief"
              className="flex flex-1 flex-col justify-between rounded-2xl bg-primary p-4 shadow-brand transition-colors hover:bg-primary/90"
            >
              <span className="text-xs font-bold tracking-wider text-white/80 uppercase dark:text-primary-foreground/80">Need Custom Counsel?</span>
              <span className="py-1 font-heading text-base leading-5 font-extrabold text-primary-foreground">
                Consult a High Court Advocate
              </span>
              <span className="inline-flex items-center gap-1 pt-2 text-xs font-bold tracking-wider text-accent uppercase dark:text-primary-foreground">
                Submit Brief <ArrowForwardIcon size={10.67} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
