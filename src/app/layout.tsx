import type { Metadata } from "next";
import "./globals.css";
import { Inter, Manrope } from "next/font/google";
import { cn } from "@/lib/utils";

// Figma: Inter for body/UI text, Manrope for headings, buttons and labels.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: {
    default: "Wakeel Connect — Legal Help, Closer to You",
    template: "%s | Wakeel Connect",
  },
  description:
    "Pakistan's marketplace for Bar Council-verified lawyers. Find, book and work with a verified wakeel — no touts, no middlemen.",
};

// Runs before first paint so Home never flashes the wrong theme: the visitor's saved choice, else the device setting.
// Only Home has a dark design; the attribute does nothing on other pages (see the dark variant in globals.css).
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable, manrope.variable)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
