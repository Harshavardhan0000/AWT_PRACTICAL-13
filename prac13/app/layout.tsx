
import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Full-Stack Application",
  description: "AWT Full-Stack Application",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
