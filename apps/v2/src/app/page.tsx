import { site } from "@portfolio/content";
import {
  About,
  Career,
  Contact,
  Hero,
  Projects,
} from "@/src/components/editorial/sections";
import { SideNav } from "@/src/components/editorial/side-nav";
import { VersionSwitch } from "@/src/components/version-switch";

const navItems = [
  { id: "accueil", label: "Accueil" },
  { id: "projets", label: "Projets" },
  { id: "ou-j-ai-bosse", label: "Où j’ai bossé" },
  { id: "contact", label: "Contact" },
];

export default function Home() {
  return (
    <div className="flex flex-wrap items-start overflow-x-clip bg-paper text-ink md:flex-nowrap">
      <SideNav items={navItems} />
      <div className="w-full min-w-0 md:w-auto md:flex-1">
        <main>
          <Hero />
          <About />
          <Projects />
          <Career />
          <Contact />
        </main>
        <footer className="mx-auto flex max-w-310 flex-wrap items-center justify-between gap-4 border-t border-rule px-5 py-8 text-sm text-ink-muted sm:px-10">
          <span className="flex gap-4">
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener"
              className="hover:text-ink"
            >
              LinkedIn ↗
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener"
              className="hover:text-ink"
            >
              GitHub ↗
            </a>
          </span>
          <span>
            © {new Date().getFullYear()} {site.fullname}
          </span>
          <VersionSwitch current="v2" />
        </footer>
      </div>
    </div>
  );
}
