/**
 * Alerte email à chaque nouvelle visite du portfolio (v1 et v2).
 *
 * Utilisé par la route POST /api/visit de chaque site. L'envoi passe par Resend
 * (https://resend.com) avec les variables d'environnement :
 *   - RESEND_API_KEY   (obligatoire : sans elle, rien n'est envoyé et le site marche normalement)
 *   - VISIT_ALERT_TO   (facultatif, par défaut l'email du site)
 *   - VISIT_ALERT_FROM (facultatif, par défaut l'expéditeur de test de Resend)
 *
 * Anti-doublon : le navigateur ne prévient qu'une fois par jour (localStorage, côté client),
 * et ce serveur pose aussi un cookie d'un jour qui bloque un second envoi.
 * Aucune adresse IP n'est transmise dans l'email.
 */
import { site } from "./site";

const COOKIE = "visit_alert";
const TZ = "Europe/Paris";

/** Robots, aperçus de liens et outils automatiques : jamais d'alerte. */
const BOT_UA =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|slack|linkedin|embedly|vercel|lighthouse|pagespeed|headless|phantom|puppeteer|playwright|selenium|curl|wget|python|node-fetch|axios|go-http|java\/|httpclient|monitor|uptime|pingdom|semrush|ahrefs|bing|yandex|baidu|duckduck|petal|bytespider|gptbot|chatgpt|claude|anthropic|perplexity|ccbot/i;

type VisitPayload = {
  path?: unknown;
  referrer?: unknown;
  screen?: unknown;
};

/** Date du jour à Paris, au format AAAA-MM-JJ. */
function parisDay(date = new Date()) {
  return new Intl.DateTimeFormat("fr-CA", { timeZone: TZ }).format(date);
}

function text(value: unknown, max = 200) {
  return typeof value === "string" ? value.slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function describeDevice(ua: string) {
  const device = /ipad|tablet/i.test(ua) || (/android/i.test(ua) && !/mobile/i.test(ua))
    ? "Tablette"
    : /mobi|iphone|ipod|android/i.test(ua)
      ? "Mobile"
      : "Ordinateur";

  const os = /iphone|ipad|ipod/i.test(ua)
    ? "iOS"
    : /android/i.test(ua)
      ? "Android"
      : /windows/i.test(ua)
        ? "Windows"
        : /mac os x|macintosh/i.test(ua)
          ? "macOS"
          : /cros/i.test(ua)
            ? "ChromeOS"
            : /linux/i.test(ua)
              ? "Linux"
              : "Système inconnu";

  const browser = /edg\//i.test(ua)
    ? "Edge"
    : /opr\/|opera/i.test(ua)
      ? "Opera"
      : /samsungbrowser/i.test(ua)
        ? "Samsung Internet"
        : /firefox|fxios/i.test(ua)
          ? "Firefox"
          : /chrome|crios/i.test(ua)
            ? "Chrome"
            : /safari/i.test(ua)
              ? "Safari"
              : "Navigateur inconnu";

  return { device, os, browser };
}

function describeReferrer(referrer: string, host: string) {
  if (!referrer) return "Accès direct (lien tapé, favori, appli…)";
  try {
    const url = new URL(referrer);
    if (url.host === host) return "Accès direct";
    return url.hostname.replace(/^www\./, "");
  } catch {
    return "Inconnu";
  }
}

function describePlace(headers: Headers) {
  const code = headers.get("x-vercel-ip-country") ?? "";
  const rawCity = headers.get("x-vercel-ip-city") ?? "";
  let city = "";
  try {
    city = decodeURIComponent(rawCity);
  } catch {
    city = rawCity;
  }
  if (!code) return "Inconnu";
  let country = code;
  try {
    country = new Intl.DisplayNames(["fr"], { type: "region" }).of(code) ?? code;
  } catch {
    /* garde le code pays */
  }
  const flag = /^[A-Z]{2}$/.test(code)
    ? String.fromCodePoint(...[...code].map((c) => 0x1f1a5 + c.charCodeAt(0)))
    : "";
  return [flag, city ? `${city}, ${country}` : country].filter(Boolean).join(" ");
}

const empty = () => new Response(null, { status: 204 });

/**
 * Traite POST /api/visit : vérifie que c'est un vrai visiteur, pas déjà signalé aujourd'hui,
 * puis envoie l'email. Répond toujours 204 pour ne rien révéler au visiteur.
 */
export async function handleVisitAlert(request: Request, siteName: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return empty();

  const headers = request.headers;
  const ua = headers.get("user-agent") ?? "";
  if (!ua || BOT_UA.test(ua)) return empty();

  // Seules les pages du site lui-même peuvent déclencher une alerte
  const host = headers.get("host") ?? "";
  const origin = headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== host) return empty();
    } catch {
      return empty();
    }
  }

  // Contrôle serveur : déjà signalé aujourd'hui pour cet appareil
  const today = parisDay();
  const cookies = headers.get("cookie") ?? "";
  if (cookies.split(/;\s*/).includes(`${COOKIE}=${today}`)) return empty();

  let payload: VisitPayload = {};
  try {
    payload = (await request.json()) as VisitPayload;
  } catch {
    /* corps vide ou invalide : on garde les infos des en-têtes */
  }

  const path = text(payload.path) || "/";
  const lang = path === "/en" || path.startsWith("/en/") ? "Anglais (EN)" : "Français (FR)";
  const { device, os, browser } = describeDevice(ua);
  const screen = text(payload.screen, 20);
  const when = new Intl.DateTimeFormat("fr-FR", {
    timeZone: TZ,
    dateStyle: "full",
    timeStyle: "short",
  }).format(new Date());
  const place = describePlace(headers);
  const from = describeReferrer(text(payload.referrer, 500), host);

  const rows: [string, string][] = [
    ["Site", `${siteName} (${host})`],
    ["Page", path],
    ["Langue", lang],
    ["Quand", `${when} (heure de Paris)`],
    ["Où", place],
    ["Appareil", `${device} · ${os} · ${browser}${screen ? ` · écran ${screen}` : ""}`],
    ["Venu de", from],
  ];

  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#111">
<p style="font-size:18px;margin:0 0 12px">👀 Quelqu'un visite ton portfolio</p>
<table style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#666;vertical-align:top">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>
<p style="margin-top:16px;font-size:12px;color:#888">Une seule alerte par appareil et par jour. Pour ne plus être compté toi-même, ouvre une fois le site avec ?moi à la fin de l'adresse.</p>
</div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.VISIT_ALERT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [process.env.VISIT_ALERT_TO || site.email],
      subject: `Nouvelle visite : ${place} · ${device} · ${path}`,
      html,
      text: rows.map(([k, v]) => `${k} : ${v}`).join("\n"),
    }),
  }).catch((error: unknown) => {
    console.error("[visit-alert] envoi impossible", error);
    return null;
  });

  if (res && !res.ok) console.error("[visit-alert] Resend a refusé l'envoi", res.status, await res.text());

  const response = empty();
  response.headers.set(
    "Set-Cookie",
    `${COOKIE}=${today}; Path=/; Max-Age=86400; HttpOnly; Secure; SameSite=Lax`,
  );
  return response;
}
