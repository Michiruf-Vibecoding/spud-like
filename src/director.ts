// The flow of a run: lobby -> wave -> shop -> wave -> ... -> over. Everything here is static: once per match.
import { Events, on, simulate, Simulated, Vec3, type i32 } from "@purrnet/cheetah";
import { Catalog } from "./catalog.js";
import { Enemy } from "./enemy.js";
import { Hero } from "./hero.js";
import { ARENA_HALF, E_BOSS, E_BRUTE, E_ELITE, E_GRUNT, LAST_WAVE, LOBBY, MAX_ENEMIES, OVER, P_GEM, SHOP, TICK_RATE, WAVE } from "./ids.js";
import { Pickup } from "./pickup.js";
import { Blast, Bullet, EnemyShot, Turret } from "./projectiles.js";
import { Shop } from "./shop.js";

export class Director extends Simulated {
    static phase: i32 = 0;
    static wave: i32 = 0;
    static ticksLeft: i32 = 0;
    static spawnIn: i32 = 0;
    static won = false;
    static endless = false;         // kept going after the last wave
    static danger: i32 = 0;         // the difficulty, picked in the lobby
    static paused = false;          // every tick method returns at once while it's on
    static bossDown = false;
    static bag: i32 = 0;            // gems nobody picked up: they double the next ones

    @on(Events.PlayerJoined) static join(e: Events.PlayerJoined) {
        for (const hero of Hero.findAll()) {
            if (hero.player !== e.player) continue;
            if (e.rejoined) {
                hero.comeBack(e.player);
                return;
            }
            hero.destroy();         // someone new got the number of a player who left
        }
        let seat: i32 = 0;
        for (let tries: i32 = 0; tries < 8; tries++) {
            let taken = false;
            for (const hero of Hero.findAll()) {
                if (hero.seat === seat && hero.player !== e.player) taken = true;
            }
            if (!taken) break;
            seat += 1;
        }
        Hero.spawn({ seat: seat, player: e.player, position: new Vec3((seat % 4) * 2 - 3, 0, 0), owner: e.player });
    }

    @on(Events.PlayerLeft) static leave(e: Events.PlayerLeft) {
        for (const hero of Hero.findAll()) {
            if (hero.player !== e.player) continue;
            if (Director.phase === LOBBY || Director.phase === OVER) hero.destroy();
            else hero.goAway();     // their potato waits for them until the run is over
        }
    }

    @simulate static run() {
        let heroes: i32 = 0;
        let ready: i32 = 0;
        let standing: i32 = 0;
        for (const hero of Hero.findAll()) {
            if (hero.away) continue;
            heroes += 1;
            if (hero.ready) ready += 1;
            if (hero.standing) standing += 1;
        }
        if (heroes === 0) return;

        if (Director.phase !== WAVE) {
            Director.paused = false;
            if (ready < heroes) return;
            if (Director.phase !== SHOP) Director.startRun();
            Director.startWave();
            return;
        }
        if (Director.paused) return;

        if (standing === 0) {
            Director.finish(false);
            return;
        }
        Director.ticksLeft -= 1;
        if (Director.ticksLeft <= 0 || Director.bossDown) {
            if (Director.wave === LAST_WAVE && !Director.endless) Director.finish(true);
            else Director.openShop();
            return;
        }
        Director.spawnIn -= 1;
        if (Director.spawnIn <= 0) {
            const group: i32 = 1 + Math.floor(Math.max(0, Director.wave - 3) * 0.17 + Math.random());      // slowly more, with no sudden step
            for (let i: i32 = 0; i < group; i++) Director.spawnEnemy(Director.pickKind());
            const seconds = Math.max(0.4, 1 - Director.wave * 0.06) / (0.4 + heroes * 0.6);
            Director.spawnIn = Math.max(1, Math.round(seconds * TICK_RATE));
        }
    }

