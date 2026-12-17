import type { Metadata } from "next";
import { Chakra_Petch, Geist, Geist_Mono } from "next/font/google";
import { AmbientShader } from "@/components/canvas/AmbientShader";
import { BackgroundMotion } from "@/components/canvas/BackgroundMotion";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { PortfolioShell } from "@/components/layout/PortfolioShell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const arcadeDisplay = Chakra_Petch({
  variable: "--font-arcade",
  weight: ["600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abdul Moiz | Software Engineer & QA Automation",
  description:
    "Portfolio of Abdul Moiz, a Software Engineer and QA & Automation specialist based in Bonn, Germany. React, TypeScript, Spring Boot, PostGIS, automated testing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${arcadeDisplay.variable} dark`}>
      <body className="relative min-h-screen antialiased selection:bg-blue-500/30">
        <AmbientShader />
        <BackgroundMotion />
        <SmoothScrollProvider>
          <PortfolioShell>{children}</PortfolioShell>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
