import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alojamientos",
  description: "Explora alojamientos para tu próximo viaje.",
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
    <html lang="es">
      <body className="min-h-screen bg-white text-zinc-900 antialiased">
        {children}
      </body>
    </html>
);

export default RootLayout;
