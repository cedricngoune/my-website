/**
 * Grand aperçu d'un projet : le site lui-même, affiché en miniature.
 * Au survol, l'aperçu zoome légèrement.
 */
export function ProjectPreview({
  name,
  url,
  linkLabel = `Voir le projet ${name} (nouvel onglet)`,
  previewTitle = `Aperçu du site ${name}`,
}: {
  name: string;
  url: string;
  linkLabel?: string;
  previewTitle?: string;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener"
      aria-label={linkLabel}
      className="group relative block aspect-16/10 overflow-hidden rounded-2xl bg-sand-dark"
    >
      {/* Le site est rendu à 200 % puis réduit de moitié : on voit la page comme sur un écran d'ordinateur */}
      <iframe
        src={url}
        title={previewTitle}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0 transition-transform duration-700 ease-out group-hover:scale-[0.515]"
      />
    </a>
  );
}
