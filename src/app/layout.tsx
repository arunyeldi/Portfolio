import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Arun Yeldi | AI Engineer",
    template: "%s | Arun Yeldi",
  },
  description:
    "AI Engineer building production-ready RAG systems, Agentic AI applications, LLM-powered products, and intelligent backend systems.",
  keywords: [
    "AI Engineer",
    "Generative AI",
    "RAG",
    "Agentic AI",
    "LLM Applications",
    "Python",
    "Azure OpenAI",
  ],
  openGraph: {
    title: "Arun Yeldi | AI Engineer",
    description:
      "Building intelligent systems across RAG, Agentic AI, and LLM applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Arun Yeldi | AI Engineer",
    description:
      "Building intelligent systems across RAG, Agentic AI, and LLM applications.",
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
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
