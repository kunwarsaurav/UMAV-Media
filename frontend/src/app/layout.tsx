import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "UMAV Media | Design, Security & Launch for Modern Websites",
    template: "%s | UMAV Media",
  },
  description:
    "UMAV Media designs, builds, and secures every kind of website and web app—company sites, SaaS products, storefronts, and portals—ready for market and protected against attackers, backed by short-form media distribution.",
  metadataBase: new URL("https://www.umavmedia.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "UMAV Media | Design, Security & Launch for Modern Websites",
    description:
      "Custom websites and web apps built secure and market-ready, application security reviews, and short-form content distribution.",
    url: "https://www.umavmedia.com",
    siteName: "UMAV Media",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-paper text-ink antialiased selection:bg-tint-strong selection:text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
