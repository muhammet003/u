import { chromium } from "playwright";
import path from "node:path";

const shotsDir = path.resolve("verify-shots");
await import("node:fs/promises").then((fs) => fs.mkdir(shotsDir, { recursive: true }));

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();

const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(`[console] ${msg.text()}`);
});
page.on("pageerror", (err) => errors.push(`[pageerror] ${err.message}`));

async function shot(url, name, waitText) {
  await page.goto(url, { waitUntil: "networkidle" });
  if (waitText) {
    await page.getByText(waitText, { exact: false }).first().waitFor({ timeout: 15000 });
  }
  await page.screenshot({ path: path.join(shotsDir, name), fullPage: false });
  const dir = await page.evaluate(() => document.documentElement.getAttribute("dir"));
  const lang = await page.evaluate(() => document.documentElement.getAttribute("lang"));
  console.log(`${name}: dir=${dir} lang=${lang}`);
}

await shot("http://localhost:3001/tr", "01-tr-home.png", "Anadolu");
await shot("http://localhost:3001/ar", "02-ar-home.png", "الأناضول");
await shot("http://localhost:3001/tr/properties", "03-tr-properties.png");

// dark mode toggle test
await page.goto("http://localhost:3001/tr", { waitUntil: "networkidle" });
const toggle = page.getByRole("button", { name: /tema|theme|dark|light|mod/i }).first();
try {
  await toggle.click({ timeout: 5000 });
} catch {}
await page.waitForTimeout(500);
const htmlClass = await page.evaluate(() => document.documentElement.className);
console.log("html class after toggle click:", htmlClass);
await page.screenshot({ path: path.join(shotsDir, "04-dark-toggle.png") });

console.log("\n--- console/page errors ---");
console.log(errors.length ? errors.join("\n") : "(none)");

await browser.close();
