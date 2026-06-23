import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RiskCloud by GTechnology | AI-Powered Process Risk Management",
  description:
    "Next-generation connected, cloud-based process risk analysis and dynamic risk management for industrial, chemical, and EHS enterprises.",
  keywords: [
    "RiskCloud",
    "GTechnology",
    "HAZOP",
    "LOPA",
    "SIL",
    "process safety",
    "EHS",
    "AI risk management",
  ],
  openGraph: {
    title: "RiskCloud by GTechnology",
    description:
      "The future of process safety is connected, cloud-based, and AI-powered.",
    url: "https://gtech-ai.com",
    siteName: "GTechnology",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="antialiased bg-page text-ink">{children}</body>
    </html>
  );
}
