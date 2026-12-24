import { ScrollToTop } from "@/components/scroll-to-top";
import { JsonLd } from "@/components/json-ld";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";
import "./pages.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: "variable",
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zkafizh-portfolio.vercel.app"),
  title: {
    default: "Azka Hafizh — Software, AI, and creative technology",
    template: "%s — Azka Hafizh",
  },
  description:
    "Portfolio of Muhammad Azka Hafizh, a computing student at President University building software across AI automation, game development, and creative technology.",
  applicationName: "Azka Hafizh — Portfolio",
  authors: [{ name: "Muhammad Azka Hafizh" }],
  creator: "Muhammad Azka Hafizh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Azka Hafizh",
    title: "Azka Hafizh — Software, AI, and creative technology",
    description:
      "Computing student at President University. Software, AI automation, game development, and creative technology.",
  },
  twitter: {
    card: "summary",
    title: "Azka Hafizh — Software, AI, and creative technology",
    description:
      "Computing student at President University. Software, AI automation, game development, and creative technology.",
  },
  icons: {
    icon: "/icon.svg",
  },
  robots:
    process.env.VERCEL_ENV === "production"
      ? undefined
      : { index: false, follow: false },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Azka Hafizh",
  alternateName: "Azka Hafizh",
  url: "https://zkafizh-portfolio.vercel.app/",
  email: "mailto:hafizhziyad@gmail.com",
  jobTitle: "Informatics Undergraduate",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "President University",
  },
  sameAs: [
    "https://github.com/zkafizh",
    "https://www.linkedin.com/in/zkafizh/",
    "https://instagram.com/zkafizh",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="ph-root">
        <JsonLd data={personJsonLd} />
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
