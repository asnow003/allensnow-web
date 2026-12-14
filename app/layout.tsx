import type { Metadata, Viewport } from "next";
import { Antonio } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";
import Frame from "@/components/lcars/Frame";
import { ClickSounds } from "@/components/lcars/Sound";
import { SITE_URL } from "@/lib/content";

// Antonio: a free condensed face close to the lettering on LCARS panels.
const antonio = Antonio({ subsets: ["latin"], variable: "--font-lcars", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Allen Snow",
    template: "%s — Allen Snow",
  },
  description: "The personal website of Allen Snow: projects, games, apps and resume.",
  openGraph: {
    siteName: "Allen Snow",
    type: "website",
  },
  twitter: {
    card: "summary",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={antonio.variable}>
      <body className="bg-black font-lcars text-lcars-tan antialiased">
        <Frame>{children}</Frame>
        <ClickSounds />
        <Analytics />
      </body>
    </html>
  );
}
