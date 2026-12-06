import type { Metadata } from "next";
import "./globals.css";
import ScrollUp from "@/components/ScrollUp";
import localFont from "next/font/local";

const cairo = localFont({
  src: "./fonts/Cairo-Bold.woff2",
  variable: "--cairo",
});

export const metadata: Metadata = {
  title: "Mohamed Abo Mera | Front-End Developer (React & Next.js)",
  description:
    "Mohamed Abo Mera is a Front-End Developer specialising in React, Next.js and TypeScript, with 3+ years of experience building fast, responsive websites, dashboards and Salla & Zid storefronts. ITI-certified.",
  icons: ["/favicon.ico"],
  metadataBase: new URL("https://abomera-portfolio.vercel.app"),
  authors: [{ name: "Mohamed Abo Mera" }],
  keywords: [
    "Mohamed Abo Mera",
    "Front-End Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Web Developer",
    "Portfolio",
    "ERP Developer",
    "Enterprise Web Applications",
    "Salla Developer",
    "Zid Developer",
    "Saudi Arabia",
    "Egypt",
  ],
  openGraph: {
    title: "Mohamed Abo Mera | Front-End Developer",
    description:
      "React & Next.js developer building fast, responsive websites and dashboards. See my projects and get in touch.",
    type: "website",
    images: ["/mhmd.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={` ${cairo.variable} antialiased`}
        suppressHydrationWarning
      >
        <ScrollUp />
        {children}
      </body>
    </html>
  );
}
