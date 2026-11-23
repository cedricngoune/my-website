/**
 * Grand aperçu d'un projet : le site lui-même, affiché en miniature.
 * Au survol (ou au focus clavier), un bouton « Voir le projet » apparaît par-dessus.
 */
export function ProjectPreview({ name, url }: { name: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener"
      aria-label={`Voir le projet ${name} (nouvel onglet)`}
      className="group relative block aspect-16/10 overflow-hidden rounded-3xl border border-rule bg-desk"
    >
      {/* Le site est rendu à 200 % puis réduit de moitié : on voit la page comme sur un écran d'ordinateur */}
      <iframe
        src={url}
        title={`Aperçu du site ${name}`}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-ink/55 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="rounded-full bg-paper px-6 py-3.5 text-[15px] font-semibold text-ink">
          Voir le projet <span aria-hidden="true">↗</span>
        </span>
      </span>
    </a>
  );
}
