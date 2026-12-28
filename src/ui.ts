// The HUD and the menus. Reads the match each frame and sends commands. It never changes the match itself.
import { Session } from "@purrnet/cheetah";
import type { Simulation } from "@purrnet/three";
import { Catalog } from "./catalog.js";
import { Director } from "./director.js";
import { Enemy } from "./enemy.js";
import { cleanGround } from "./fx.js";
import { Hero } from "./hero.js";
import { icon } from "./icons.js";
import { E_BOSS, E_ELITE, LAST_WAVE, LOBBY, MAX_TIER, MAX_WEAPONS, O_ITEM, O_SOLD, OVER, SHOP, TICK_RATE, WAVE } from "./ids.js";
import { isOn, play, setMood, toggle } from "./sound.js";
import { CHARACTERS, DANGERS, ITEMS, SEAT_COLORS, STATS, TIER_COLORS, TIERS, WEAPONS } from "./text.js";

const byId = (id: string) => document.querySelector<HTMLDivElement>(`#${id}`)!;
const top = byId("top"), mine = byId("mine"), panel = byId("panel"), tools = byId("tools"), banner = byId("banner"), team = byId("team");
let note = "", lastRoom = "";
/** Only this page's: whether the title is still up. A link with ?join= goes straight to the potatoes. */
let title = !new URLSearchParams(location.search).has("join");

const GEM = '<i class="gem pic-gem"></i>';
const signed = (n: number) => (n > 0 ? "+" : "") + n;
const color = (seat: number) => SEAT_COLORS[seat % SEAT_COLORS.length]!;

function statLine(stat: number, amount: number): string {
    const { name, percent } = STATS[stat]!;
    return `<div><b class="${amount < 0 ? "bad" : "good"}">${signed(amount)}${percent ? "%" : ""}</b> ${name}</div>`;
}
function modLines(from: number, to: number): string {
    let lines = "";
    for (let i = from; i < to; i++) lines += statLine(Catalog.modStat[i]!, Catalog.modAmount[i]!);
    return lines;
}
function itemText(id: number): string {
    const { text } = ITEMS[id]!, max = Catalog.itemMax[id]!;
    return modLines(Catalog.itemFrom[id]!, Catalog.itemTo[id]!) + (text ? `<div class="special">${text}</div>` : "") + (max ? `<small>Limit ${max}</small>` : "");
}
/** The same sums as Hero.fire, without the hero's stats. */
function weaponText(id: number, tier: number): string {
    const damage = Math.round(Catalog.weaponDamage[id]! * [1, 1.5, 2.1, 3][tier - 1]!), shots = Catalog.weaponShots[id]!;
    return `<div><b>${damage}${shots > 1 ? ` × ${shots}` : ""}</b> damage</div><div><b>${(1 / (Catalog.weaponCooldown[id]! * (1.07 - tier * 0.07))).toFixed(1)}</b> per second</div>
        <div><b>${Catalog.weaponCrit[id]}%</b> crit</div><small>${Catalog.weaponMelee[id] ? "Melee" : "Ranged"}</small>`;
}

function button(action: string, label: string, options: { slot?: number; off?: boolean; look?: string; title?: string } = {}): string {
    return `<button data-do="${action}" ${options.slot === undefined ? "" : `data-slot="${options.slot}"`} ${options.off ? "disabled" : ""}
        class="${options.look ?? ""}" title="${options.title ?? ""}">${label}</button>`;
}
function card(picture: string, name: string, tier: number, kind: string, text: string, buttons: string, extra = ""): string {
    return `<div class="card ${extra}" style="--tier:${TIER_COLORS[tier - 1]}"><div class="tile">${picture}</div>
        <h4>${name}</h4><small class="kind">${kind}</small><div class="text">${text}</div>${buttons}</div>`;
}
const weaponPicture = (id: number, tier: number) => `<i class="pic pic-weapon${id}t${tier}"></i>`;

const readyButton = (me: Hero, label: string) => button("ready", me.ready ? "Waiting… (cancel)" : label, { look: me.ready ? "big quiet" : "big go" });

