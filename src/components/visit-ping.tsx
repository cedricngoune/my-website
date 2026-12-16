"use client";

import { useEffect } from "react";

const DAY_KEY = "visit-alert-day";
const OFF_KEY = "visit-alert-off";

/**
 * Prévient Cédric par email d'une nouvelle visite (voir packages/content/src/visit-alert.ts).
 * Une seule fois par appareil et par jour : recharger la page ne renvoie rien.
 * Ouvrir le site avec ?moi désactive les alertes pour cet appareil.
 */
export function VisitPing() {
  useEffect(() => {
    try {
      if (new URLSearchParams(window.location.search).has("moi")) {
        localStorage.setItem(OFF_KEY, "1");
        return;
      }
      if (localStorage.getItem(OFF_KEY) || navigator.webdriver) return;

      const today = new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris" }).format(new Date());
      if (localStorage.getItem(DAY_KEY) === today) return;
      localStorage.setItem(DAY_KEY, today);

      fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path: window.location.pathname,
          referrer: document.referrer,
          screen: `${window.screen.width}×${window.screen.height}`,
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      /* localStorage bloqué : pas d'alerte, le site continue */
    }
  }, []);

  return null;
}
