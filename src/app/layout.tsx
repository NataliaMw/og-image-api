import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OG Image Generator",
  description: "Generate beautiful Open Graph images for your projects",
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
