import {
    command, dev, Events, local, Match, noPlayer, on, onChanged, simulate, Simulated, Vec3, View, view, withOwnership, type i32, type PlayerID,
} from "@purrnet/cheetah";
import type { Object3D } from "three";
import { Catalog } from "./catalog.js";
import { Controls } from "./controls.js";
import { Director } from "./director.js";
import { Enemy } from "./enemy.js";
import { dodgeFx, hurtFx, levelFx, shootFx } from "./fx.js";
import {
    ARENA_HALF, CHARACTER_COUNT, ITEM_COUNT, LOBBY, MAX_DANGER, MAX_WEAPONS, O_SOLD, OFFERS, OVER, S_ARMOR, S_ATTACK_SPEED, S_CRIT, S_DAMAGE, S_DODGE,
    S_KNOCKBACK, S_LIFESTEAL, S_LUCK, S_MAX_HP, S_MELEE, S_PIERCE, S_PROJECTILES, S_RANGE, S_RANGED, S_REGEN, S_SPEED, S_XP, SHOP, STAT_COUNT, TICK_RATE,
    WAVE, WEAPON_COUNT,
} from "./ids.js";
import { ItemEffects } from "./item_effects.js";
import { showHero } from "./models.js";
import { Bullet } from "./projectiles.js";
import { Shop } from "./shop.js";

const BASE_SPEED = 5.2;
const BASE_HP = 15;

/** A player's potato: walks with its owner's input. Its weapons aim and fire by themselves. */
export class Hero extends Simulated {
    seat: i32 = 0;
    player: PlayerID = noPlayer;    // whose it is, also while they are away
    away = false;                   // they left in the middle of a run
    ready = false;
    standing = true;
    character: i32 = 0;

    hp: i32 = 15;
    maxHp: i32 = 15;
    gems: i32 = 0;
    kills: i32 = 0;
    level: i32 = 1;
    xp: i32 = 0;
    xpNeeded: i32 = 16;
    stats: i32[] = [];              // by S_ id
    items: i32[] = [];              // how many of each, by I_ id
    healing = 0;                    // parts of a health point, from regeneration
    safeTicks: i32 = 0;             // can't be hurt again for this long

    // Weapons, one entry in each list
    weaponId: i32[] = [];
    weaponTier: i32[] = [];
    weaponWait: number[] = [];      // seconds until it fires again
    weaponAim: number[] = [];       // where it last fired, for the model
    weaponKick: i32[] = [];         // ticks since it fired, for the model

    // Between waves
    crates: i32 = 0;
    crateItem: i32 = -1;            // the open crate's item, or -1
    levelUps: i32 = 0;              // levels with no upgrade picked yet
    upgradeId: i32[] = [];          // the upgrades to pick from, if any
    upgradeTier: i32[] = [];
    offerKind: i32[] = [];
    offerId: i32[] = [];
    offerTier: i32[] = [];
    offerPrice: i32[] = [];
    offerLock: i32[] = [];
    rerollPrice: i32 = 1;

    @local hurtFlash = 0;

    @on(Events.EarlySpawned) born() {
        this.resetRun();
        // Someone who joins a run late gets about what the others had by now
        if (Director.phase === LOBBY || Director.phase === OVER) return;
        this.gems = Math.max(0, Director.wave - 1) * 25;
        this.levelUps = Math.max(0, Director.wave - 1);
        this.level += this.levelUps;
        this.xpNeeded = (this.level + 3) * (this.level + 3);
        if (Director.phase === SHOP) Shop.enter(this);
        else this.beginWave();
    }

    // --- A run ---

    resetRun() {
        this.ready = false;
        this.gems = 0;
        this.kills = 0;
        this.level = 1;
        this.xp = 0;
        this.xpNeeded = 16;
        this.crates = 0;
        this.crateItem = -1;
        this.levelUps = 0;
        this.upgradeId.length = 0;
        this.upgradeTier.length = 0;
        this.weaponId.length = 0;
        this.weaponTier.length = 0;
        this.weaponWait.length = 0;
        this.weaponAim.length = 0;
        this.weaponKick.length = 0;
        this.offerKind.length = 0;
        this.offerId.length = 0;
        this.offerTier.length = 0;
        this.offerPrice.length = 0;
        this.offerLock.length = 0;
        for (let i: i32 = 0; i < OFFERS; i++) {
            this.offerKind.push(O_SOLD);
            this.offerId.push(0);
            this.offerTier.push(1);
            this.offerPrice.push(0);
            this.offerLock.push(0);
        }
        this.stats.length = 0;
        for (let i: i32 = 0; i < STAT_COUNT; i++) this.stats.push(0);
        this.items.length = 0;
        for (let i: i32 = 0; i < ITEM_COUNT; i++) this.items.push(0);
        this.addStat(S_MAX_HP, BASE_HP);
        this.applyMods(Catalog.charFrom[this.character]!, Catalog.charTo[this.character]!);
        this.addWeapon(Catalog.charWeapon[this.character]!, 1);
        if (Catalog.charItem[this.character]! >= 0) this.addItem(Catalog.charItem[this.character]!);
        this.hp = this.maxHp;
        this.standing = true;
    }

