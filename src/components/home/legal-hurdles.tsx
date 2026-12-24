import Image from "next/image";
import { Eyebrow } from "./eyebrow";

// Figma "Section - TURNING LEGAL HURDLES INTO RESOLUTIONS" (node 2210:1189).
// Heading grid 12 cols / gap 32 (6+6); cards grid 12 cols / gap 24 (7+5). Photos: white SATURATION blend = grayscale.
const CARDS = [
  {
    tag: "Civil & Property Litigation",
    title: "Title Verification & Land Registry Defense",
    text: "Thorough Patwari, Sub-Registrar, and DHA/LDA record verification before real estate investments, paired with seasoned court representation for partition decrees.",
    photo: "/images/home/danial-jahangir.jpg",
    alt: "Civil and property dispute counsel at his desk",
    span: "lg:col-span-7",
  },
  {
    tag: "Corporate, SECP & Tax",
    title: "Startup Structuring & FBR Tax Tribunals",
    text: "From private limited incorporation to high-stakes Appellate Tribunal appeals across Islamabad, Lahore, and Karachi.",
    photo: "/images/home/syeda-amina-kazmi.jpg",
    alt: "Corporate and SECP advocate in her office",
    span: "lg:col-span-5",
  },
];

export function LegalHurdles() {
  return (
    <section className="border-t border-border-soft bg-card px-5 py-12 md:py-16 lg:py-20 dark:border-transparent dark:bg-background">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12 md:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-6">
            <Eyebrow>Verified Legal Solutions</Eyebrow>
            <h2 className="font-heading text-[28px] leading-9 font-extrabold tracking-tight text-foreground md:text-4xl md:leading-10 lg:text-5xl lg:leading-none">
              Turning Legal Hurdles Into Clear Outcomes
            </h2>
          </div>
          <p className="pt-2 text-base leading-[26px] text-body lg:col-span-6">
            Pakistan&apos;s judicial landscape can be daunting without direct, authenticated representation. We
            eliminate informal brokers by connecting you directly to verified advocates possessing proven track records
            in high-stakes court litigation and commercial agreements.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {CARDS.map((card) => (
            <article
              key={card.title}
              className={`flex flex-col justify-between rounded-3xl border border-border bg-background p-5 shadow-card dark:bg-card ${card.span}`}
            >
              <div className="pb-5">
                <div className="relative h-80 overflow-hidden rounded-2xl">
                  <Image src={card.photo} alt={card.alt} fill sizes="(min-width: 1024px) 634px, 100vw" className="object-cover grayscale" />
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/70 via-black/0 to-black/0 dark:from-black/80" />
                  <span className="absolute bottom-4 left-4 rounded-xl bg-primary px-4 py-2 dark:rounded-lg font-heading text-xs font-extrabold tracking-wider text-primary-foreground uppercase shadow-md">
                    {card.tag}
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-[6.9px]">
                <h3 className="font-heading text-xl font-bold text-foreground">{card.title}</h3>
                <p className="text-sm leading-relaxed text-body dark:text-white/60">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
