// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/context/AuthProvider"; // We fixed the path
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "untitled",
  description: "My new app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider> {/* We wrapped this */}
          {children}
        </AuthProvider> {/* around the children */}
      </body>
    </html>
  );
}