import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CEMI",
  description: "Portal–Biblioteca del Centro de Estudios Masónicos Internacionales."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
