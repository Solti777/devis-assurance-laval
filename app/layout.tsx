import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Devis Assurance Laval",
  description:
    "Comparateur gratuit d'assurance auto et moto à Laval, Mayenne (53).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${lato.variable}`}>
      <body className="min-h-screen flex flex-col">
        <TopBar />
        <Header />
        {/* TopBar 14px top + 54px height + 14px gap + Header 69px ≈ 151px */}
        <main className="flex-1 pt-[151px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
