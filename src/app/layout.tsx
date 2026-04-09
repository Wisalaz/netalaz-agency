import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/lib/LanguageContext";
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
  title: "Netalaz — AI-Powered Web Agency",
  description:
    "We build client-getting machines — modern websites with AI that books appointments, captures leads, and follows up automatically.",
  keywords: "AI web agency, website design, AI chatbot, lead generation, web development",
  openGraph: {
    title: "Netalaz — AI-Powered Web Agency",
    description: "Modern websites + AI that works for your business 24/7.",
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
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
