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
  title: "SMH Studio | طراحی سایت و خدمات دیجیتال حرفه‌ای",
  description:
    "SMH Studio ارائه‌دهنده طراحی سایت، برنامه‌نویسی، طراحی لوگو، رابط کاربری، اینفوگرافیک و راهکارهای دیجیتال.",
  keywords: [
    "طراحی سایت",
    "برنامه نویسی",
    "طراحی لوگو",
    "رابط کاربری",
    "خدمات دیجیتال",
    "SMH Studio",
  ],
  authors: [
    {
      name: "SMH Studio",
    },
  ],
  openGraph: {
    title: "SMH Studio | طراحی سایت و خدمات دیجیتال",
    description:
      "طراحی سایت، برنامه‌نویسی و راهکارهای دیجیتال حرفه‌ای",
    type: "website",
    locale: "fa_IR",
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
      lang="fa"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-sky-50">
        {children}
      </body>
    </html>
  );
}