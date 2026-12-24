import type { Metadata } from "next";
import { BlogBrowser, BlogHero } from "@/components/blogs/sections";

export const metadata: Metadata = { title: "Legal Insights & Precedents" };

// Figma "Blogs" (node 2282:8285): Main padding-top 149 = 125px header band + 24px; 64px gap before the footer.
export default function BlogsPage() {
  return (
    <main data-look="inner" className="bg-background pt-6 pb-16">
      <BlogHero />
      <BlogBrowser />
    </main>
  );
}
