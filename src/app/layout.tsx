import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MediSupply Pro - B2B Bayi Portalı",
  description: "Medikal sarf malzeme bayi sipariş portalı",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
