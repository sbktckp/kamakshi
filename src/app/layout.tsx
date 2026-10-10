import type { Metadata, Viewport } from "next";
import { Fraunces, Hanken_Grotesk, DM_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GrowthBar from "@/components/GrowthBar";
import "./globals.css";
import "./enhance.css";
import "./detail.css";
import "./team.css";
import "./pledge.css";

// Three voices, each with a job:
// Fraunces: soft, "wonky" serif. Its curves read as organic growth; it is Kamakshi's rooted, human voice.
// Hanken Grotesk: clean geometric sans, the global, modern HeForShe voice. Used for body text.
// DM Mono: the small print of a zine (issue numbers, captions, labels).
const serif = Fraunces({ variable: "--font-serif", subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"], style: ["normal", "italic"] });
const sans = Hanken_Grotesk({ variable: "--font-sans", subsets: ["latin"] });
const mono = DM_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f5efe3" };

export const metadata: Metadata = {
  metadataBase: new URL("https://kamakshihfs.vercel.app"),
  title: { default: "Kamakshi & HeForShe · KIIT", template: "%s · Kamakshi" },
  description: "Kamakshi & HeForShe KIIT: a student society standing together for gender equality.",
  openGraph: { title: "Kamakshi & HeForShe · KIIT", type: "website", siteName: "Kamakshi" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <GrowthBar />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
