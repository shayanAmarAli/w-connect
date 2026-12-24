import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteFooterDark } from "@/components/layout/site-footer-dark";
import { SiteHeader } from "@/components/layout/site-header";

// Shell A, home variant (header overlaps the hero). [data-home] scopes the dark theme to Home: light is Figma 2210:827,
// dark is Figma 2210:3, whose footer is a different design, so each theme renders its own footer.
export default function ShellALayout({ children }: LayoutProps<"/">) {
  return (
    <div data-home className="bg-background text-foreground">
      <AnnouncementBar />
      <SiteHeader overlap />
      {children}
      <div className="dark:hidden">
        <SiteFooter />
      </div>
      <div className="hidden dark:block">
        <SiteFooterDark />
      </div>
    </div>
  );
}
