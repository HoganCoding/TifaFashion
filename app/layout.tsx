import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const siteUrl = "https://tifafashion.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tifa Fashion — Timeless Luxury, Reimagined",
    template: "%s — Tifa Fashion",
  },
  description:
    "Tifa Fashion is a luxury fashion house crafting timeless silhouettes, ethically sourced fabrics, and limited-edition collections for the modern connoisseur.",
  keywords: [
    "Tifa Fashion",
    "luxury fashion",
    "haute couture",
    "designer collection",
    "luxury lookbook",
  ],
  openGraph: {
    title: "Tifa Fashion — Timeless Luxury, Reimagined",
    description:
      "Discover the Tifa Fashion lookbook: timeless silhouettes and limited-edition craftsmanship.",
    url: siteUrl,
    siteName: "Tifa Fashion",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tifa Fashion — Timeless Luxury, Reimagined",
    description:
      "Discover the Tifa Fashion lookbook: timeless silhouettes and limited-edition craftsmanship.",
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
      className={`${playfair.variable} ${inter.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LanguageProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
