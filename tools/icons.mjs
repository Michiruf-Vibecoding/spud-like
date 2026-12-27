// Writes src/icons.ts from game-icons.net (CC BY 3.0). To use another icon: add its name here and run `node tools/icons.mjs`.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const { icons } = createRequire(import.meta.url)("@iconify-json/game-icons/icons.json");
const names = `boxing-glove coffee-cup running-shoe camp-cooking-pot spyglass cooking-pot bandage-roll piggy-bank cut-diamond clover fangs cactus
snowflake-2 double-shot spiky-explosion sentry-gun crown hearts healing bleeding-heart punch-blast biceps crosshair monkey-wrench bullets bullseye
telescope checked-shield dodging run wheat magnet brain heavy-bullets arrow-cluster armor-punch wooden-crate speaker speaker-off pause-button
skull-crossed-bones padlock padlock-open perspective-dice-six-faces-random crossed-swords musical-notes fire`.split(/\s+/);
const lines = names.map((n) => {
    if (!icons[n]) throw new Error(`no icon ${n}`);
    return `    "${n}": ${JSON.stringify(icons[n].body)},`;
});
writeFileSync("src/icons.ts", `// Written by tools/icons.mjs. Icons by game-icons.net, CC BY 3.0.\nconst ICONS = {\n${lines.join("\n")}\n};\nexport type IconName = keyof typeof ICONS;\nexport const icon = (name: IconName): string => \`<svg class="ic" viewBox="0 0 512 512">\${ICONS[name]}</svg>\`;\n`);
