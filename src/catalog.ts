// The numbers of all content, in one place. Filled as the match starts, read by the rules and by the page (which writes
// "+15% Damage" from the same numbers, so a text can't be wrong). Lists of one group share their index: the thing's id.
import { Events, on, Simulated, type i32 } from "@purrnet/cheetah";
import {
    I_BANDAGE, I_BARREL, I_CACTUS, I_CLOVER, I_CROWN, I_ESPRESSO, I_FANGS, I_FROST, I_GLASS, I_GLOVES, I_HELMET, I_PIGGY, I_SCOPE, I_SHOES,
    I_STEW, I_TURRET, I_VOLATILE, S_ARMOR, S_ATTACK_SPEED, S_CRIT, S_DAMAGE, S_DODGE, S_ENGINEERING, S_HARVEST, S_KNOCKBACK, S_LIFESTEAL,
    S_LUCK, S_MAX_HP, S_MELEE, S_PICKUP, S_PIERCE, S_PROJECTILES, S_RANGE, S_RANGED, S_REGEN, S_SPEED, S_XP, W_CLUB, W_KNIFE, W_PISTOL, W_SMG,
} from "./ids.js";

export class Catalog extends Simulated {
    // Stat changes of items and characters: modStat[i] changes by modAmount[i], for i from `from` up to `to`
    static modStat: i32[] = [];
    static modAmount: i32[] = [];

    static itemTier: i32[] = [];
    static itemPrice: i32[] = [];
    static itemMax: i32[] = [];         // 0: as many as you like
    static itemFrom: i32[] = [];
    static itemTo: i32[] = [];

    static charWeapon: i32[] = [];
    static charItem: i32[] = [];        // an item to start with, or -1
    static charFrom: i32[] = [];
    static charTo: i32[] = [];

    static weaponMelee: i32[] = [];     // 1: hits what is in front of it, 0: shoots
    static weaponDamage: i32[] = [];
    static weaponCooldown: number[] = [];
    static weaponRange: number[] = [];
    static weaponCrit: i32[] = [];
    static weaponShots: i32[] = [];
    static weaponSpread: number[] = []; // radians between shots, or half a melee swing's arc
    static weaponPierce: i32[] = [];
    static weaponKnock: number[] = [];
    static weaponScale: i32[] = [];     // percent of the Melee or Ranged stat it adds
    static weaponPrice: i32[] = [];

    static enemyHp: i32[] = [];
    static enemyHpWave: i32[] = [];     // more for each wave
    static enemyPower: number[] = [];
    static enemyPowerWave: number[] = [];
    static enemySpeed: number[] = [];
    static enemyRadius: number[] = [];
    static enemyGems: i32[] = [];
    static enemyFirst: i32[] = [];      // the first wave it comes in
    static enemyWeight: i32[] = [];     // how often it is picked, 0: never at random

    static upgradeStat: i32[] = [];
    static upgradeAmount: i32[] = [];   // times the tier

    @on(Events.Started) static build() {
        //           damage cooldown range crit shots spread pierce knock scale price
        Catalog.weapon(0, 9, 0.62, 7, 5, 1, 0.12, 0, 0.3, 100, 14);         // W_PISTOL
        Catalog.weapon(0, 4, 1.1, 5, 3, 4, 0.16, 1, 0.8, 60, 18);           // W_SHOTGUN
        Catalog.weapon(0, 3, 0.18, 6, 3, 1, 0.12, 0, 0.1, 40, 17);          // W_SMG
        Catalog.weapon(1, 9, 0.7, 2.3, 20, 1, 0.5, 0, 0.3, 80, 13);         // W_KNIFE
        Catalog.weapon(1, 14, 1.2, 2.6, 3, 1, 1.3, 0, 1.6, 120, 15);        // W_CLUB

        //           id, tier, price, max, stat changes
        Catalog.item(I_GLOVES, 1, 14, 0, [S_DAMAGE, 8]);
        Catalog.item(I_ESPRESSO, 1, 15, 0, [S_ATTACK_SPEED, 8]);
        Catalog.item(I_SHOES, 1, 11, 0, [S_SPEED, 5]);
        Catalog.item(I_STEW, 1, 12, 0, [S_MAX_HP, 4]);
        Catalog.item(I_SCOPE, 1, 12, 0, [S_RANGE, 12, S_RANGED, 1]);
        Catalog.item(I_HELMET, 1, 14, 0, [S_ARMOR, 1]);
        Catalog.item(I_BANDAGE, 1, 12, 0, [S_REGEN, 2]);
        Catalog.item(I_PIGGY, 1, 14, 0, [S_HARVEST, 6, S_DAMAGE, -2]);
        Catalog.item(I_GLASS, 2, 26, 0, [S_DAMAGE, 25, S_MAX_HP, -4]);
        Catalog.item(I_CLOVER, 2, 22, 0, [S_LUCK, 20, S_PICKUP, 20]);
        Catalog.item(I_FANGS, 2, 28, 0, [S_LIFESTEAL, 5, S_MELEE, 2]);
        Catalog.item(I_CACTUS, 2, 26, 0, [S_ARMOR, 1]);
        Catalog.item(I_FROST, 2, 30, 3, []);
        Catalog.item(I_BARREL, 3, 48, 3, [S_PROJECTILES, 1, S_DAMAGE, -12]);
        Catalog.item(I_VOLATILE, 3, 44, 0, []);
        Catalog.item(I_TURRET, 3, 40, 4, [S_ENGINEERING, 2]);
        Catalog.item(I_CROWN, 4, 85, 1, [S_MAX_HP, 8, S_DAMAGE, 20, S_ATTACK_SPEED, 20, S_LUCK, 25, S_SPEED, 5]);

        Catalog.character(W_PISTOL, -1, [S_MAX_HP, 5, S_SPEED, 5, S_HARVEST, 5]);                           // C_ROUNDED
        Catalog.character(W_CLUB, -1, [S_MAX_HP, 10, S_MELEE, 4, S_ARMOR, 2, S_REGEN, 2, S_RANGE, -10]);    // C_BRAWLER
        Catalog.character(W_SMG, -1, [S_RANGED, 2, S_ATTACK_SPEED, 10, S_CRIT, 5, S_MAX_HP, -2]);           // C_GUNNER
        Catalog.character(W_KNIFE, I_TURRET, [S_ENGINEERING, 6, S_LUCK, 15, S_DAMAGE, -5]);             // C_TINKERER

        //           hp +wave power +wave speed radius gems first weight
        Catalog.enemy(6, 3, 1.5, 0.5, 2.7, 0.5, 1, 1, 100);                 // E_GRUNT
        Catalog.enemy(4, 2, 1, 0.5, 4.1, 0.4, 1, 2, 45);                    // E_RUNNER
        Catalog.enemy(7, 3, 1.5, 0.6, 2.4, 0.5, 2, 3, 25);                  // E_SPITTER
        Catalog.enemy(10, 4, 2.5, 0.7, 2.3, 0.6, 2, 4, 22);                 // E_CHARGER
        Catalog.enemy(26, 9, 3, 0.9, 1.8, 0.9, 4, 6, 16);                   // E_BRUTE
        Catalog.enemy(140, 24, 3, 0.7, 2.0, 1.3, 25, 1, 0);                 // E_ELITE
        Catalog.enemy(600, 80, 5, 0.8, 2.1, 1.9, 80, 1, 0);                 // E_BOSS

        Catalog.upgrade(S_MAX_HP, 3);
        Catalog.upgrade(S_REGEN, 1);
        Catalog.upgrade(S_LIFESTEAL, 1);
        Catalog.upgrade(S_DAMAGE, 5);
        Catalog.upgrade(S_MELEE, 2);
        Catalog.upgrade(S_RANGED, 1);
        Catalog.upgrade(S_ENGINEERING, 2);
        Catalog.upgrade(S_ATTACK_SPEED, 5);
        Catalog.upgrade(S_CRIT, 3);
        Catalog.upgrade(S_RANGE, 10);
        Catalog.upgrade(S_ARMOR, 1);
        Catalog.upgrade(S_DODGE, 3);
        Catalog.upgrade(S_SPEED, 3);
        Catalog.upgrade(S_LUCK, 5);
        Catalog.upgrade(S_HARVEST, 4);
        Catalog.upgrade(S_XP, 8);
        Catalog.upgrade(S_KNOCKBACK, 10);
        Catalog.upgrade(S_PIERCE, 1);
    }

