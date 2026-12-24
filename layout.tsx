import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CREAFLOW — Exaucé Attinganme | Digital Product Builder",
  description: "Développement web, solutions numériques, création visuelle et production audiovisuelle. Exaucé Attinganme, basé à Abomey-Calavi, Bénin.",
  openGraph: { title: "CREAFLOW — Exaucé Attinganme", description: "Des idées transformées en expériences numériques utiles.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
