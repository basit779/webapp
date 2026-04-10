import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeoBay - The Future of Commerce",
  description: "A stunning 3D e-commerce marketplace where you can bid and buy extraordinary items.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>{children}</body>
    </html>
  );
}
