import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lincoln Corners Pakistan - Maintenance",
  description: "Our website is currently undergoing scheduled maintenance. We'll be back soon!",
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
