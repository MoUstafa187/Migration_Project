import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Al-Mohtaref Global Gateway — Migration Intelligence for Egyptians",
  description:
    "The most comprehensive migration intelligence platform for Egyptian citizens. Discover verified visa pathways, real job opportunities, and a step-by-step Egyptian document pipeline.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="noise-overlay">
        <Navbar />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
