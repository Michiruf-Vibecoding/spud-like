// What flies, burns or stands for the length of a wave.
import { Match, simulate, Simulated, Vec3, view, type i32 } from "@purrnet/cheetah";
import type { Object3D } from "three";
import { Director } from "./director.js";
import { Enemy } from "./enemy.js";
import { Hero } from "./hero.js";
import { S_ENGINEERING } from "./ids.js";
import { showBlast, showTurret } from "./models.js";

const BULLET_SPEED = 18;
const SHOT_SPEED = 6;
const FUSE_TICKS = 4;
const BLAST_TICKS = 12;

/** A hero's bullet. */
export class Bullet extends Simulated {
    way = Vec3.forward;
    power: i32 = 1;
    crit = false;
    left = 8;                       // how far it still flies
    pierce: i32 = 0;                // how many it goes through before it stops
    knock = 0;
    shooter: Hero | null = null;
    struck: Enemy[] = [];           // so one that goes through somebody doesn't hit them again each tick

    @simulate fly() {
        if (Director.paused) return;
        const step = BULLET_SPEED * Match.deltaTime;
        this.position = this.position.add(this.way.scale(step));
        this.left -= step;
        for (const enemy of Enemy.findAll()) {
            if (enemy.dead || enemy.emerging > 0) continue;
            if (enemy.position.distance(this.position) > enemy.radius() + 0.25) continue;
            if (this.struck.includes(enemy)) continue;
            enemy.knock = this.way.scale(this.knock * 0.4 / (1 + enemy.radius()));
            enemy.hurt(this.power, this.shooter, this.crit, true);
            this.pierce -= 1;
            if (this.pierce < 0) {
                this.destroy();
                return;
            }
            this.struck.push(enemy);
        }
        if (this.left <= 0) this.destroy();
    }
}

/** An enemy's shot. Slow, so it can be dodged. */
export class EnemyShot extends Simulated {
    way = Vec3.forward;
    power: i32 = 1;
    left = 13;

    @simulate fly() {
        if (Director.paused) return;
        const step = SHOT_SPEED * Match.deltaTime;
        this.position = this.position.add(this.way.scale(step));
        this.left -= step;
        for (const hero of Hero.findAll()) {
            if (!hero.standing || hero.position.distance(this.position) > 0.65) continue;
            hero.hurt(this.power);
            this.destroy();
            return;
        }
        if (this.left <= 0) this.destroy();
    }
}

/** An explosion. Its kills belong to the same hero, so with Volatile Remains they explode too. */
export class Blast extends Simulated {
    radius = 2;
    power: i32 = 10;
    age: i32 = 0;
    by: Hero | null = null;

    @simulate burn() {
        if (Director.paused) return;
        this.age += 1;
        if (this.age === FUSE_TICKS) {
            for (const enemy of Enemy.findAll()) {
                if (enemy.position.distance(this.position) <= this.radius + enemy.radius()) enemy.hurt(this.power, this.by, false, false);
            }
        }
        if (this.age >= BLAST_TICKS) this.destroy();
    }

    @view show(model: Object3D) {
        showBlast(model, this.radius * (this.age < FUSE_TICKS ? 0.15 : 1 - (this.age - FUSE_TICKS) / (BLAST_TICKS - FUSE_TICKS) * 0.8), this.age >= FUSE_TICKS);
    }
}

/** Stands where the wave started and shoots for its hero. Grows with Engineering, not with Damage. */
export class Turret extends Simulated {
    cooldown = 0.5;
    aim = 0;                        // where its head looks
    by: Hero | null = null;

    @simulate shoot() {
        const by = this.by;
        if (Director.paused || by === null) return;
        this.cooldown -= Match.deltaTime;
        if (this.cooldown > 0) return;
        const target = Hero.nearestEnemy(this.position, 8);
        if (target === null) return;
        this.cooldown = 0.8;
        this.aim = Math.atan2(target.position.x - this.position.x, target.position.z - this.position.z);
        const way = target.position.sub(this.position).normalized();
        const power: i32 = Math.max(1, 6 + by.stats[S_ENGINEERING]!);
        Bullet.spawn({ way: way, power: power, left: 9, knock: 0.2, shooter: by, position: this.position.add(way.scale(0.5)) });
    }

    @view show(model: Object3D) { showTurret(this, model); }
}
