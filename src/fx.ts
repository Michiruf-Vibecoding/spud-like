// Everything that makes a hit feel like one: bits, splats, rings, flying numbers, and a camera that shakes. Only shown:
// the match starts these with View(() => ...), and nothing here reaches it.
import * as THREE from "three";
import { blob, flat } from "./art.js";
import { E_BOSS, E_BRUTE, E_CHARGER, E_ELITE, E_GRUNT, E_RUNNER, E_SPITTER, P_CRATE, P_FRUIT } from "./ids.js";
import { play } from "./sound.js";

interface Point { x: number; y: number; z: number }
const between = (a: number, b: number) => a + Math.random() * (b - a);
const JUICE: Record<number, string> = { [E_GRUNT]: "#b25bcc", [E_RUNNER]: "#ee3f38", [E_SPITTER]: "#9ed23e", [E_CHARGER]: "#ff8a26", [E_BRUTE]: "#72cc8e", [E_ELITE]: "#ffa22e", [E_BOSS]: "#c21a4c" };

/** Where this machine's hero is: what happens to them shakes the camera. */
export const focus = new THREE.Vector3();
let trauma = 0;
const shake = (n: number) => { trauma = Math.min(1, trauma + n); };
const nearby = (at: Point) => Math.hypot(at.x - focus.x, at.z - focus.z);

// --- Bits: one draw call for all of them ---

const BITS = 500, SPLATS = 110;
interface Bit { x: number; y: number; z: number; vx: number; vy: number; vz: number; size: number; age: number; life: number; heavy: number }
const bits: Bit[] = Array.from({ length: BITS }, () => ({ x: 0, y: -9, z: 0, vx: 0, vy: 0, vz: 0, size: 0, age: 1, life: 1, heavy: 0 }));
const bitMesh = new THREE.InstancedMesh(blob, new THREE.MeshBasicMaterial(), BITS);
const splatGeometry = (() => {
    const g = new THREE.CircleGeometry(1, 48), p = g.getAttribute("position");
    for (let i = 1; i < p.count; i++) { const a = Math.atan2(p.getY(i), p.getX(i)), far = 0.8 + 0.13 * Math.sin(a * 5 + 1) + 0.1 * Math.sin(a * 3); p.setXY(i, Math.cos(a) * far, Math.sin(a) * far); }
    return g.rotateX(-Math.PI / 2);
})();
const splatMesh = new THREE.InstancedMesh(splatGeometry, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.5, depthWrite: false }), SPLATS);
let nextBit = 0, nextSplat = 0;
const matrix = new THREE.Matrix4(), color = new THREE.Color(), none = new THREE.Matrix4().makeScale(0, 0, 0);

function bit(at: Point, c: string, speed: number, up: number, size: number, life: number, heavy = 14, angle = between(0, 6.283)): void {
    const i = nextBit++ % BITS, one = bits[i]!, fast = speed * between(0.4, 1);
    Object.assign(one, { x: at.x, y: Math.max(0.3, at.y), z: at.z, vx: Math.sin(angle) * fast, vz: Math.cos(angle) * fast, vy: up * between(0.5, 1), size: size * between(0.6, 1.2), age: 0, life: life * between(0.7, 1.2), heavy });
    bitMesh.setColorAt(i, color.set(c));
    bitMesh.instanceColor!.needsUpdate = true;
}
function splat(at: Point, c: string, size: number): void {
    const i = nextSplat++ % SPLATS;
    splatMesh.setMatrixAt(i, matrix.makeRotationY(between(0, 6)).scale(new THREE.Vector3(size, 1, size * 0.85)).setPosition(at.x, 0.02 + i * 0.0002, at.z));
    splatMesh.setColorAt(i, color.set(c).multiplyScalar(0.72));
    splatMesh.instanceMatrix.needsUpdate = true;
    splatMesh.instanceColor!.needsUpdate = true;
}
export function cleanGround(): void {
    for (let i = 0; i < SPLATS; i++) splatMesh.setMatrixAt(i, none);
    splatMesh.instanceMatrix.needsUpdate = true;
}

// --- Rings on the ground, and the arc of a swing ---

