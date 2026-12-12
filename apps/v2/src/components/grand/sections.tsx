import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { getSite, labels, type Lang } from "@portfolio/content";
import {
  CareerPicker,
  type CareerMission,
} from "@/src/components/grand/career-picker";
import { pill } from "@/src/components/grand/copy-button";
import { DecodeTitle } from "@/src/components/grand/decode-title";
import {
  HandArrow,
  HandCircle,
  HandUnderline,
} from "@/src/components/grand/hand-drawn";
import { Manifesto } from "@/src/components/grand/manifesto";
import { MarqueeBand } from "@/src/components/grand/marquee-band";
import { MiniGames } from "@/src/components/grand/mini-games";
import { ProjectsGrid, type Work } from "@/src/components/grand/projects-grid";
import { ScrollBadge } from "@/src/components/grand/scroll-badge";
import { ServiceIcon } from "@/src/components/grand/service-icon";
import { SiteHeader } from "@/src/components/grand/site-header";
import { container, splitTitle } from "@/src/components/grand/ui";

/** Chaque section reçoit la langue de la page (français par défaut, anglais sous /en) */
type SectionProps = { lang?: Lang };

const sectionSpacing = "relative pb-24 pt-24 md:pb-32 md:pt-36";

/** Mot géant très pâle qui glisse derrière la section pendant le défilement. */
function GhostWord({ children }: { children: string }) {
  return (
    <span aria-hidden="true" className="ghost-word">
      {children}
    </span>
  );
}

export function Header({ lang = "fr" }: SectionProps = {}) {
  const site = getSite(lang);
  return (
    <SiteHeader
      firstname={site.firstname}
      lastname="Ngouné"
      tips={site.tips}
      lang={lang}
    />
  );
}

export function Hero({ lang = "fr" }: SectionProps = {}) {
  const site = getSite(lang);
  const t = labels[lang];
  return (
    <section
      id="accueil"
      className={`${container} relative flex min-h-svh flex-col justify-end gap-10 pb-20 pt-36 md:justify-center md:pb-36 md:pt-28`}
    >
      <DecodeTitle
        lines={site.heroTitle}
        className="flex flex-col font-avenir md:px-[5vw] text-[clamp(40px,9.6vw,148px)] font-bold uppercase leading-[0.92] tracking-[-0.03em]"
      />
      <p className="load-fade self-end [--load-delay:1.3s] text-[clamp(22px,2.2vw,30px)] font-medium leading-snug tracking-[-0.01em]">
        {site.heroTagline.start}{" "}
        <HandUnderline delay={1.8}>{site.heroTagline.emphasis}</HandUnderline>
      </p>
      <div className="load-fade relative top-12 flex justify-end [--load-delay:1.6s] md:absolute md:top-auto md:bottom-8 md:right-12">
        <ScrollBadge href="#projets" text={t.scroll} label={t.scrollLabel} />
      </div>
    </section>
  );
}

export function Marquee({ lang = "fr" }: SectionProps = {}) {
  const site = getSite(lang);
  return (
    <MarqueeBand
      services={site.services.map((service) => service.title)}
      techs={site.marqueeTechs}
    />
  );
}

export function Intro({ lang = "fr" }: SectionProps = {}) {
  const site = getSite(lang);
  return <Manifesto text={site.manifesto} />;
}

export function Projects({ lang = "fr" }: SectionProps = {}) {
  const site = getSite(lang);
  const t = labels[lang];
  const works: Work[] = site.clientWorks.map((work) => ({ ...work }));

  return (
    <section id="projets" className="relative pb-40 pt-24 md:pb-56 md:pt-36">
      <GhostWord>{t.nav.projects}</GhostWord>
      <div className={`${container} relative flex flex-col gap-12`}>
        <h2 className="font-serif sd-rise text-[clamp(52px,7.6vw,112px)] font-normal leading-[0.95] tracking-[-0.015em]">
          {t.projectsTitle}
        </h2>
        <ProjectsGrid works={works} lang={lang} />
      </div>
    </section>
  );
}

