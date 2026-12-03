import type { Metadata } from "next";
import { siteEn } from "@portfolio/content";
import { HomePage } from "@/src/components/grand/home-page";

const description =
  "Full-stack developer near Paris: solid APIs, modern web interfaces and websites for agencies, startups and small businesses.";

export const metadata: Metadata = {
  title: `${siteEn.fullname} — ${siteEn.job}`,
  description,
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: siteEn.fullname,
    title: `${siteEn.fullname} — ${siteEn.job}`,
    description,
  },
  alternates: { canonical: "/en", languages: { fr: "/", en: "/en" } },
};

export default function HomeEn() {
  return <HomePage lang="en" />;
}
