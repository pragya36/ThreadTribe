import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ThreadTribe | Modern 3D-Printed Art & Home Decor",
  description: "Experience the future of home decor with ThreadTribe. Handcrafted, 3D-designed, and printed lifestyle products including interactive lamps, vases, and more.",
  keywords: ["3D Printing", "Home Decor", "Modern Art", "ThreadTribe", "Lamps", "Vases", "Lifestyle"],
  authors: [{ name: "ThreadTribe" }],
  openGraph: {
    title: "ThreadTribe | Modern 3D-Printed Art & Home Decor",
    description: "Handcrafted 3D-designed lifestyle products.",
    type: "website",
    locale: "en_US",
    url: "https://www.threadtribe.co",
    siteName: "ThreadTribe",
  },
};

import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body style={{ fontFamily: "var(--font-inter), sans-serif" }}>
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
