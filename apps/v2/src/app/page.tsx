import { CustomCursor } from "@/src/components/custom-cursor";
import { About, Career, Contact, Footer, Games, Header, Hero, Intro, Marquee, Projects } from "@/src/components/grand/sections";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <a
        href="#projets"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-paper focus:px-5 focus:py-3"
      >
        Aller au contenu
      </a>
      <Header />
      <main className="overflow-x-clip bg-sand text-ink">
        <Hero />
        <Marquee />
        <Intro />
        <Projects />
        <About />
        <Career />
        <Contact />
        <Games />
      </main>
      <Footer />
    </>
  );
}
