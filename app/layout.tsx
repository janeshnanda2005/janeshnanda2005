import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Janesh Nanda — Full-Stack Architect & Engineering Collective",
  description: "Portfolio of Janesh Nanda. Building precision systems, high-impact digital products, and AI-driven applications inspired by elite engineering standards.",
  keywords: ["Janesh Nanda", "Full-Stack Engineer", "Next.js", "TypeScript", "Portfolio", "Software Architecture"],
  authors: [{ name: "Janesh Nanda" }],
  openGraph: {
    title: "Janesh Nanda — Full-Stack Architect & Engineering Collective",
    description: "Building precision systems and high-impact digital products.",
    url: "https://github.com/janeshnanda2005",
    siteName: "Janesh Nanda Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#060606] text-[#f3f3f3] selection:bg-blue-600 selection:text-white`}
      >
        <LenisProvider>
          <Navbar />
          <main>{children}</main>
        </LenisProvider>
      </body>
    </html>
  );
}
