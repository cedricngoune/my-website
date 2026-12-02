import { useId } from "react";

/**
 * Logo « pastille » : disque plein (couleur du texte) avec CN évidé.
 * Les lettres sont de vrais trous (masque), donc le fond se voit au travers,
 * y compris dans l'en-tête en mode « différence ».
 */
export function CnBadge({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="30 30 140 140" className={className} aria-hidden="true" focusable="false">
      <defs>
        <mask id={`cn-${id}`}>
          <rect x="30" y="30" width="140" height="140" fill="#fff" />
          <g transform="translate(100 100) scale(.62) translate(-65 -50)">
            <path d="M51 31.5A27 27 0 1 0 51 68.5" fill="none" stroke="#000" strokeWidth="13" />
            <polygon points="63.5,80 63.5,20 78,20 93.5,52 93.5,20 106.5,20 106.5,80 92,80 76.5,48 76.5,80" fill="#000" />
          </g>
        </mask>
      </defs>
      <circle cx="100" cy="100" r="70" fill="currentColor" mask={`url(#cn-${id})`} />
    </svg>
  );
}
