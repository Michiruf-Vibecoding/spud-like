// All sound is made here, with no files: short effects, and a small tune that changes with what's going on.
let audio: AudioContext | null = null, effects: GainNode, music: GainNode, hiss: AudioBuffer;
const lastPlayed = new Map<string, number>();
const on = { sound: localStorage.getItem("sound") !== "0", music: localStorage.getItem("music") !== "0" };

/** A browser allows sound only after the player did something. */
for (const event of ["pointerdown", "keydown"]) addEventListener(event, () => {
    if (!audio) {
        audio = new AudioContext();
        const squash = audio.createDynamicsCompressor();
        squash.connect(audio.destination);
        effects = audio.createGain();
        music = audio.createGain();
        effects.connect(squash);
        music.connect(squash);
        hiss = audio.createBuffer(1, audio.sampleRate * 0.5, audio.sampleRate);
        const data = hiss.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        levels();
        setInterval(compose, 60);
    }
    void audio.resume();
});
function levels(): void {
    if (!audio) return;
    effects.gain.value = on.sound ? 0.9 : 0;
    music.gain.value = on.music ? 0.34 : 0;
}
export const isOn = (what: "sound" | "music") => on[what];
export function toggle(what: "sound" | "music"): void {
    on[what] = !on[what];
    localStorage.setItem(what, on[what] ? "1" : "0");
    levels();
}

function note(out: AudioNode, at: number, from: number, to: number, seconds: number, volume: number, type: OscillatorType): void {
    const tone = audio!.createOscillator(), gain = audio!.createGain();
    tone.type = type;
    tone.frequency.setValueAtTime(from, at);
    tone.frequency.exponentialRampToValueAtTime(to, at + seconds);
    gain.gain.setValueAtTime(volume, at);
    gain.gain.exponentialRampToValueAtTime(0.0008, at + seconds);
    tone.connect(gain).connect(out);
    tone.start(at);
    tone.stop(at + seconds);
}
function noise(out: AudioNode, at: number, pitch: number, seconds: number, volume: number, type: BiquadFilterType = "lowpass"): void {
    const source = audio!.createBufferSource(), filter = audio!.createBiquadFilter(), gain = audio!.createGain();
    source.buffer = hiss;
    filter.type = type;
    filter.frequency.setValueAtTime(pitch, at);
    if (type === "lowpass") filter.frequency.exponentialRampToValueAtTime(Math.max(60, pitch / 6), at + seconds);
    gain.gain.setValueAtTime(volume, at);
    gain.gain.exponentialRampToValueAtTime(0.0008, at + seconds);
    source.connect(filter).connect(gain).connect(out);
    source.start(at, Math.random() * 0.2, seconds);
}

