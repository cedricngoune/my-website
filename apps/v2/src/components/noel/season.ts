"use client";

import { useEffect, useState } from "react";

/** Période des fêtes : du 1er décembre au 6 janvier inclus. */
export function isChristmasSeason(date = new Date()) {
  const month = date.getMonth();
  const day = date.getDate();
  return month === 11 || (month === 0 && day <= 6);
}

/** Vrai seulement côté navigateur, pendant la période des fêtes (évite les écarts d'hydratation). */
export function useChristmasSeason() {
  const [active, setActive] = useState(false);
  useEffect(() => setActive(isChristmasSeason()), []);
  return active;
}
