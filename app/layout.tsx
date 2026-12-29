import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Fraunces, Mona_Sans } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import MotionPreferences from "@/components/layout/MotionPreferences";
import PaletteSwitcher from "@/components/layout/PaletteSwitcher";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
  axes: ["wdth"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: "italic",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CD Studio | Branding and digital agency",
    template: "%s | CD Studio",
  },
  description:
    "We help businesses connect with their customers through branding, websites, apps and social media.",
  // Titles and descriptions follow each page. The image is in this folder.
  openGraph: { siteName: "CD Studio", locale: "en_GB", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#07090f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The palette switcher sets data-palette on <html> in the browser.
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${monaSans.variable} ${fraunces.variable} antialiased`}
      >
        <MotionPreferences>
          <Header />
          <main>{children}</main>
          <Footer />
        </MotionPreferences>
        {process.env.NEXT_PUBLIC_SHOW_PALETTES && <PaletteSwitcher />}
        <Analytics />
      </body>
    </html>
  );
}