    beginWave() {
        this.ready = false;
        this.standing = !this.away;
        this.hp = this.maxHp;
        this.healing = 0;
        this.safeTicks = TICK_RATE;
        for (let i: i32 = 0; i < this.weaponWait.length; i++) this.weaponWait[i] = i * 0.1;
        if (this.standing) ItemEffects.onWaveStart(this);
    }

    goAway() {
        this.away = true;
        this.ready = false;
        this.standing = false;
    }

    comeBack(player: PlayerID) {
        this.giveOwnership(player);
        if (!this.away) return;
        this.away = false;
        this.ready = false;
        this.standing = true;
        this.hp = this.maxHp;
        this.safeTicks = TICK_RATE * 2;
    }

    // --- Stats, items, weapons ---

    count(item: i32): i32 { return this.items[item]!; }
    luck(): i32 { return this.stats[S_LUCK]!; }

    addStat(stat: i32, amount: i32) {
        this.stats[stat] = this.stats[stat]! + amount;
        if (stat !== S_MAX_HP) return;
        this.maxHp = Math.max(1, this.stats[S_MAX_HP]!);
        this.hp = Math.min(this.maxHp, this.hp + Math.max(0, amount));
    }

    applyMods(from: i32, to: i32) {
        for (let i: i32 = from; i < to; i++) this.addStat(Catalog.modStat[i]!, Catalog.modAmount[i]!);
    }

    addItem(id: i32) {
        this.items[id] = this.items[id]! + 1;
        this.applyMods(Catalog.itemFrom[id]!, Catalog.itemTo[id]!);
    }

    addWeapon(id: i32, tier: i32) {
        this.weaponId.push(id);
        this.weaponTier.push(tier);
        this.weaponWait.push(0.3);
        this.weaponAim.push(0);
        this.weaponKick.push(99);
    }

    removeWeapon(slot: i32) {
        this.weaponId.splice(slot, 1);
        this.weaponTier.splice(slot, 1);
        this.weaponWait.splice(slot, 1);
        this.weaponAim.splice(slot, 1);
        this.weaponKick.splice(slot, 1);
    }

    gainXp(amount: i32) {
        this.xp += Math.round(amount * Math.max(0, 1 + this.stats[S_XP]! / 100));
        while (this.xp >= this.xpNeeded) {
            this.xp -= this.xpNeeded;
            this.level += 1;
            this.levelUps += 1;
            this.xpNeeded = (this.level + 3) * (this.level + 3);
            this.addStat(S_MAX_HP, 1);
            const at = this.position;
            if (Director.phase === WAVE) View(() => levelFx(at));
        }
    }

    heal(amount: i32) {
        if (this.standing) this.hp = Math.min(this.maxHp, this.hp + amount);
    }

    // --- In a wave ---

    @simulate walk(controls: Controls) {
        if (!this.standing || Director.paused) return;
        const way = new Vec3(controls.move.x, 0, -controls.move.y);
        const pushed = way.length();
        if (pushed < 0.1) return;
        const speed = BASE_SPEED * Math.max(0.3, 1 + this.stats[S_SPEED]! / 100) * Math.min(1, pushed);
        const to = this.position.add(way.scale(speed * Match.deltaTime / pushed));
        const edge = ARENA_HALF - 0.5;
        this.position = new Vec3(Math.max(-edge, Math.min(edge, to.x)), 0, Math.max(-edge, Math.min(edge, to.z)));
    }

