// What the tests share: a dev server, browsers, and ways to read the match and press things.
import { createServer } from "vite";
import { chromium } from "playwright";

export async function start(port) {
    process.env.SPUD_BUILD = `test-${port}`;       // not the folder of the game someone has open
    const server = await createServer({ server: { port }, logLevel: "error" });
    await server.listen();
    const base = server.resolvedUrls.local[0];
    const browsers = [], problems = [];
    return {
        problems,
        async open(name, query = "", options = {}) {
            const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
            browsers.push(browser);
            const { init, title, quality = 0, measure = false, ...context } = options;
            const page = await (await browser.newContext({ viewport: { width: 1200, height: 800 }, ...context })).newPage();
            if (init) await page.addInitScript(init);
            const bad = (text) => { console.log(`[${name}]`, text); problems.push(`${name}: ${text}`); };
            page.on("console", (m) => { if (m.type() === "error") bad(m.text()); });
            page.on("pageerror", (e) => bad(e.message));
            await page.goto(`${base}?${measure ? "measure" : "desync"}&quality=${quality}${query}`);
            await page.waitForFunction(() => window.sim?.entities(window.spud.Hero).some((h) => h.isOwner), null, { timeout: 60000 });
            await page.waitForSelector("[data-do=play]");
            if (!title) await page.click("[data-do=play]");
            return page;
        },
        async stop() {
            await Promise.all(browsers.map((b) => b.close().catch(() => {})));
            await server.close();
        },
    };
}

/** Everything a test needs of the match, as plain values. */
export const read = (page) => page.evaluate(() => {
    const { Director: D, Hero, Enemy, Pickup, Blast, Bullet, EnemyShot, Turret } = window.spud, { sim } = window;
    const lists = ["stats", "items", "weaponId", "weaponTier", "upgradeId", "upgradeTier", "offerKind", "offerId", "offerTier", "offerPrice", "offerLock"];
    const plain = ["seat", "away", "ready", "standing", "character", "hp", "maxHp", "gems", "kills", "level", "xp", "crates", "crateItem", "levelUps", "rerollPrice"];
    const heroes = sim.entities(Hero).map((h) => ({
        mine: h.isOwner, x: h.position.x, z: h.position.z,
        ...Object.fromEntries(plain.map((k) => [k, h[k]])), ...Object.fromEntries(lists.map((k) => [k, [...h[k]]])),
    }));
    return {
        phase: D.phase, wave: D.wave, ticksLeft: D.ticksLeft, won: D.won, endless: D.endless, paused: D.paused, bag: D.bag, danger: D.danger,
        status: { ...sim.status }, heroes, me: heroes.find((h) => h.mine),
        enemies: sim.entities(Enemy).map((e) => ({ kind: e.kind, hp: e.hp, x: e.position.x, z: e.position.z, slowed: e.slowed, emerging: e.emerging })),
        pickups: sim.entities(Pickup).map((p) => ({ kind: p.kind, x: p.position.x, z: p.position.z })),
        shots: sim.entities(EnemyShot).map((s) => ({ x: s.position.x, z: s.position.z })),
        blasts: sim.entities(Blast).length, bullets: sim.entities(Bullet).length, turrets: sim.entities(Turret).length,
    };
});

/** Calls a command of this page's hero. */
export const call = (page, name, ...args) => page.evaluate(([n, a]) => window.sim.entities(window.spud.Hero).find((h) => h.isOwner)[n](...a), [name, args]);

/** Reads until `test` holds. Gives what it read, or fails with `what`. */
export async function until(page, what, test, seconds = 15) {
    let last;
    for (const end = Date.now() + seconds * 1000; Date.now() < end;) {
        last = await read(page);
        if (last.me && test(last)) return last;
        await page.waitForTimeout(25);
    }
    throw new Error(`waited in vain: ${what}. phase ${last?.phase} wave ${last?.wave} me ${JSON.stringify(last?.me)}`);
}
