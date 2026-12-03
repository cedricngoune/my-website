import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { site } from "@portfolio/content";
import { CareerPicker, type CareerMission } from "@/src/components/grand/career-picker";
import { CopyButton, pill } from "@/src/components/grand/copy-button";
import { DecodeTitle } from "@/src/components/grand/decode-title";
import { HandArrow, HandCircle, HandUnderline } from "@/src/components/grand/hand-drawn";
import { Manifesto } from "@/src/components/grand/manifesto";
import { MarqueeBand } from "@/src/components/grand/marquee-band";
import { MiniGames } from "@/src/components/grand/mini-games";
import { ProjectsGrid, type Work } from "@/src/components/grand/projects-grid";
import { ScrollBadge } from "@/src/components/grand/scroll-badge";
import { ServiceIcon } from "@/src/components/grand/service-icon";
import { SiteHeader } from "@/src/components/grand/site-header";
import { Eyebrow, container, splitTitle } from "@/src/components/grand/ui";
import { VersionSwitch } from "@/src/components/version-switch";

const sectionSpacing = "relative pb-24 pt-24 md:pb-32 md:pt-36";

/** Mot géant très pâle qui glisse derrière la section pendant le défilement. */
function GhostWord({ children }: { children: string }) {
  return (
    <span aria-hidden="true" className="ghost-word">
      {children}
    </span>
  );
}

export function Header() {
  return <SiteHeader firstname={site.firstname} lastname="Ngouné" tips={site.tips} />;
}

export function Hero() {
  return (
    <section id="accueil" className={`${container} relative flex min-h-svh flex-col justify-end gap-10 pb-20 pt-36 md:justify-center md:pb-36 md:pt-28`}>
      <DecodeTitle
        lines={site.heroTitle}
        className="flex flex-col font-avenir md:px-[5vw] text-[clamp(40px,9.6vw,148px)] font-bold uppercase leading-[0.92] tracking-[-0.03em]"
      />
      <p className="load-fade self-end [--load-delay:1.3s] text-[clamp(22px,2.2vw,30px)] font-medium leading-snug tracking-[-0.01em]">
        {site.heroTagline.start} <HandUnderline delay={1.8}>{site.heroTagline.emphasis}</HandUnderline>
      </p>
      <div className="load-fade flex justify-end [--load-delay:1.6s] md:absolute md:bottom-8 md:right-12">
        <ScrollBadge href="#projets" />
      </div>
    </section>
  );
}

export function Marquee() {
  return <MarqueeBand services={site.services.map((service) => service.title)} techs={site.marqueeTechs} />;
}

export function Intro() {
  return <Manifesto text={site.manifesto} />;
}

export function Projects() {
  const works: Work[] = site.clientWorks.map((work) => ({ ...work }));

  return (
    <section id="projets" className={sectionSpacing}>
      <GhostWord>Projets</GhostWord>
      <div className={`${container} relative flex flex-col gap-12`}>
        <Eyebrow>Projets</Eyebrow>
        <ProjectsGrid works={works} />
      </div>
    </section>
  );
}

