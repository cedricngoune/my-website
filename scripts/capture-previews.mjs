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
  await page.waitForTimeout(3_000); // animations d'entrée, polices, images
  const png = await page.screenshot({ type: "png" });
  const file = path.join(outDir, `${slug}.webp`);
  const { size } = await sharp(png).webp({ quality: 80 }).toFile(file);
  console.log(`${slug}.webp  ${(size / 1024).toFixed(0)} Ko  ← ${url}`);
}

await browser.close();
