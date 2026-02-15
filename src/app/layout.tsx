import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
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
  title: "Jiashu (George) Sun | Software Developer",
  description:
    "1st year Computer Science student at the University of Waterloo. Looking for Summer 2026 SWE Internships.",
  keywords: [
    "George Sun",
    "Jiashu Sun",
    "UWaterloo",
    "software developer",
    "portfolio",
    "computer science",
  ],
  authors: [{ name: "Jiashu (George) Sun" }],
  openGraph: {
    title: "Jiashu (George) Sun | Software Developer",
    description:
      "1st year CS student at UWaterloo. Building full-stack applications and looking for Summer 2026 SWE internships.",
    siteName: "George Sun",
    locale: "en_US",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
