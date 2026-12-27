// A stick for touch screens: it appears wherever a finger goes down on the game.
import { Vec2 } from "@purrnet/cheetah";
import type { Simulation } from "@purrnet/three";
import { Controls } from "./controls.js";

const REACH = 50;

export function addTouchStick(sim: Simulation, canvas: HTMLElement): () => void {
    const ring = document.createElement("div"), knob = document.createElement("div");
    ring.id = "stick";
    ring.append(knob);
    document.body.append(ring);
    const input = new Controls();
    let finger = -1, fromX = 0, fromY = 0;

    canvas.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "touch" || finger >= 0) return;
        finger = e.pointerId;
        fromX = e.clientX;
        fromY = e.clientY;
        ring.style.cssText = `display:block;left:${fromX}px;top:${fromY}px`;
        knob.style.transform = "";
    });
    addEventListener("pointermove", (e) => {
        if (e.pointerId !== finger) return;
        const x = e.clientX - fromX, y = e.clientY - fromY, far = Math.max(REACH, Math.hypot(x, y));
        input.move = new Vec2(x / far, -y / far);
        knob.style.transform = `translate(${x / far * REACH}px, ${y / far * REACH}px)`;
    });
    const release = (e: PointerEvent) => {
        if (e.pointerId !== finger) return;
        finger = -1;
        input.move = Vec2.zero;
        ring.style.display = "none";
    };
    addEventListener("pointerup", release);
    addEventListener("pointercancel", release);
    return () => sim.setInput(input);
}
