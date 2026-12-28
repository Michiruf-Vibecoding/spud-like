import { resolve } from "node:path";
import { defineConfig } from "vite";
import purr from "@purrnet/vite";

// purr() builds the match when the dev server starts and on each save. Errors show over the page.
// TICK_RATE in src/director.ts has to match tickRate.
//
// A build deletes the match file of the one before. So the dev server, each test run and `npm run build` have a folder of
// their own: with a shared one, a test or a build leaves the open game without its match, which is an empty green page.
export default defineConfig(({ command }) => {
    const folder = command === "build" ? "src/game" : `.builds/${process.env.SPUD_BUILD ?? "dev"}`;
    return {
        base: command === "build" ? "./" : "/",      // a build works at any address, in a folder of a site too
        cacheDir: command === "build" ? undefined : `${folder}-cache`,
        resolve: { alias: [{ find: "./game/game.js", replacement: resolve(import.meta.dirname, folder, "game.js") }] },
        server: { watch: { ignored: ["**/.builds/**", "**/test-results/**"] } },
        plugins: [purr({ tickRate: 30, maxPlayers: 4, out: folder })],
    };
});
