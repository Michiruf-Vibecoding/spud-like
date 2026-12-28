// Every model, and what moves in it each frame. Weapons, heroes and the gem are also drawn once as pictures for the menus.
import * as THREE from "three";
import type { Simulation } from "@purrnet/three";
import { ball, blob, block, cone, ease, eyes, flashed, flat, frame, glowing, iced, ink, leaf, merge, piece, potato, ring, toon, tube, type Part } from "./art.js";
import { Enemy } from "./enemy.js";
import { blastFx, spawnFx } from "./fx.js";
import { Hero } from "./hero.js";
import {
    C_BRAWLER, C_GUNNER, C_ROUNDED, C_TINKERER, CHARACTER_COUNT, E_BOSS, E_BRUTE, E_CHARGER, E_ELITE, E_GRUNT, E_RUNNER, E_SPITTER, P_CRATE, P_FRUIT, P_GEM,
    W_CLUB, W_KNIFE, W_PISTOL, W_SHOTGUN, W_SMG, WEAPON_COUNT,
} from "./ids.js";
import { Pickup } from "./pickup.js";
import { Blast, Bullet, EnemyShot, Turret } from "./projectiles.js";
import { SEAT_COLORS, TIER_COLORS } from "./text.js";

const clock = () => performance.now() / 1000;

// --- Heroes. A potato is 0.55 wide and stands on y = 0 ---

const SKIN = "#e9ab57", SPOT = "#c98637";
const face: Part[] = [
    { g: potato, c: SKIN, at: [0, 0.8, 0], s: 0.55 },
    { g: blob, c: SPOT, at: [0.36, 0.55, 0.36], s: [0.07, 0.05, 0.05], line: 0 },
    { g: blob, c: SPOT, at: [-0.42, 1.12, 0.12], s: [0.05, 0.07, 0.06], line: 0 },
    { g: blob, c: SPOT, at: [-0.3, 0.42, 0.4], s: [0.05, 0.04, 0.04], line: 0 },
    { g: blob, c: SPOT, at: [0.1, 0.7, -0.58], s: [0.09, 0.07, 0.05], line: 0 },
    { g: blob, c: SPOT, at: [-0.2, 1.05, -0.45], s: [0.06, 0.08, 0.05], line: 0 },
];
const mouth: Part = { g: blob, c: "#7a2b2b", at: [0, 0.62, 0.55], s: [0.12, 0.05, 0.05], line: 0 };
const looks: Record<number, Part[]> = {
    [C_ROUNDED]: [...face, ...eyes(0.93, 0.44, 0.17, 0.14), mouth,
        { g: leaf, c: "#5fbf4a", at: [0, 1.42, 0], s: 0.24, r: [0, 0.3, 0.6] }, { g: leaf, c: "#7ad65c", at: [0, 1.42, 0], s: 0.28, r: [0.2, -0.2, -0.5] }],
    [C_BRAWLER]: [...face, ...eyes(0.88, 0.45, 0.17, 0.12, 0.35),
        { g: ring, c: "#d8353a", at: [0, 1.12, 0], s: [0.47, 0.5, 0.47] },
        { g: leaf, c: "#d8353a", at: [0.12, 1.12, -0.48], s: 0.22, r: [-2.2, 0, 0.4] }, { g: leaf, c: "#b32630", at: [-0.08, 1.1, -0.48], s: 0.2, r: [-2.5, 0, -0.3] },
        { g: blob, c: "#5b3420", at: [0.12, 0.66, 0.56], s: [0.15, 0.06, 0.06], r: [0, 0, -0.3] }, { g: blob, c: "#5b3420", at: [-0.12, 0.66, 0.56], s: [0.15, 0.06, 0.06], r: [0, 0, 0.3] }],
    [C_GUNNER]: [...face, { ...mouth, at: [0.06, 0.62, 0.55] },
        { g: block, c: "#1c1a26", at: [0.17, 0.92, 0.5], s: [0.3, 0.2, 0.12] }, { g: block, c: "#1c1a26", at: [-0.17, 0.92, 0.5], s: [0.3, 0.2, 0.12] }, { g: block, c: "#1c1a26", at: [0, 0.97, 0.5], s: [0.5, 0.06, 0.1] },
        { g: block, c: "#7fd0ff", at: [0.21, 0.96, 0.56], s: [0.08, 0.05, 0.03] }, { g: block, c: "#7fd0ff", at: [-0.13, 0.96, 0.56], s: [0.08, 0.05, 0.03] },
        { g: ball, c: "#3f6d4e", at: [0, 1.16, -0.02], s: [0.47, 0.36, 0.47] }, { g: tube, c: "#31573e", at: [0, 1.17, 0.36], s: [0.36, 0.05, 0.3] }],
    [C_TINKERER]: [...face, mouth, ...eyes(0.9, 0.42, 0.18, 0.13),
        { g: ball, c: "#f5c431", at: [0, 1.15, 0], s: [0.48, 0.38, 0.48] }, { g: tube, c: "#d99f1b", at: [0, 1.16, 0.06], s: [0.56, 0.05, 0.6] }, { g: block, c: "#d99f1b", at: [0, 1.46, 0], s: [0.14, 0.14, 0.7] },
        { g: ring, c: "#6b7a8c", at: [0.18, 0.9, 0.5], s: [0.17, 0.3, 0.17], r: [Math.PI / 2, 0, 0] }, { g: ring, c: "#6b7a8c", at: [-0.18, 0.9, 0.5], s: [0.17, 0.3, 0.17], r: [Math.PI / 2, 0, 0] }],
};
const bodies = new Map<string, THREE.BufferGeometry>();
function bodyOf(character: number, seat: number): THREE.BufferGeometry {
    const key = `${character}.${seat}`;
    let g = bodies.get(key);
    // The scarf says whose potato it is
    if (!g) bodies.set(key, g = merge([...looks[character]!, { g: ring, c: SEAT_COLORS[seat]!, at: [0, 0.48, 0], s: [0.5, 0.65, 0.5] }]));
    return g;
}
const foot = merge([{ g: blob, c: "#a5652a", s: [0.17, 0.12, 0.24], at: [0, 0.1, 0.05] }]);

