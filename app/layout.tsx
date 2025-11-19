import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Protest Finder - Find Nearby Protests & Activism Opportunities",
  description: "Discover protests near you and explore alternative ways to channel your activism energy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
