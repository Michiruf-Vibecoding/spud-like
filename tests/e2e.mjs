// Plays the game in real browsers. npm test. Needs the internet for the rooms (PurrNet's relay). Screenshots: test-results/.
import { mkdirSync } from "node:fs";
import { call, read, start, until } from "./game.mjs";

const LOBBY = 0, WAVE = 1, SHOP = 2, OVER = 3;
mkdirSync("test-results", { recursive: true });
const game = await start(5199);
const { problems } = game;
const shot = (page, name) => page.screenshot({ path: `test-results/${name}.png` });
const close = (page) => page.context().browser().close();
// The parts don't depend on each other, so they run at the same time, each in browsers of its own
const parts = [];
function part(name, run) {
    const lines = [];
    const check = (ok, what) => {
        lines.push(`${ok ? "ok  " : "FAIL"} ${what}`);
        if (!ok) problems.push(`${name}: ${what}`);
    };
    parts.push(run(check).catch((error) => check(false, error.message)).then(() => console.log(`\n${name}\n${lines.join("\n")}`)));
}
/** Answers crates and levels until the shop itself is open. */
async function toShop(page) {
    for (;;) {
        const s = await until(page, "the shop", (r) => r.phase === SHOP);
        if (s.me.crateItem >= 0) await call(page, "openCrate", false);
        else if (s.me.upgradeId.length) await call(page, "pickUpgrade", 0);
        else return s;
        await page.waitForTimeout(150);
    }
}
async function endWave(page) { await call(page, "endWave"); return toShop(page); }
async function startWave(page) { await call(page, "setReady", true); return until(page, "a wave", (r) => r.phase === WAVE); }

part("Lobby and fighting", async (check) => {
    const page = await game.open("fight");
    await page.click("[data-do=character][data-slot='2']");
    await page.click("[data-do=danger][data-slot='1']");
    let s = await until(page, "the picks", (r) => r.me.character === 2 && r.danger === 1);
    await shot(page, "1-lobby");
    await page.click("[data-do=ready]");
    s = await until(page, "wave 1", (r) => r.phase === WAVE);
    check(s.me.weaponId.join() === "2" && s.me.stats[5] === 2, "the picked character brings its weapon and stats");
    await page.keyboard.down("KeyD");
    await until(page, "moving", (r) => r.me.x > s.me.x + 1);
    await page.keyboard.up("KeyD");
    check(true, "the hero walks");
    s = await until(page, "two kills", (r) => r.me.kills >= 2, 30);
    check(s.blasts === 0, "it aims, fires and kills by itself, with no explosions yet");
    await page.keyboard.press("Escape");
    s = await until(page, "the pause", (r) => r.paused);
    await page.waitForTimeout(700);
    const later = await read(page);
    check(later.ticksLeft === s.ticksLeft && JSON.stringify(later.enemies.map((e) => e.hp)) === JSON.stringify(s.enemies.map((e) => e.hp)), "pause stops everything");
    await page.keyboard.press("KeyP");
    await until(page, "going on", (r) => !r.paused && r.ticksLeft < s.ticksLeft);
    check(true, "and it goes on");
    await close(page);
});

