import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://reportiv.vercel.app"),
  title: "Reportiv — Monthly client reports on autopilot for marketing agencies",
description: "Auto-generated monthly client reports with AI-written insights for marketing agencies. Unlimited clients, $29/mo. Join the waitlist — founding spots open.",
  openGraph: {
    title: "Reportiv — Stop spending 12 hours a month on client reports",
    description:
      "AI-written, white-labeled monthly reports for marketing agencies. Unlimited clients. $29/mo.",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reportiv — Stop spending 12 hours a month on client reports",
    description:
      "AI-written, white-labeled monthly reports for marketing agencies. Unlimited clients. $29/mo.",
    images: ["/og-image.png"],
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
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%23FAFAF7'/><circle cx='16' cy='16' r='10' fill='%23FF5C1F'/></svg>" />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