function party(heroes: readonly Hero[]): string {
    return `<div class="party">${heroes.map((h) => `<div class="mate ${h.ready ? "set" : ""}" style="--seat:${color(h.seat)}"><i class="pic pic-hero${h.character}s${h.seat % 4}"></i>
        <span>${h.isOwner ? "You" : `Player ${h.seat + 1}`}<small>${h.away ? "away" : h.ready ? "Ready!" : "choosing…"}</small></span></div>`).join("")}</div>`;
}
function statList(me: Hero): string {
    return `<div class="stats"><h3>Level ${me.level}</h3>${STATS.map(({ name, icon: i, percent }, s) => {
        const n = me.stats[s]!;
        return `<div>${icon(i)}<span>${name}</span><b class="${n < 0 ? "bad" : n > 0 ? "good" : ""}">${n}${percent ? "%" : ""}</b></div>`;
    }).join("")}</div>`;
}
function bagOf(me: Hero): string {
    const items = me.items.map((n, id) => n > 0 ? `<span class="chip" style="--tier:${TIER_COLORS[Catalog.itemTier[id]! - 1]}" title="${ITEMS[id]!.name}">${icon(ITEMS[id]!.icon)}${n > 1 ? `<b>${n}</b>` : ""}</span>` : "").join("");
    return items ? `<h3>Items</h3><div class="chips">${items}</div>` : "";
}
const purse = (me: Hero) => `<div class="purse">${GEM}<b id="gems">${me.gems}</b></div>`;

// --- Screens ---

function titleScreen(): string {
    return `<div class="front"><h1 class="logo"><span>SPUD</span><span>LIKE</span></h1><p class="tag">One potato. ${LAST_WAVE} waves. Very angry vegetables.</p>
        <div class="menu">${button("play", "Play", { look: "big go" })}${button("host", "Host a room", { look: "big" })}
        <div class="join"><input id="code" placeholder="Room code" value="${lastRoom}" autocomplete="off" spellcheck="false" />${button("join", "Join")}</div><div id="note"></div></div>
        <p class="keys touch">Drag anywhere to move. Weapons fire by themselves.</p><p class="keys mouse"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> move &nbsp; <kbd>Esc</kbd> pause &nbsp; Weapons fire by themselves</p></div>`;
}

function chooseScreen(me: Hero, heroes: readonly Hero[]): string {
    const potatoes = CHARACTERS.map(({ name, text }, id) => {
        const item = Catalog.charItem[id]!;
        return `<button class="potato ${me.character === id ? "on" : ""}" data-do="character" data-slot="${id}" ${me.ready ? "disabled" : ""}><i class="pic pic-hero${id}s${me.seat % 4}"></i><h4>${name}</h4><p>${text}</p>
            <div class="text">${modLines(Catalog.charFrom[id]!, Catalog.charTo[id]!)}</div>
            <div class="kit">${weaponPicture(Catalog.charWeapon[id]!, 1)}${item >= 0 ? `<span class="chip" style="--tier:${TIER_COLORS[Catalog.itemTier[item]! - 1]}" title="${ITEMS[item]!.name}">${icon(ITEMS[item]!.icon)}</span>` : ""}</div></button>`;
    }).join("");
    return `<div class="sheet"><h1>Choose your potato</h1>${Session.room ? `<p class="roomline">Room code <b id="room">${Session.room}</b></p>` : ""}<div class="potatoes">${potatoes}</div>
        <div class="row danger">${icon("skull-crossed-bones")}${DANGERS.map((name, slot) => button("danger", name, { slot, look: Director.danger === slot ? "on" : "quiet" })).join("")}</div>
        ${heroes.length > 1 ? party(heroes) : ""}<div class="row">${button(Session.room ? "leave" : "back", Session.room ? "Leave room" : "Back", { look: "quiet" })}${readyButton(me, "Start")}</div><div id="note"></div></div>`;
}