// --- Weapons, along +Z. "tier" stands for the color of the tier ---

const STEEL = "#c3ccd9", IRON = "#4a4f63", WOOD = "#8f5a33";
const weapons: Record<number, Part[]> = {
    [W_PISTOL]: [{ g: block, c: "tier", at: [0, 0.06, 0.2], s: [0.17, 0.2, 0.62] }, { g: block, c: IRON, at: [0, -0.13, 0], s: [0.14, 0.32, 0.18], r: [0.25, 0, 0] }, { g: tube, c: IRON, at: [0, 0.07, 0.54], s: [0.06, 0.12, 0.06], r: [Math.PI / 2, 0, 0] }],
    [W_SHOTGUN]: [{ g: block, c: WOOD, at: [0, -0.03, -0.2], s: [0.16, 0.22, 0.42], r: [-0.15, 0, 0] }, { g: block, c: "tier", at: [0, 0.04, 0.12], s: [0.24, 0.22, 0.34] },
        { g: tube, c: STEEL, at: [0.07, 0.07, 0.52], s: [0.07, 0.6, 0.07], r: [Math.PI / 2, 0, 0] }, { g: tube, c: STEEL, at: [-0.07, 0.07, 0.52], s: [0.07, 0.6, 0.07], r: [Math.PI / 2, 0, 0] }],
    [W_SMG]: [{ g: block, c: "tier", at: [0, 0.05, 0.1], s: [0.18, 0.22, 0.56] }, { g: block, c: IRON, at: [0, -0.22, 0.16], s: [0.11, 0.42, 0.14] }, { g: block, c: IRON, at: [0, 0, -0.3], s: [0.1, 0.14, 0.3] }, { g: tube, c: STEEL, at: [0, 0.06, 0.52], s: [0.05, 0.34, 0.05], r: [Math.PI / 2, 0, 0] }],
    [W_KNIFE]: [{ g: cone, c: STEEL, at: [0, 0, 0.5], s: [0.15, 0.75, 0.05], r: [Math.PI / 2, 0, 0] }, { g: block, c: "tier", at: [0, 0, 0.12], s: [0.36, 0.12, 0.1] }, { g: tube, c: WOOD, at: [0, 0, -0.08], s: [0.07, 0.3, 0.07], r: [Math.PI / 2, 0, 0] }],
    [W_CLUB]: [{ g: tube, c: WOOD, at: [0, 0, 0.1], s: [0.08, 0.7, 0.08], r: [Math.PI / 2, 0, 0] }, { g: ball, c: "#b0713d", at: [0, 0, 0.62], s: [0.24, 0.24, 0.36] }, { g: ring, c: "tier", at: [0, 0, 0.42], s: [0.19, 0.3, 0.19], r: [Math.PI / 2, 0, 0] },
        { g: cone, c: STEEL, at: [0.24, 0, 0.66], s: [0.07, 0.2, 0.07], r: [0, 0, -Math.PI / 2] }, { g: cone, c: STEEL, at: [-0.24, 0, 0.66], s: [0.07, 0.2, 0.07], r: [0, 0, Math.PI / 2] }, { g: cone, c: STEEL, at: [0, 0.24, 0.7], s: [0.07, 0.2, 0.07] }],
};
const weaponGeometries = new Map<string, THREE.BufferGeometry>();
function weaponOf(id: number, tier: number): THREE.BufferGeometry {
    const key = `${id}.${tier}`;
    let g = weaponGeometries.get(key);
    if (!g) weaponGeometries.set(key, g = merge(weapons[id]!.map((p) => p.c === "tier" ? { ...p, c: TIER_COLORS[tier - 1]! } : p)));
    return g;
}

