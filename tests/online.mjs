// Two players on a shared link, the second through the invite: node tests/online.mjs <url>
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
mkdirSync("test-results", { recursive: true });
const browser = await chromium.launch();
async function open(url) {
    const page = await (await browser.newContext({ viewport: { width: 1000, height: 640 } })).newPage();
    page.on("pageerror", (e) => console.log("[pageerror]", e.stack?.slice(0, 600)));
    await page.goto(url);
    const enter = page.locator("form[action='/_purr/play'] button");
    if (await enter.count()) await enter.click();
    return page;
}
try {
    const host = await open(process.argv[2]);
    await host.click("[data-do=host]", { timeout: 40_000 });
    const room = await host.locator("#room").textContent({ timeout: 30_000 });
    console.log("ok   a room opens");
    const guest = await open(`${new URL(".", process.argv[2])}?join=${encodeURIComponent(room)}`);
    await guest.locator(".mate").nth(1).waitFor({ timeout: 40_000 });
    await host.locator(".mate").nth(1).waitFor({ timeout: 20_000 });
    if (await guest.locator("#room").textContent() !== room) throw new Error("the guest is in another room");
    console.log("ok   the invite link joins it, and both see each other");
    for (const page of [host, guest]) await page.click("[data-do=ready]");
    for (const page of [host, guest]) await page.locator("#top b").waitFor({ timeout: 20_000 });
    await host.waitForTimeout(5000);
    const times = await Promise.all([host, guest].map((page) => page.locator("#top b").textContent()));
    if (Math.abs(times[0] - times[1]) > 1) throw new Error(`the clocks differ: ${times}`);
    console.log(`ok   both are in the same wave (${times} seconds left)`);
    await host.screenshot({ path: "test-results/online-host.png" });
    await guest.screenshot({ path: "test-results/online-guest.png" });
} catch (error) {
    console.log("FAIL", error.message);
    process.exitCode = 1;
}
await browser.close();
