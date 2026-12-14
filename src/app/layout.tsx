import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { Navigation } from "@/components/layout/Navigation";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jeremias Cafunda Baptista — Creative Developer",
  description:
    "Engineering ideas. Designing experiences. Building the future. Portfolio of Jeremias Cafunda Baptista — Creative Developer, Software Engineer & Web Designer.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="grain bg-ink font-body text-bone">
        <a
          href="#main"
          className="sr-only z-[110] rounded-full bg-accent px-5 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <LanguageProvider>
          <SmoothScroll />
          <CustomCursor />
          <Navigation />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
