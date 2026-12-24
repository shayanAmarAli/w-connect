"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef } from "react";

// Figma "Modal Card" (2282:6528) over a #000/50% scrim (2282:6527), built at its original size: Figma's frame is
// scaled 1.254×, so every value here is the Figma value ÷ 1.254 (780 → 622px wide). Native <dialog> gives
// focus trapping, Escape to close and the backdrop. Figma strokes sit inside the box while CSS borders add outside, so
// paddings next to a 1px border are Figma ÷ 1.254 minus 1 (the card's 1.3 padding is its stroke).
// Figma designs it for Barrister Danial Jahangir only; other advocates fill it from their card, and sections with no
// data for them (about, availability, languages) are left out rather than invented.
export type ModalAdvocate = {
  name: string;
  sub: string;
  photo: string;
  photoPos?: string;
  credential: string;
  experience: string;
  verified: { title: string; detail?: string };
  rating: string;
  matters: string;
  areas: string[];
  bio?: string;
  availability?: { value: string; note: string };
  languages?: { value: string; note: string };
  price: string;
  per: string;
};

const metaLabel = "font-heading text-[11px] leading-[15.2px] font-bold text-m-muted uppercase";
const metaValue = "pt-1 font-heading text-[13px] leading-[17.5px] font-bold text-m-ink";
const metaNote = "font-heading text-xs leading-[16.7px] text-m-muted";

export function AdvocateModal({ advocate: a, trigger, triggerClassName }: { advocate: ModalAdvocate; trigger: React.ReactNode; triggerClassName: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const close = () => ref.current?.close();
  return (
    <>
      <button type="button" className={triggerClassName} onClick={() => ref.current?.showModal()}>
        {trigger}
      </button>
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[min(622px,calc(100vw-32px))] max-w-none overflow-hidden rounded-3xl border border-m-line bg-white shadow-2xl backdrop:bg-black/50"
      >
        <div className="relative h-[210px] bg-m-ink">
          <Image src={a.photo} alt={a.name} fill sizes="622px" className="object-cover opacity-85" style={{ objectPosition: a.photoPos ?? "50% 50%" }} />
          <div aria-hidden className="absolute inset-0 bg-linear-to-b from-black/10 to-m-hero-end/88" />
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/50 font-[Arial] text-[13px] text-white backdrop-blur-[4px]"
          >
            ✕
          </button>
          <div className="absolute inset-x-6 bottom-4 flex flex-col gap-1">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-xl bg-jewel/90 px-2.5 py-1 font-heading text-[11px] font-bold tracking-[0.3px] text-white">{a.credential}</span>
              <span className="rounded-xl bg-white/20 px-2.5 py-1 font-heading text-[11px] font-semibold text-white backdrop-blur-[4px]">{a.experience}</span>
            </div>
            <h2 id={titleId} className="pt-1 font-heading text-[22px] font-extrabold tracking-[-0.3px] text-white">
              {a.name}
            </h2>
            <p className="font-heading text-[13px] text-m-sub">{a.sub}</p>
          </div>
        </div>

        <div className="flex flex-col gap-5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-m-ok-line bg-m-ok-bg px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-6 items-center justify-center rounded-full bg-jewel font-heading text-xs text-white">✓</span>
              <div>
                <p className="font-heading text-[13px] leading-[17.5px] font-bold text-m-ok-ink">{a.verified.title}</p>
                {a.verified.detail && <p className="font-heading text-xs leading-[16.7px] text-m-ok">{a.verified.detail}</p>}
              </div>
            </div>
            <p className="flex items-end gap-1 pb-0.5">
              <span className="font-heading text-sm font-bold text-m-ok-ink">★ {a.rating}</span>
              <span className="font-heading text-xs font-medium text-m-ok-bright">{a.matters}</span>
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-heading text-xs leading-[16.7px] font-bold tracking-[0.5px] text-m-muted uppercase">Specialized Practice &amp; Key Expertise</h3>
            <ul className="flex flex-wrap gap-2">
              {a.areas.map((area) => (
                <li key={area} className="rounded-[10px] bg-m-chip px-3 py-[5px] font-heading text-xs leading-[14px] font-semibold text-m-strong">{area}</li>
              ))}
            </ul>
          </div>

          {a.bio && (
            <div className="flex flex-col gap-[5.4px]">
              <h3 className="font-heading text-xs leading-[16.7px] font-bold tracking-[0.5px] text-m-muted uppercase">About &amp; Court Track Record</h3>
              <p className="font-heading text-[13.5px] leading-[21.6px] text-m-body">{a.bio}</p>
            </div>
          )}

          {(a.availability || a.languages) && (
            <div className="grid gap-3.5 rounded-[14px] border border-m-line bg-m-panel px-[18px] py-[14px] sm:grid-cols-2">
              {a.availability && (
                <div>
                  <p className={metaLabel}>Next Availability</p>
                  <p className={metaValue}>{a.availability.value}</p>
                  <p className={metaNote}>{a.availability.note}</p>
                </div>
              )}
              {a.languages && (
                <div>
                  <p className={metaLabel}>Languages</p>
                  <p className={metaValue}>{a.languages.value}</p>
                  <p className={metaNote}>{a.languages.note}</p>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-m-line pt-[15px]">
            <div className="flex flex-col gap-0.5">
              <p className="flex items-baseline gap-1">
                <span className="font-heading text-xl font-extrabold text-m-ink">{a.price}</span>
                <span className="font-heading text-xs text-m-muted">{a.per}</span>
              </p>
              <p className="font-heading text-[11px] font-semibold text-jewel">🔒 100% Retainer Escrow Protected</p>
            </div>
            <div className="flex gap-2.5">
              <button type="button" onClick={close} className="rounded-xl border border-m-line-strong bg-m-chip px-[18px] py-2.5 font-[Arial] text-[13px] font-bold text-m-strong">
                Close
              </button>
              <Link href="/#post-brief" className="rounded-xl bg-jewel px-[22px] py-[11px] font-[Arial] text-[13px] font-bold text-white shadow-[0_4px_12px_0_rgb(22_131_74/0.25)]">
                Book Consultation →
              </Link>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
