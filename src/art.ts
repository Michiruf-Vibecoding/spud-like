// How everything is drawn: toon shading in three steps, an ink outline, and models put together from colored parts.
// A model's parts become one geometry, so an enemy is two draw calls however many parts it has.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type V3 = readonly [number, number, number];
export interface Part { g: THREE.BufferGeometry; c: string; at?: V3; s?: number | V3; r?: V3 }

const steps = new THREE.DataTexture(new Uint8Array([120, 190, 255]), 3, 1, THREE.RedFormat);
steps.minFilter = steps.magFilter = THREE.NearestFilter;
steps.needsUpdate = true;

export const toon = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: steps });
export const iced = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: steps, color: "#7fc4ff", emissive: "#1c5c9c" });
/** For the big ones, who are hit all the time: brighter, but still themselves. */
export const glowing = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: steps, emissive: "#ffffff", emissiveIntensity: 0.3 });
export const flashed = new THREE.MeshBasicMaterial({ color: "#ffffff" });
export const flat = (color: string, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });

/** The model again, inside out and a little fatter: what sticks out is the line around it. */
export const ink = new THREE.MeshBasicMaterial({ color: "#20121c", side: THREE.BackSide });
ink.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
        vec4 lineNormal = projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0);
        gl_Position.xy += normalize(lineNormal.xy + vec2(1e-5)) * 0.055 * vec2(projectionMatrix[0][0], projectionMatrix[1][1]);`);
};

export const ball = new THREE.IcosahedronGeometry(1, 3);
export const blob = new THREE.IcosahedronGeometry(1, 1);
export const cone = new THREE.ConeGeometry(1, 1, 12);
export const tube = new THREE.CylinderGeometry(1, 1, 1, 14);
export const ring = new THREE.TorusGeometry(1, 0.2, 8, 24).rotateX(Math.PI / 2);
export const block = new RoundedBoxGeometry(1, 1, 1, 1, 0.16);
/** Flat, pointed, along +Y. */
export const leaf = new THREE.SphereGeometry(1, 10, 8).scale(0.32, 1, 0.1).translate(0, 0.9, 0);

export const potato = (() => {
    const g = new THREE.IcosahedronGeometry(1, 7), p = g.getAttribute("position"), v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const lump = 1 + 0.035 * Math.sin(v.x * 5 + 1) * Math.sin(v.y * 4) + 0.03 * Math.sin(v.z * 6 + v.y * 3);
        const wide = 1 - v.y * 0.13;                    // a little pear-shaped
        p.setXYZ(i, v.x * wide * lump, v.y * 1.24, v.z * wide * lump);
    }
    // Icosahedrons have a normal for each face: take the smooth one from the ball it was
    const n = g.getAttribute("normal");
    for (let i = 0; i < p.count; i++) {
        v.set(p.getX(i), p.getY(i) / 1.5, p.getZ(i)).normalize();
        n.setXYZ(i, v.x, v.y, v.z);
    }
    return g;
})();

const matrix = new THREE.Matrix4(), turn = new THREE.Quaternion(), euler = new THREE.Euler(), at = new THREE.Vector3(), size = new THREE.Vector3(), color = new THREE.Color();

export function merge(parts: readonly Part[]): THREE.BufferGeometry {
    return mergeGeometries(parts.map((part) => {
        const g = part.g.index ? part.g.toNonIndexed() : part.g.clone();
        for (const name of Object.keys(g.attributes)) if (name !== "position" && name !== "normal") g.deleteAttribute(name);
        const s = part.s ?? 1;
        if (typeof s === "number") size.setScalar(s); else size.set(...s);
        g.applyMatrix4(matrix.compose(at.set(...(part.at ?? [0, 0, 0])), turn.setFromEuler(euler.set(...(part.r ?? [0, 0, 0]))), size));
        color.set(part.c);
        const n = g.getAttribute("position").count, colors = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) color.toArray(colors, i * 3);
        g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        return g;
    }))!;
}

/** The first child is the model, the second one its outline. */
export function piece(geometry: THREE.BufferGeometry, shadow = true): THREE.Group {
    const group = new THREE.Group(), mesh = new THREE.Mesh(geometry, toon);
    mesh.castShadow = shadow;
    group.add(mesh, new THREE.Mesh(geometry, ink));
    return group;
}

/** Two eyes that look along +Z. `angry` lowers the brows. */
export function eyes(y: number, z: number, apart: number, s: number, angry = 0, brow = "#20121c"): Part[] {
    return [-1, 1].flatMap((side) => {
        const parts: Part[] = [
            { g: blob, c: "#ffffff", at: [side * apart, y, z], s: [s, s * 1.2, s * 0.6] },
            { g: blob, c: "#1a0f16", at: [side * apart * 0.86, y - s * 0.1, z + s * 0.5], s: [s * 0.45, s * 0.55, s * 0.25] },
        ];
        if (angry > 0) parts.push({ g: block, c: brow, at: [side * apart, y + s * 1.12, z + s * 0.3], s: [s * 2.1, s * 0.42, s * 0.4], r: [0, 0, side * angry] });
        return parts;
    });
}
