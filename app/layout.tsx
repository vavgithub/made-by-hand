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

export const metadata: Metadata = {
  title: {
    default: "Made by Hand — Linen for every house",
    template: "%s — Made by Hand",
  },
  description:
    "Made by Hand makes decorative cushion covers and fabric gift bags for the home. Thoughtfully made, for everyday living.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cormorant.className} h-full`}
    >
      <body className="flex min-h-full flex-col bg-ivory text-burgundy">
        <SiteHeaderGate />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