part("Between waves", async (check) => {
    const page = await game.open("shop");
    await startWave(page);
    await call(page, "giveXp", 45);
    await call(page, "giveCrate");
    await call(page, "endWave");
    let s = await until(page, "a crate", (r) => r.phase === SHOP && r.me.crateItem >= 0);
    await shot(page, "2-crate");
    await call(page, "setReady", true);
    await page.waitForTimeout(300);
    check(!(await read(page)).me.ready, "nobody is ready with a crate still open");
    const inCrate = s.me.crateItem, had = s.me.items[inCrate];
    await page.click("[data-do=crate-keep]");
    s = await until(page, "a level", (r) => r.me.crateItem < 0 && r.me.upgradeId.length === 4);
    check(s.me.items[inCrate] === had + 1, "a crate gives its item");
    await shot(page, "3-level");
    const levels = s.me.levelUps + 1, id = s.me.upgradeId[0], tier = s.me.upgradeTier[0];
    const [stat, amount] = await page.evaluate((i) => [window.spud.Catalog.upgradeStat[i], window.spud.Catalog.upgradeAmount[i]], id);
    await page.click("[data-do=upgrade][data-slot='0']");
    const after = await until(page, "the upgrade", (r) => r.me.levelUps + (r.me.upgradeId.length ? 1 : 0) === levels - 1);
    check(after.me.stats[stat] === s.me.stats[stat] + amount * tier, "a level gives the picked upgrade");
    s = await toShop(page);

    await call(page, "giveGems", 5000);
    s = await until(page, "gems", (r) => r.me.gems >= 5000);
    await shot(page, "4-shop");
    await page.click("[data-do=lock][data-slot='1']");
    await until(page, "the lock", (r) => r.me.offerLock[1] === 1);
    await page.click("[data-do=reroll]");
    let next = await until(page, "the reroll", (r) => r.me.gems < s.me.gems);
    const offer = (r, i) => [r.me.offerKind[i], r.me.offerId[i], r.me.offerTier[i], r.me.offerPrice[i]].join();
    check(next.me.gems === s.me.gems - s.me.rerollPrice && offer(next, 1) === offer(s, 1), "a reroll costs gems and leaves the locked offer");
    // Buys until it had both kinds
    const seen = new Set();
    for (let i = 0; i < 40 && seen.size < 2; i++) {
        const slot = next.me.offerKind.findIndex((k) => k >= 0 && !seen.has(k));
        if (slot < 0) { const { gems } = next.me; await call(page, "reroll"); next = await until(page, "a reroll", (r) => r.me.gems < gems); continue; }
        const was = next.me, kind = was.offerKind[slot];
        await call(page, "buy", slot);
        next = await until(page, "the purchase", (r) => r.me.offerKind[slot] === -1);
        seen.add(kind);
        const got = kind === 0 ? next.me.items[was.offerId[slot]] === was.items[was.offerId[slot]] + 1 : next.me.weaponId.length === was.weaponId.length + 1;
        check(got && next.me.gems === was.gems - was.offerPrice[slot], `buying ${kind === 0 ? "an item" : "a weapon"} takes the price and gives it`);
    }
    // Combining and selling
    await call(page, "giveWeapon", 4, 2);
    await call(page, "giveWeapon", 4, 2);
    s = await until(page, "two clubs", (r) => r.me.weaponId.filter((w, i) => w === 4 && r.me.weaponTier[i] === 2).length >= 2);
    const at = s.me.weaponId.findIndex((w, i) => w === 4 && s.me.weaponTier[i] === 2);
    await page.click(`[data-do=combine][data-slot='${at}']`);
    next = await until(page, "a combined club", (r) => r.me.weaponId.length === s.me.weaponId.length - 1);
    check(next.me.weaponId.some((w, i) => w === 4 && next.me.weaponTier[i] === 3), "two equal weapons combine into the next tier");
    await page.click("[data-do=sell][data-slot='0']");
    s = await until(page, "a sale", (r) => r.me.weaponId.length === next.me.weaponId.length - 1);
    check(s.me.gems > next.me.gems, "selling a weapon pays");
    while (s.me.weaponId.length > 1) { const n = s.me.weaponId.length; await call(page, "sell", 0); s = await until(page, "a sale", (r) => r.me.weaponId.length < n); }
    await call(page, "sell", 0);
    await call(page, "buy", 99);
    await call(page, "pickCharacter", 1);
    await page.waitForTimeout(300);
    s = await read(page);
    check(s.me.weaponId.length === 1 && s.me.character === 0, "the last weapon can't be sold, and nonsense is ignored");

    // Every item changes just what the catalog says
    const catalog = await page.evaluate(() => {
        const c = window.spud.Catalog;
        return c.itemTier.map((_, i) => { const m = []; for (let j = c.itemFrom[i]; j < c.itemTo[i]; j++) m.push([c.modStat[j], c.modAmount[j]]); return m; });
    });
    let right = 0;
    for (let i = 0; i < catalog.length; i++) {
        const before = (await read(page)).me;
        await call(page, "giveItem", i);
        const { me } = await until(page, `item ${i}`, (r) => r.me.items[i] === before.items[i] + 1);
        const want = [...before.stats];
        for (const [k, n] of catalog[i]) want[k] += n;
        if (want.join() === me.stats.join()) right++; else check(false, `item ${i}: ${me.stats.join()} instead of ${want.join()}`);
    }
    check(right === catalog.length && right === 17, `all ${right} items change the stats they say`);
    await shot(page, "5-shop-full");
    await close(page);
});

