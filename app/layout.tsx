import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AGHRYPP BOOKS — Read Beyond the Surface",
  description: "A home for ideas, perspective, and stories by Aghrypp.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}