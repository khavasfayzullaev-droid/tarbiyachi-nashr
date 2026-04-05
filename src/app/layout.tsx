import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Tarbiyachi Nashr — O'zbekistonning onlayn kitob do'koni",
  description: "Tarbiyachi Nashr — 1000+ kitoblar, tez yetkazib berish, qulay narxlar. O'zbek, rus, ingliz tillarida kitoblar. O'zbekistondagi eng yirik onlayn kitob do'koni.",
  keywords: "kitob, kitoblar, book, o'zbek kitoblari, tarbiyachi nashr, onlayn do'kon",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