part("Items with effects of their own", async (check) => {
    const page = await game.open("effects");
    await startWave(page);
    await call(page, "giveStat", 0, 5000);
    await call(page, "giveItem", 12);
    await call(page, "spawnEnemy", 5);      // one that survives a hit
    await until(page, "a slowed enemy", (r) => r.enemies.some((e) => e.kind === 5 && e.slowed > 0), 30);
    check(true, "on hit: Frost Rounds slow");
    let blasts = 0;
    for (const id of [14, 14, 14]) await call(page, "giveItem", id);
    for (const end = Date.now() + 30000; Date.now() < end && blasts < 1;) {
        const s = await read(page);
        if (s.phase !== WAVE) { await toShop(page); await startWave(page); }
        if (s.blasts > blasts) { blasts = s.blasts; await shot(page, "6-volatile"); }
        await page.waitForTimeout(25);
    }
    check(blasts > 0, "on kill: Volatile Remains explodes");
    await call(page, "giveItem", 11);
    await until(page, "the cactus", (r) => r.me.items[11] === 1);
    await call(page, "hurtMe", 3);
    await until(page, "spikes", (r) => r.bullets >= 6, 5);
    check(true, "on hurt: Cactus Skin shoots spikes");
    await call(page, "giveItem", 15);
    await call(page, "giveItem", 15);
    await endWave(page);
    await startWave(page);
    check((await until(page, "turrets", (r) => r.turrets > 0)).turrets === 2, "on wave start: each Garden Turret stands");
    await close(page);
});

part("Enemies, winning, going on, losing", async (check) => {
    const page = await game.open("run");
    await startWave(page);
    await call(page, "giveStat", 0, 5000);
    for (let kind = 0; kind <= 5; kind++) await call(page, "spawnEnemy", kind);
    let s = await until(page, "all kinds", (r) => new Set(r.enemies.map((e) => e.kind)).size === 6);
    await until(page, "enemy shots", (r) => r.shots.length > 0, 20);
    await shot(page, "7-enemies");
    check(true, "all kinds of enemies come, and shoot");
    for (let wave = 1; wave < 10; wave++) { await endWave(page); s = await startWave(page); }
    s = await until(page, "the boss", (r) => r.enemies.some((e) => e.kind === 6 && e.emerging <= 0));
    await page.waitForTimeout(2500);
    await shot(page, "8-boss");
    await call(page, "giveStat", 3, 100000);
    s = await until(page, "a win", (r) => r.phase === OVER, 30);
    check(s.won && s.wave === 10, "killing the boss of wave 10 wins");
    await shot(page, "9-won");
    await page.click("[data-do=endless]");
    await toShop(page);
    s = await startWave(page);
    check(s.endless && s.wave === 11, "a won run can go on without an end");
    await call(page, "hurtMe", 1000000);
    s = await until(page, "a loss", (r) => r.phase === OVER);
    check(!s.won && !s.me.standing, "dying ends the run");
    await page.click("[data-do=ready]");
    s = await until(page, "a new run", (r) => r.phase === WAVE);
    check(s.wave === 1 && !s.endless && s.me.stats[3] === 0 && s.me.gems === 0 && s.me.level === 1 && s.me.items.every((n) => n === 0), "a new run starts clean");
    await close(page);
});

part("A phone", async (check) => {
    const page = await game.open("phone", "", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    await shot(page, "10-phone-lobby");
    await page.tap("[data-do=ready]");
    const s = await until(page, "wave 1", (r) => r.phase === WAVE);
    const touch = await page.context().newCDPSession(page);
    await touch.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 180, y: 600 }] });
    await touch.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 240, y: 600 }] });
    await until(page, "moving by touch", (r) => r.me.x > s.me.x + 1);
    await shot(page, "11-phone-wave");
    await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    // In the match's time, as a busy computer gets few ticks done in a fixed real one
    const later = async (ticks) => { const from = (await read(page)).ticksLeft; return until(page, "time to pass", (r) => r.ticksLeft <= from - ticks); };
    const still = (await later(12)).me.x;
    check(Math.abs((await later(12)).me.x - still) < 0.05, "the touch stick walks, and stops when let go");
    await close(page);
});

