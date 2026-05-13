import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EsperKelasi - La plateforme éducative n°1 en RDC",
  description: "Propulsé par EsperdigitalTechnologie. Gestion scolaire intelligente, sécurisée et complète pour la RDC.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="flex-grow">
          {children}
        </div>
        <footer className="bg-gray-100 border-t py-6 text-center text-sm text-gray-600">
          <div className="container mx-auto px-4">
            <p>&copy; {new Date().getFullYear()} EsperKelasi — Propulsé par EsperdigitalTechnologie — Tous droits réservés</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
