import type { Metadata } from "next";
import { Archivo, Figtree } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@portfolio/content";
import "./globals.css";

/** Titres : Archivo en version large (axe wdth) */
const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display-archivo",
  display: "swap",
});

/** Texte courant : Figtree, proche d'Avenir */
const text = Figtree({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-text-figtree",
  display: "swap",
});

const description =
  "Développeur full-stack en Île-de-France : API solides, interfaces web modernes et sites pour agences, startups et artisans.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_V2_URL ?? "https://v2.cedricngoune.com"),
  title: `${site.fullname} — ${site.job}`,
  description,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.fullname,
    title: `${site.fullname} — ${site.job}`,
    description,
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-theme="light" className={`${display.variable} ${text.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
