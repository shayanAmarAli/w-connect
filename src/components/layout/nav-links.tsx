"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

// Figma: Home lists HOME_NAV with no active pill; inner pages (2282:7592 / 7491) list INNER_NAV and fill
// the current page's pill with #006837.
export const HOME_NAV = [
  { label: "Find a Wakeel", href: "/find-a-wakeel" },
  { label: "Practice Areas", href: "/practice-areas" },
  { label: "Fixed Services", href: "/services" },
  { label: "Bar Verification", href: "/bar-verification" },
  { label: "For Lawyers", href: "/for-lawyers" },
];
export const INNER_NAV = [
  { label: "Find a Wakeel", href: "/find-a-wakeel" },
  { label: "Our Service", href: "/services" },
  { label: "For Lawyers", href: "/for-lawyers" },
  { label: "How it works", href: "/services#how-it-works" },
  { label: "Blogs", href: "/blogs" },
];

// Re-tapping a hash link whose URL is already current: Next re-navigates and leaves the page where it is, so cancel
// that navigation and scroll to the section ourselves.
function rescrollSameHash(e: React.MouseEvent, href: string) {
  const [path, hash] = href.split("#");
  if (!hash || location.pathname !== path || location.hash !== `#${hash}`) return;
  e.preventDefault();
  document.getElementById(hash)?.scrollIntoView();
}

export function useNav() {
  const path = usePathname();
  return { items: path === "/" ? HOME_NAV : INNER_NAV, active: path };
}

export function NavPills() {
  const { items, active } = useNav();
  return (
    <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-border-soft bg-secondary p-1.5 xl:flex dark:border-white/5 dark:bg-black/40">
      {items.map((item) => {
        const current = active === item.href || active.startsWith(item.href + "/");
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current ? "page" : undefined}
            onClick={(e) => rescrollSameHash(e, item.href)}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-semibold transition-shadow",
              current ? "bg-primary text-primary-foreground shadow-xs" : "text-body-strong hover:shadow-xs",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

// The menu is a native <details> in the persistent header: close it when a link is followed (the header doesn't
// remount between pages of the same shell) and on a tap outside or Escape.
export function MenuLinks() {
  const { items, active } = useNav();
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const menu = ref.current?.closest("details");
    if (!menu) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !menu.contains(e.target as Node)) menu.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <>
      <span ref={ref} hidden />
      {[...items, { label: "Log in", href: "/login" }].map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={active === item.href ? "page" : undefined}
          onClick={(e) => {
            ref.current?.closest("details")?.removeAttribute("open");
            rescrollSameHash(e, item.href);
          }}
          className={cn(
            "rounded-full px-4 py-2 text-xs font-semibold hover:bg-secondary",
            active === item.href ? "bg-primary text-primary-foreground hover:bg-primary" : "text-body-strong",
          )}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}
