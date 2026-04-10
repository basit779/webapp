import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "eBay - Shop with confidence",
  description: "Buy and sell electronics, cars, fashion, collectibles, sporting goods, digital cameras, baby items, coupons, and everything else on eBay, the world's online marketplace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
