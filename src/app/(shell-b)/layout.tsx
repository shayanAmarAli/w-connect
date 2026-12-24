import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

// Shell B: For Lawyers, Blogs. Figma "Header" (2282:8863): announcement + navbar in a 125px #F2FCF2/90 band with
// background blur 48 (→ backdrop-blur-xl) and shadow 0 1 8 #000/4%, drawn over the page, so it's sticky here.
// Footer (2282:8732): the institutional footer inside a #ECF6ED band, padding 64/0/48/0.
export default function ShellBLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="bg-page-inner">
      <div className="sticky top-0 z-30 bg-page-inner/90 shadow-[0_1px_8px_0_rgb(0_0_0/0.04)] backdrop-blur-xl">
        <AnnouncementBar />
        <SiteHeader />
      </div>
      {children}
      <div className="bg-surface-low pt-16 pb-12">
        <SiteFooter />
      </div>
    </div>
  );
}
