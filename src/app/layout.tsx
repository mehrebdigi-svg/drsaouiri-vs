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
  title: "Dr Saouiri - Cabinet Dentaire",
  description: "Prenez rendez-vous en ligne avec le Dr Saouiri. Soins dentaires professionnels et urgences.",
  openGraph: {
    title: "Dr Saouiri - Cabinet Dentaire",
    description: "Réservez votre rendez-vous dentaire facilement en ligne.",
    url: "https://drsaouiri-vs.vercel.app",
    siteName: "Dr Saouiri",
    locale: "fr_FR",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