function shopScreen(me: Hero, heroes: readonly Hero[]): string {
    if (me.crateItem >= 0) {
        const id = me.crateItem, tier = Catalog.itemTier[id]!;
        return `<div class="sheet"><h1>You found a crate!</h1><div class="cards one">${card(icon(ITEMS[id]!.icon), ITEMS[id]!.name, tier, TIERS[tier - 1]!, itemText(id),
            button("crate-keep", "Take it", { look: "go" }) + button("crate-sell", `Recycle ${GEM}`, { look: "quiet" }), "reveal")}</div></div>`;
    }
    if (me.upgradeId.length > 0) {
        return `<div class="sheet"><h1>Level up!</h1><p>${me.levelUps > 0 ? `Pick one. ${me.levelUps} more after this.` : "Pick one."}</p><div class="split"><div class="cards">${me.upgradeId.map((id, slot) => {
            const stat = Catalog.upgradeStat[id]!, tier = me.upgradeTier[slot]!;
            return card(icon(STATS[stat]!.icon), STATS[stat]!.name, tier, TIERS[tier - 1]!, statLine(stat, Catalog.upgradeAmount[id]! * tier), button("upgrade", "Pick", { slot, look: "go" }), "reveal");
        }).join("")}</div>${statList(me)}</div></div>`;
    }
    const offers = me.offerKind.map((kind, slot) => {
        if (kind === O_SOLD) return `<div class="card sold"><h4>Sold</h4></div>`;
        const id = me.offerId[slot]!, tier = me.offerTier[slot]!, price = me.offerPrice[slot]!, locked = me.offerLock[slot] === 1, item = kind === O_ITEM;
        const full = !item && me.weaponId.length >= MAX_WEAPONS && (tier >= MAX_TIER || !me.weaponId.some((w, i) => w === id && me.weaponTier[i] === tier));
        return card(item ? icon(ITEMS[id]!.icon) : weaponPicture(id, tier), item ? ITEMS[id]!.name : WEAPONS[id]!, tier, `${TIERS[tier - 1]} ${item ? "item" : "weapon"}`,
            item ? itemText(id) : weaponText(id, tier) + (full ? '<div class="bad">Hands are full</div>' : ""),
            `<div class="buy">${button("buy", `${GEM}${price}`, { slot, off: me.gems < price || me.ready || full, look: "go" })}${button("lock", icon(locked ? "padlock" : "padlock-open"), { slot, look: locked ? "on" : "quiet", off: me.ready, title: "Keeps this offer for the next shop" })}</div>`, locked ? "locked" : "");
    }).join("");
    const hands = Array.from({ length: MAX_WEAPONS }, (_, slot) => {
        if (slot >= me.weaponId.length) return '<div class="hand empty"></div>';
        const id = me.weaponId[slot]!, tier = me.weaponTier[slot]!, pair = tier < MAX_TIER && me.weaponId.some((w, i) => i !== slot && w === id && me.weaponTier[i] === tier);
        return `<div class="hand" style="--tier:${TIER_COLORS[tier - 1]}" title="${WEAPONS[id]}">${weaponPicture(id, tier)}${pair ? button("combine", "Combine", { slot, off: me.ready, look: "go" }) : ""}
            ${button("sell", "Sell", { slot, look: "quiet", off: me.ready || me.weaponId.length < 2 })}</div>`;
    }).join("");
    return `<div class="sheet wide"><div class="head"><h1>Shop <small>Wave ${Director.wave}</small></h1>${purse(me)}${button("reroll", `${icon("perspective-dice-six-faces-random")} Reroll ${GEM}${me.rerollPrice}`, { off: me.gems < me.rerollPrice || me.ready })}</div>
        <div class="split"><div><div class="cards">${offers}</div><h3>Weapons ${me.weaponId.length}/${MAX_WEAPONS}</h3><div class="hands">${hands}</div>${bagOf(me)}${heroes.length > 1 ? party(heroes) : ""}</div>
        <div>${statList(me)}${readyButton(me, `Wave ${Director.wave + 1}`)}</div></div></div>`;
}

function overScreen(me: Hero, heroes: readonly Hero[]): string {
    return `<div class="sheet"><h1 class="${Director.won ? "won" : "lost"}">${Director.won ? "Victory!" : "Mashed."}</h1><p>${Director.won ? "The garden is yours." : `The vegetables got you in wave ${Director.wave}.`}</p>
        <div class="results">${heroes.map((h) => `<div class="result" style="--seat:${color(h.seat)}"><i class="pic pic-hero${h.character}s${h.seat % 4}"></i><h4>${h.isOwner ? "You" : `Player ${h.seat + 1}`}</h4>
            <div><b>${h.kills}</b> kills</div><div>Level <b>${h.level}</b></div><div class="kit">${h.weaponId.map((id, i) => weaponPicture(id, h.weaponTier[i]!)).join("")}</div></div>`).join("")}</div>${bagOf(me)}
        <div class="row">${button("character-again", "Change potato", { look: "quiet" })}${Director.won && !Director.endless ? button("endless", "Endless mode") : ""}${readyButton(me, "New run")}</div><div id="note"></div></div>`;
}

