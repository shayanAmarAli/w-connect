import { CheckCircleIcon, LockIcon } from "@/components/icons";
import { BriefForm } from "./brief-form";

// Figma "Section - POST A CONFIDENTIAL PROBLEM INTAKE CARD" (node 2210:1461). Target of the site's #post-brief links.
const PROMISES = [
  "Your phone number and name remain hidden until you accept a quote",
  "Average proposal turnaround within 3 court business hours",
  "No obligation to hire or make payment",
];

export function ConfidentialBrief() {
  return (
    <section id="post-brief" className="relative scroll-mt-6 overflow-hidden bg-card px-5 py-12 md:px-13 md:py-16 lg:py-24 dark:bg-background">
      <div aria-hidden className="pointer-events-none absolute top-[177px] left-[976px] hidden size-96 rounded-full bg-primary/10 blur-[130px] dark:block" />
      <div className="relative mx-auto max-w-[1176px] rounded-[36px] border border-border bg-background p-6 shadow-panel md:p-12 dark:border-white/15 dark:bg-card">
        <div className="grid items-start gap-10 xl:grid-cols-12">
          <div className="flex flex-col gap-5 xl:col-span-6">
            <p className="inline-flex items-center gap-2 self-start rounded-full border border-primary/20 bg-accent px-3.5 py-1.5 text-xs font-bold text-primary dark:border-primary/30">
              <LockIcon width={10} />
              Confidential Client Intake
            </p>
            <h2 className="font-heading text-[28px] leading-9 font-extrabold tracking-tight text-foreground md:text-4xl md:leading-10 lg:text-5xl lg:leading-none">
              Not sure who to hire?
              <br />
              <span className="text-primary">Let verified wakeels propose.</span>
            </h2>
            <p className="text-base text-body">
              Describe your matter securely. Certified advocates enrolled in your city review your request and send
              formal fee proposals. You retain full control over who you consult.
            </p>
            <ul className="flex flex-col gap-2.5 pt-2">
              {PROMISES.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-xs text-body-strong">
                  <span className="shrink-0 text-primary">
                    <CheckCircleIcon />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-card md:p-8 xl:col-span-6 dark:border-white/15 dark:bg-background dark:shadow-xl">
            <h3 className="font-heading text-lg font-bold text-foreground">Post Confidential Case Brief</h3>
            <p className="text-xs text-muted-foreground">Direct delivery to verified Pakistani advocates only</p>
            <BriefForm />
          </div>
        </div>
      </div>
    </section>
  );
}
