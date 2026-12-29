// A short UI click, made in code with the browser's Web Audio API: no sound
// file is downloaded. CLICK recreates mouseclick1.ogg (a mouse button's tiny,
// high snap) from Kenney's "UI Audio" pack (CC0, free to use without credit),
// played quietly so it stays subtle.
//
// How a click is built (the same way a real click works):
// - A short burst of noise "strikes" a few resonances. Each one is a bandpass
//   filter that rings at its own pitch after the burst ends, like a small
//   object being tapped. `rings` lists them: the pitch in Hz, how long it
//   rings (q: higher = narrower pitch and a longer, more metallic ring) and
//   how loud it is.
// - A separate, very short burst of noise (`tick`) adds the attack on top.
// - The noise comes from a fixed seed (SEED), so every click sounds the same,
//   like a recording. Fresh random noise each time made the loudness wander
//   noticeably from click to click.
//
// Browsers only allow sound after the visitor has interacted with the page,
// so call playClick() from a click or key handler.

// Overall loudness, 0 to 1.
const VOLUME = 1;

const SEED = 15;

type Band = { frequency: number; q: number; gain: number };

type ClickRecipe = {
    tick: Band & { seconds: number };
    burstSeconds: number;
    rings: Band[];
    // Lifts the raw mix to the intended loudness (measured once per recipe).
    level: number;
    // Holds full level until fadeStart, then fades to silence by fadeEnd
    // (seconds), so quiet ringing doesn't trail on.
    fadeStart: number;
    fadeEnd: number;
};

const CLICK: ClickRecipe = {
    tick: { frequency: 12000, q: 0.7, gain: 0.5, seconds: 0.0008 },
    burstSeconds: 0.003,
    rings: [
        { frequency: 5600, q: 6, gain: 1.0 },
        { frequency: 6700, q: 6, gain: 1.5 },
        { frequency: 8300, q: 6, gain: 1.0 },
        { frequency: 12000, q: 3, gain: 1.0 },
    ],
    level: 0.147,
    fadeStart: 0.008,
    fadeEnd: 0.016,
};

// One AudioContext (the browser's sound engine), created on the first click
// and reused. Noise bursts are made once per length and kept.
let context: AudioContext | null = null;
const bursts = new Map<number, AudioBuffer>();

// mulberry32: a tiny seeded random number generator. Same seed → same
// "random" numbers every time, which is what keeps every click identical.
function seededRandom(seed: number) {
    let a = seed;
    return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), a | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// Noise that starts at full strength and dies away over `seconds`
// (exponentially, to 1/10,000 of its start).
function noiseBurst(ctx: AudioContext, seconds: number) {
    const cached = bursts.get(seconds);
    if (cached) return cached;
    const length = Math.ceil(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    const random = seededRandom(SEED);
    for (let i = 0; i < length; i++) {
        const fade = 1e-4 ** (i / length);
        data[i] = (random() * 2 - 1) * fade;
    }
    bursts.set(seconds, buffer);
    return buffer;
}

function setUp() {
    if (!context || context.state === "closed") {
        context = new AudioContext();
        bursts.clear();
    }
    // A context can start (or be put back) in "suspended"; resume wakes it.
    if (context.state === "suspended") void context.resume();
    return context;
}

// Plays `buffer` through a bandpass filter into `output`.
function ring(
    ctx: AudioContext,
    buffer: AudioBuffer,
    output: AudioNode,
    { frequency, q, gain }: Band,
    now: number,
) {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const level = ctx.createGain();
    level.gain.value = gain;
    source.connect(filter).connect(level).connect(output);
    source.start(now);
}

export function playClick() {
    const recipe = CLICK;
    // Older browsers without Web Audio just stay silent.
    if (typeof window === "undefined" || !("AudioContext" in window)) return;

    const ctx = setUp();
    const now = ctx.currentTime;

    // Everything goes through one master gain, which sets the level and does
    // the final fade-out.
    const master = ctx.createGain();
    const level = VOLUME * recipe.level;
    master.gain.setValueAtTime(level, now);
    master.gain.setValueAtTime(level, now + recipe.fadeStart);
    master.gain.linearRampToValueAtTime(0, now + recipe.fadeEnd);
    master.connect(ctx.destination);

    ring(ctx, noiseBurst(ctx, recipe.tick.seconds), master, recipe.tick, now);
    const burst = noiseBurst(ctx, recipe.burstSeconds);
    for (const r of recipe.rings) ring(ctx, burst, master, r, now);
}
