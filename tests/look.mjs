// Takes pictures of every screen for a look at them: node tests/look.mjs. They go to test-results/.
import { mkdirSync } from "node:fs";
import { call, start, until } from "./game.mjs";
mkdirSync("test-results", { recursive: true });
const game = await start(5197);
const shot = (page, name) => page.screenshot({ path: `test-results/look-${name}.png` });
const view = { quality: 3, viewport: { width: 1360, height: 800 } };
async function menus() {
    const page = await game.open("menus", "", { ...view, title: true });
    await page.waitForTimeout(1500);
    await shot(page, "title");
    await page.click("[data-do=play]");
    await page.waitForTimeout(700);
    await shot(page, "choose");
    await page.click("[data-do=ready]");
    await until(page, "a wave", (r) => r.phase === 1);
    await call(page, "giveGems", 400);
    for (const i of [0, 0, 5, 9, 12, 14, 15]) await call(page, "giveItem", i);
    for (const [i, t] of [[1, 2], [3, 3], [4, 1], [0, 1]]) await call(page, "giveWeapon", i, t);
    await call(page, "giveXp", 20);
    await call(page, "endWave");
    await page.waitForSelector("[data-do=upgrade]");
    await page.waitForTimeout(700);
    await shot(page, "level");
    for (let s; (s = await until(page, "the shop", (r) => r.phase === 2)).me.upgradeId.length || s.me.levelUps;) { await call(page, "pickUpgrade", 0); await page.waitForTimeout(200); }
    await page.waitForTimeout(1500);
    await shot(page, "shop");
}
async function fight(name, wave, kinds, items, character) {
    const page = await game.open(name, "", view);
    await page.click(`[data-do=character][data-slot='${character}']`);
    await page.click("[data-do=ready]");
    await until(page, "a wave", (r) => r.phase === 1);
    await call(page, "giveStat", 0, 60);
    for (const i of items) await call(page, "giveItem", i);
    for (const [i, t] of [[1, 2], [3, 3], [4, 1], [2, 4]]) await call(page, "giveWeapon", i, t);
    for (let w = 1; w < wave; w++) {
        await call(page, "endWave");
        for (let s; (s = await until(page, "the shop", (r) => r.phase === 2)).me.crateItem >= 0 || s.me.upgradeId.length;) { await call(page, s.me.crateItem >= 0 ? "openCrate" : "pickUpgrade", s.me.crateItem >= 0 ? true : 0); await page.waitForTimeout(100); }
        await call(page, "setReady", true);
        await until(page, "a wave", (r) => r.phase === 1);
    }
    await page.waitForTimeout(700);
    await shot(page, `${name}-start`);
    for (const k of kinds) await call(page, "spawnEnemy", k);
    for (let i = 1; i <= 3; i++) { await page.waitForTimeout(1700); await shot(page, `${name}-${i}`); }
}
async function results() {
    const page = await game.open("results", "", view);
    await page.click("[data-do=ready]");
    await until(page, "a wave", (r) => r.phase === 1);
    for (const i of [0, 3, 8, 14]) await call(page, "giveItem", i);
    await call(page, "giveWeapon", 2, 3);
    await page.waitForTimeout(6000);
    await call(page, "hurtMe", 9999);
    await page.waitForSelector(".results");
    await page.waitForTimeout(700);
    await shot(page, "over");
}
async function phone() {
    const page = await game.open("phone", "", { quality: 3, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, title: true });
    await page.waitForTimeout(700);
    await shot(page, "phone-title");
    await page.tap("[data-do=play]");
    await page.waitForTimeout(700);
    await shot(page, "phone-choose");
    await page.tap("[data-do=ready]");
    await until(page, "a wave", (r) => r.phase === 1);
    await page.waitForTimeout(5000);
    await shot(page, "phone-fight");
    await call(page, "endWave");
    for (;;) { const s = await until(page, "the shop", (r) => r.phase === 2); if (!s.me.upgradeId.length && s.me.crateItem < 0) break; await call(page, s.me.crateItem >= 0 ? "openCrate" : "pickUpgrade", s.me.crateItem >= 0 ? true : 0); await page.waitForTimeout(200); }
    await page.waitForTimeout(2200);
    await shot(page, "phone-shop");
}
async function models() {
    const page = await game.open("models", "", { quality: 3, viewport: { width: 1320, height: 660 } });
    await page.evaluate(() => {
        const names = [...[0, 1, 2, 3].map((i) => `hero${i}s${i}`), ...[0, 1, 2, 3, 4, 5, 6].map((i) => `enemy${i}`), "crate"];
        document.body.innerHTML = `<div style="position:fixed;inset:0;z-index:9;background:#9a7672;display:grid;grid-template-columns:repeat(6,220px)">${names.map((n) => `<i class="pic pic-${n}" style="height:220px"></i>`).join("")}</div>`;
    });
    await page.waitForTimeout(300);
    await shot(page, "models");
}
const batches = [() => [menus(), models(), phone()], () => [ results(), fight("zoo", 1, [0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5], [], 1), fight("boss", 10, [0, 1, 2, 3], [14, 14, 15, 15], 3)]];
for (const batch of batches) await Promise.all(batch()).catch((e) => { console.log(e.message); process.exitCode = 1; });
await game.stop();
console.log(game.problems.join("\n") || "no errors");
process.exit();
