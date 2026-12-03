/** Badge rond « Défiler » qui tourne lentement, avec une flèche au centre. */
export function ScrollBadge({
  href,
  text = "DÉFILER · DÉFILER · DÉFILER ·",
  label = "Défiler vers la suite",
}: {
  href: string;
  text?: string;
  label?: string;
}) {
  return (
    <a href={href} aria-label={label} className="relative block size-28 shrink-0 text-ink">
      <svg aria-hidden="true" viewBox="0 0 112 112" className="badge-spin size-28">
        <defs>
          <path id="scroll-badge-path" d="M56 56m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0" />
        </defs>
        <text fontSize="10.5" letterSpacing="3" fill="currentColor">
          <textPath href="#scroll-badge-path">{text}</textPath>
        </text>
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="absolute left-11 top-11 size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      >
        <path d="M12 4v16M6 14l6 6 6-6" />
      </svg>
    </a>
  );
}
