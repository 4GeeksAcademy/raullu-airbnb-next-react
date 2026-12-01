import type { Metadata } from "next";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import { SearchProvider } from "@/components/shared/SearchContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alojamientos",
  description: "Explora alojamientos para tu próximo viaje.",
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
    <html lang="es">
      <body className="min-h-screen bg-white text-zinc-900 antialiased">
        <SearchProvider>
          <Navbar />
          {children}
          <Footer />
        </SearchProvider>
      </body>
    </html>
);

export default RootLayout;
