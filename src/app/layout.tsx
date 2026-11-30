import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import VideoLightboxProvider from "@/components/VideoLightboxProvider";
import CookieConsent from "@/components/CookieConsent";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alexguofilm.com"),
  title: {
    default: "Alexander Guo | Director & Actor",
    template: "%s",
  },
  description:
    "Alexander Guo is a Los Angeles director and actor who also writes, edits, creative directs, and creates VFX for short films and national commercials.",
  openGraph: {
    title: "Alexander Guo | Director & Actor",
    description:
      "Alexander Guo is a Los Angeles director and actor who also writes, edits, creative directs, and creates VFX for short films and national commercials.",
    url: "https://alexguofilm.com",
    siteName: "Alexander Guo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alexander Guo | Director & Actor",
    description:
      "Alexander Guo is a Los Angeles director and actor who also writes, edits, creative directs, and creates VFX for short films and national commercials.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <VideoLightboxProvider>
          {children}
        </VideoLightboxProvider>
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
