"use client";

import { labels, type Lang } from "@portfolio/content/src/labels";
import { LANG_KEY } from "@/src/components/grand/lang-init";

const options: { id: Lang; label: string }[] = [
  { id: "fr", label: "FR" },
  { id: "en", label: "EN" },
];

export function LangSwitch({ lang }: { lang: Lang }) {
  const remember = (id: Lang) => {
    try {
      localStorage.setItem(LANG_KEY, id);
    } catch {}
  };

  return (
    <nav
      aria-label={labels[lang].language}
      className="flex shrink-0 rounded-full border border-current p-0.5 text-[11px] tracking-[0.08em] md:text-[12px]"
    >
      {options.map((option) =>
        option.id === lang ? (
          <span
            key={option.id}
            aria-current="page"
            className="rounded-full bg-current px-2.5 py-1.5 md:px-3"
          >
            <span className="text-black">{option.label}</span>
          </span>
        ) : (
          <a
            key={option.id}
            href={labels[option.id].home}
            hrefLang={option.id}
            lang={option.id}
            onClick={() => remember(option.id)}
            className="rounded-full px-2.5 py-1.5 opacity-70 transition-opacity hover:opacity-100 md:px-3"
          >
            {option.label}
          </a>
        ),
      )}
    </nav>
  );
}
