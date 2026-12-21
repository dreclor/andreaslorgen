import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Andreas Lorgen",
  description: "Essays by Andreas Lorgen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
