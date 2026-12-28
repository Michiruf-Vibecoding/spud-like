// Opens the game exactly as a player does, with no test flags: node tests/plain.mjs [url]
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
mkdirSync("test-results", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1360, height: 800 } });
page.on("console", (m) => console.log(`[${m.type()}] ${m.text().slice(0, 600)}`));
page.on("pageerror", (e) => console.log("[pageerror]", e.stack?.slice(0, 1200)));
page.on("requestfailed", (r) => console.log("[failed]", r.url(), r.failure()?.errorText));
page.on("response", (r) => { if (r.status() >= 400) console.log(`[${r.status()}]`, r.url()); });
await page.goto(process.argv[2] ?? "http://localhost:5173/");
// A shared link opens on PurrNet's own page first
if (await page.locator("form[action='/_purr/play'] button").count()) await page.click("form[action='/_purr/play'] button");
await page.waitForTimeout(8000);
const shown = await page.locator("[data-do=play]").count();
console.log(shown ? "ok   the title shows" : "FAIL no title");
if (shown) {
    await page.click("[data-do=play]");
    await page.click("[data-do=ready]");
    await page.waitForTimeout(4000);
    const time = await page.locator("#top b").textContent({ timeout: 5000 }).catch(() => "");
    console.log(time ? `ok   a wave runs, ${time} seconds left` : "FAIL no wave");
    if (!time) process.exitCode = 1;
} else process.exitCode = 1;
await page.screenshot({ path: "test-results/plain.png" });
await browser.close();
