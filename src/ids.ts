// Every kind of thing has a number. The match can share plain literal constants only (no enums as list indexes, no namespaces).
// To add content: add its id here (and raise the count), its numbers in catalog.ts, its name in text.ts. An item that does
// more than change stats gets its code in item_effects.ts.

export const TICK_RATE = 30;
export const ARENA_HALF = 14;
export const LAST_WAVE = 10;
export const MAX_ENEMIES = 90;
export const MAX_WEAPONS = 6;
export const MAX_TIER = 4;
export const OFFERS = 4;
export const MAX_DANGER = 3;

// Phases of a run
export const LOBBY = 0;
export const WAVE = 1;
export const SHOP = 2;
export const OVER = 3;

export const S_MAX_HP = 0;
export const S_REGEN = 1;
export const S_LIFESTEAL = 2;
export const S_DAMAGE = 3;
export const S_MELEE = 4;
export const S_RANGED = 5;
export const S_ENGINEERING = 6;
export const S_ATTACK_SPEED = 7;
export const S_CRIT = 8;
export const S_RANGE = 9;
export const S_ARMOR = 10;
export const S_DODGE = 11;
export const S_SPEED = 12;
export const S_LUCK = 13;
export const S_HARVEST = 14;
export const S_PICKUP = 15;
export const S_XP = 16;
export const S_PROJECTILES = 17;
export const S_PIERCE = 18;
export const S_KNOCKBACK = 19;
export const STAT_COUNT = 20;

export const W_PISTOL = 0;
export const W_SHOTGUN = 1;
export const W_SMG = 2;
export const W_KNIFE = 3;
export const W_CLUB = 4;
export const WEAPON_COUNT = 5;

export const I_GLOVES = 0;
export const I_ESPRESSO = 1;
export const I_SHOES = 2;
export const I_STEW = 3;
export const I_SCOPE = 4;
export const I_HELMET = 5;
export const I_BANDAGE = 6;
export const I_PIGGY = 7;
export const I_GLASS = 8;
export const I_CLOVER = 9;
export const I_FANGS = 10;
export const I_CACTUS = 11;
export const I_FROST = 12;
export const I_BARREL = 13;
export const I_VOLATILE = 14;
export const I_TURRET = 15;
export const I_CROWN = 16;
export const ITEM_COUNT = 17;

export const C_ROUNDED = 0;
export const C_BRAWLER = 1;
export const C_GUNNER = 2;
export const C_TINKERER = 3;
export const CHARACTER_COUNT = 4;

export const E_GRUNT = 0;
export const E_RUNNER = 1;
export const E_SPITTER = 2;
export const E_CHARGER = 3;
export const E_BRUTE = 4;
export const E_ELITE = 5;           // from here on: never picked at random
export const E_BOSS = 6;

export const P_GEM = 0;
export const P_FRUIT = 1;
export const P_CRATE = 2;

export const O_SOLD = -1;
export const O_ITEM = 0;
export const O_WEAPON = 1;
