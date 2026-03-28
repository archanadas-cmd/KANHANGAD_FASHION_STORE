import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kasaragod Fashion | Local Fashion Discovery Platform",
  description:
    "Discover clothing from Kanhangad's local stores. Browse online, reserve via WhatsApp, and try in store. Your gateway to local fashion.",
  keywords: [
    "Kanhangad",
    "fashion",
    "local stores",
    "Kerala",
    "clothing",
    "boutique",
    "Indian fashion",
  ],
};

import FashionChatWidget from "./components/FashionChatWidget";
import ScrollToTop from "./components/ScrollToTop";
import { CartProvider } from "./components/CartContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <CartProvider>
          {children}
        </CartProvider>
        <FashionChatWidget />
        <ScrollToTop />
      </body>
    </html>
  );
}