interface Fading { mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>; age: number; life: number; from: number; to: number }
const ringGeometry = new THREE.RingGeometry(0.82, 1, 40).rotateX(-Math.PI / 2);
const faders: Fading[] = [];
let nextFader = 0, stage: THREE.Scene | null = null;
function fade(geometry: THREE.BufferGeometry, at: Point, c: string, y: number, from: number, to: number, life: number, turn = 0): void {
    if (!stage) return;
    if (faders.length < 40) {
        const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide }));
        stage.add(mesh);
        faders.push({ mesh, age: 0, life, from, to });
    }
    const one = faders[nextFader++ % faders.length]!;
    one.mesh.geometry = geometry;
    one.mesh.material.color.set(c);
    one.mesh.position.set(at.x, y, at.z);
    one.mesh.rotation.y = turn;
    Object.assign(one, { age: 0, life, from, to });
}
const arcs = new Map<number, THREE.BufferGeometry>();
function arc(half: number): THREE.BufferGeometry {
    let g = arcs.get(half);
    if (!g) arcs.set(half, g = new THREE.RingGeometry(0.62, 1, 20, 1, Math.PI / 2 - half, half * 2).rotateX(-Math.PI / 2).rotateY(Math.PI));
    return g;
}

// --- Flying numbers: a fixed set of elements, used in turn ---

const POOL = 48, LIFE = 0.75;
const pool: { el: HTMLElement; at: THREE.Vector3; born: number; drift: number }[] = [];
let nextNumber = 0;
const spot = new THREE.Vector3();
function float(at: Point, text: string, kind: string): void {
    if (pool.length < POOL) {
        const el = document.createElement("div");
        document.body.append(el);
        pool.push({ el, at: new THREE.Vector3(), born: 0, drift: 0 });
    }
    const one = pool[nextNumber++ % pool.length]!;
    one.el.className = `float ${kind}`;
    one.el.textContent = text;
    one.at.set(at.x + between(-0.3, 0.3), 1.6, at.z);
    one.born = performance.now();
    one.drift = between(-0.6, 0.6);
}

export function addFx(scene: THREE.Scene): void {
    stage = scene;
    bitMesh.frustumCulled = splatMesh.frustumCulled = false;
    for (let i = 0; i < BITS; i++) { bitMesh.setMatrixAt(i, none); bitMesh.setColorAt(i, color.set("#ffffff")); }
    for (let i = 0; i < SPLATS; i++) splatMesh.setColorAt(i, color);
    cleanGround();
    scene.add(bitMesh, splatMesh);
}

let before = performance.now();
/** Called each frame once the camera is in its place. Shakes it, and moves all of the above. */
export function drawFx(camera: THREE.PerspectiveCamera): void {
    const now = performance.now(), dt = Math.min(0.05, (now - before) / 1000);
    before = now;
    trauma = Math.max(0, trauma - dt * 1.9);
    const kick = trauma * trauma * 0.75;
    camera.position.x += Math.sin(now * 0.061) * kick;
    camera.position.y += Math.sin(now * 0.047 + 2) * kick;
    camera.updateMatrixWorld();

    bits.forEach((b, i) => {
        if (b.age >= b.life) return;
        b.age += dt;
        b.vy -= b.heavy * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.z += b.vz * dt;
        if (b.y < 0.08) { b.y = 0.08; b.vy *= -0.4; b.vx *= 0.6; b.vz *= 0.6; }
        const s = b.age >= b.life ? 0 : b.size * (1 - (b.age / b.life) ** 2);
        bitMesh.setMatrixAt(i, matrix.makeScale(s, s, s).setPosition(b.x, b.y, b.z));
    });
    bitMesh.instanceMatrix.needsUpdate = true;

    for (const f of faders) {
        f.age += dt;
        const t = Math.min(1, f.age / f.life);
        f.mesh.visible = t < 1;
        f.mesh.scale.setScalar(f.from + (f.to - f.from) * (1 - (1 - t) ** 3));
        f.mesh.material.opacity = (1 - t) * 0.85;
    }
    for (const { el, at, born, drift } of pool) {
        const age = (now - born) / 1000 / LIFE;
        if (age >= 1) { if (el.style.display !== "none") el.style.display = "none"; continue; }
        spot.set(at.x + drift * age, at.y + age * 1.5 - age * age * 0.5, at.z).project(camera);
        const pop = age < 0.15 ? 0.6 + age / 0.15 * 0.8 : 1.4 - Math.min(1, (age - 0.15) / 0.15) * 0.4;
        el.style.display = "block";
        el.style.opacity = String(Math.min(1, (1 - age) * 2.5));
        el.style.transform = `translate(${(spot.x + 1) / 2 * innerWidth}px, ${(1 - spot.y) / 2 * innerHeight}px) translate(-50%, -50%) scale(${pop})`;
    }
}

// --- What the match calls ---

