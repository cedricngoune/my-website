import Image from "next/image";

/**
 * Grand aperçu d'un projet : un visuel du site s'il existe, sinon le site lui-même en miniature.
 * Au survol, l'aperçu zoome légèrement et le cercle du curseur affiche une flèche ↗ (voir custom-cursor.tsx).
 */

export function ProjectPreview({
  name,
  url,
  image,
  linkLabel = `Voir le projet ${name} (nouvel onglet)`,
  previewTitle = `Aperçu du site ${name}`,
}: {
  name: string;
  url: string;
  image?: string;
  linkLabel?: string;
  previewTitle?: string;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener"
      aria-label={linkLabel}
      data-cursor-arrow
      className="group relative block aspect-4/3 overflow-hidden rounded-2xl bg-sand-dark"
    >
      {image ? (
        <Image
          src={image}
          alt={previewTitle}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        /* Le site est rendu à 200 % puis réduit de moitié : on voit la page comme sur un écran d'ordinateur */
        <iframe
          src={url}
          title={previewTitle}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0 transition-transform duration-700 ease-out group-hover:scale-[0.515]"
        />
      )}
    </a>
  );
}
