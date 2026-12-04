import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Pwa } from "../components/pwa";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  title: { default: "Chantier+", template: "%s · Chantier+" },
  description: "Suivi de chantier pour une PME du bâtiment. Projet portfolio, entreprise fictive.",
  applicationName: "Chantier+",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Chantier+", statusBarStyle: "black-translucent" },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0F1A2E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${grotesk.variable} h-full`}>
      <body className="min-h-full antialiased">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-2">
          Aller au contenu
        </a>
        {children}
        <Pwa />
      </body>
    </html>
  );
}
