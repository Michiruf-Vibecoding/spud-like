// What a crowded frame costs: node tests/speed.mjs. The processor's part only, as there is no graphics card in a headless browser.
import { call, start, until } from "./game.mjs";
const game = await start(5196);
const page = await game.open("speed", "", { quality: 3, measure: true });
await call(page, "setReady", true);
await until(page, "a wave", (r) => r.phase === 1);
await call(page, "giveStat", 0, 9000);
await call(page, "giveStat", 3, -99);
for (let i = 0; i < 88; i++) { await call(page, "spawnEnemy", i % 5); await page.waitForTimeout(40); }
await page.waitForTimeout(1500);
console.log(await page.evaluate(async () => {
    const { sim, renderer, spud } = window, frame = sim.frame.bind(sim), times = [];
    let ticks = spud.Director.ticksLeft;
    const perTick = [];
    sim.frame = () => { const t = performance.now(); frame(); const ms = performance.now() - t, n = ticks - spud.Director.ticksLeft; ticks -= n; times.push(ms); perTick.push(n); };
    await new Promise((r) => setTimeout(r, 4000));
    const ticksPerFrame = perTick.reduce((a, b) => a + b, 0) / perTick.length;
    times.sort((a, b) => a - b);
    return { ticksPerFrame, enemies: sim.entities(spud.Enemy).length, draws: renderer.info.render.calls, triangles: renderer.info.render.triangles, simAndModelsMs: { median: times[times.length >> 1], worst: times.at(-1) } };
}));
await game.stop();
process.exit();
