import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Agricultural Sector Skills Audit",
  description: "Ministry of Lands, Agriculture, Fisheries, Water and Rural Development",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans min-h-screen flex flex-col`}>
        <Navbar />
        <div className="flex-grow">
          {children}
        </div>
        <footer className="bg-slate-50 border-t py-8 text-center text-sm text-gray-500">
          <p>© 2026 Ministry of Lands, Agriculture, Fisheries, Water and Rural Development. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
