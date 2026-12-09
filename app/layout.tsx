import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Manrope,
} from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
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
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#0A0B0C",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-ink text-paper antialiased">
        {children}
      </body>
    </html>
  );
}
