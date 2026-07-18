import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "./components";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ragnars.review"),
  title: {
    default: "Ragnar’s Review",
    template: "%s — Ragnar’s Review",
  },
  description: "Independent criticism of music, film, art, frequency, and emerging culture.",
  applicationName: "Ragnar’s Review",
  category: "Culture",
  openGraph: {
    type: "website",
    siteName: "Ragnar’s Review",
    title: "Ragnar’s Review",
    description: "Whatever the Greater Good Demands.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Ragnar’s Review — Whatever the Greater Good Demands" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ragnar’s Review",
    description: "Whatever the Greater Good Demands.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
