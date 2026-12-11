import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Holy Family Syro-Malabar Catholic Church",
  description: "Holy Family Syro-Malabar Catholic Church in Phoenix, Arizona."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
