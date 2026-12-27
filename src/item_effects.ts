// Items that do more than change stats. Each hook is called from one place in the rules, with the hero it happened to.
// A new effect is one more `if` here. Use the count, so that stacking the item does something.
import { Simulated, Vec3, type i32 } from "@purrnet/cheetah";
import type { Enemy } from "./enemy.js";
import type { Hero } from "./hero.js";
import { I_CACTUS, I_FROST, I_TURRET, I_VOLATILE } from "./ids.js";
import { Blast, Bullet, Turret } from "./projectiles.js";

export class ItemEffects extends Simulated {
    /** A weapon of `hero` hit `enemy`, which may die of it. */
    static onHit(hero: Hero, enemy: Enemy) {
        const frost = hero.count(I_FROST);
        if (frost > 0) enemy.slowed = 20 + frost * 20;
    }

    /** `hero` killed `enemy`, with a weapon or with a blast. */
    static onKill(hero: Hero, enemy: Enemy) {
        const volatile = hero.count(I_VOLATILE);
        if (volatile > 0) Blast.spawn({ radius: 1.6 + volatile * 0.5, power: 5 + volatile * 6, by: hero, position: enemy.position });
    }

    /** `hero` lost health, and is still standing. */
    static onHurt(hero: Hero) {
        const cactus = hero.count(I_CACTUS);
        if (cactus > 0) {
            const spikes: i32 = 5 + cactus * 3;
            for (let i: i32 = 0; i < spikes; i++) {
                const angle = i * 6.2831853 / spikes;
                Bullet.spawn({ way: new Vec3(Math.sin(angle), 0, Math.cos(angle)), power: 6 + cactus * 4, left: 5, pierce: 1, shooter: hero, position: hero.position });
            }
        }
    }

    /** A wave starts for `hero`. */
    static onWaveStart(hero: Hero) {
        const turrets = hero.count(I_TURRET);
        for (let i: i32 = 0; i < turrets; i++) {
            const angle = i * 6.2831853 / turrets + 0.8;
            Turret.spawn({ by: hero, position: hero.position.scale(0.7).add(new Vec3(Math.sin(angle) * 2.5, 0, Math.cos(angle) * 2.5)) });
        }
    }
}
