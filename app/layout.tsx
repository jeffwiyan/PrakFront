import type { Metadata } from "next";
// Import font yang kita butuhkan
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Konfigurasi font
const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ["latin"], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: "AuraMode - Elegansi dalam Kesederhanaan",
  description: "Perusahaan fashion yang berfokus pada desain minimalis dan berkelanjutan.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* Terapkan variabel font ke body */}
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-brand-beige text-brand-dark`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}