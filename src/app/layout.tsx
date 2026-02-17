import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoPartes Pro | Tu Proveedor de Autopartes de Confianza",
  description: "Piezas originales y de alta calidad para todas las marcas de vehículos. Asesoría especializada, compatibilidad garantizada y envío a todo el país. Cotiza ahora por WhatsApp.",
  keywords: "autopartes, repuestos, frenos, suspensión, motor, filtros, piezas automotrices",
  openGraph: {
    title: "AutoPartes Pro | Tu Proveedor de Autopartes de Confianza",
    description: "Piezas originales y de alta calidad para todas las marcas de vehículos.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
