// The garden bed the match is played on: painted ground, a fence, and what grows around it. It never touches the match.
import * as THREE from "three";
import { ball, blob, block, cone, leaf, merge, piece, tube, type Part } from "./art.js";
import { ARENA_HALF } from "./ids.js";

/** Always the same garden. */
let seed = 7;
const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const between = (a: number, b: number) => a + random() * (b - a);

function paint(size: number, draw: (c: CanvasRenderingContext2D) => void): THREE.Texture {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    draw(canvas.getContext("2d")!);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
}
function patch(c: CanvasRenderingContext2D, x: number, y: number, r: number, color: string): void {
    c.fillStyle = color;
    c.beginPath();
    for (let i = 0; i <= 48; i++) {
        const a = i / 48 * Math.PI * 2, far = r * (0.8 + 0.25 * Math.sin(a * 3 + x) + 0.12 * Math.sin(a * 5 + y));
        c.lineTo(x + Math.cos(a) * far, y + Math.sin(a) * far * 0.75);
    }
    c.fill();
}

export function buildWorld(scene: THREE.Scene): void {
    const soil = paint(2048, (c) => {
        c.fillStyle = "#8b6f78";
        c.fillRect(0, 0, 2048, 2048);
        for (let i = 0; i < 46; i++) patch(c, between(0, 2048), between(0, 2048), between(70, 230), i % 2 ? "#957984" : "#81656f");
        // Furrows, as short strokes
        c.lineCap = "round";
        for (let i = 0; i < 260; i++) {
            const x = between(0, 2048), y = between(0, 2048), long = between(24, 90);
            c.strokeStyle = random() < 0.5 ? "#775b66" : "#a18590";
            c.lineWidth = between(4, 8);
            c.beginPath();
            c.moveTo(x, y);
            c.quadraticCurveTo(x + long / 2, y + between(-10, 10), x + long, y);
            c.stroke();
        }
        for (let i = 0; i < 420; i++) patch(c, between(0, 2048), between(0, 2048), between(3, 10), random() < 0.5 ? "#6d525d" : "#b1969f");
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(ARENA_HALF * 2 + 1.6, ARENA_HALF * 2 + 1.6).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: soil }));
    ground.receiveShadow = true;

    const lawn = paint(1024, (c) => {
        c.fillStyle = "#4d8a5b";
        c.fillRect(0, 0, 1024, 1024);
        for (let i = 0; i < 40; i++) patch(c, between(80, 944), between(80, 944), between(30, 80), i % 2 ? "#569565" : "#457f53");
        c.lineCap = "round";
        c.lineWidth = 5;
        for (let i = 0; i < 300; i++) {
            const x = between(10, 1014), y = between(20, 1014);
            c.strokeStyle = random() < 0.5 ? "#6bab74" : "#3c7349";
            c.beginPath();
            c.moveTo(x, y);
            c.lineTo(x + between(-6, 6), y - between(8, 18));
            c.stroke();
        }
    });
    lawn.wrapS = lawn.wrapT = THREE.RepeatWrapping;
    lawn.repeat.set(6, 6);
    const grass = new THREE.Mesh(new THREE.PlaneGeometry(110, 110).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: lawn }));
    grass.position.y = -0.06;
    grass.receiveShadow = true;
    scene.add(grass, ground);

    const parts: Part[] = [], edge = ARENA_HALF + 0.9;
    // A fence of uneven boards, open on the camera's side so that it never hides a fight
    for (let i = -edge; i <= edge + 0.01; i += 1.15) {
        for (const [x, z, side] of [[i, -edge, 0], [-edge, i, 1], [edge, i, 1], [i, edge, 2]] as const) {
            const tall = side === 2 ? 0.45 : between(1.05, 1.4), c = random() < 0.5 ? "#c98d55" : "#b97c47";
            parts.push({ g: block, c, at: [x, tall / 2, z], s: side === 1 ? [0.2, tall, 0.72] : [0.72, tall, 0.2], r: [between(-0.04, 0.04), between(-0.06, 0.06), between(-0.04, 0.04)] });
        }
    }
    for (const s of [-1, 1]) parts.push({ g: block, c: "#96602f", at: [s * edge, 0.66, 0], s: [0.3, 0.2, edge * 2] });
    parts.push({ g: block, c: "#96602f", at: [0, 0.66, -edge], s: [edge * 2, 0.2, 0.3] });

    const tuft = (x: number, z: number, s: number, c = "#6cb35b") => { for (let i = 0; i < 4; i++) parts.push({ g: leaf, c, at: [x, 0, z], s: s * between(0.7, 1.1), r: [between(-0.5, 0.5), random() * 6, between(-0.6, 0.6)] }); };
    const stone = (x: number, z: number, s: number) => parts.push({ g: blob, c: random() < 0.5 ? "#b9aebc" : "#9f94a6", at: [x, s * 0.2, z], s: [s, s * 0.6, s * 0.8], r: [0, random() * 6, 0] });
    for (let i = 0; i < 26; i++) tuft(between(-13, 13), between(-13, 13), 0.24, random() < 0.5 ? "#5f9d62" : "#77b368");
    for (let i = 0; i < 22; i++) stone(between(-13, 13), between(-13, 13), between(0.1, 0.24));

    /** Somewhere outside the fence. */
    const outside = (): [number, number] => { for (;;) { const x = between(-32, 32), z = between(-30, 27); if (Math.abs(x) > edge + 2.4 || Math.abs(z) > edge + 2.4) return [x, z]; } };
    for (let i = 0; i < 90; i++) tuft(...outside(), between(0.35, 0.6), random() < 0.5 ? "#63ad62" : "#7cc46c");
    for (let i = 0; i < 24; i++) stone(...outside(), between(0.4, 1));
    for (let i = 0; i < 40; i++) {
        const [x, z] = outside(), c = ["#ffd45e", "#ff8fb4", "#fff5ea", "#9c8cff"][i % 4]!;
        parts.push({ g: tube, c: "#4f8f4d", at: [x, 0.25, z], s: [0.04, 0.5, 0.04] }, { g: blob, c, at: [x, 0.55, z], s: [0.22, 0.12, 0.22] }, { g: blob, c: "#ffb300", at: [x, 0.64, z], s: 0.08 });
    }
    for (let i = 0; i < 16; i++) {
        const [x, z] = outside(), s = between(0.9, 1.5);
        parts.push({ g: tube, c: "#7a5238", at: [x, s * 0.8, z], s: [0.28 * s, 1.6 * s, 0.28 * s] }, { g: ball, c: "#3f8f5c", at: [x, s * 2.3, z], s: [1.3 * s, 1.1 * s, 1.3 * s] },
            { g: ball, c: "#4fa56b", at: [x + 0.5 * s, s * 2.8, z + 0.2], s: 0.8 * s }, { g: ball, c: "#5fb878", at: [x - 0.4 * s, s * 3, z + 0.3], s: 0.65 * s });
    }
    for (let i = 0; i < 9; i++) {
        const [x, z] = outside();
        for (let k = 0; k < 6; k++) parts.push({ g: ball, c: k % 2 ? "#f0871d" : "#ff9d2c", at: [x + Math.sin(k * 1.047) * 0.3, 0.45, z + Math.cos(k * 1.047) * 0.3], s: [0.38, 0.5, 0.38] });
        parts.push({ g: cone, c: "#5d8a35", at: [x, 1.05, z], s: [0.1, 0.35, 0.1] });
    }
    const all = piece(merge(parts));
    (all.children[0] as THREE.Mesh).receiveShadow = true;
    scene.add(all);
}