const barGeometry = new THREE.PlaneGeometry(1, 1).translate(0.5, 0, 0), barBack = flat("#20121c"), barFill = flat("#ef4b42");
const mark = new THREE.RingGeometry(0.62, 0.76, 36).rotateX(-Math.PI / 2), markMats = SEAT_COLORS.map((c) => flat(c, 0.85));

function heroModel(hero: Hero): THREE.Object3D {
    const model = new THREE.Group(), body = new THREE.Group(), feet = [piece(foot), piece(foot)], hands = new THREE.Group(), bar = new THREE.Group();
    const back = new THREE.Mesh(barGeometry, barBack), fill = new THREE.Mesh(barGeometry, barFill), circle = new THREE.Mesh(mark, markMats[hero.seat % 4]);
    back.scale.set(1.14, 0.2, 1);
    back.position.x = -0.03;
    fill.scale.set(1.08, 0.12, 1);
    fill.position.z = 0.01;
    bar.add(back, fill);
    bar.position.set(-0.54, 2.1, 0);
    bar.rotation.x = -1;
    circle.position.y = 0.05;
    circle.visible = hero.isOwner;
    model.add(body, ...feet, hands, bar, circle);
    Object.assign(model.userData, { body, feet, hands, fill, bar, look: -1, held: "", x: model.position.x, z: model.position.z, turn: 0, walk: 0, pace: 0 });
    return model;
}

