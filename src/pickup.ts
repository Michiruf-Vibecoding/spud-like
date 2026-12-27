import { Match, simulate, Simulated, Vec3, View, view, type i32 } from "@purrnet/cheetah";
import type { Object3D } from "three";
import { Director } from "./director.js";
import { pickupFx } from "./fx.js";
import { Hero } from "./hero.js";
import { P_CRATE, P_FRUIT, P_GEM, S_PICKUP } from "./ids.js";
import { showPickup } from "./models.js";

const MAX_LOOSE = 120;

/** What lies on the ground. Gems and their XP go to everyone, so players don't race each other. The rest is the finder's. */
export class Pickup extends Simulated {
    kind: i32 = 0;
    worth: i32 = 1;

    static drop(kind: i32, worth: i32, at: Vec3) {
        let loose: i32 = 0;
        for (const _ of Pickup.findAll()) loose += 1;
        if (kind === P_GEM && loose >= MAX_LOOSE) {
            Director.bag += worth;          // too many to draw: nothing is lost
            return;
        }
        Pickup.spawn({ kind: kind, worth: worth, position: at });
    }

    @simulate drift() {
        if (Director.paused) return;
        for (const hero of Hero.findAll()) {
            if (!hero.standing) continue;
            if (this.kind === P_FRUIT && hero.hp >= hero.maxHp) continue;
            const to = hero.position.sub(this.position);
            const away = to.length();
            if (away > Math.max(0.8, 2.2 * (1 + hero.stats[S_PICKUP]! / 100))) continue;
            if (away < 0.6) {
                this.take(hero);
                this.destroy();
                return;
            }
            this.position = this.position.add(to.scale(Math.min(1, 11 * Match.deltaTime / away)));
            return;
        }
    }

    take(hero: Hero) {
        const kind = this.kind;
        const at = this.position;
        View(() => pickupFx(kind, at));
        if (kind === P_FRUIT) {
            hero.heal(this.worth);
        } else if (kind === P_CRATE) {
            hero.crates += 1;
        } else {
            const extra: i32 = Math.min(Director.bag, this.worth);
            Director.bag -= extra;
            for (const each of Hero.findAll()) {
                each.gems += this.worth + extra;
                each.gainXp(this.worth);
            }
        }
    }

    @view show(model: Object3D) { showPickup(this, model); }
}
