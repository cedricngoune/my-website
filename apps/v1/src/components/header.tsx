import { ThemeToggle } from "@/src/components/animations/theme-toggle";
import { site } from "@/src/content/site";

/** Barre haute : bascule de thème, comme dans la maquette. */
export function Header() {
  return (
    <header
      data-header
      data-scrolled="false"
      className="fixed inset-x-0 top-0 z-30 border-b border-transparent transition-colors duration-300 data-[scrolled=true]:border-border data-[scrolled=true]:bg-background/85 data-[scrolled=true]:backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[92rem] items-center justify-between px-6 py-4 sm:px-10 xl:pl-56">
        <a
          href="#accueil"
          className="font-mono text-xs tracking-widest text-foreground-muted transition-colors hover:text-accent xl:opacity-0"
        >
          {site.initial}
        </a>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
