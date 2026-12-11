
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { AppProvider } from "@/context/AppContext";
// @ts-ignore - Next.js handles global CSS imports through generated declarations.
import "./globals.css";

const inter = Inter({
  variable: "--inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "MAISON SÉLÈNE | Luxury Skincare",
    template: "%s | MAISON SÉLÈNE",
  },

  description:
    "Discover Maison Sélène, a luxury skincare experience inspired by timeless beauty, elegance and self-care.",

  keywords: [
    "Maison Sélène",
    "Luxury Skincare",
    "Premium Beauty",
    "Skincare Collection",
    "Beauty Rituals",
    "Serums",
    "Face Cream",
  ],

  authors: [{ name: "MAISON SÉLÈNE" }],

  applicationName: "MAISON SÉLÈNE",

  openGraph: {
    title: "MAISON SÉLÈNE | Luxury Skincare",
    description:
      "A ritual of beauty, a touch of elegance. Discover the Maison Sélène skincare collection.",
    siteName: "MAISON SÉLÈNE",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "MAISON SÉLÈNE | Luxury Skincare",
    description:
      "Discover the art of timeless beauty with Maison Sélène.",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#faf8f3" />
      </head>

      <body className={`${inter.className} antialiased`}>
        <AppProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </AppProvider>
      </body>
    </html>
  );
}