export function About() {
  const { greeting, text, servicesTitle, servicesIntro } = site.aboutIntro;

  return (
    <section id="a-propos" className={sectionSpacing}>
      <GhostWord>À propos</GhostWord>
      <div className={`${container} relative flex flex-col gap-14`}>
        <Eyebrow>À propos</Eyebrow>
        <div className="grid items-center gap-12 font-avenir md:grid-cols-[minmax(0,1fr)_320px]">
          <div className="flex flex-col gap-8">
            <h2 className="sd-rise text-[clamp(48px,8vw,120px)] font-medium uppercase leading-[0.92] tracking-[-0.035em]">
              {greeting[0]}
              <br />
              {greeting[1]}
            </h2>
            <p className="sd-rise max-w-155 text-[22px] leading-relaxed">
              {text.start} <HandCircle padX={12} padY={18}>{text.emphasis}</HandCircle> {text.end}
            </p>
          </div>
          <div className="sd-grow w-full max-w-[320px] overflow-hidden rounded-[28px]">
            <Image
              src={site.photo}
              alt={`Portrait de ${site.fullname}`}
              width={320}
              height={400}
              className="photo-faded aspect-4/5 w-full object-cover object-[50%_30%] grayscale"
            />
          </div>
        </div>

        <div className="sd-rise mt-6 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 font-avenir">
          <h3 className="text-[clamp(32px,3.6vw,52px)] font-medium uppercase leading-none tracking-[-0.03em]">
            {servicesTitle[0]}
            <br />
            {servicesTitle[1]}
          </h3>
          <p className="max-w-105 text-lg leading-relaxed text-ink-muted">{servicesIntro}</p>
        </div>
        <ul className="relative -mt-4 font-avenir">
          <span aria-hidden="true" className="sd-rule absolute inset-x-0 top-0 h-px bg-ink" />
          {site.services.map((service) => (
            <li
              key={service.id}
              className="service-row sd-rise flex items-center gap-6 border-b border-rule py-5 transition-[padding] duration-400 hover:pl-3"
            >
              <ServiceIcon id={service.id} />
              <div className="flex flex-col gap-1">
                <strong className="text-2xl font-medium">{service.title}</strong>
                <span className="text-[15px] text-ink-muted">{service.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Cherche le logo dans public/logos (svg, png ou webp) ; sans fichier, la carte affiche les initiales. */
function findLogo(slug: string | undefined) {
  if (!slug) return undefined;
  for (const extension of ["svg", "png", "webp"]) {
    const file = `/logos/${slug}.${extension}`;
    if (existsSync(path.join(process.cwd(), "public", file))) return file;
  }
  return undefined;
}

export function Career() {
  const missions: CareerMission[] = site.projects.map((project) => ({
    company: project.client,
    initials: project.initials,
    logoSrc: findLogo(project.logo),
    period: project.period,
    role: project.role,
    summary: project.summary,
    stack: project.stack,
  }));

  return (
    <section id="parcours" className={sectionSpacing}>
      <GhostWord>Parcours</GhostWord>
      <div className={`${container} relative flex flex-col gap-14`}>
        <Eyebrow>Parcours</Eyebrow>
        <h2 className="sd-rise text-[clamp(44px,6.6vw,96px)] font-medium uppercase leading-[0.95] tracking-[-0.03em]">
          Où j’ai bossé
        </h2>
        <div className="sd-rise flex flex-col gap-14">
          <CareerPicker missions={missions} />
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const phoneHref = `tel:+33${site.phone.replace(/\s/g, "").replace(/^0/, "")}`;
  const rows = [
    { label: "E-mail", value: site.email, action: <CopyButton value={site.email} label="Copier l’adresse e-mail" /> },
    {
      label: "Téléphone",
      value: site.phone,
      action: (
        <a href={phoneHref} className={pill}>
          Appeler
        </a>
      ),
    },
    {
      label: "LinkedIn",
      value: "Cédric Ngouné",
      action: (
        <a href={site.links.linkedin} target="_blank" rel="noopener" className={pill}>
          Ouvrir ↗
        </a>
      ),
    },
  ];

  return (
    <section id="contact" className={sectionSpacing}>
      <GhostWord>Contact</GhostWord>
      <div className={`${container} relative flex flex-col gap-12`}>
        <Eyebrow>Contact</Eyebrow>
        <h2 className={`${splitTitle} sd-rise`}>
          <span>Travaillons</span>
          <span className="self-end">
            <HandCircle padX={5} padY={16}>
              ensemble.
            </HandCircle>
          </span>
        </h2>
        <div className="sd-rise flex w-full items-start justify-end gap-6">
          <HandArrow className="mt-2 hidden h-17.5 w-37.5 shrink-0 md:block" />
          <div className="w-full max-w-160 border-t border-ink">
            {rows.map((row) => (
              <div key={row.label} className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-rule py-4 sm:grid-cols-[110px_1fr_auto]">
                <span className="text-xs uppercase tracking-[0.12em] text-ink-muted">{row.label}</span>
                <span className="col-start-1 row-start-2 text-[17px] sm:col-start-auto sm:row-start-auto">{row.value}</span>
                <span className="row-span-2 justify-self-end sm:row-span-1">{row.action}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Games() {
  return (
    <section id="jeu" aria-labelledby="jeu-titre" className="pb-20 pt-24 md:pt-32">
      <div className={`${container} flex flex-col gap-10`}>
        <Eyebrow>Petite pause</Eyebrow>
        <MiniGames />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className={`${container} border-t border-rule`}>
      <div className="flex flex-wrap items-center justify-between gap-4 py-8 text-xs uppercase tracking-[0.12em]">
        <span>
          © {new Date().getFullYear()} {site.fullname} · Tous droits réservés
        </span>
        <span className="normal-case tracking-normal">
          <VersionSwitch current="v2" />
        </span>
      </div>
    </footer>
  );
}