export function showHero(hero: Hero, model: THREE.Object3D, flash: number): void {
    const u = model.userData, { body, feet, hands, fill, bar } = u;
    model.visible = hero.standing;
    if (u.look !== hero.character) {
        u.look = hero.character;
        body.clear();
        body.add(piece(bodyOf(hero.character, hero.seat % 4)));
    }
    const dx = model.position.x - u.x, dz = model.position.z - u.z, moved = Math.hypot(dx, dz);
    u.x = model.position.x;
    u.z = model.position.z;
    const going = moved > 0.5 * frame.dt;
    u.pace += ((going ? 1 : 0) - u.pace) * ease(14);
    u.walk += moved * 3.4;
    if (going) {
        const to = Math.atan2(dx, dz);
        u.turn += Math.atan2(Math.sin(to - u.turn), Math.cos(to - u.turn)) * ease(13);
    }
    const swing = Math.sin(u.walk), breath = Math.sin(clock() * 3 + hero.seat) * 0.012 * (1 - u.pace);
    body.rotation.set(-0.36, Math.sin(u.turn) * 0.8, swing * 0.05 * u.pace, "YXZ");
    body.position.y = 0.08 + swing * swing * 0.08 * u.pace;
    body.scale.set(1 + flash * 0.12 - breath, 1 - flash * 0.12 + breath, 1 + flash * 0.12 - breath);
    body.children[0].children[0].material = flash > 0.6 ? flashed : toon;
    feet.forEach((one: THREE.Object3D, i: number) => {
        const side = i ? 1 : -1, step = Math.sin(u.walk + (i ? Math.PI : 0)) * u.pace;
        one.position.set(side * 0.24 + Math.sin(u.turn) * step * 0.25, Math.max(0, Math.cos(u.walk + (i ? Math.PI : 0))) * 0.16 * u.pace, 0.12 + Math.cos(u.turn) * step * 0.25);
        one.rotation.y = Math.sin(u.turn) * 0.8;
    });
    bar.visible = hero.hp < hero.maxHp;
    fill.scale.x = Math.max(0.001, 1.08 * hero.hp / hero.maxHp);

    // The weapons are made again only when they change
    const held = hero.weaponId.map((id, i) => `${id}.${hero.weaponTier[i]}`).join();
    if (u.held !== held) {
        u.held = held;
        hands.clear();
        hero.weaponId.forEach((id, i) => hands.add(piece(weaponOf(id, hero.weaponTier[i]!))));
    }
    const count = hands.children.length;
    hands.children.forEach((weapon: THREE.Object3D, i: number) => {
        const angle = count === 1 ? 0.6 : i * Math.PI * 2 / count + Math.PI / 6, kick = hero.weaponKick[i] ?? 99, id = hero.weaponId[i];
        const melee = id === W_KNIFE || id === W_CLUB, busy = kick < 40, want = busy ? hero.weaponAim[i] ?? 0 : u.turn;
        const spin = weapon.userData.aim ?? want;
        const aim = weapon.userData.aim = kick < 3 ? want : spin + Math.atan2(Math.sin(want - spin), Math.cos(want - spin)) * ease(17);
        const out = id === W_KNIFE ? Math.max(0, 1 - Math.abs(kick - 2) / 5) * 1.5 : id === W_CLUB ? Math.max(0, 1 - kick / 10) * 0.8 : -Math.max(0, 1 - kick / 5) * 0.28;
        weapon.position.set(Math.sin(angle) * 0.92 + Math.sin(aim) * out, 0.72, Math.cos(angle) * 0.85 + Math.cos(aim) * out);
        weapon.rotation.set(melee ? 0 : -Math.max(0, 1 - kick / 5) * 0.4, aim + (id === W_CLUB && kick < 9 ? 1.4 - kick / 9 * 2.8 : 0), 0, "YXZ");
        weapon.scale.setScalar(1.05);
    });
}

// --- Enemies: the vegetables that didn't become friends. Each stands on y = 0 and looks along +Z ---

