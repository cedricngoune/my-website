import { site } from "./site";
import { siteEn } from "./site-en";
import type { Lang } from "./labels";

/** Contenu du site dans la langue demandée */
export const getSite = (lang: Lang = "fr") => (lang === "en" ? siteEn : site);
