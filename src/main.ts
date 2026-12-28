// The page: loads the match, draws it with Three.js, and follows your hero with the camera.
import "@fontsource/lilita-one";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/900.css";
import * as THREE from "three";
import { Simulation } from "@purrnet/three";
import { game } from "./game/game.js";      // written by the build
import { ease, frame } from "./art.js";
import { Catalog } from "./catalog.js";
import { Director } from "./director.js";
import { Enemy } from "./enemy.js";
import { addFx, drawFx, focus } from "./fx.js";
import { Hero } from "./hero.js";
import { WAVE } from "./ids.js";
import { addInvite } from "./invite.js";
import { addModels, drawPictures } from "./models.js";
import { Pickup } from "./pickup.js";
import { Blast, Bullet, EnemyShot, Turret } from "./projectiles.js";
import { addTouchStick } from "./touch.js";
import { addUi } from "./ui.js";
import { buildWorld } from "./world.js";

const canvas = document.querySelector<HTMLCanvasElement>("#game")!;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color("#3d7350");
const camera = new THREE.PerspectiveCamera(36, 1, 1, 120);
scene.add(new THREE.HemisphereLight("#fff3df", "#8f7ba6", 1.9));
const sun = new THREE.DirectionalLight("#fff0d2", 2.3);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.0008;
sun.shadow.normalBias = 0.03;
Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 21, bottom: -21, near: 1, far: 70 });
sun.position.set(-9, 26, 7);         // stays where it is, over the whole garden: shadows that move with the camera shimmer
scene.add(sun, sun.target);
buildWorld(scene);
addFx(scene);

// ?desync runs every tick twice and reports a difference. The end-to-end test uses it.
const testing = new URLSearchParams(location.search).has("desync"), measured = new URLSearchParams(location.search).has("measure");
// The PurrNet project whose rooms a built page uses: .env.production. The dev server and the tests have none, and use test rooms.
drawPictures(testing);
const sim = await Simulation.load(game, { scene, canvas, projectKey: import.meta.env.VITE_PURRNET_PROJECT, desyncCheck: testing, ...(testing ? { timeTravel: { keepSeconds: 10 } } : {}) });
addInvite(sim);
addModels(sim);
const drawUi = addUi(sim), sendStick = addTouchStick(sim, canvas);

// How finely it is drawn, 3 to 0. Goes down by itself where frames take too long, or is fixed with ?quality=0
const fixed = new URLSearchParams(location.search).get("quality");
let quality = fixed === null ? 3 : Number(fixed);
function setQuality(to: number): void {
    quality = to;
    renderer.setPixelRatio([0.6, 1, 1, 2][to]! * (to === 0 ? 1 : Math.min(1, window.devicePixelRatio / (to === 3 ? 2 : 1))));
    sun.castShadow = to >= 2;
    const size = to === 3 ? 2048 : 1024;
    if (sun.shadow.mapSize.x !== size) {
        sun.shadow.mapSize.set(size, size);
        sun.shadow.map?.dispose();
        sun.shadow.map = null;
    }
}
let slow = 0, lastFrame = performance.now();
function watchSpeed(): void {
    const now = performance.now(), took = now - lastFrame;
    lastFrame = now;
    if (fixed !== null || quality === 0 || took > 500) return;      // a long gap is a tab that was away
    slow = Math.max(0, slow + (took > 24 ? 1 : -1));
    if (slow < 60) return;
    slow = 0;
    setQuality(quality - 1);
    resize();
}

let tall = 1;
function resize(): void {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    tall = camera.aspect < 1 ? 1.35 : 1;                   // a phone held upright still sees to the sides
}
addEventListener("resize", resize);
setQuality(quality);
resize();

const follow = new THREE.Vector3();
let zoom = 0.6, found = false, lastDrawn = performance.now();
renderer.setAnimationLoop(() => {
    const now = performance.now();
    frame.dt = Math.min(0.1, (now - lastDrawn) / 1000);
    lastDrawn = now;
    watchSpeed();
    sendStick();
    sim.frame();
    // Someone who is down watches a player who isn't
    const heroes = sim.entities(Hero), me = heroes.find((hero) => hero.isOwner);
    const watched = me?.standing ? me : heroes.find((hero) => hero.standing) ?? me;
    const model = watched && sim.modelOf(watched);
    if (model) {
        focus.copy(model.position);
        if (found) follow.lerp(model.position, ease(8));
        else follow.copy(model.position);
        found = true;
    }
    zoom += ((Director.phase === WAVE ? 1 : 0.72) - zoom) * ease(2.4);       // closer while nobody fights
    camera.position.set(follow.x, 21 * zoom * tall, follow.z + 14.5 * zoom * tall);
    camera.lookAt(follow);
    drawUi();
    drawFx(camera);
    renderer.render(scene, camera);
});

// What the end-to-end test reads
if (testing || measured) Object.assign(window, { sim, renderer, spud: { Catalog, Director, Hero, Enemy, Pickup, Blast, Bullet, EnemyShot, Turret } });
