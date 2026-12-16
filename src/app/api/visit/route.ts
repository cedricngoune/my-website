import { handleVisitAlert } from "@/src/content/visit-alert";

/** Alerte email à chaque nouvelle visite (une par appareil et par jour). */
export function POST(request: Request) {
  return handleVisitAlert(request, "Portfolio");
}
