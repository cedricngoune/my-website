import { existsSync } from "node:fs";
import path from "node:path";
import { site } from "@portfolio/content";
import { AboutHeading } from "@/src/components/grand/about-heading";
import { CareerPicker, type CareerMission } from "@/src/components/grand/career-picker";
import { CopyButton, pill } from "@/src/components/grand/copy-button";
import { Manifesto } from "@/src/components/grand/manifesto";
import { DecodeTitle } from "@/src/components/grand/decode-title";
import { ScrollHint } from "@/src/components/grand/scroll-hint";
import { ProjectsShowcase, type Work } from "@/src/components/grand/projects-showcase";
import { Eyebrow, container, splitTitle } from "@/src/components/grand/ui";
import { VersionSwitch } from "@/src/components/version-switch";

const navLinks = [
  { href: "#projets", label: "Projets" },
  { href: "#a-propos", label: "À propos" },
  { href: "#parcours", label: "Parcours" },
  { href: "#contact", label: "Contact" },
];

const smallCaps = "text-xs uppercase tracking-[0.12em]";

export function Hero() {
  return (
    <section id="accueil" className={`${container} flex min-h-svh flex-col justify-between gap-16 py-8`}>
      <header className="load-fade flex flex-wrap items-start justify-between gap-6 [--load-delay:1.45s]">
        <a href="#accueil" className="text-lg font-medium uppercase leading-tight tracking-[0.02em]">
          {site.firstname}
          <br />
          Ngouné
        </a>
        <nav aria-label="Navigation principale" className="flex flex-wrap gap-x-4 gap-y-2 text-[12px] uppercase tracking-[0.12em] md:gap-10 md:text-[13px]">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-opacity hover:opacity-60">
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="flex flex-col gap-7">
        <DecodeTitle lines={site.heroTitle} />
        <p className="load-fade self-end [--load-delay:1.3s] text-[clamp(22px,2.2vw,30px)] font-medium leading-snug tracking-[-0.01em]">
          {site.heroTagline.start} <span className="border-b-2 border-ink">{site.heroTagline.emphasis}</span>
        </p>
      </div>

      <div className={`load-fade grid items-end gap-6 [--load-delay:1.45s] md:grid-cols-2 ${smallCaps}`}>
        <p className="leading-[1.7]">
          {site.job}
          <br />
          Le Vésinet, Île-de-France
        </p>
        <ScrollHint />
      </div>
    </section>
  );
}

export function Intro() {
  return <Manifesto text={site.manifesto} />;
}

export function Projects() {
  const works: Work[] = site.clientWorks.map(({ preview, ...work }) => ({
    ...work,
    image: findPreview(preview),
  }));

  return (
    <section id="projets" className={`${container} flex min-h-svh scroll-mt-0 flex-col gap-12 pb-24 pt-24 md:pb-32 md:pt-36`} data-reveal>
      <Eyebrow>Projets</Eyebrow>
      <ProjectsShowcase works={works} />
    </section>
  );
}

export function About() {
  return (
    <section id="a-propos" className={`${container} flex min-h-svh flex-col gap-14 overflow-x-clip pb-24 pt-24 md:pb-32 md:pt-36`} data-reveal>
      <Eyebrow>À propos</Eyebrow>
      <AboutHeading lines={site.aboutIntro.greeting} photo={site.photo} name={site.fullname} />
      <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-16">
        <p className="max-w-[560px] text-[22px] leading-relaxed md:col-span-2">{site.aboutIntro.text}</p>
        <p className="text-[17px] leading-[1.7] text-ink-muted">{site.aboutIntro.tech}</p>
      </div>
    </section>
  );
}

/** Capture d'écran du projet dans public/previews ; sans fichier, l'aperçu retombe sur le site en direct. */
function findPreview(slug: string | undefined) {
  if (!slug) return undefined;
  const file = `/previews/${slug}.webp`;
  return existsSync(path.join(process.cwd(), "public", file)) ? file : undefined;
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
    <section id="parcours" className={`${container} flex min-h-svh flex-col gap-14 pb-24 pt-24 md:pb-32 md:pt-36`} data-reveal>
      <Eyebrow>Parcours</Eyebrow>
      <h2 className="text-[clamp(44px,6.6vw,96px)] font-medium uppercase leading-[0.95] tracking-[-0.03em]">
        Où j’ai bossé
      </h2>
      <CareerPicker missions={missions} />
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
    <section id="contact" className={`${container} flex min-h-svh flex-col justify-between gap-12 pb-8 pt-24 md:pt-36`} data-reveal>
      <Eyebrow>Contact</Eyebrow>
      <h2 className={splitTitle}>
        <span>Travaillons</span>
        <span className="self-end">ensemble.</span>
      </h2>
      <div className="w-full max-w-[640px] self-end border-t border-ink">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-rule py-4 sm:grid-cols-[110px_1fr_auto]">
            <span className={`${smallCaps} text-ink-muted`}>{row.label}</span>
            <span className="col-start-1 row-start-2 text-[17px] sm:col-start-auto sm:row-start-auto">{row.value}</span>
            <span className="row-span-2 justify-self-end sm:row-span-1">{row.action}</span>
          </div>
        ))}
      </div>
      <footer className={`grid items-center gap-4 md:grid-cols-2 ${smallCaps}`}>
        <span>Le Vésinet, Île-de-France</span>
        <span className="flex flex-wrap items-center gap-4 normal-case tracking-normal md:justify-end">
          © {new Date().getFullYear()} {site.fullname}
          <VersionSwitch current="v2" />
        </span>
      </footer>
    </section>
  );
}
