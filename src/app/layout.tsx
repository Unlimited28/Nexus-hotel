import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PageLayout } from "@/components/layout/page-layout";
import { cn } from "@/lib/utils";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Nexus Grand Hotel & Suites | Experience Refined Luxury",
  description: "Executive comfort. Seamless booking. Exceptional hospitality in the heart of Victoria Island, Lagos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(
          "min-h-screen bg-background text-foreground font-sans antialiased",
          playfair.variable,
          jakarta.variable
        )}
      >
        <PageLayout>{children}</PageLayout>
      </body>
    </html>
  );
}
