import { Input, Vec2, type Devices } from "@purrnet/cheetah";

/** A player's input each tick: WASD, the arrow keys, a gamepad's left stick, or the touch stick (touch.ts sets `move`). */
export class Controls extends Input {
    move = Vec2.zero;

    sample(devices: Devices) {
        const k = devices.keyboard, pad = devices.gamepad;
        const x = (k.d.pressed || k.rightArrow.pressed ? 1 : 0) - (k.a.pressed || k.leftArrow.pressed ? 1 : 0);
        const y = (k.w.pressed || k.upArrow.pressed ? 1 : 0) - (k.s.pressed || k.downArrow.pressed ? 1 : 0);
        if (x !== 0 || y !== 0) this.move = new Vec2(x, y);
        else if (pad.connected && pad.leftStick.length() > 0.2) this.move = new Vec2(pad.leftStick.x, pad.leftStick.y);
    }
}
