import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClaimSureAI — Medicare Billing Recovery for Radiology",
  description: "ClaimSureAI catches Medicare billing errors before they cost you, reconciles every payment, and recovers revenue your practice is losing.",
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
