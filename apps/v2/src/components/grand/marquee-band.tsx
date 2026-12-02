/** Deux bandeaux qui défilent en sens inverse : les services en lettres pleines, les technos en contour. */
export function MarqueeBand({ services, techs }: { services: string[]; techs: string[] }) {
  const rows = [
    { items: services, className: "" },
    { items: techs, className: "is-reverse marquee-outline" },
  ];

  return (
    <div
      aria-hidden="true"
      className="flex flex-col gap-2 overflow-hidden border-y border-ink py-6 text-[clamp(36px,5vw,72px)] font-medium uppercase leading-none tracking-[-0.03em]"
    >
      {rows.map((row, index) => (
        <div key={index} className={`marquee-track flex w-max ${row.className}`}>
          {[0, 1].map((copy) => (
            <span key={copy} className="whitespace-nowrap pr-8">
              {row.items.map((item) => `${item} • `).join("")}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
