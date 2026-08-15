import type { Metadata, Viewport } from "next";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { SITE_NAME, SITE_URL } from "../lib/site-content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Anime Origins Beginner Guide",
    template: "%s | Anime Origins Guide",
  },
  description:
    "A fact-checked beginner route for Anime Origins: quick start, core loop, progression, common mistakes, and FAQ.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "games",
  keywords: [
    "Anime Origins guide",
    "Anime Origins beginner guide",
    "Anime Origins Roblox",
    "Anime Origins progression",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Anime Origins Beginner Guide",
    description:
      "Start with a clear five-step route, learn the core loop, and avoid launch-week guesswork.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Anime Origins beginner route guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anime Origins Beginner Guide",
    description: "A clear, fact-checked route for your first Anime Origins runs.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/anime-origins-icon.webp",
    shortcut: "/anime-origins-icon.webp",
    apple: "/anime-origins-icon.webp",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08111f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to guide</a>
        <SiteHeader />
        <div id="main-content">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
