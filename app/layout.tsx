import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { VisitorTracker } from "@/components/tracking/VisitorTracker";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thomas Gil | Full Remote Web Developer",
  description:
    "Full Remote Web Developer with 5+ years of experience in React, Next.js, and Nest.js. Specialized in clean architecture, TDD, and building scalable applications.",
  keywords: [
    "Web Developer",
    "React Developer",
    "Next.js",
    "Nest.js",
    "TypeScript",
    "Clean Architecture",
    "Full Remote",
  ],
  authors: [{ name: "Thomas Gil" }],
  openGraph: {
    title: "Thomas Gil | Full Remote Web Developer",
    description:
      "I build high-performance web apps with clean architecture — so your code scales and your team ships faster",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thomas Gil | Full Remote Web Developer",
    description:
      "I build high-performance web apps with clean architecture — so your code scales and your team ships faster",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <QueryProvider>
          <VisitorTracker />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
