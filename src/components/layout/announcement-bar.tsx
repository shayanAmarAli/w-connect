import Link from "next/link";

// Figma "Top Announcement Notification" (node 2210:828).
export function AnnouncementBar() {
  return (
    <div className="border-b border-border-soft bg-linear-to-r from-band via-band-mid to-band px-4 py-2 dark:border-white/5">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 text-center">
        <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 dark:border-primary/30 dark:bg-primary/15 text-[10px] leading-4 font-bold tracking-wider text-primary uppercase">
          Official
        </span>
        <p className="text-xs font-medium text-body-strong">
          Direct Provincial Bar Council Integration • Verified Advocates in Karachi, Lahore &amp; Islamabad
        </p>
        <Link href="/bar-verification" className="pl-1 text-xs font-semibold text-primary underline">
          Learn more
        </Link>
      </div>
    </div>
  );
}
