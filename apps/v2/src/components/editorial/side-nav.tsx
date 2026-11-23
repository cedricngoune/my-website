"use client";

import { useEffect, useState } from "react";

export type NavItem = { id: string; label: string };
export type NavLink = { href: string; label: string };

/**
 * Menu latéral discret (colonne de gauche sur ordinateur, barre en haut sur mobile).
 * La rubrique visible à l'écran est soulignée d'un petit trait.
 */
export function SideNav({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="sticky top-0 z-20 w-full border-b border-rule bg-paper/95 backdrop-blur md:h-svh md:max-h-[900px] md:w-[150px] md:flex-none md:border-0 md:bg-transparent md:backdrop-blur-none">
      <div className="flex items-center justify-between gap-6 px-5 py-2 md:h-full md:flex-col md:items-start md:justify-center md:gap-8 md:py-10 md:pl-8 md:pr-0">
        <nav
          aria-label="Navigation principale"
          className="flex flex-wrap gap-x-5 md:flex-col md:gap-0.5"
        >
          {items.map((item) => {
            const isActive = item.id === active;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`flex min-h-10 items-center gap-2 text-sm tracking-[0.02em] transition-colors ${
                  isActive
                    ? "font-bold text-ink"
                    : "font-medium text-ink-muted hover:text-ink"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`hidden h-px bg-ink transition-[width] duration-200 md:block ${isActive ? "w-5" : "w-0"}`}
                />
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
