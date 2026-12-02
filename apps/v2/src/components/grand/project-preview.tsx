import Image from "next/image";

/**
 * Grand aperçu d'un projet : une capture d'écran du site, optimisée par next/image
 * (WebP/AVIF à la bonne taille). Au survol, l'aperçu zoome légèrement.
 *
 * Sans capture (fichier absent de public/previews), on retombe sur le site en direct
 * dans une iframe : bien plus lent, car tout le site distant est chargé.
 */
export function ProjectPreview({
  name,
  url,
  image,
  active = true,
}: {
  name: string;
  url: string;
  image?: string;
  active?: boolean;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener"
      aria-label={`Voir le projet ${name} (nouvel onglet)`}
      aria-hidden={!active}
      tabIndex={active ? undefined : -1}
      className={`group absolute inset-0 block overflow-hidden rounded-2xl bg-sand-dark transition-opacity duration-500 ${
        active ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {image ? (
        <Image
          src={image}
          alt={`Aperçu du site ${name}`}
          fill
          sizes="(min-width: 768px) 60vw, 100vw"
          quality={80}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : active ? (
        /* Le site est rendu à 200 % puis réduit de moitié : on voit la page comme sur un écran d'ordinateur */
        <iframe
          src={url}
          title={`Aperçu du site ${name}`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0 transition-transform duration-700 ease-out group-hover:scale-[0.515]"
        />
      ) : null}
    </a>
  );
}