const pauseScreen = (me: Hero) => `<div class="sheet"><h1>Paused</h1><div class="split"><div>${bagOf(me) || "<p>No items yet.</p>"}</div>${statList(me)}</div>
    <div class="row">${Session.room ? button("leave", "Leave room", { look: "quiet" }) : ""}${button("pause", "Go on", { look: "big go" })}</div></div>`;

/** Writes only what changed, or a click on a button and a code being typed would get lost. */
const written = new Map<HTMLElement, string>();
function write(el: HTMLElement, html: string): boolean {
    if (written.get(el) === html) return false;
    written.set(el, html);
    el.innerHTML = html;
    return true;
}
function announce(text: string, small: string, look = ""): void {
    banner.className = "";
    void banner.offsetWidth;            // starts the animation again
    banner.innerHTML = `<b>${text}</b><span>${small}</span>`;
    banner.className = `show ${look}`;
}

export function addUi(sim: Simulation): () => void {
    const find = () => sim.entities(Hero).find((h) => h.isOwner);
    const pause = () => { if (Director.phase === WAVE) find()?.togglePause(); };
    let phase = LOBBY, wave = 0, second = 0, quietUntil = 0, choosing = false, screen = "";

    Session.onDisconnected(({ message }) => {
        note = `${message || "You left the room."}${lastRoom ? ` To go back, join ${lastRoom} again.` : ""}`;
        title = true;
        written.delete(panel);
    });
    addEventListener("keydown", (e) => { if (!e.repeat && (e.code === "Escape" || e.code === "KeyP") && !(e.target instanceof HTMLInputElement)) pause(); });

    document.body.addEventListener("click", (event) => {
        const pressed = (event.target as HTMLElement).closest<HTMLButtonElement>("button[data-do]");
        const me = find();
        if (!pressed) return;
        pressed.blur();                 // the game's keys are not to press it again
        const slot = Number(pressed.dataset.slot), what = pressed.dataset.do;
        play(what === "buy" || what === "combine" || what === "upgrade" || what === "crate-keep" ? "buy" : "click");
        switch (what) {
            case "play": title = false; note = ""; break;
            case "back": title = true; break;
            case "ready": me?.setReady(!me.ready); break;
            case "character": me?.pickCharacter(slot); break;
            case "character-again": choosing = true; break;
            case "danger": me?.setDanger(slot); break;
            case "endless": me?.endless(); break;
            case "crate-keep": me?.openCrate(true); break;
            case "crate-sell": me?.openCrate(false); break;
            case "upgrade": me?.pickUpgrade(slot); break;
            case "buy": me?.buy(slot); break;
            case "lock": me?.lock(slot); break;
            case "reroll": me?.reroll(); break;
            case "combine": me?.combine(slot); break;
            case "sell": me?.sell(slot); break;
            case "pause": pause(); break;
            case "sound": toggle("sound"); break;
            case "music": toggle("music"); break;
            case "leave": Session.leave(); break;
            case "host": note = "Opening a room…"; Session.open(); break;
            case "join": {
                const code = panel.querySelector<HTMLInputElement>("#code")!.value.trim();
                if (code) { note = "Joining…"; Session.join(code); }
                break;
            }
        }
    });

    /** What happens once as the run moves on: banners, music, a clean floor. */
    function moments(): void {
        if (Director.phase === phase && Director.wave === wave) return;
        const was = phase;
        phase = Director.phase;
        wave = Director.wave;
        if (phase === WAVE) {
            const boss = wave % 10 === 0, elite = !boss && wave % 5 === 0;
            choosing = false;
            title = false;
            cleanGround();
            announce(boss ? "The Beet King" : `Wave ${wave}`, boss ? "He is not amused" : elite ? "Something big is coming" : wave === 1 ? "Stay alive!" : "", boss || elite ? "bad" : "");
            play(boss ? "boss" : "start");
            setMood(boss || elite ? "boss" : "fight");
        } else {
            setMood("menu");
            if (was !== WAVE) return;
            const won = phase === OVER && Director.won;
            announce(phase === SHOP ? "Wave cleared!" : won ? "Victory!" : "Mashed.", "", phase === SHOP || won ? "good" : "bad");
            play(phase === SHOP ? "cleared" : won ? "won" : "lost");
            quietUntil = performance.now() + (phase === SHOP ? 1100 : 1700);
        }
    }

    return () => {
        const me = find();
        const heroes = [...sim.entities(Hero)].sort((a, b) => a.seat - b.seat);
        const fighting = Director.phase === WAVE;
        if (Session.room && Session.room !== lastRoom) title = false;
        if (Session.room) { lastRoom = Session.room; note = ""; if (sim.status.state === "connected") title = false; }
        moments();
        document.body.classList.toggle("fighting", fighting);
        document.body.classList.toggle("weak", !!me && fighting && me.standing && me.hp <= me.maxHp * 0.3);

        const left = Math.ceil(Director.ticksLeft / TICK_RATE), big = fighting ? sim.entities(Enemy).find((e) => e.kind >= E_ELITE) : undefined;
        if (fighting && left !== second && left <= 5 && left > 0) play("tick");
        second = left;
        write(top, !fighting ? "" : `<small>Wave ${Director.wave}</small><b class="${left <= 5 ? "last" : ""}">${left}</b>`
            + (big ? `<div class="boss"><span>${big.kind === E_BOSS ? "The Beet King" : "Pumpkin Brute"}</span><div class="bar"><i style="width:${100 * Math.max(0, big.hp) / big.maxHp}%"></i></div></div>` : ""));
        write(mine, !me || !fighting ? "" : `<div class="bar hp"><i style="width:${100 * me.hp / me.maxHp}%"></i><span>${me.hp} / ${me.maxHp}</span></div>
            <div class="bar xp"><i style="width:${100 * me.xp / me.xpNeeded}%"></i><span>LV ${me.level}</span></div>
            <div class="wealth">${GEM}<b>${me.gems}</b>${Director.bag ? `<small>+${Director.bag}</small>` : ""}${"<em></em>".repeat(Math.min(6, me.levelUps))}${'<i class="gem pic-crate"></i>'.repeat(Math.min(4, me.crates))}</div>
            ${me.standing ? "" : '<div class="down">You\'re down! Back after this wave.</div>'}`);
        write(team, !fighting ? "" : heroes.filter((h) => !h.isOwner).map((h) => `<div class="mate" style="--seat:${color(h.seat)}"><i class="pic pic-hero${h.character}s${h.seat % 4}"></i><div class="bar hp"><i style="width:${h.standing ? 100 * h.hp / h.maxHp : 0}%"></i><span>${h.away ? "away" : h.standing ? h.hp : "down"}</span></div></div>`).join(""));
        write(tools, (fighting ? button("pause", icon("pause-button"), { look: "quiet", title: "Pause (Esc or P)" }) : "") + button("music", icon("musical-notes"), { look: isOn("music") ? "quiet" : "quiet mute", title: "Music" })
            + button("sound", icon(isOn("sound") ? "speaker" : "speaker-off"), { look: isOn("sound") ? "quiet" : "quiet mute", title: "Sound" }));

        const now = performance.now() < quietUntil ? "" : Director.phase === SHOP ? "shop" : Director.phase === LOBBY ? (title ? "title" : "choose") : Director.phase === OVER ? (title ? "title" : choosing ? "choose" : "over") : Director.paused ? "pause" : "";
        const html = !me || !now ? "" : now === "title" ? titleScreen() : now === "choose" ? chooseScreen(me, heroes) : now === "shop" ? shopScreen(me, heroes) : now === "over" ? overScreen(me, heroes) : pauseScreen(me);
        panel.className = html ? `open ${now}${now === screen ? "" : " fresh"}` : "";
        const typed = panel.querySelector<HTMLInputElement>("#code"), value = typed?.value, focused = !!typed && document.activeElement === typed, scroll = panel.scrollTop;
        if (write(panel, html)) {
            panel.scrollTop = now === screen ? scroll : 0;
            const code = panel.querySelector<HTMLInputElement>("#code");
            if (code && value) { code.value = value; if (focused) code.focus(); }
        }
        document.body.classList.toggle("inviting", now === "choose");
        screen = now;
        const line = panel.querySelector("#note");
        if (line && line.textContent !== note) line.textContent = note;
    };
}