    static mods(list: i32[]) {
        for (let i: i32 = 0; i < list.length; i += 2) {
            Catalog.modStat.push(list[i]!);
            Catalog.modAmount.push(list[i + 1]!);
        }
    }

    /** `id` is only there so that the list above reads well. Items have to be added in the order of their ids. */
    static item(id: i32, tier: i32, price: i32, max: i32, mods: i32[]) {
        if (id !== Catalog.itemTier.length) return;
        Catalog.itemTier.push(tier);
        Catalog.itemPrice.push(price);
        Catalog.itemMax.push(max);
        Catalog.itemFrom.push(Catalog.modStat.length);
        Catalog.mods(mods);
        Catalog.itemTo.push(Catalog.modStat.length);
    }

    static character(weapon: i32, item: i32, mods: i32[]) {
        Catalog.charWeapon.push(weapon);
        Catalog.charItem.push(item);
        Catalog.charFrom.push(Catalog.modStat.length);
        Catalog.mods(mods);
        Catalog.charTo.push(Catalog.modStat.length);
    }

    static weapon(melee: i32, damage: i32, cooldown: number, range: number, crit: i32, shots: i32, spread: number, pierce: i32, knock: number, scale: i32, price: i32) {
        Catalog.weaponMelee.push(melee);
        Catalog.weaponDamage.push(damage);
        Catalog.weaponCooldown.push(cooldown);
        Catalog.weaponRange.push(range);
        Catalog.weaponCrit.push(crit);
        Catalog.weaponShots.push(shots);
        Catalog.weaponSpread.push(spread);
        Catalog.weaponPierce.push(pierce);
        Catalog.weaponKnock.push(knock);
        Catalog.weaponScale.push(scale);
        Catalog.weaponPrice.push(price);
    }

    static enemy(hp: i32, hpWave: i32, power: number, powerWave: number, speed: number, radius: number, gems: i32, first: i32, weight: i32) {
        Catalog.enemyHp.push(hp);
        Catalog.enemyHpWave.push(hpWave);
        Catalog.enemyPower.push(power);
        Catalog.enemyPowerWave.push(powerWave);
        Catalog.enemySpeed.push(speed);
        Catalog.enemyRadius.push(radius);
        Catalog.enemyGems.push(gems);
        Catalog.enemyFirst.push(first);
        Catalog.enemyWeight.push(weight);
    }

    static upgrade(stat: i32, amount: i32) {
        Catalog.upgradeStat.push(stat);
        Catalog.upgradeAmount.push(amount);
    }

    /** What a tier multiplies a weapon's damage with. */
    static tierDamage(tier: i32): number {
        return tier >= 4 ? 3 : tier === 3 ? 2.1 : tier === 2 ? 1.5 : 1;
    }

    static weaponCost(id: i32, tier: i32): i32 {
        return Catalog.weaponPrice[id]! * (tier >= 4 ? 7 : tier === 3 ? 4 : tier === 2 ? 2 : 1);
    }
}
