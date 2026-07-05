import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Veluno | Natural Skincare & Beauty",
  description:
    "Veluno brings together timeless care and premium quality for your skincare routine. Shop skincare, makeup, hair care, fragrance and more.",
  keywords: [
    "skincare",
    "beauty",
    "natural skincare",
    "makeup",
    "Veluno",
  ],
  openGraph: {
    title: "Veluno | Natural Skincare & Beauty",
    description:
      "Unlock radiant skin with our natural skincare products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
