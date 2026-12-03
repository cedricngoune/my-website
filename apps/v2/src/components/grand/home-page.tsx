import { labels, type Lang } from "@portfolio/content";
import { CustomCursor } from "@/src/components/custom-cursor";
import { About, Career, Contact, Footer, Games, Header, Hero, Intro, Marquee, Projects } from "@/src/components/grand/sections";

/** La page d'accueil complète, en français (/) ou en anglais (/en). */
export function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <CustomCursor />
      <a
        href="#projets"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-paper focus:px-5 focus:py-3"
      >
        {labels[lang].skipToContent}
      </a>
      <Header lang={lang} />
      <main className="overflow-x-clip bg-sand text-ink">
        <Hero lang={lang} />
        <Marquee lang={lang} />
        <Intro lang={lang} />
        <Projects lang={lang} />
        <About lang={lang} />
        <Career lang={lang} />
        <Contact lang={lang} />
        <Games lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