    static startRun() {
        Director.wave = 0;
        Director.bag = 0;
        Director.won = false;
        Director.endless = false;
        for (const hero of Hero.findAll()) {
            if (hero.away) hero.destroy();
            else hero.resetRun();
        }
    }

    static startWave() {
        Director.phase = WAVE;
        Director.wave += 1;
        Director.bossDown = false;
        Director.ticksLeft = (15 + Math.min(Director.wave, 9) * 5) * TICK_RATE;
        Director.spawnIn = 1;
        for (const hero of Hero.findAll()) hero.beginWave();
        if (Director.wave % 10 === 0) Director.spawnEnemy(E_BOSS);
        else if (Director.wave % 5 === 0) Director.spawnEnemy(E_ELITE);
    }

    static openShop() {
        Director.clearField(true);
        Director.phase = SHOP;
        for (const hero of Hero.findAll()) Shop.enter(hero);
    }

    static finish(won: boolean) {
        Director.clearField(false);
        Director.phase = OVER;
        Director.won = won;
        for (const hero of Hero.findAll()) {
            if (hero.away) hero.destroy();
            else hero.ready = false;
        }
    }

    /** After a win: on to the shop, and to waves without an end. */
    static goOn() {
        if (Director.phase !== OVER || !Director.won || Director.endless) return;
        Director.endless = true;
        Director.phase = SHOP;
        for (const hero of Hero.findAll()) Shop.enter(hero);
    }

    static clearField(keepGems: boolean) {
        for (const it of Enemy.findAll()) it.destroy();
        for (const it of Bullet.findAll()) it.destroy();
        for (const it of EnemyShot.findAll()) it.destroy();
        for (const it of Blast.findAll()) it.destroy();
        for (const it of Turret.findAll()) it.destroy();
        for (const it of Pickup.findAll()) {
            if (keepGems && it.kind === P_GEM) Director.bag += it.worth;
            it.destroy();
        }
    }

    static pickKind(): i32 {
        let sum: i32 = 0;
        for (let kind: i32 = 0; kind <= E_BRUTE; kind++) {
            if (Director.wave >= Catalog.enemyFirst[kind]!) sum += Catalog.enemyWeight[kind]!;
        }
        let roll = Math.random() * sum;
        for (let kind: i32 = 0; kind <= E_BRUTE; kind++) {
            if (Director.wave < Catalog.enemyFirst[kind]!) continue;
            roll -= Catalog.enemyWeight[kind]!;
            if (roll < 0) return kind;
        }
        return E_GRUNT;
    }

    static spawnEnemy(kind: i32) {
        let count: i32 = 0;
        for (const _ of Enemy.findAll()) count += 1;
        if (count >= MAX_ENEMIES && kind < E_ELITE) return;
        const edge = ARENA_HALF - 1;
        Director.spawnEnemyAt(kind, new Vec3((Math.random() * 2 - 1) * edge, 0, (Math.random() * 2 - 1) * edge));
    }

    static spawnEnemyAt(kind: i32, at: Vec3) {
        let heroes: i32 = 0;
        for (const hero of Hero.findAll()) {
            if (!hero.away) heroes += 1;
        }
        const wave = Director.wave;
        // Builds grow faster than waves from about here on
        const harder = 1 + Director.danger * 0.25 + Math.max(0, wave - 5) * 0.1 + Math.max(0, wave - LAST_WAVE) * 0.15;
        const crowd = kind >= E_ELITE ? 0.3 + heroes * 0.7 : 1;
        const hp: i32 = Math.round((Catalog.enemyHp[kind]! + Catalog.enemyHpWave[kind]! * (wave - 1)) * harder * crowd);
        const power: i32 = Math.max(1, Math.round((Catalog.enemyPower[kind]! + Catalog.enemyPowerWave[kind]! * (wave - 1)) * harder));
        Enemy.spawn({ kind: kind, hp: hp, maxHp: hp, power: power, act: 60, emerging: kind >= E_ELITE ? 45 : 25, position: at });
    }
}