export function hitFx(at: Point, amount: number, crit: boolean): void {
    float(at, crit ? `${amount}!` : String(amount), crit ? "crit" : "hit");
    for (let i = 0; i < (crit ? 7 : 3); i++) bit({ ...at, y: 0.8 }, crit ? "#ffb52e" : "#fff6d8", crit ? 7 : 4, 4, crit ? 0.13 : 0.09, 0.3);
    if (crit) fade(ringGeometry, at, "#ffd15c", 0.8, 0.2, 1.1, 0.2);
    play(crit ? "crit" : "hit");
}
export function killFx(at: Point, kind: number): void {
    const c = JUICE[kind] ?? "#ffffff", big = kind === E_BOSS ? 4 : kind === E_ELITE ? 2.6 : kind === E_BRUTE ? 1.7 : 1;
    for (let i = 0; i < 10 * big; i++) bit({ ...at, y: 0.7 * big }, i % 4 ? c : "#fff1e0", 5 * Math.sqrt(big), 6.5 * Math.sqrt(big), 0.15 * Math.sqrt(big), 0.55);
    fade(ringGeometry, at, "#ffffff", 0.3, 0.3 * big, 1.3 * big, 0.25);
    splat(at, c, between(0.6, 0.95) * big);
    if (big > 2) { shake(0.8); play("boom"); } else play("splat");
}
export function spawnFx(at: Point, wide: number): void {
    for (let i = 0; i < 6 * wide + 3; i++) bit({ x: at.x, y: 0.2, z: at.z }, i % 2 ? "#b89aa4" : "#7d626c", 3.5 * Math.sqrt(wide), 4, 0.15, 0.45);
    if (wide > 1) { shake(0.6); play("boom"); }
}
export function blastFx(at: Point, radius: number): void {
    for (let i = 0; i < 16; i++) bit({ ...at, y: 0.6 }, ["#ffd15c", "#ff8a26", "#ff5a2c", "#5b4552"][i % 4]!, radius * 3.4, 6, 0.24, 0.55, 8);
    fade(ringGeometry, at, "#fff0c0", 0.15, radius * 0.4, radius * 1.25, 0.35);
    splat(at, "#4a3540", radius * 0.6);
    shake(0.28 * Math.max(0, 1 - nearby(at) / 12));
    play("boom");
}
export function dodgeFx(at: Point): void { float(at, "dodge", "dodge"); play("swing"); }
export function hurtFx(at: Point, amount: number): void {
    float(at, `-${amount}`, "hurt");
    for (let i = 0; i < 8; i++) bit({ ...at, y: 0.9 }, i % 2 ? "#e9ab57" : "#fff0c9", 5, 5, 0.13, 0.45);
    if (nearby(at) > 1) return;
    shake(0.55);
    document.body.classList.remove("ouch");
    void document.body.offsetWidth;         // starts the animation again
    document.body.classList.add("ouch");
    play("hurt");
}
export function shootFx(melee: boolean, at: Point, aim: number, reach: number, half: number): void {
    const x = Math.sin(aim), z = Math.cos(aim);
    if (melee) {
        fade(arc(Math.max(0.35, half)), at, "#fffbe8", 0.7, reach * 0.75, reach * 1.05, 0.16, aim);
        play("swing");
        return;
    }
    const tip = { x: at.x + x * 1.5, y: 0.8, z: at.z + z * 1.5 };
    for (let i = 0; i < 3; i++) bit(tip, i ? "#ffd15c" : "#ffffff", 6, 1.5, i ? 0.12 : 0.2, 0.12, 2, aim + between(-0.5, 0.5));
    if (nearby(at) < 1) shake(0.035);
    play("shoot");
}
export function pickupFx(kind: number, at: Point): void {
    const c = kind === P_CRATE ? "#ffd34d" : kind === P_FRUIT ? "#ff6d6d" : "#7ff5d5";
    for (let i = 0; i < (kind === P_CRATE ? 16 : 4); i++) bit({ ...at, y: 0.7 }, c, 3, 5, 0.1, 0.35, 6);
    play(kind === P_CRATE ? "crate" : kind === P_FRUIT ? "fruit" : "gem");
}
export function levelFx(at: Point): void {
    float(at, "LEVEL UP!", "level");
    fade(ringGeometry, at, "#8cf06b", 0.1, 0.3, 2.6, 0.6);
    for (let i = 0; i < 18; i++) bit({ ...at, y: 0.3 }, i % 2 ? "#8cf06b" : "#fff6a0", 2.5, 9, 0.13, 0.8, 9);
    if (nearby(at) < 1) play("level");
}
