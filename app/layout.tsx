import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Gastos de Energia",
  description:
    "Calcule quanto cada aparelho consome e estime sua conta de luz do mês. Ajuste a tarifa, veja o consumo em kWh e descubra os vilões do consumo. Offline.",
  applicationName: "Gastos de Energia",
  openGraph: {
    title: "Gastos de Energia",
    description: "Estime sua conta de luz por aparelho. Simples e offline.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#d97706",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
