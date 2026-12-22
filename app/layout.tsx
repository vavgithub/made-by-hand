import type { Metadata } from "next";
import { Cormorant } from "next/font/google";
import "./globals.css";
import SiteHeaderGate from "@/components/SiteHeaderGate";
import SiteFooter from "@/components/SiteFooter";

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const siteTitle = "Made by Hand — Hand-embroidered cushions & gift bags";
const siteDescription =
  "Made by Hand makes hand-embroidered cotton percale cushions and gift bags. The first collection is two cushion covers and two fabric gift bags.";

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s — Made by Hand",
  },
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cormorant.className} h-full`}
    >
      <body className="flex min-h-full flex-col bg-white text-black">
        <SiteHeaderGate />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
