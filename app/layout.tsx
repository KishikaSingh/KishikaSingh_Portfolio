import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "@/app/globals.css";
import { siteConfig } from "@/data/siteConfig";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCloudIcons } from "@/components/effects/FloatingCloudIcons";
import { TerminalBot } from "@/components/agent/TerminalBot";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-urbanist",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={urbanist.variable}>
      <body className="min-h-screen flex flex-col bg-cosmic-bg text-cosmic-text selection:bg-cosmic-primary selection:text-[#070908] relative font-sans antialiased">
        <ThemeProvider>
          {/* Subtle Floating Cloud & DevOps Icons drifting upward in background */}
          <FloatingCloudIcons />

          {/* Clean Minimal Navbar */}
          <Navbar />

          {/* Main Page Content */}
          <main className="relative z-10 flex-1">{children}</main>

          {/* Minimal Footer */}
          <Footer />

          {/* Persistent Floating Robot Companion across all screens */}
          <TerminalBot />
        </ThemeProvider>
      </body>
    </html>
  );
}
