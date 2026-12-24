import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

// Shell A, home variant (header overlaps the hero by 18px).
export default function ShellALayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader overlap />
      {children}
      <SiteFooter />
    </>
  );
}
