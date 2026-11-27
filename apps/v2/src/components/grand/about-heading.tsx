"use client";

import type React from "react";
import Image from "next/image";
import { splitTitle } from "@/src/components/grand/ui";
import { useScrollProgress } from "@/src/components/grand/use-scroll-progress";

const MAX_SHIFT = 160; // écart maximal (px) entre les deux lignes au début de l'animation

/**
 * « Hey, je suis / Cédric. » : les deux lignes partent resserrées et s'écartent en descendant.
 * La photo, en noir et blanc avec des bords fondus, « se révèle » comme un tirage qu'on développe :
 * pâle et petite au départ, elle se précise et grandit. L'inverse en remontant.
 */
export function AboutHeading({ lines, photo, name }: { lines: string[]; photo: string; name: string }) {
  const [ref, progress] = useScrollProgress<HTMLHeadingElement>();
  const shift = Math.round((1 - progress) * MAX_SHIFT);
  const photoVars = {
    "--photo-scale": `scale(${0.85 + 0.2 * progress})`,
    "--photo-fade": `${38 + 30 * progress}%`,
    filter: `grayscale(1) contrast(${0.75 + 0.3 * progress}) brightness(${1.45 - 0.45 * progress})`,
  } as React.CSSProperties;

  return (
    <h2 ref={ref} className={`${splitTitle} relative`}>
      <span className="relative z-10 block" style={{ transform: `translateX(min(${shift}px, 8vw))` }}>
        {lines[0]}
      </span>
      <span className="relative z-10 block self-end" style={{ transform: `translateX(max(-${shift}px, -8vw))` }}>
        {lines[1]}
      </span>
      <Image
        src={photo}
        alt={`Portrait de ${name}`}
        width={320}
        height={400}
        className="photo-faded mt-6 aspect-[4/5] w-[220px] origin-top-left object-cover object-[50%_30%] [transform:var(--photo-scale)] md:absolute md:left-1/2 md:top-1/2 md:z-0 md:mt-0 md:w-[clamp(200px,24vw,340px)] md:origin-center md:[transform:translate(-50%,-50%)_var(--photo-scale)]"
        style={photoVars}
      />
    </h2>
  );
}
