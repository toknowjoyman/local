import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Activism Action Hub - Channel Your Energy Into Meaningful Action",
  description: "Find local opportunities to donate, volunteer, organize, and make a difference. 50+ actions across 10 categories, from quick wins to ongoing commitments.",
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
