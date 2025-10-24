import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../app/components/layout/Navbar";
import { Footer } from "../app/components/layout/Footer";

export const metadata: Metadata = {
  title: "QubionTech Replica",
  description: "A modern, SEO-friendly replica website built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
