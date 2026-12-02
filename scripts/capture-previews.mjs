/**
 * Capture d'écran des projets clients (site.clientWorks) pour la section Projets de la v2.
 * Écrit apps/v2/public/previews/<preview>.webp (1440 × 900, 16/10).
 *
 * Usage : yarn previews
 * Utilise le Chrome installé sur la machine (ou CHROME_PATH=/chemin/vers/chrome).
 */
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "apps/v2/public/previews");

// Les couples url / preview sont lus directement dans le contenu partagé
const content = await readFile(path.join(root, "packages/content/src/site.ts"), "utf8");
const works = [...content.matchAll(/url:\s*"([^"]+)",\s*(?:\/\*\*[^*]*\*\/\s*)?preview:\s*"([^"]+)"/g)].map(
  ([, url, slug]) => ({ url, slug }),
);
if (works.length === 0) throw new Error("Aucun projet avec « preview » trouvé dans site.ts");

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" },
);
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, locale: "fr-FR" });
await mkdir(outDir, { recursive: true });

for (const { url, slug } of works) {
  await page.goto(url, { waitUntil: "load", timeout: 60_000 });
  await page.waitForTimeout(3_000); // animations d'entrée, polices, images (et popups différées)
  await hidePopups(page);
  const png = await page.screenshot({ type: "png" });
  const file = path.join(outDir, `${slug}.webp`);
  const { size } = await sharp(png).webp({ quality: 80 }).toFile(file);
  console.log(`${slug}.webp  ${(size / 1024).toFixed(0)} Ko  ← ${url}`);
}

await browser.close();

/**
 * Retire les popups (newsletter, cookies, fenêtres modales) avant la capture :
 * touche Échap, puis masquage des boîtes de dialogue et des calques fixes
 * qui couvrent une grande partie de l'écran. L'en-tête fixe, petit, est gardé.
 */
async function hidePopups(page) {
  await page.keyboard.press("Escape").catch(() => {});
  await page.evaluate(() => {
    const popupPattern = /newsletter|popup|pop-up|modal|klaviyo|privy|omnisend|mailchimp|sendinblue|brevo|cookie|consent|overlay|lightbox/i;
    const hide = (element) => element.style.setProperty("display", "none", "important");
    const screenArea = window.innerWidth * window.innerHeight;

    for (const element of document.querySelectorAll("body *")) {
      const style = getComputedStyle(element);
      const label = `${element.id} ${typeof element.className === "string" ? element.className : ""}`;
      const isDialog = element.matches("dialog[open], [role='dialog'], [aria-modal='true']");
      const isFloating = style.position === "fixed" || style.position === "sticky";
      if (isDialog || (isFloating && popupPattern.test(label))) {
        hide(element);
        continue;
      }
      if (style.position === "fixed") {
        const box = element.getBoundingClientRect();
        if (box.width * box.height > screenArea * 0.3) hide(element);
      }
    }
    // Les popups bloquent souvent le défilement de la page
    for (const element of [document.documentElement, document.body]) {
      element.style.setProperty("overflow", "auto", "important");
    }
  });
  await page.waitForTimeout(500);
}