    @simulate fight() {
        if (!this.standing || Director.phase !== WAVE || Director.paused) return;
        if (this.safeTicks > 0) this.safeTicks -= 1;
        this.healing += Math.max(0, this.stats[S_REGEN]!) * 0.12 * Match.deltaTime;
        if (this.healing >= 1) {
            this.healing -= 1;
            this.heal(1);
        }
        const target = Hero.nearestEnemy(this.position, 40);
        for (let slot: i32 = 0; slot < this.weaponId.length; slot++) {
            this.weaponKick[slot] = this.weaponKick[slot]! + 1;
            this.weaponWait[slot] = this.weaponWait[slot]! - Match.deltaTime;
            if (target !== null && this.weaponWait[slot]! <= 0) this.fire(slot, target);
        }
    }

    static nearestEnemy(from: Vec3, reach: number): Enemy | null {
        let found: Enemy | null = null;
        let best = reach;
        for (const enemy of Enemy.findAll()) {
            if (enemy.dead || enemy.emerging > 0) continue;
            const away = enemy.position.distance(from) - enemy.radius();
            if (away >= best) continue;
            best = away;
            found = enemy;
        }
        return found;
    }

    fire(slot: i32, target: Enemy) {
        const id = this.weaponId[slot]!;
        const tier = this.weaponTier[slot]!;
        const melee = Catalog.weaponMelee[id]! === 1;
        // Range counts half for melee, or it would outreach guns
        const reach = Math.max(1.5, Catalog.weaponRange[id]! + this.stats[S_RANGE]! * (melee ? 0.025 : 0.05));
        const to = target.position.sub(this.position);
        if (to.length() - target.radius() > reach) return;

        this.weaponWait[slot] = Catalog.weaponCooldown[id]! * (1.07 - tier * 0.07) / Math.max(0.2, 1 + this.stats[S_ATTACK_SPEED]! / 100);
        this.weaponKick[slot] = 0;
        const aim = Math.atan2(to.x, to.z);
        this.weaponAim[slot] = aim;

        const flat = this.stats[melee ? S_MELEE : S_RANGED]! * Catalog.weaponScale[id]! / 100;
        const crit = Math.random() * 100 < Catalog.weaponCrit[id]! + this.stats[S_CRIT]!;
        const each = (Catalog.weaponDamage[id]! * Catalog.tierDamage(tier) + flat) * Math.max(0.05, 1 + this.stats[S_DAMAGE]! / 100);
        const power: i32 = Math.max(1, Math.round(each * (crit ? 2 : 1)));
        const knock = Catalog.weaponKnock[id]! * Math.max(0, 1 + this.stats[S_KNOCKBACK]! / 100);
        const spread = Catalog.weaponSpread[id]!;
        const from = this.position;
        View(() => shootFx(melee, from, aim, reach, spread));

        if (melee) {
            const facing = new Vec3(Math.sin(aim), 0, Math.cos(aim));
            for (const enemy of Enemy.findAll()) {
                if (enemy.dead || enemy.emerging > 0) continue;
                const off = enemy.position.sub(this.position);
                const away = off.length();
                if (away - enemy.radius() > reach) continue;
                if (away > 0.9 && off.dot(facing) < Math.cos(spread) * away) continue;
                enemy.knock = facing.scale(knock * 0.4 / (1 + enemy.radius()));
                enemy.hurt(power, this, crit, true);
            }
            return;
        }
        const shots: i32 = Math.max(1, Catalog.weaponShots[id]! + this.stats[S_PROJECTILES]!);
        for (let i: i32 = 0; i < shots; i++) {
            const angle = aim + (i - (shots - 1) / 2) * spread;
            const way = new Vec3(Math.sin(angle), 0, Math.cos(angle));
            Bullet.spawn({
                way: way, power: power, crit: crit, left: reach + 1, knock: knock, pierce: Catalog.weaponPierce[id]! + this.stats[S_PIERCE]!,
                shooter: this, position: this.position.add(way.scale(0.7)),
            });
        }
    }

    hurt(amount: i32) {
        if (!this.standing || this.safeTicks > 0) return;
        this.safeTicks = 12;
        const at = this.position;
        if (Math.random() * 100 < Math.min(60, this.stats[S_DODGE]!)) {
            View(() => dodgeFx(at));
            return;
        }
        const armor = this.stats[S_ARMOR]!;
        const taken: i32 = Math.max(1, Math.round(armor >= 0 ? amount / (1 + armor / 15) : amount * (1 - armor / 15)));
        this.hp -= taken;
        View(() => hurtFx(at, taken));
        if (this.hp > 0) {
            ItemEffects.onHurt(this);
            return;
        }
        this.hp = 0;
        this.standing = false;
    }

