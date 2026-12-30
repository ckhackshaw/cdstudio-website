import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Fraunces, Inter, Mona_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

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

const adieu = localFont({
  src: "../public/fonts/Adieu-Regular.ttf",
  variable: "--font-adieu",
  display: "swap",
});

const brasley = localFont({
  src: [
    {
      path: "../public/fonts/Brasley-Regular.otf",
      weight: "400",
    },
    {
      path: "../public/fonts/Brasley-SemiBold.otf",
      weight: "600",
    },
  ],
  variable: "--font-brasley",
});

export const metadata: Metadata = {
  title: "CD Studio Design - Digital. Branding. Agency.",
  description: "Digital. Branding. Agency.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${monaSans.variable} ${fraunces.variable} ${inter.variable} ${adieu.variable} ${brasley.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