part("Two players in one room", async (check) => {
    const host = await game.open("host", "", { title: true });
    await host.click("[data-do=host]");
    let s = await until(host, "a room", (r) => r.status.room, 40);
    const { room } = s.status;
    const guest = await game.open("guest", "&latency=80&jitter=10&loss=2", { title: true });
    await guest.fill("#code", room);
    await guest.click("[data-do=join]");
    for (const page of [host, guest]) await until(page, "both players", (r) => r.heroes.length === 2, 40);
    check(true, "the guest joins with the code, over a bad connection");
    await call(host, "setReady", true);
    await host.waitForTimeout(1000);
    check((await read(host)).phase === LOBBY, "the wave waits for everyone");
    await call(guest, "setReady", true);
    for (const page of [host, guest]) await until(page, "wave 1", (r) => r.phase === WAVE);
    const { seat } = (await read(guest)).me, theirs = (r) => r.heroes.find((h) => h.seat === seat);
    const z = theirs(await read(host)).z;
    await guest.keyboard.down("KeyS");
    await until(host, "the guest moving", (r) => theirs(r).z > z + 1);
    await guest.keyboard.up("KeyS");
    check(true, "the host sees the guest move");
    await until(host, "a shared gem", (r) => r.heroes.every((h) => h.gems > 0) || r.phase === SHOP, 45);
    await shot(guest, "12-coop");

    const same = async (when) => {
        const last = await Promise.all([host, guest].map((p) => p.evaluate(() => window.sim.travel.last)));
        const tick = Math.max(...last) + 5;
        const hashes = await Promise.all([host, guest].map(async (p) => {
            await p.waitForFunction((t) => window.sim.travel.last >= t, tick, { timeout: 15000 });
            await p.evaluate((t) => { if (!window.sim.pause() || !window.sim.showTick(t)) throw new Error(`cannot show tick ${t}`); }, tick);
            const hash = await (await p.waitForFunction((t) => {
                const { state, shown, hash } = window.sim.travel;
                return state === "paused" && shown === t && !/^0*$/.test(hash) && hash;
            }, tick, { timeout: 8000 })).jsonValue();
            await p.evaluate(() => window.sim.resume());
            return hash;
        }));
        check(hashes[0] === hashes[1], `both machines have the same world ${when} (${hashes.join(" / ")})`);
    };
    await same("in a wave");

    // The guest leaves in the middle of a run, and comes back to the same potato
    await call(guest, "giveItem", 14);
    s = await until(host, "the guest's item", (r) => theirs(r).items[14] === 1);
    await guest.evaluate(() => document.body.insertAdjacentHTML("beforeend", '<button id="go" data-do="leave">x</button>'));
    await guest.evaluate(() => document.querySelector("#go").click());
    await until(host, "the guest being away", (r) => theirs(r)?.away, 40);
    check(true, "who leaves in a run keeps their potato");
    await until(guest, "playing alone", (r) => r.status.state === "connected" && r.phase === LOBBY && r.heroes.length === 1, 40);
    check(await guest.inputValue("#code") === room, "their page offers the way back");
    await shot(guest, "13-way-back");
    await guest.click("[data-do=join]");
    s = await until(guest, "being back", (r) => r.status.room === room && r.me && !r.me.away, 40);
    await until(host, "the guest being back", (r) => r.heroes.length === 2 && !theirs(r).away);
    check(s.me.seat === seat && s.me.items[14] === 1, "and coming back, they have their items again");

    await call(host, "endWave");
    for (const page of [host, guest]) await toShop(page);
    await call(host, "setReady", true);
    await call(guest, "setReady", true);
    for (const page of [host, guest]) await until(page, "wave 2", (r) => r.phase === WAVE && r.wave >= 2);
    await same("after a shop");

    await close(host);
    s = await until(guest, "the host being away", (r) => r.heroes.some((h) => h.away), 40);
    await until(guest, "going on", (r) => r.phase !== WAVE || r.ticksLeft < s.ticksLeft);
    check(true, "the match goes on after the room's opener is gone");
    await close(guest);
});

await Promise.all(parts);
await game.stop();
console.log(problems.length ? `\n${problems.length} problem(s):\n- ${problems.join("\n- ")}` : "\nAll good");
process.exit(problems.length ? 1 : 0);