    // --- What the page may ask for. Every value is checked here, because a changed page can send anything. ---

    shopping(): boolean {
        return Director.phase === SHOP && !this.ready && this.crateItem < 0 && this.upgradeId.length === 0;
    }

    @command @withOwnership setReady(ready: boolean) {
        if (Director.phase === WAVE) return;
        if (Director.phase === SHOP && !this.ready && !this.shopping()) return;
        this.ready = ready;
    }

    @command @withOwnership pickCharacter(id: i32) {
        if (Director.phase !== LOBBY && Director.phase !== OVER) return;
        if (id < 0 || id >= CHARACTER_COUNT || this.ready) return;
        this.character = id;
    }

    @command @withOwnership setDanger(danger: i32) {
        if (Director.phase !== LOBBY && Director.phase !== OVER) return;
        if (danger < 0 || danger > MAX_DANGER) return;
        Director.danger = danger;
    }

    @command @withOwnership togglePause() {
        if (Director.phase === WAVE) Director.paused = !Director.paused;
    }

    @command @withOwnership endless() { Director.goOn(); }

    @command @withOwnership openCrate(keep: boolean) {
        if (Director.phase !== SHOP || this.crateItem < 0) return;
        if (keep) this.addItem(this.crateItem);
        else this.gems += Math.floor(Shop.price(Catalog.itemPrice[this.crateItem]!) / 2);
        Shop.nextPrompt(this);
    }

    @command @withOwnership pickUpgrade(slot: i32) {
        if (Director.phase !== SHOP || slot < 0 || slot >= this.upgradeId.length) return;
        const id = this.upgradeId[slot]!;
        this.addStat(Catalog.upgradeStat[id]!, Catalog.upgradeAmount[id]! * this.upgradeTier[slot]!);
        Shop.nextPrompt(this);
    }

    @command @withOwnership buy(slot: i32) {
        if (this.shopping() && slot >= 0 && slot < OFFERS) Shop.buy(this, slot);
    }

    @command @withOwnership lock(slot: i32) {
        if (!this.shopping() || slot < 0 || slot >= OFFERS || this.offerKind[slot]! === O_SOLD) return;
        this.offerLock[slot] = 1 - this.offerLock[slot]!;
    }

    @command @withOwnership reroll() {
        if (!this.shopping() || this.gems < this.rerollPrice) return;
        this.gems -= this.rerollPrice;
        this.rerollPrice += 1 + Math.floor(Director.wave / 2);
        Shop.rollOffers(this);
    }

    @command @withOwnership combine(slot: i32) {
        if (this.shopping() && slot >= 0 && slot < this.weaponId.length) Shop.combine(this, slot);
    }

    @command @withOwnership sell(slot: i32) {
        if (this.shopping() && slot >= 0 && slot < this.weaponId.length) Shop.sell(this, slot);
    }

    // --- Cheats for the console (backquote key) of `npm run dev`. A release build leaves them out. ---

    @dev @command @withOwnership giveItem(id: i32) {
        if (id >= 0 && id < ITEM_COUNT) this.addItem(id);
    }

    @dev @command @withOwnership giveWeapon(id: i32, tier: i32) {
        if (id >= 0 && id < WEAPON_COUNT && this.weaponId.length < MAX_WEAPONS) this.addWeapon(id, tier);
    }

    @dev @command @withOwnership giveStat(id: i32, amount: i32) {
        if (id >= 0 && id < STAT_COUNT) this.addStat(id, amount);
    }

    @dev @command @withOwnership giveGems(amount: i32) { this.gems += amount; }
    @dev @command @withOwnership giveXp(amount: i32) { this.gainXp(amount); }
    @dev @command @withOwnership giveCrate() { this.crates += 1; }
    @dev @command @withOwnership hurtMe(amount: i32) { this.safeTicks = 0; this.hurt(amount); }
    @dev @command @withOwnership spawnEnemy(kind: i32) { Director.spawnEnemy(kind); }

    @dev @command @withOwnership endWave() {
        if (Director.phase === WAVE) Director.ticksLeft = 1;
    }

    // --- Only on this machine ---

    @onChanged("hp") @local hpChanged(before: i32, now: i32) {
        if (now < before) this.hurtFlash = 1;
    }

    @view show(model: Object3D) {
        this.hurtFlash = Math.max(0, this.hurtFlash - 0.08);
        showHero(this, model, this.hurtFlash);
    }
}
