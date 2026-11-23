import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { site } from "@portfolio/content";
import {
  CareerPicker,
  type CareerMission,
} from "@/src/components/editorial/career-picker";
import { ProjectPreview } from "@/src/components/editorial/project-preview";
import { TypedPhrases } from "@/src/components/editorial/typed-phrases";

const container = "mx-auto max-w-[1240px] px-5 sm:px-10";
const displayTitle =
  "font-display font-black uppercase leading-[0.9] tracking-[-0.03em] [font-stretch:125%]";

export function Hero() {
  return (
    <section
      id="accueil"
      className={`${container} @container flex flex-col gap-6 pt-16 md:pt-30`}
    >
      <h1
        className={`${displayTitle} text-[clamp(34px,10cqi,148px)] leading-[0.86] tracking-[-0.035em]`}
      >
        {site.heroTitle[0]}
        <br />
        {site.heroTitle[1]}
      </h1>
      <TypedPhrases prefix={site.typedPrefix} phrases={site.typedPhrases} />
    </section>
  );
}

export function About() {
  return (
    <section
      id="qui-suis-je"
      className={`${container} flex scroll-mt-16 flex-col gap-10 py-28`}
    >
      <h2 className={`${displayTitle} text-[clamp(30px,7vw,92px)]`}>
        Qui suis-je ?
      </h2>
      <div className="flex flex-wrap items-start gap-14">
        <div className="flex min-w-0 flex-[3_1_420px] flex-col gap-5.5">
          <p className="text-[22px] font-medium leading-normal">
            {site.whoAmI.lead}
          </p>
          {site.whoAmI.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-[19px] leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
        <Image
          src={site.photo}
          alt={`Portrait de ${site.fullname}`}
          width={420}
          height={525}
          className="aspect-4/5 w-full min-w-0 max-w-[420px] flex-[2_1_280px] object-cover object-[50%_20%] grayscale contrast-[1.08]"
        />
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section
      id="projets"
      className={`${container} flex scroll-mt-16 flex-col gap-8 pb-28`}
    >
      <h2
        className={`${displayTitle} flex items-center justify-between text-[clamp(34px,10vw,156px)]`}
      >
        <span aria-hidden="true" className="size-3.5 bg-ink" />
        <span>P</span>
        <span>RO</span>
        <span>JETS</span>
        <span aria-hidden="true" className="size-3.5 bg-ink" />
      </h2>
      {/* Bandeau qui défile lentement ; les croix tournent sur elles-mêmes */}
      <div className="overflow-hidden py-2">
        <p className="sr-only">{site.approach.join(", ")}</p>
        <div aria-hidden="true" className="approach-track flex w-max">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center gap-12 pr-12 text-md font-medium text-gray-500"
            >
              {[...site.approach, ...site.approach].map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className="flex items-center gap-12"
                >
                  <span>{word}</span>
                  <span className="spin-cross text-xl">✕</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {site.clientWorks.map((work, index) => {
        const [firstWord, ...rest] = work.name.split(" ");
        return (
          <article
            key={work.name}
            className={`mt-6 flex flex-wrap items-end gap-8 ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
          >
            <div className="min-w-0 flex-[4_1_560px]">
              <ProjectPreview name={work.name} url={work.url} />
            </div>
            <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-3">
              <h3 className="flex items-baseline gap-2.5">
                <sup className="text-[13px]">
                  {String(index + 1).padStart(2, "0")}
                </sup>
                <span className="text-4xl font-semibold">
                  {firstWord} <em>{rest.join(" ")}</em>
                </span>
              </h3>
              <p className="text-[17px] leading-relaxed text-[#3a3a3a]">
                {work.description}
                {work.status === "Projet démo" ? <em> Projet démo.</em> : null}
              </p>
            </div>
          </article>
        );
      })}

      <a
        href="#contact"
        className="group mt-10 flex min-h-14 w-full max-w-[720px] items-center justify-center gap-3.5 self-center rounded-full border border-ink text-sm font-bold uppercase tracking-[0.08em] transition-colors hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper"
      >
        Me confier un projet{" "}
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-500 ease-out group-hover:rotate-180 group-focus-visible:rotate-180 motion-reduce:transition-none"
        >
          ✕
        </span>
      </a>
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
    <section id="ou-j-ai-bosse" className="scroll-mt-16 border-t border-ink">
      <div className={`${container} flex flex-col gap-10 py-24`}>
        <h2
          className={`${displayTitle} flex flex-wrap items-center justify-between gap-4 text-[clamp(34px,8.4vw,132px)]`}
        >
          <span>Où j’ai</span>
          <span className="flex items-center gap-3 font-extralight">
            (
            <span className="max-w-[200px] text-center font-sans text-[15px] font-normal normal-case leading-snug tracking-normal [font-stretch:100%]">
              {site.career.quote}
            </span>
            )
          </span>
          <span>bossé</span>
        </h2>
        <div className="flex flex-wrap gap-8 leading-relaxed text-[#3a3a3a]">
          <p className="min-w-0 flex-[2_1_300px]">{site.career.intro}</p>
        </div>
        <CareerPicker missions={missions} />
      </div>
    </section>
  );
}

export function Contact() {
  const phoneHref = `tel:+33${site.phone.replace(/\s/g, "").replace(/^0/, "")}`;

  return (
    <section id="contact" className="scroll-mt-16 border-t border-rule">
      <div className={`${container} flex flex-col gap-12 pb-10 pt-20`}>
        <h2
          className={`${displayTitle} flex justify-between text-[clamp(34px,10vw,156px)]`}
        >
          <span>C</span>
          <span>ON</span>
          <span>TACT</span>
        </h2>
        <div className="flex flex-wrap gap-8 text-[17px] leading-relaxed">
          <p className="min-w-0 flex-[2_1_340px]">{site.contact.text}</p>
          <div className="flex min-w-0 flex-[1_1_240px] flex-col items-start gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-13.5 items-center rounded-full bg-ink px-6.5 text-[15px] font-bold text-paper transition-opacity hover:opacity-85"
            >
              {site.contact.cta} <span aria-hidden="true">&nbsp;↗</span>
            </a>
            <a href={phoneHref} className="underline-offset-4 hover:underline">
              {site.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
