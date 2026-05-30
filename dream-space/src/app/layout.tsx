import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Dream Space Homes & Interiors | Luxury Construction & Design in Trivandrum",
  description: "Dream Space Homes and Interiors offers premium home construction and interior design solutions in Thiruvananthapuram. Crafting luxury living spaces with excellence.",
  keywords: ["luxury homes", "interior design Trivandrum", "home construction Kerala", "modern kitchens", "Dream Space Homes"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${outfit.variable} antialiased font-outfit`}>
        {children}
      </body>
    </html>
  );
}
