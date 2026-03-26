import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

// Ce fichier definit le layout global de toute l'application.
// Avec l'App Router, ce layout enveloppe automatiquement toutes les pages situees dans app/.
// C'est l'endroit ideal pour placer des elements communs comme la navigation et le footer.
export const metadata: Metadata = {
  title: {
    default: "Atlas Librairie",
    template: "%s | Atlas Librairie",
  },
  description:
    "Mini bibliotheque numerique realisee avec Next.js App Router pour un TP universitaire.",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="fr">
      <body>
        <div className="site-shell">
          <Navbar />
          <main className="page-container">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
