"use client";

import { useEffect, useState } from "react";
import { labels, type Lang } from "@portfolio/content/src/labels";
import { CnBadge } from "@/src/components/grand/cn-badge";
import { HeaderTips } from "@/src/components/grand/header-tips";
import { LangSwitch } from "@/src/components/grand/lang-switch";
import { ChristmasHat } from "@/src/components/noel/christmas-hat";
import { ThemeToggle } from "@/src/components/theme-toggle";

const navLinks = (lang: Lang) => [
  { href: "#projets", label: labels[lang].nav.projects },
  { href: "#a-propos", label: labels[lang].nav.about },
  { href: "#parcours", label: labels[lang].nav.career },
  { href: "#contact", label: labels[lang].nav.contact },
];

/**
 * En-tête : pastille CN, nom en gras, petites phrases qui défilent, et bouton burger.
 * Il s'inverse selon le fond qu'il survole (mode « différence »). Le menu s'ouvre en plein écran, en dehors du mode « différence ».
 */
export function SiteHeader({
  firstname,
  lastname,
  tips,
  lang = "fr",
}: {
  firstname: string;
  lastname: string;
  tips: readonly string[];
  lang?: Lang;
}) {
  const t = labels[lang];
  const [open, setOpen] = useState(false);
  /* Au défilement, la pastille rétrécit et le nom se fond dans le CN */
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  return (
    <>
      <header className={`site-header fixed inset-x-0 top-0 z-40${scrolled ? " is-scrolled" : ""}`}>
        <div className="flex w-full items-start justify-between gap-6 px-6 py-6">
          <div className="flex min-w-0 flex-col">
            <a href="#accueil" className="flex items-center gap-2 md:gap-3" aria-label={`${firstname} ${lastname}, ${t.backToTop}`}>
              <CnBadge className="header-badge size-8 shrink-0 md:size-11" />
              <span className="header-name font-avenir text-[15px] font-black uppercase leading-[0.95] tracking-[-0.01em] md:text-[22px]">
                {firstname} {lastname}
              </span>
            </a>
          </div>
          <div className="flex shrink-0 items-center gap-3 md:gap-5">
          {/* Sur mobile, le sélecteur de langue passe dans le menu burger */}
          <div className="hidden md:block">
            <LangSwitch lang={lang} />
          </div>
          <ThemeToggle toDarkLabel={t.themeToDark} toLightLabel={t.themeToLight} />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menu-plein-ecran"
            className="group flex shrink-0 items-center gap-3 py-2 text-[12px] uppercase tracking-[0.12em] md:text-[13px]"
          >
            <span className="hidden sm:inline">{t.menu}</span>
            <span aria-hidden="true" className="flex w-7 flex-col gap-[6px] md:w-8 md:gap-[7px]">
              <span className="h-0.5 w-full bg-current transition-transform group-hover:-translate-x-1" />
              <span className="h-0.5 w-full bg-current transition-transform group-hover:translate-x-1" />
            </span>
            <span className="sr-only">{t.openMenu}</span>
          </button>
          </div>
        </div>
      </header>

      {/* Noël : bonnet sur la pastille, hors du mode « différence » pour garder le rouge */}
      <ChristmasHat scrolled={scrolled} />

      {/* Les tips restent en haut de la page : ils défilent avec elle, sans suivre l'en-tête */}
      <div className="site-header pointer-events-none absolute inset-x-0 top-0 z-40">
        <div className="w-full px-6 pt-[58px] md:pt-[64px]">
          <HeaderTips tips={tips} />
        </div>
      </div>

      <div
        id="menu-plein-ecran"
        role="dialog"
        aria-modal="true"
        aria-label={t.menu}
        hidden={!open}
        className="burger-menu fixed inset-0 z-50 flex flex-col bg-ink text-sand"
      >
        <div className="flex w-full items-start justify-between gap-6 px-6 py-6">
          <a href="#accueil" onClick={() => setOpen(false)} className="flex items-center gap-2 md:gap-3">
            <CnBadge className="size-8 md:size-11" />
            <span className="font-avenir text-[15px] font-black uppercase tracking-[-0.01em] md:text-[22px]">
              {firstname} {lastname}
            </span>
          </a>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 py-2 text-[12px] uppercase tracking-[0.12em] md:text-[13px]"
            autoFocus
          >
            <span className="hidden sm:inline">{t.close}</span>
            <span aria-hidden="true" className="relative block size-7 md:size-8">
              <span className="absolute left-0 top-1/2 h-0.5 w-full rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 h-0.5 w-full -rotate-45 bg-current" />
            </span>
          </button>
        </div>
        <nav aria-label={t.mainNav} className="flex w-full flex-1 flex-col justify-center px-6">
          <ul className="flex flex-col gap-2 md:gap-4">
            {navLinks(lang).map((link, i) => (
              <li key={link.href} className="burger-item" style={{ ["--i" as string]: i }}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-4 font-avenir text-[clamp(32px,8vw,104px)] font-bold uppercase leading-[0.95] tracking-[-0.03em] transition-opacity hover:opacity-60"
                >
                  <span className="font-mono text-[12px] font-normal tracking-[0.1em] opacity-50 md:text-[14px]">
                    0{i + 1}
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {/* Mobile : le sélecteur FR | EN, retiré de l'en-tête, se trouve ici */}
        <div className="flex px-6 pb-10 md:hidden">
          <LangSwitch lang={lang} large />
        </div>
      </div>
    </>
  );
}