const crownLeaves = (y: number, s: number, c: string, n = 5): Part[] => Array.from({ length: n }, (_, i) => ({ g: leaf, c, at: [0, y, 0] as const, s, r: [0.5, i * 6.283 / n, 0] as const }));
const teeth = (y: number, z: number, wide: number, n: number, s: number): Part[] => [
    { g: blob, c: "#3b0d18", at: [0, y, z], s: [wide, s * 1.5, 0.12], line: 0.4 },
    ...Array.from({ length: n }, (_, i): Part => ({ g: cone, c: "#fff6e0", at: [((i + 0.5) / n - 0.5) * wide * 1.7, y + (i % 2 ? -s * 0.6 : s * 0.6), z + 0.08], s: [s * 0.55, s * 1.4, s * 0.4], r: [i % 2 ? 0 : Math.PI, 0, 0], line: 0 })),
];
const enemyParts: Record<number, Part[]> = {
    // A turnip
    [E_GRUNT]: [{ g: ball, c: "#a94fc4", at: [0, 0.58, 0], s: [0.52, 0.48, 0.52] }, { g: ball, c: "#f1dcf2", at: [0, 0.4, 0], s: [0.49, 0.36, 0.49] }, ...crownLeaves(0.98, 0.26, "#58b84b", 4), ...eyes(0.66, 0.42, 0.18, 0.13, 0.4)],
    // A chili
    [E_RUNNER]: [{ g: ball, c: "#ee3f38", at: [0, 0.46, 0.05], s: [0.32, 0.42, 0.42] }, { g: cone, c: "#ee3f38", at: [0, 0.44, -0.5], s: [0.26, 0.75, 0.26], r: [-Math.PI / 2 - 0.25, 0, 0] }, { g: tube, c: "#4f9e3e", at: [0, 0.92, 0.05], s: [0.07, 0.24, 0.07], r: [0.3, 0, 0] }, { g: ball, c: "#4f9e3e", at: [0, 0.82, 0.05], s: [0.22, 0.1, 0.22] }, ...eyes(0.56, 0.4, 0.14, 0.11, 0.5)],
    // A pea with a snout
    [E_SPITTER]: [{ g: ball, c: "#9ed23e", at: [0, 0.6, 0], s: 0.5 }, { g: tube, c: "#7bb02b", at: [0, 0.5, 0.56], s: [0.18, 0.36, 0.18], r: [Math.PI / 2, 0, 0] }, { g: tube, c: "#2f4413", at: [0, 0.5, 0.75], s: [0.13, 0.03, 0.13], r: [Math.PI / 2, 0, 0] }, { g: leaf, c: "#5c9a2c", at: [0, 1.02, -0.05], s: 0.3, r: [-0.8, 0, 0] }, { g: leaf, c: "#6fb535", at: [0, 1.02, -0.05], s: 0.26, r: [-0.3, 1, 0.5] }, ...eyes(0.82, 0.4, 0.2, 0.13, 0.25)],
    // A carrot with horns
    [E_CHARGER]: [{ g: ball, c: "#ff8a26", at: [0, 0.62, 0], s: [0.58, 0.54, 0.6] }, { g: ring, c: "#d96a12", at: [0, 0.5, 0], s: [0.53, 0.3, 0.55] }, { g: cone, c: "#fff3d6", at: [0.42, 0.98, 0.3], s: [0.13, 0.55, 0.13], r: [0.9, 0, -0.35] }, { g: cone, c: "#fff3d6", at: [-0.42, 0.98, 0.3], s: [0.13, 0.55, 0.13], r: [0.9, 0, 0.35] }, ...crownLeaves(1.08, 0.24, "#4c9b45", 3), { g: blob, c: "#ffb978", at: [0, 0.46, 0.55], s: [0.24, 0.16, 0.14] }, ...eyes(0.74, 0.5, 0.22, 0.12, 0.55)],
    // A cabbage
    [E_BRUTE]: [{ g: ball, c: "#4fae72", at: [0, 0.86, 0], s: [0.86, 0.8, 0.86] }, ...Array.from({ length: 5 }, (_, i): Part => { const a = i * 1.2566 + 0.63; return { g: ball, c: i % 2 ? "#72cc8e" : "#61bd80", at: [Math.sin(a) * 0.45, 0.72, Math.cos(a) * 0.45], s: [0.56, 0.72, 0.56] }; }), { g: ball, c: "#a5e5ae", at: [0, 1.36, 0], s: [0.5, 0.34, 0.5] }, ...eyes(1.02, 0.88, 0.27, 0.17, 0.4), ...teeth(0.62, 0.96, 0.32, 4, 0.1)],
    // A pumpkin with spikes
    [E_ELITE]: [...Array.from({ length: 7 }, (_, i): Part => { const a = i * 0.8976; return { g: ball, c: i % 2 ? "#f08a1d" : "#ffa22e", at: [Math.sin(a) * 0.55, 1.05, Math.cos(a) * 0.55], s: [0.68, 0.95, 0.68] }; }), { g: tube, c: "#5d8a35", at: [0, 2.1, 0], s: [0.14, 0.4, 0.14], r: [0.25, 0, 0.2] },
        ...Array.from({ length: 6 }, (_, i): Part => { const a = i * 1.0472 + 0.52; return { g: cone, c: "#fff3d6", at: [Math.sin(a) * 1.2, 1.35, Math.cos(a) * 1.2], s: [0.15, 0.5, 0.15], r: [Math.cos(a) * 1.35, 0, -Math.sin(a) * 1.35] }; }), ...eyes(1.35, 1.14, 0.38, 0.22, 0.5), ...teeth(0.8, 1.18, 0.5, 6, 0.15)],
    // The Beet King
    [E_BOSS]: [{ g: ball, c: "#a3123f", at: [0, 1.65, 0], s: [1.8, 1.6, 1.7] }, { g: ring, c: "#7d0b30", at: [0, 1.2, 0], s: [1.62, 0.9, 1.55] }, { g: ring, c: "#c62a57", at: [0, 2.2, 0], s: [1.6, 0.8, 1.52] }, { g: cone, c: "#7d0b30", at: [0, 0.25, 0], s: [0.9, 0.9, 0.9], r: [Math.PI, 0, 0] },
        { g: tube, c: "#ffc93c", at: [0, 3.2, 0], s: [0.82, 0.42, 0.82] }, ...Array.from({ length: 7 }, (_, i): Part => { const a = i * 0.8976; return { g: cone, c: "#ffd964", at: [Math.sin(a) * 0.74, 3.6, Math.cos(a) * 0.74], s: [0.2, 0.55, 0.2] }; }), { g: blob, c: "#45d6e8", at: [0, 3.22, 0.82], s: 0.18 },
        { g: cone, c: "#fff3d6", at: [1.45, 2.6, 0.5], s: [0.3, 1.3, 0.3], r: [0.8, 0, -0.75] }, { g: cone, c: "#fff3d6", at: [-1.45, 2.6, 0.5], s: [0.3, 1.3, 0.3], r: [0.8, 0, 0.75] }, ...eyes(2.05, 1.5, 0.58, 0.34, 0.45), ...teeth(1.15, 1.55, 0.85, 8, 0.24)],
};
const enemyGeometries = new Map<number, THREE.BufferGeometry>(Object.entries(enemyParts).map(([kind, parts]) => [Number(kind), merge(parts)]));
const WIDTH: Record<number, number> = { [E_GRUNT]: 0.5, [E_RUNNER]: 0.4, [E_SPITTER]: 0.5, [E_CHARGER]: 0.6, [E_BRUTE]: 0.9, [E_ELITE]: 1.3, [E_BOSS]: 1.9 };
const crossGeometry = merge([{ g: block, c: "#ff3b3b", s: [1.3, 0.05, 0.26], r: [0, Math.PI / 4, 0] }, { g: block, c: "#ff3b3b", s: [1.3, 0.05, 0.26], r: [0, -Math.PI / 4, 0] }]);
const crossMat = new THREE.MeshBasicMaterial({ color: "#ff3b3b", transparent: true, opacity: 0.8 });

