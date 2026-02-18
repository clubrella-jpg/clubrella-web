import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clubrella — Own the night",
  description:
    "Student-first nightlife. Cheaper nights out, better plans, and games that bring your group together.",
  icons: { icon: "/insta.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
