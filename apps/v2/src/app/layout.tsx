import type { Metadata } from "next";
import { Geist, Instrument_Serif, Inter_Tight, Nunito_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@portfolio/content";
import { Snowfall } from "@/src/components/noel/snowfall";
import { PageLoader, loaderInitScript } from "@/src/components/grand/page-loader";
import { langInitScript } from "@/src/components/grand/lang-init";
import { VisitPing } from "@/src/components/visit-ping";
import "./globals.css";

/** Une seule police pour tout le site, en graisse moyenne pour les titres */
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

/** Repli d'Avenir Next (titre de l'accueil et jeux) sur les appareils qui ne l'ont pas */
const nunito = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-nunito",
  display: "swap",
});

/** Remplaçant libre de Wise Sans (police propriétaire de Wise) : grands titres, filigranes et noms d'entreprises */
const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-inter-tight",
  display: "swap",
});

/** Serif élégante pour les noms des projets */
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-instrument-serif",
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
  alternates: { canonical: "/", languages: { fr: "/", en: "/en" } },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-theme="light" className={`${geist.variable} ${nunito.variable} ${interTight.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <head>
        {/* Reprend le thème choisi avec le bouton lune/soleil avant l'affichage */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`,
          }}
        />
        {/* Écran de chargement : décidé avant l'affichage pour éviter un flash */}
        <script dangerouslySetInnerHTML={{ __html: loaderInitScript }} />
        {/* Langue de la page (fr ou en) et retour vers /en si le visiteur l'a choisie */}
        <script dangerouslySetInnerHTML={{ __html: langInitScript }} />
      </head>
      <body className="bg-sand font-sans text-ink antialiased">
        <PageLoader />
        {children}
        <Snowfall />
        <Analytics />
        <VisitPing />
      </body>
    </html>
  );
}
