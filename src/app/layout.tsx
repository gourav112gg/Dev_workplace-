import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Gourav Garg — Mobile Portfolio",
  description:
    "B.Tech CS (AI & Data Science) · Full-Stack & AI Engineer shipping end-to-end products from architecture to production.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} bg-white text-zinc-950 dark:bg-[#060608] dark:text-zinc-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
