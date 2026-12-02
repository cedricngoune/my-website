import type { Metadata } from "next";
import { Geist, Nunito_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@portfolio/content";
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
    <html lang="fr" data-theme="light" className={`${geist.variable} ${nunito.variable}`}>
      <body className="bg-sand font-sans text-ink antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
