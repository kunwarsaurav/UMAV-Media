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
    default: "UMAV Media | App Security & Development for Startups, Clipping for Creators",
    template: "%s | UMAV Media",
  },
  description:
    "UMAV Media is an outsourcing team in Kathmandu, Nepal. We find and fix security holes in startup apps, build software, and turn creators' streams and podcasts into short clips.",
  metadataBase: new URL("https://umavmedia.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "UMAV Media | App Security & Development for Startups, Clipping for Creators",
    description:
      "Security reviews, fixes and development for startups, and short-form clipping for creators.",
    url: "https://umavmedia.com",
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