const vary = (n: number) => n * (0.92 + Math.random() * 0.16);
const sounds = {
    shoot: (t: number) => { note(effects, t, vary(620), 170, 0.08, 0.05, "square"); noise(effects, t, 3200, 0.06, 0.07); },
    swing: (t: number) => noise(effects, t, vary(1500), 0.14, 0.16, "bandpass"),
    hit: (t: number) => { note(effects, t, vary(260), 110, 0.06, 0.08, "triangle"); noise(effects, t, 1800, 0.05, 0.06); },
    crit: (t: number) => { note(effects, t, vary(880), 300, 0.12, 0.08, "square"); noise(effects, t, 4200, 0.09, 0.12); },
    splat: (t: number) => { note(effects, t, vary(210), 48, 0.16, 0.2, "sine"); noise(effects, t, vary(1100), 0.15, 0.17); },
    boom: (t: number) => { note(effects, t, 130, 32, 0.45, 0.42, "sine"); noise(effects, t, 1400, 0.42, 0.34); },
    hurt: (t: number) => { note(effects, t, 210, 58, 0.26, 0.26, "sawtooth"); noise(effects, t, 900, 0.18, 0.25); },
    gem: (t: number) => { const f = vary(1100); note(effects, t, f, f, 0.05, 0.06, "sine"); note(effects, t + 0.045, f * 1.5, f * 1.5, 0.1, 0.06, "sine"); },
    fruit: (t: number) => [523, 659, 784].forEach((f, i) => note(effects, t + i * 0.06, f, f, 0.12, 0.09, "triangle")),
    crate: (t: number) => [392, 523, 659, 1047].forEach((f, i) => note(effects, t + i * 0.08, f, f, 0.2, 0.11, "square")),
    level: (t: number) => [523, 659, 784, 1047].forEach((f, i) => note(effects, t + i * 0.055, f, f * 1.01, 0.25, 0.09, "triangle")),
    click: (t: number) => note(effects, t, 480, 720, 0.05, 0.1, "triangle"),
    buy: (t: number) => { note(effects, t, 988, 988, 0.07, 0.09, "square"); note(effects, t + 0.07, 1319, 1319, 0.22, 0.09, "square"); },
    tick: (t: number) => note(effects, t, 900, 900, 0.05, 0.08, "square"),
    start: (t: number) => { [196, 262, 330].forEach((f) => note(effects, t, f, f, 0.5, 0.08, "sawtooth")); noise(effects, t, 700, 0.4, 0.22); },
    cleared: (t: number) => [392, 494, 587, 784, 988].forEach((f, i) => note(effects, t + i * 0.09, f, f, 0.32, 0.1, "triangle")),
    boss: (t: number) => [98, 104, 98, 82].forEach((f, i) => note(effects, t + i * 0.24, f, f * 0.94, 0.45, 0.28, "sawtooth")),
    won: (t: number) => [523, 523, 523, 659, 784, 1047].forEach((f, i) => note(effects, t + i * 0.13, f, f, 0.4, 0.12, "square")),
    lost: (t: number) => [392, 349, 311, 196].forEach((f, i) => note(effects, t + i * 0.24, f, f * 0.97, 0.5, 0.13, "sawtooth")),
};
export type SoundName = keyof typeof sounds;
export function play(name: SoundName): void {
    if (!audio || audio.state !== "running" || !on.sound) return;
    const now = audio.currentTime;
    if (now - (lastPlayed.get(name) ?? -1) < 0.05) return;      // ten hits at once are one sound
    lastPlayed.set(name, now);
    sounds[name](now);
}

// --- Music: sixteenth notes, written a little ahead of time ---

export type Mood = "menu" | "fight" | "boss";
let mood: Mood = "menu", step = 0, next = 0;
export function setMood(to: Mood): void { mood = to; }
const hz = (n: number) => 440 * 2 ** ((n - 69) / 12);
const roots = { menu: [45, 41, 48, 43], fight: [45, 45, 41, 43], boss: [40, 40, 41, 38] };
const minor = [0, 7, 12, 15, 12, 7, 19, 15];
const melody = [76, 0, 0, 74, 0, 72, 0, 0, 69, 0, 72, 0, 74, 0, 0, 0, 72, 0, 0, 69, 0, 67, 0, 0, 69, 0, 0, 0, 0, 0, 0, 0];

function compose(): void {
    if (!audio || audio.state !== "running") return;
    if (next < audio.currentTime) next = audio.currentTime + 0.05;
    while (next < audio.currentTime + 0.2) {
        const long = 60 / { menu: 92, fight: 132, boss: 150 }[mood] / 4, at = step % 16, root = roots[mood][Math.floor(step / 16) % 4]!, t = next;
        if (on.music) {
            if (mood === "menu") {
                if (at % 8 === 0) note(music, t, hz(root), hz(root), long * 7, 0.3, "triangle");
                if (at % 2 === 0) { const f = hz(root + 24 + minor[(at / 2) % 8]!); note(music, t, f, f, long * 3, 0.07, "triangle"); }
                if (at === 4 || at === 12) noise(music, t, 5000, 0.05, 0.08, "highpass");
            } else {
                if (at % 4 === 0) note(music, t, 130, 40, 0.16, 0.65, "sine");
                if (at % 8 === 4) noise(music, t, 2600, 0.13, 0.32);
                if (at % 2 === 0) noise(music, t, 7000, 0.03, 0.12, "highpass");
                if (at % 4 !== 0 || at === 0) note(music, t, hz(root - 12 + (at % 8 === 6 ? 12 : 0)), hz(root - 12), long * 1.6, 0.22, "sawtooth");
                const n = melody[step % 32]!;
                if (n && mood === "fight" && Math.floor(step / 32) % 4 !== 3) note(music, t, hz(n), hz(n), long * 3, 0.08, "square");
                if (mood === "boss" && at % 2 === 0) { const f = hz(root + 24 + [0, 1, 0, 6, 0, 1, 7, 6][at / 2]!); note(music, t, f, f, long * 1.5, 0.08, "square"); }
            }
        }
        step++;
        next += long;
    }
}