function enemyModel(enemy: Enemy): THREE.Object3D {
    const model = new THREE.Group(), body = piece(enemyGeometries.get(enemy.kind)!), cross = new THREE.Mesh(crossGeometry, crossMat);
    body.visible = false;
    cross.position.y = 0.06;
    model.add(body, cross);
    Object.assign(model.userData, { body, cross, hp: enemy.hp, face: 0, flash: 0, born: 0, phase: Math.random() * 6 });
    return model;
}

export function showEnemy(enemy: Enemy, model: THREE.Object3D): void {
    const u = model.userData, body = u.body as THREE.Group, cross = u.cross as THREE.Mesh, wide = WIDTH[enemy.kind] ?? 0.5, t = clock();
    if (enemy.emerging > 0) {
        body.visible = false;
        cross.visible = true;
        cross.scale.setScalar(wide * 1.5 * (0.85 + 0.15 * Math.sin(t * 14)));
        cross.rotation.y = -model.rotation.y;
        return;
    }
    if (!body.visible) {
        body.visible = true;
        cross.visible = false;
        u.born = t;
        spawnFx(model.position, wide);
    }
    if (enemy.hp < u.hp) u.flash = 1;
    const large = enemy.kind >= E_ELITE;
    u.hp = enemy.hp;
    u.flash = Math.max(0, u.flash - 8.4 * frame.dt);
    (body.children[0] as THREE.Mesh).material = u.flash > 0.45 ? (large ? glowing : flashed) : enemy.slowed > 0 ? iced : toon;
    // They hop, and land soft. Big ones slower.
    const hop = t * (8 / (0.6 + wide)) * (enemy.slowed > 0 ? 0.5 : 1) + u.phase, up = Math.sin(hop) ** 2, rise = Math.min(1, (t - u.born) * 6), pop = u.flash * (large ? 0.015 : 0.08);
    const crouch = enemy.windup > 0 ? 0.35 : 0, land = (1 - up) * 0.045;
    body.position.set(crouch ? Math.sin(t * 60) * 0.05 : 0, crouch ? 0 : up * 0.16 * Math.min(1, wide * 1.4), 0);
    body.scale.set((1 + land + pop + crouch * 0.5) * rise, (1 - land - pop - crouch) * rise, (1 + land + pop + crouch * 0.5) * rise);
    // Everyone turns their face to the camera, and only leans to where they go: from up here, backs say nothing
    const heading = 2 * Math.atan2(model.quaternion.y, model.quaternion.w);
    u.face += (Math.sin(heading) - u.face) * ease(9);
    body.rotation.set(enemy.dash > 0 ? 0.25 : -0.42, u.face * 0.85 - heading, Math.sin(hop) * 0.03, "YXZ");
}

