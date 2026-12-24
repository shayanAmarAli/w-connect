import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

// Shell A, inner variant: Find a wakeel and Our Service. Page frame fill #F2FCF2; the header and footer
// keep the home colours, only the page content takes the inner look (data-look="inner" on <main>).
export default function ShellAInnerLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="bg-page-inner">
      <AnnouncementBar />
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
