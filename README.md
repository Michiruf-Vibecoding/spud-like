# Spudlike

A small Brotato-like for 1 to 4 players. Three.js draws it, [PurrNet Cheetah](https://purrnet.dev/docs/cheetah) runs the match
(deterministic, with prediction and rollback, so there is no networking code here).

```
npm install
npm run dev     # http://localhost:5173
npm test        # plays it in real browsers: every system, a phone, and two players in a room (needs the internet)
node tests/look.mjs      # pictures of every screen, in test-results/
node tests/bot.mjs 8 0   # balance: 8 bots play whole runs on danger 0
npm run build   # release build and type check
```

Move with WASD, the arrow keys, a gamepad's left stick or a finger. Weapons aim and fire by themselves. Esc or P pauses.
Survive 10 waves (an elite in wave 5, a boss in wave 10), then go on without an end if you like. Between waves: crates, level-ups, shop.
To play together, press **Host a room** and send the code. Opening a room starts a new match. A wave starts once everyone is ready.
Who leaves in the middle of a run finds their potato as it was when they join the same room again, unless they reloaded the page.

## Where things are

| File | What |
|---|---|
| `src/ids.ts` | A number for each kind of thing, and the game's constants |
| `src/catalog.ts` | The numbers of all content: items, weapons, characters, enemies, upgrades |
| `src/text.ts` | Names and icons. "+15% Damage" is written by itself, from the catalog |
| `src/item_effects.ts` | Items that do more than change stats: on hit, on kill, on hurt, on wave start |
| `src/director.ts` | Lobby, waves, spawning, winning, losing, pause, joining and leaving |
| `src/hero.ts`, `src/shop.ts` | The player: stats, weapons, damage, commands. Crates, levels, shop |
| `src/enemy.ts`, `src/projectiles.ts`, `src/pickup.ts` | Enemies and their moves. Bullets, blasts, turrets. Gems, fruit, crates |
| `src/art.ts`, `models.ts`, `world.ts` | Page only: toon shading and outlines, every model, the garden |
| `src/fx.ts`, `sound.ts` | Page only: particles, shake, numbers. Sounds and music, all synthesized |
| `src/main.ts`, `ui.ts`, `style.css`, `touch.ts`, `icons.ts` | Page only: camera, menus and HUD, touch, icons (`tools/icons.mjs` writes them) |

## Add content

1. **Any**: an id in `ids.ts` (and the count), its numbers in `catalog.ts` and its name in `text.ts`, all in the same order.
2. **An item that does something new**: also an `if` in the fitting hook of `item_effects.ts`.
3. **A weapon**: also its parts in `weapons` (`models.ts`). **An enemy**: its parts and width there, its juice color in `fx.ts`, and its moves in `Enemy.live`, if it has any.

To try it in `npm run dev`, press the backquote key for the console: `giveItem 14`, `giveWeapon 1 3`, `giveGems 200`, `giveXp 50`, `giveCrate`,
`spawnEnemy 6`, `endWave`. Release builds leave these out.

## Publishing

- **On any website:** `npm run build`, then upload what is in `dist`. It is static files, works in a folder of a site too, and needs
  HTTPS. Cheetah's docs ask for the headers `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp`.
- **On a temporary link:** `npm run share`. It is deleted after 7 days without a play. `node tests/online.mjs <url>` then plays a
  wave there with two players.

Rooms of a build belong to the PurrNet project whose public key is in `.env.production`, and take only builds registered with it.
`npm run build` registers them, once this machine is signed in: run `npx vite --mode production`, host a room and open the link it
gives. On a build machine, set `PURR_CONSENSUS_PUBLISHER_TOKEN` instead, and keep it secret. The dev server and the tests need none
of this. Everyone in a room needs the same build.

## Credits

Icons by [game-icons.net](https://game-icons.net), CC BY 3.0. Fonts: Lilita One and Nunito, SIL Open Font License.
