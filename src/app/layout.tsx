import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Basal | Evolución Habitacional",
  description: "Construcción de casas prefabricadas con sistema híbrido. Semillave en Mano.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${outfit.variable} font-sans antialiased bg-gray-50 text-basal-blue`}
      >
        {children}
      </body>
    </html>
  );
}