export function About({ lang = "fr" }: SectionProps = {}) {
  const site = getSite(lang);
  const t = labels[lang];
  const { greeting, text, servicesTitle, servicesIntro } = site.aboutIntro;

  return (
    <section id="a-propos" className={sectionSpacing}>
      <GhostWord>{t.nav.about}</GhostWord>
      <div className={`${container} relative flex flex-col gap-14`}>
        <div className="grid items-center gap-12 font-avenir md:grid-cols-[minmax(0,760px)_320px] md:gap-16">
          <div className="flex flex-col gap-8">
            <h2 className="font-serif sd-rise text-[clamp(56px,9vw,136px)] font-normal leading-[0.92] tracking-[-0.015em]">
              {greeting[0]}
              <br />
              {greeting[1]}
            </h2>
            <p className="sd-rise max-w-155 text-[22px] leading-relaxed">
              {text.start}{" "}
              <HandCircle padX={12} padY={18}>
                {text.emphasis}
              </HandCircle>{" "}
              {text.end}
            </p>
          </div>
          <div className="sd-grow w-full max-w-[320px] overflow-hidden rounded-[28px]">
            <Image
              src={site.photo}
              alt={`${lang === "en" ? "Portrait of" : "Portrait de"} ${site.fullname}`}
              width={320}
              height={400}
              className="photo-faded aspect-4/5 w-full object-cover object-[50%_30%] grayscale"
            />
          </div>
        </div>

        <div className="sd-rise mt-6 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 font-avenir">
          <h3 className="font-serif text-[clamp(38px,4.2vw,60px)] font-normal leading-none tracking-[-0.01em]">
            {servicesTitle[0]}
            <br />
            {servicesTitle[1]}
          </h3>
          <p className="max-w-105 text-lg leading-relaxed text-ink-muted">
            {servicesIntro}
          </p>
        </div>
        <ul className="relative -mt-4 font-avenir">
          <span
            aria-hidden="true"
            className="sd-rule absolute inset-x-0 top-0 h-px bg-ink"
          />
          {site.services.map((service) => (
            <li
              key={service.id}
              className="service-row sd-rise flex items-center gap-6 border-b border-rule py-5 transition-[padding] duration-400 hover:pl-3"
            >
              <ServiceIcon id={service.id} />
              <div className="flex flex-col gap-1">
                <strong className="text-2xl font-medium">
                  {service.title}
                </strong>
                <span className="text-[15px] text-ink-muted">
                  {service.text}
                </span>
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

export function Career({ lang = "fr" }: SectionProps = {}) {
  const site = getSite(lang);
  const t = labels[lang];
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
      <GhostWord>{t.nav.career}</GhostWord>
      <div className={`${container} relative flex flex-col gap-14`}>
        <h2 className="font-serif sd-rise text-[clamp(52px,7.6vw,112px)] font-normal leading-[0.95] tracking-[-0.015em]">
          {t.careerTitle}
        </h2>
        <div className="sd-rise flex flex-col gap-14">
          <CareerPicker missions={missions} />
        </div>
      </div>
    </section>
  );
}

export function Contact({ lang = "fr" }: SectionProps = {}) {
  const site = getSite(lang);
  const t = labels[lang];
  const phoneHref = `tel:+33${site.phone.replace(/\s/g, "").replace(/^0/, "")}`;
  const rows = [
    {
      label: t.email,
      value: site.email,
      action: (
        <a
          href={`mailto:${site.email}`}
          className={pill}
          aria-label={`${t.writeMeLabel} : ${site.email}`}
        >
          {t.writeMe}
        </a>
      ),
    },
    {
      label: t.phone,
      value: site.phone,
      action: (
        <a href={phoneHref} className={pill}>
          {t.call}
        </a>
      ),
    },
    {
      label: "LinkedIn",
      value: "Cédric Ngouné",
      action: (
        <a
          href={site.links.linkedin}
          target="_blank"
          rel="noopener"
          className={pill}
        >
          {t.open}
        </a>
      ),
    },
  ];

  return (
    <section id="contact" className={sectionSpacing}>
      <GhostWord>{t.nav.contact}</GhostWord>
      <div className={`${container} relative flex flex-col gap-12`}>
        <h2 className={`${splitTitle.replace("font-medium uppercase", "font-serif font-normal").replace("tracking-[-0.035em]", "tracking-[-0.015em]")} sd-rise`}>
          <span>{t.contactTitle[0]}</span>
          <span className="self-end">
            <HandCircle padX={5} padY={16}>
              {t.contactTitle[1]}
            </HandCircle>
          </span>
        </h2>
        <div className="sd-rise flex w-full items-start justify-end gap-6">
          <HandArrow className="mt-2 hidden h-17.5 w-37.5 shrink-0 md:block" />
          <div className="w-full max-w-160 border-t border-ink">
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-rule py-4 sm:grid-cols-[110px_1fr_auto]"
              >
                <span className="text-xs uppercase tracking-[0.12em] text-ink-muted">
                  {row.label}
                </span>
                <span className="col-start-1 row-start-2 text-[17px] sm:col-start-auto sm:row-start-auto">
                  {row.value}
                </span>
                <span className="row-span-2 justify-self-end sm:row-span-1">
                  {row.action}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Games({ lang = "fr" }: SectionProps = {}) {
  const t = labels[lang];
  return (
    <section
      id="jeu"
      aria-labelledby="jeu-titre"
      className="pb-20 pt-24 md:pt-32"
    >
      <div className={`${container} flex flex-col gap-10`}>
        <MiniGames lang={lang} />
      </div>
    </section>
  );
}

export function Footer({ lang = "fr" }: SectionProps = {}) {
  const site = getSite(lang);
  const t = labels[lang];
  return (
    <footer className={`${container} border-t border-rule`}>
      <div className="flex flex-wrap items-center justify-between gap-4 py-8 text-xs uppercase tracking-[0.12em]">
        <span>
          © {new Date().getFullYear()} {site.fullname} · {t.rights}
        </span>
      </div>
    </footer>
  );
}
