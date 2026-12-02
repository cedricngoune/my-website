const navLinks = [
  { href: "#projets", label: "Projets" },
  { href: "#a-propos", label: "À propos" },
  { href: "#parcours", label: "Parcours" },
  { href: "#contact", label: "Contact" },
];

/**
 * Menu en haut de l’écran (fixe à partir de la tablette). Il s’inverse selon le fond qu'il survole
 * (mode « différence ») et une fine barre montre l'avancée de la lecture.
 */
export function SiteHeader({ firstname, lastname }: { firstname: string; lastname: string }) {
  return (
    <header className="site-header absolute inset-x-0 top-0 z-40 md:fixed">
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-start justify-between gap-6 px-6 py-6 md:px-12">
        <a href="#accueil" className="text-lg font-medium uppercase leading-tight tracking-[0.02em]">
          {firstname}
          <br />
          {lastname}
        </a>
        <nav
          aria-label="Navigation principale"
          className="flex flex-wrap gap-x-4 gap-y-2 text-[12px] uppercase tracking-[0.12em] md:gap-10 md:text-[13px]"
        >
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-opacity hover:opacity-60">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <span aria-hidden="true" className="read-progress block h-0.5 bg-white" style={{ transform: "scaleX(0)" }} />
    </header>
  );
}
