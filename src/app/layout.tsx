import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Caitlex Consulting & Sales",
  description:
    "Caitlex Consulting & Sales — business, sales, and management consulting that moves deals from stalled to signed.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
