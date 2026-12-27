import { Match, Quat, simulate, Simulated, Vec3, View, view, type i32 } from "@purrnet/cheetah";
import type { Object3D } from "three";
import { Catalog } from "./catalog.js";
import { Director } from "./director.js";
import { hitFx, killFx } from "./fx.js";
import { Hero } from "./hero.js";
import { ARENA_HALF, E_BOSS, E_CHARGER, E_ELITE, E_RUNNER, E_SPITTER, P_CRATE, P_FRUIT, P_GEM } from "./ids.js";
import { ItemEffects } from "./item_effects.js";
import { showEnemy } from "./models.js";
import { Pickup } from "./pickup.js";
import { EnemyShot } from "./projectiles.js";

const WINDUP = 18;
const DASH = 16;

export class Enemy extends Simulated {
    kind: i32 = 0;
    hp: i32 = 10;
    maxHp: i32 = 10;
    power: i32 = 2;                 // damage on touch and of its shots
    emerging: i32 = 25;             // ticks as a harmless marker on the ground, so nobody is hit out of nowhere
    dead = false;
    slowed: i32 = 0;                // ticks left
    act: i32 = 60;                  // ticks until its next special move
    windup: i32 = 0;                // standing still before a dash, so it can be dodged
    dash: i32 = 0;
    dashWay = Vec3.zero;
    knock = Vec3.zero;

    radius(): number {
        return Catalog.enemyRadius[this.kind]!;
    }

    @simulate live() {
        if (this.dead || Director.paused) return;
        if (this.emerging > 0) {
            this.emerging -= 1;
            return;
        }
        let target: Hero | null = null;
        let best = 1000;
        for (const hero of Hero.findAll()) {
            if (!hero.standing) continue;
            const away = hero.position.distance(this.position);
            if (away >= best) continue;
            best = away;
            target = hero;
        }
        if (target === null) return;

        const mine = this.radius();
        if (best < mine + 0.45) target.hurt(this.power);

        let to = Vec3.zero;
        if (best > 0.2) to = target.position.sub(this.position).scale(1 / best);
        if (this.slowed > 0) this.slowed -= 1;
        this.act -= 1;

        let way = to;
        let speed = Catalog.enemySpeed[this.kind]! * (this.slowed > 0 ? 0.55 : 1);
        if (this.kind === E_SPITTER) {
            if (best < 4.5) way = to.scale(-1);
            else if (best < 6.5) way = Vec3.zero;
            if (this.act <= 0 && best < 9) {
                this.act = 75;
                EnemyShot.spawn({ way: to, power: this.power, position: this.position });
            }
        } else if (this.kind === E_CHARGER || this.kind === E_BOSS) {
            if (this.windup > 0) {
                this.windup -= 1;
                way = Vec3.zero;
                if (this.windup === 0) {
                    this.dash = DASH;
                    this.dashWay = to;
                }
            } else if (this.dash > 0) {
                this.dash -= 1;
                way = this.dashWay;
                speed = 11;
            } else if (this.act <= 0) {
                if (this.kind === E_CHARGER) {
                    if (best < 7) {
                        this.act = 80;
                        this.windup = WINDUP;
                    }
                } else {
                    this.act = 70;
                    this.bossMove();
                }
            }
        } else if (this.kind === E_ELITE && this.act <= 0) {
            this.act = 80;
            this.ring(8);
        }

        let push = way;
        // Keep apart, so a crowd stays a crowd and doesn't become one dot
        if (this.dash === 0) {
            for (const other of Enemy.findAll()) {
                if (other === this || other.emerging > 0) continue;
                const off = this.position.sub(other.position);
                const away = off.length();
                const room = mine + other.radius();
                if (away >= room || away < 0.001) continue;
                push = push.add(off.scale((room - away) / room * 2 / away));
            }
        }
        const at = this.position.add(push.scale(speed * Match.deltaTime)).add(this.knock);
        this.knock = this.knock.scale(0.6);
        const edge = ARENA_HALF - mine;
        this.position = new Vec3(Math.max(-edge, Math.min(edge, at.x)), 0, Math.max(-edge, Math.min(edge, at.z)));
        if (best > 0.2) this.rotation = Quat.lookRotation(to);
    }

    bossMove() {
        const roll = Math.random();
        if (roll < 0.4) {
            this.ring(14);
        } else if (roll < 0.75) {
            this.windup = WINDUP;
        } else {
            for (let i: i32 = 0; i < 3; i++) Director.spawnEnemy(E_RUNNER);
        }
    }

    ring(shots: i32) {
        const turn = Math.random() * 6.28;
        for (let i: i32 = 0; i < shots; i++) {
            const angle = turn + i * 6.2831853 / shots;
            EnemyShot.spawn({ way: new Vec3(Math.sin(angle), 0, Math.cos(angle)), power: this.power, position: this.position });
        }
    }

    /**
     * Damage from a hero. `direct` is a weapon's own hit, which sets off lifesteal and on-hit items. A blast's isn't, or
     * those would feed themselves.
     */
    hurt(amount: i32, by: Hero | null, crit: boolean, direct: boolean) {
        if (this.dead || this.emerging > 0) return;
        this.hp -= amount;
        const at = this.position;
        const kind = this.kind;
        View(() => hitFx(at, amount, crit));
        if (by !== null && direct) ItemEffects.onHit(by, this);
        if (this.hp > 0) return;

        this.dead = true;
        View(() => killFx(at, kind));
        let luck: i32 = 0;
        if (by !== null) {
            by.kills += 1;
            luck = by.luck();
            ItemEffects.onKill(by, this);
        }
        Pickup.drop(P_GEM, Catalog.enemyGems[this.kind]!, at);
        const chance = Math.max(0.2, 1 + luck / 100);
        if (this.kind >= E_ELITE) Pickup.drop(P_CRATE, 1, at.add(Vec3.right));
        else if (Math.random() < 0.012 * chance) Pickup.drop(P_CRATE, 1, at.add(Vec3.right.scale(0.4)));
        else if (Math.random() < 0.03 * chance) Pickup.drop(P_FRUIT, 3, at.add(Vec3.right.scale(0.4)));
        if (this.kind === E_BOSS) Director.bossDown = true;
        this.destroy();
    }

    @view show(model: Object3D) { showEnemy(this, model); }
}
