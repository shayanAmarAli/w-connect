import { BadgeIcon, RateReviewIcon, VerifiedUserIcon } from "@/components/icons";
import { Eyebrow } from "./eyebrow";

// Figma "Section - BAR COUNCIL VERIFICATION STANDARD PILLAR" (node 2210:1422).
const PILLARS = [
  {
    icon: <VerifiedUserIcon />,
    title: "Bar Council Roll Checks",
    text: "Every practitioner's enrollment number is audited directly against Punjab, Sindh, Islamabad, and KPK provincial Bar registers.",
  },
  {
    icon: <BadgeIcon />,
    title: "CNIC & Sanad Verification",
    text: "Government CNIC credentials, Bar association identity cards, and LLB educational credentials undergo thorough verification.",
  },
  {
    icon: <RateReviewIcon />,
    title: "Genuine Client Reviews",
    text: "Reviews can only be posted after confirmed, completed consultations or documented court proceedings on platform.",
  },
];

export function VerificationStandard() {
  return (
    <section className="border-t border-border-soft bg-secondary px-5 py-12 md:py-16 dark:bg-[#121615]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 md:px-8">
        <div className="flex max-w-[576px] flex-col gap-2">
          <Eyebrow>3-Tier Authentication</Eyebrow>
          <h2 className="font-heading text-[28px] leading-9 font-extrabold tracking-tight text-foreground md:text-4xl md:leading-10">
            How Every Wakeel is Verified
          </h2>
          <p className="text-sm text-body dark:text-white/60">Strict institutional onboarding ensures authentic legal representation across Pakistan.</p>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {PILLARS.map((p) => (
            <li key={p.title} className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-card">
              <span className="flex size-12 items-center justify-center rounded-2xl border border-primary/20 bg-accent text-primary dark:border-primary/30">
                {p.icon}
              </span>
              <h3 className="font-heading text-lg font-bold text-foreground">{p.title}</h3>
              <p className="text-xs leading-relaxed text-body dark:text-white/60">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
