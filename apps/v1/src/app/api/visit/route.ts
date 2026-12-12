import { handleVisitAlert } from "@portfolio/content/src/visit-alert";

/** Alerte email à chaque nouvelle visite (une par appareil et par jour). */
export function POST(request: Request) {
  return handleVisitAlert(request, "Portfolio v1");
}
