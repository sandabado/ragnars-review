import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "./components";
import "@fontsource/cinzel/latin-400.css";
import "@fontsource/cinzel/latin-600.css";
import "@fontsource/cinzel/latin-700.css";
import "@fontsource/spectral/latin-400.css";
import "@fontsource/spectral/latin-400-italic.css";
import "@fontsource/spectral/latin-600.css";
import "@fontsource/spectral/latin-700.css";
import "./globals.css";
import "./styles/studio.css";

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
    images: [{ url: "/og-gilded.png", width: 1200, height: 630, alt: "Ragnar’s Review — Whatever the Greater Good Demands" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ragnar’s Review",
    description: "Whatever the Greater Good Demands.",
    images: ["/og-gilded.png"],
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