// --- Pickups, shots, turrets ---

const gemGeometry = merge([{ g: new THREE.OctahedronGeometry(1), c: "#2fe3b4", s: [0.2, 0.28, 0.2] }]);
const bigGemGeometry = merge([{ g: new THREE.OctahedronGeometry(1), c: "#49c8ff", s: [0.34, 0.46, 0.34] }]);
const fruitGeometry = merge([{ g: ball, c: "#ef3b3b", s: [0.27, 0.25, 0.27] }, { g: tube, c: "#6b4324", at: [0, 0.27, 0], s: [0.03, 0.14, 0.03] }, { g: leaf, c: "#67c24c", at: [0, 0.28, 0], s: 0.13, r: [0, 0, -1] }]);
const crateGeometry = merge([{ g: block, c: "#c08447", s: 0.68 }, ...[-1, 1].flatMap((s): Part[] => [{ g: block, c: "#8a5628", at: [0, s * 0.27, 0], s: [0.76, 0.14, 0.76] }, { g: block, c: "#8a5628", at: [s * 0.3, 0, 0], s: [0.14, 0.7, 0.76] }]), { g: block, c: "#ffd34d", at: [0, 0.05, 0.38], s: [0.18, 0.22, 0.06] }]);
function pickupModel(pickup: Pickup): THREE.Object3D {
    const model = new THREE.Group();
    model.add(piece(pickup.kind === P_CRATE ? crateGeometry : pickup.kind === P_FRUIT ? fruitGeometry : pickup.kind === P_GEM && pickup.worth > 3 ? bigGemGeometry : gemGeometry));
    Object.assign(model.userData, { born: clock(), phase: Math.random() * 6 });
    return model;
}
export function showPickup(pickup: Pickup, model: THREE.Object3D): void {
    const one = model.children[0]!, age = clock() - model.userData.born, t = clock() * 2.2 + model.userData.phase;
    one.rotation.y = pickup.kind === P_CRATE ? Math.sin(t) * 0.2 : t;
    one.position.y = 0.4 + Math.sin(t * 1.3) * 0.07 + Math.max(0, Math.sin(Math.min(1, age * 2.5) * Math.PI)) * 0.8;
    one.scale.setScalar(Math.min(1, age * 5));
}

const fireball = flat("#ffb02e", 0.75), core = flat("#fff3c4", 0.9);
export function showBlast(model: THREE.Object3D, size: number, burning: boolean): void {
    model.children[0]!.scale.setScalar(size);
    model.children[1]!.scale.setScalar(size * 0.62);
    if (burning && !model.userData.done) {
        model.userData.done = true;
        blastFx(model.position, size);
    }
}

const turretGeometry = merge([{ g: tube, c: "#6d5a78", at: [0, 0.14, 0], s: [0.46, 0.28, 0.46] }, { g: tube, c: "#8fa0b8", at: [0, 0.42, 0], s: [0.2, 0.4, 0.2] }]);
const turretHead = merge([{ g: ball, c: "#f5c431", s: [0.34, 0.28, 0.36] }, { g: tube, c: IRON, at: [0.12, 0.02, 0.42], s: [0.07, 0.5, 0.07], r: [Math.PI / 2, 0, 0] }, { g: tube, c: IRON, at: [-0.12, 0.02, 0.42], s: [0.07, 0.5, 0.07], r: [Math.PI / 2, 0, 0] }, { g: blob, c: "#ff4d4d", at: [0, 0.2, 0.24], s: 0.08 }]);
export function showTurret(turret: Turret, model: THREE.Object3D): void { model.children[1]!.rotation.y = turret.aim; }

