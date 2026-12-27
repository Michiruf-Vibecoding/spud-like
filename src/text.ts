// Names and looks of the content. Only the page reads this. The numbers are in catalog.ts.
import type { IconName } from "./icons.js";

export interface Info { name: string; icon: IconName; text?: string }

export const SEAT_COLORS = ["#ff5d5d", "#4db4ff", "#7fe05f", "#ffcf3f"];
export const TIER_COLORS = ["#cfc6d6", "#4aa3ff", "#b766ff", "#ff4b57"];
export const TIERS = ["Common", "Uncommon", "Rare", "Legendary"];
export const DANGERS = ["Normal", "Hard", "Brutal", "Hopeless"];

/** By S_ id. `percent` is written after the number. */
export const STATS: { name: string; icon: IconName; percent?: boolean }[] = [
    { name: "Max HP", icon: "hearts" }, { name: "Regeneration", icon: "healing" }, { name: "Life steal", icon: "bleeding-heart", percent: true }, { name: "Damage", icon: "punch-blast", percent: true },
    { name: "Melee damage", icon: "biceps" }, { name: "Ranged damage", icon: "crosshair" }, { name: "Engineering", icon: "monkey-wrench" }, { name: "Attack speed", icon: "bullets", percent: true },
    { name: "Crit chance", icon: "bullseye", percent: true }, { name: "Range", icon: "telescope" }, { name: "Armor", icon: "checked-shield" }, { name: "Dodge", icon: "dodging", percent: true }, { name: "Speed", icon: "run", percent: true },
    { name: "Luck", icon: "clover" }, { name: "Harvesting", icon: "wheat" }, { name: "Pickup range", icon: "magnet", percent: true }, { name: "XP gain", icon: "brain", percent: true },
    { name: "Projectiles", icon: "heavy-bullets" }, { name: "Piercing", icon: "arrow-cluster" }, { name: "Knockback", icon: "armor-punch", percent: true },
];

/** By W_ id. Their pictures are drawn from the models. */
export const WEAPONS = ["Pistol", "Shotgun", "SMG", "Knife", "Club"];

/** By I_ id. The stat changes are written by themselves: `text` is for what an item does besides. */
export const ITEMS: Info[] = [
    { name: "Spiked Gloves", icon: "boxing-glove" }, { name: "Espresso", icon: "coffee-cup" }, { name: "Running Shoes", icon: "running-shoe" }, { name: "Hearty Stew", icon: "camp-cooking-pot" },
    { name: "Scope", icon: "spyglass" }, { name: "Saucepan Helmet", icon: "cooking-pot" }, { name: "Bandage", icon: "bandage-roll" }, { name: "Piggy Bank", icon: "piggy-bank" },
    { name: "Glass Cannon", icon: "cut-diamond" }, { name: "Clover", icon: "clover" }, { name: "Vampire Fangs", icon: "fangs" },
    { name: "Cactus Skin", icon: "cactus", text: "Shoots spikes all around you when you get hurt." },
    { name: "Frost Rounds", icon: "snowflake-2", text: "Your weapons slow the enemies they hit." },
    { name: "Twin Barrel", icon: "double-shot" },
    { name: "Volatile Remains", icon: "spiky-explosion", text: "Enemies you kill explode. Explosions can chain." },
    { name: "Garden Turret", icon: "sentry-gun", text: "A turret fights beside you each wave." },
    { name: "Golden Crown", icon: "crown" },
];

/** By C_ id. */
export const CHARACTERS: { name: string; text: string }[] = [
    { name: "All-rounder", text: "A bit of everything. A good first potato." }, { name: "Brawler", text: "Tough and strong. Wants to be close." },
    { name: "Gunner", text: "Fast and sharp. Keep your distance." }, { name: "Tinkerer", text: "Lets the machines do the work." },
];
