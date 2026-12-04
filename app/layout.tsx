
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import "./responsive.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "THEEDITLAB® | Visual Production Studio",
    template: "%s | THEEDITLAB",
  },
  description:
    "THEEDITLAB is an independent creative studio capturing events, weddings, car deliveries and celebrations through cinematic video production.",
  applicationName: "THEEDITLAB",
  keywords: [
    "THEEDITLAB",
    "Video Production",
    "Event Reels",
    "Wedding Films",
    "Wedding Reels",
    "Car Delivery Videos",
    "Cinematic Videography",
    "Creative Studio",
  ],
  openGraph: {
    title: "THEEDITLAB® | We Create What You Feel",
    description:
      "Real moments. Cinematic stories. Discover the visual world of THEEDITLAB.",
    siteName: "THEEDITLAB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "THEEDITLAB® | Visual Production Studio",
    description:
      "Real moments. Cinematic stories. Discover the visual world of THEEDITLAB.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0B0B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${manrope.variable}`}>
        {children}
      </body>
    </html>
  );
}
