import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { detectOS } from "@/lib/os-names";
import "./globals.css";

const hanken = localFont({ src: "./fonts/hanken.woff2", weight: "100 900", variable: "--font-hanken" });
const caveat = localFont({ src: "./fonts/caveat.woff2", variable: "--font-caveat", preload: false });

// Vercel fills this in, with your own domain once it is connected.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = "Quire, a PDF editor for Mac, Windows and Linux";
const description = "Mark up, sign, edit, lock and arrange PDFs on your own computer. Free, for Mac, Windows and Linux.";

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Quire", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0c3b2e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${hanken.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: detectOS }} />
      </head>
      <body className="overflow-x-clip bg-white font-sans text-base/relaxed text-ink antialiased sm:text-[17px]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
