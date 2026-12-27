// Balance check: bots play whole runs with no cheats: they dodge, pick up gems, and buy what they can.
// node tests/bot.mjs [bots] [danger]. The page's clock runs three times as fast, so a full run takes about two minutes.
import { read, start } from "./game.mjs";

const bots = Number(process.argv[2] ?? 6), danger = Number(process.argv[3] ?? 0), SPEED = 3;
const game = await start(5198);

const faster = `{
    const now = performance.now.bind(performance), date = Date.now, zero = date(), raf = requestAnimationFrame.bind(window);
    performance.now = () => now() * ${SPEED};
    Date.now = () => zero + (date() - zero) * ${SPEED};
    window.requestAnimationFrame = (f) => raf((t) => f(t * ${SPEED}));
}`;

/** Runs in the page, each frame. */
function bot({ character, danger }) {
    const { Director: D, Hero, Enemy, EnemyShot, Pickup, Catalog } = window.spud, { sim } = window;
    window.renderer.render = () => {};           // nobody looks
    const held = new Set(), log = window.log = [];
    let asked = 0, was = 0;
    const step = () => {
        const h = sim.entities(Hero)[0], want = new Set();
        if (!h || window.done) return;
        requestAnimationFrame(step);
        if (D.phase === 1) {
            let x = -h.position.x * 0.04, z = -h.position.z * 0.04;
            const flee = (list, reach, weight) => {
                for (const e of list) {
                    const dx = h.position.x - e.position.x, dz = h.position.z - e.position.z, d = Math.hypot(dx, dz) || 1;
                    if (d < reach) { x += dx / d * (reach - d) * weight; z += dz / d * (reach - d) * weight; }
                }
            };
            const melee = Catalog.weaponMelee[h.weaponId[0]] === 1;
            flee(sim.entities(Enemy), melee ? 2.2 : 3.5, 1);
            flee(sim.entities(EnemyShot), 2, 2);
            const go = (list, weight) => {
                let near = 99, best;
                for (const p of list) { const d = Math.hypot(p.position.x - h.position.x, p.position.z - h.position.z); if (d < near) { near = d; best = p; } }
                if (best) { x += (best.position.x - h.position.x) / near * weight; z += (best.position.z - h.position.z) / near * weight; }
            };
            go(sim.entities(Pickup), 0.9);
            if (melee) go(sim.entities(Enemy), 0.7);
            if (Math.abs(x) > 0.2) want.add(x > 0 ? "KeyD" : "KeyA");
            if (Math.abs(z) > 0.2) want.add(z > 0 ? "KeyS" : "KeyW");
        }
        for (const code of ["KeyW", "KeyA", "KeyS", "KeyD"]) {
            if (want.has(code) === held.has(code)) continue;
            window.dispatchEvent(new KeyboardEvent(want.has(code) ? "keydown" : "keyup", { code, key: code.slice(3).toLowerCase(), bubbles: true }));
            want.has(code) ? held.add(code) : held.delete(code);
        }
        if (D.phase === 3) { window.done = true; return; }
        if (D.phase === 1) { was = 1; return; }
        if (was === 1) { was = 2; log.push(`w${D.wave}:${h.gems}g/${h.kills}k`); }
        if (performance.now() < asked) return;
        asked = performance.now() + 700;            // time for the command to come through
        if (D.phase === 0) {
            if (h.character !== character) h.pickCharacter(character);
            else if (D.danger !== danger) h.setDanger(danger);
            else if (!h.ready) h.setReady(true);
        } else if (h.crateItem >= 0) h.openCrate(true);
        else if (h.upgradeId.length) h.pickUpgrade(Math.floor(Math.random() * 4));
        else if (!h.ready) {
            const pair = h.weaponId.findIndex((w, i) => h.weaponTier[i] < 4 && h.weaponId.some((v, j) => j !== i && v === w && h.weaponTier[j] === h.weaponTier[i]));
            const buys = h.offerKind.map((k, i) => i).filter((i) => h.offerKind[i] >= 0 && h.offerPrice[i] <= h.gems && (h.offerKind[i] === 0 || h.weaponId.length < 6));
            if (h.weaponId.length === 6 && pair >= 0) h.combine(pair);
            else if (buys.length) h.buy(buys.find((i) => h.offerKind[i] === 1) ?? buys[0]);
            else h.setReady(true);
        }
    };
    requestAnimationFrame(step);
}

async function play(n) {
    const character = n % 4;
    const page = await game.open(`bot ${n}`, "", { viewport: { width: 320, height: 200 }, init: faster });
    await page.evaluate(bot, { character, danger });
    await page.waitForFunction(() => window.done, null, { timeout: 240000 }).catch(() => {});
    const s = await read(page), log = await page.evaluate(() => window.log);
    console.log(`bot ${n} char ${character}: ${s.phase !== 3 ? "STILL PLAYING" : s.won ? "WON" : "died"} in wave ${s.wave}, level ${s.me.level}, `
        + `weapons ${s.me.weaponId.map((w, i) => `${w}t${s.me.weaponTier[i]}`).join(" ")}\n    ${log.join("  ")}`);
    await page.context().browser().close();
}
await Promise.all(Array.from({ length: bots }, (_, i) => play(i)));
await game.stop();
process.exit(game.problems.length ? 1 : 0);