export function addModels(sim: Simulation): void {
    const bullet = merge([{ g: new THREE.SphereGeometry(1, 16, 12), c: "#ffffff", line: 0.8 }]), shot = bullet;
    const yellow = flat("#fff2a8"), orange = flat("#ff8f1f"), pink = flat("#ff4fd0"), light = flat("#ffd9f7");
    const flying = (g: THREE.BufferGeometry, m: THREE.Material, s: readonly [number, number, number], inner?: THREE.Material) => {
        const model = new THREE.Group(), one = new THREE.Group(), mesh = new THREE.Mesh(g, m);
        one.add(mesh, new THREE.Mesh(g, ink));
        one.scale.set(...s);
        one.position.y = 0.75;
        if (inner) { const heart = new THREE.Mesh(g, inner); heart.scale.setScalar(0.55); heart.position.y = 0.7; one.add(heart); }
        model.add(one);
        return model;
    };
    sim.models(Hero, (e) => heroModel(e as unknown as Hero));
    sim.models(Enemy, (e) => enemyModel(e as unknown as Enemy));
    sim.models(Pickup, (e) => pickupModel(e as unknown as Pickup));
    sim.models(Bullet, (e) => {
        const { crit, way } = e as unknown as Bullet, model = flying(bullet, crit ? orange : yellow, crit ? [0.15, 0.15, 0.42] : [0.11, 0.11, 0.32]);
        model.children[0]!.rotation.y = Math.atan2(way.x, way.z);
        return model;
    });
    sim.models(EnemyShot, () => flying(shot, pink, [0.24, 0.24, 0.24], light));
    sim.models(Blast, () => {
        const model = new THREE.Group(), outer = new THREE.Mesh(ball, fireball), inner = new THREE.Mesh(ball, core);
        outer.position.y = inner.position.y = 0.3;
        model.add(outer, inner);
        return model;
    });
    sim.models(Turret, () => {
        const model = new THREE.Group(), head = piece(turretHead);
        head.position.y = 0.78;
        model.add(piece(turretGeometry), head);
        return model;
    });
}

// --- Pictures for the menus, as CSS classes: .pic-hero0s1 (character, seat), .pic-weapon3t1, .pic-gem ... ---

/** `everyone` adds the enemies, which no menu shows. */
export function drawPictures(everyone = false): void {
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(220, 220);
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(24, 1, 0.1, 50), rules: string[] = [];
    const key = new THREE.DirectionalLight("#ffffff", 2.6);
    key.position.set(3, 5, 6);
    scene.add(new THREE.HemisphereLight("#fff6e6", "#8d7aa0", 1.7), key);
    const take = (name: string, geometry: THREE.BufferGeometry, rotation: readonly [number, number, number]) => {
        const model = piece(geometry, false);
        model.rotation.set(...rotation);
        scene.add(model);
        const bounds = new THREE.Box3().setFromObject(model), middle = bounds.getCenter(new THREE.Vector3()), size = bounds.getSize(new THREE.Vector3());
        camera.position.set(middle.x, middle.y + 0.3, middle.z + Math.max(size.x, size.y) * 1.1 / 0.425 + size.z / 2);
        camera.lookAt(middle);
        renderer.render(scene, camera);
        rules.push(`.pic-${name}{background-image:url(${renderer.domElement.toDataURL()})}`);
        scene.remove(model);
    };
    for (let i = 0; i < CHARACTER_COUNT; i++) for (let seat = 0; seat < SEAT_COLORS.length; seat++) take(`hero${i}s${seat}`, bodyOf(i, seat), [0.05, 0.35, 0]);
    for (let i = 0; i < WEAPON_COUNT; i++) for (let tier = 1; tier <= 4; tier++) take(`weapon${i}t${tier}`, weaponOf(i, tier), i === W_KNIFE || i === W_CLUB ? [1.15, 0.75, 0.5] : [0.3, 1.15, 0.12]);
    take("gem", gemGeometry, [0.2, 0.5, 0]);
    take("crate", crateGeometry, [0.35, 0.5, 0]);
    take("boss", enemyGeometries.get(E_BOSS)!, [0, 0.2, 0]);
    if (everyone) for (const [kind, geometry] of enemyGeometries) take(`enemy${kind}`, geometry, [0, 0.25, 0]);
    renderer.dispose();
    renderer.forceContextLoss();
    const style = document.createElement("style");
    style.textContent = rules.join("\n");
    document.head.append(style);
}
