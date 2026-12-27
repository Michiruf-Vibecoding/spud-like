// Between two waves, each player on their own: open crates, pick an upgrade for each new level, then shop.
import { Simulated, type i32 } from "@purrnet/cheetah";
import { Catalog } from "./catalog.js";
import { Director } from "./director.js";
import type { Hero } from "./hero.js";
import { ITEM_COUNT, MAX_TIER, MAX_WEAPONS, O_ITEM, O_SOLD, O_WEAPON, OFFERS, S_HARVEST, WEAPON_COUNT } from "./ids.js";

export class Shop extends Simulated {
    static enter(hero: Hero) {
        hero.ready = false;
        hero.standing = !hero.away;
        hero.hp = hero.maxHp;
        hero.gems += Math.max(0, 5 + Director.wave * 2 + hero.stats[S_HARVEST]!);
        hero.gainXp(Math.max(0, hero.stats[S_HARVEST]!));
        hero.rerollPrice = 1 + Math.floor(Director.wave / 2);
        Shop.rollOffers(hero);
        Shop.nextPrompt(hero);
    }

    /** What still has to be answered before the shop: a crate first, then a level. */
    static nextPrompt(hero: Hero) {
        hero.crateItem = -1;
        hero.upgradeId.length = 0;
        hero.upgradeTier.length = 0;
        if (hero.crates > 0) {
            hero.crates -= 1;
            hero.crateItem = Shop.rollItem(hero, Shop.rollTier(hero));
            if (hero.crateItem < 0) Shop.nextPrompt2(hero);
            return;
        }
        Shop.nextPrompt2(hero);
    }

    static nextPrompt2(hero: Hero) {
        if (hero.levelUps <= 0) return;
        hero.levelUps -= 1;
        while (hero.upgradeId.length < 4) {
            let id: i32 = Math.floor(Math.random() * Catalog.upgradeStat.length);
            while (hero.upgradeId.includes(id)) id = (id + 1) % Catalog.upgradeStat.length;
            hero.upgradeId.push(id);
            hero.upgradeTier.push(Shop.rollTier(hero));
        }
    }

    /** Better things come with later waves and with Luck. */
    static rollTier(hero: Hero): i32 {
        const wave = Director.wave;
        const luck = Math.max(0.1, 1 + hero.luck() / 100);
        const roll = Math.random();
        const four = Math.min(0.1, Math.max(0, wave - 6) * 0.015 * luck);
        const three = four + Math.min(0.25, Math.max(0, wave - 2) * 0.03 * luck);
        const two = three + Math.min(0.5, wave * 0.07 * luck);
        return roll < four ? 4 : roll < three ? 3 : roll < two ? 2 : 1;
    }

    /** An item of that tier the hero may still have, else of a lower one, else -1. */
    static rollItem(hero: Hero, tier: i32): i32 {
        for (let at: i32 = tier; at >= 1; at--) {
            const fits: i32[] = [];
            for (let id: i32 = 0; id < ITEM_COUNT; id++) {
                if (Catalog.itemTier[id]! !== at) continue;
                const max = Catalog.itemMax[id]!;
                if (max > 0 && hero.count(id) >= max) continue;
                let shown = false;
                for (let slot: i32 = 0; slot < OFFERS; slot++) {
                    if (hero.offerKind[slot]! === O_ITEM && hero.offerId[slot]! === id) shown = true;
                }
                if (!shown) fits.push(id);
            }
            if (fits.length > 0) return fits[Math.floor(Math.random() * fits.length)]!;
        }
        return -1;
    }

    static price(base: i32): i32 {
        return Math.round(base + Director.wave - 1 + base * (Director.wave - 1) * 0.15);
    }

    /** New offers in every slot that isn't locked. */
    static rollOffers(hero: Hero) {
        for (let slot: i32 = 0; slot < OFFERS; slot++) {
            if (hero.offerLock[slot]! === 1 && hero.offerKind[slot]! !== O_SOLD) continue;
            hero.offerKind[slot] = O_SOLD;
            hero.offerLock[slot] = 0;
        }
        for (let slot: i32 = 0; slot < OFFERS; slot++) {
            if (hero.offerKind[slot]! !== O_SOLD) continue;
            const tier = Shop.rollTier(hero);
            let item: i32 = -1;
            if (Math.random() > (Director.wave <= 2 ? 0.5 : 0.35)) item = Shop.rollItem(hero, tier);
            if (item >= 0) {
                hero.offerKind[slot] = O_ITEM;
                hero.offerId[slot] = item;
                hero.offerTier[slot] = Catalog.itemTier[item]!;
                hero.offerPrice[slot] = Shop.price(Catalog.itemPrice[item]!);
            } else {
                // Often one they have already, or nobody would ever get to combine
                let id: i32 = Math.floor(Math.random() * WEAPON_COUNT);
                if (hero.weaponId.length > 0 && Math.random() < 0.4) id = hero.weaponId[Math.floor(Math.random() * hero.weaponId.length)]!;
                hero.offerKind[slot] = O_WEAPON;
                hero.offerId[slot] = id;
                hero.offerTier[slot] = tier;
                hero.offerPrice[slot] = Shop.price(Catalog.weaponCost(id, tier));
            }
        }
    }

    static buy(hero: Hero, slot: i32) {
        const kind = hero.offerKind[slot]!;
        const id = hero.offerId[slot]!;
        const tier = hero.offerTier[slot]!;
        const price = hero.offerPrice[slot]!;
        if (kind === O_SOLD || hero.gems < price) return;
        if (kind === O_ITEM) {
            const max = Catalog.itemMax[id]!;
            if (max > 0 && hero.count(id) >= max) return;
            hero.addItem(id);
        } else if (hero.weaponId.length < MAX_WEAPONS) {
            hero.addWeapon(id, tier);
        } else {
            // All hands full: only one that combines at once fits
            const same = Shop.sameWeapon(hero, id, tier, -1);
            if (same < 0 || tier >= MAX_TIER) return;
            hero.weaponTier[same] = tier + 1;
        }
        hero.gems -= price;
        hero.offerKind[slot] = O_SOLD;
        hero.offerLock[slot] = 0;
    }

    static sameWeapon(hero: Hero, id: i32, tier: i32, not: i32): i32 {
        for (let at: i32 = 0; at < hero.weaponId.length; at++) {
            if (at !== not && hero.weaponId[at]! === id && hero.weaponTier[at]! === tier) return at;
        }
        return -1;
    }

    /** Two equal weapons become one of the next tier. */
    static combine(hero: Hero, slot: i32) {
        const id = hero.weaponId[slot]!;
        const tier = hero.weaponTier[slot]!;
        const other = Shop.sameWeapon(hero, id, tier, slot);
        if (tier >= MAX_TIER || other < 0) return;
        hero.weaponTier[slot] = tier + 1;
        hero.removeWeapon(other);
    }

    /** What selling gives: half of what it costs now. */
    static sell(hero: Hero, slot: i32) {
        if (hero.weaponId.length < 2) return;           // the last one stays, or the next wave is lost for sure
        hero.gems += Math.floor(Shop.price(Catalog.weaponCost(hero.weaponId[slot]!, hero.weaponTier[slot]!)) / 2);
        hero.removeWeapon(slot);
    }
}
