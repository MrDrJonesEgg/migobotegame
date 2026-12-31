/* Penlight Knights: nightmare versions of the bosses, and what Suisei does at the bigger shows. */

/* ---------- how they look: the usual picture, almost black, with two red eyes ---------- */
const dimBuf = document.createElement('canvas'); let NITE = 0;
/* a dark copy of a picture is made the first time it is needed */
function dimOf(k, amount) { const q = PICS[k]; if (!q?.im) return null; const n = 'dim' + amount; if (q[n]) return q[n]; const c = document.createElement('canvas'), w = q.w * q.n; c.width = w; c.height = q.h; const x = c.getContext('2d'); x.drawImage(q.im, q.ox, q.oy, w, q.h, 0, 0, w, q.h); x.globalCompositeOperation = 'source-atop'; x.fillStyle = `rgba(14,3,16,${amount})`; x.fillRect(0, 0, w, q.h); return q[n] = c }
const picLight = pic; /* these ones turn into a different picture for the nightmare */
const NITE_PIC = { polka: ['polkajig', 1.12] };
pic = function (k, H, foot, o = {}) {
  if (NITE > .6 && NITE_PIC[k]) { H *= NITE_PIC[k][1]; k = NITE_PIC[k][0] }
  if (!NITE) return picLight(k, H, foot, o); const q = PICS[k], d = q && dimOf(k, NITE); if (!d) return picLight(k, H, foot, o);
  const i = ((o.still ?? Math.floor((o.t || 0) / (o.pace || q.s))) % q.n + q.n) % q.n, W = H * q.w / q.h, X = (o.x || 0) - W / 2, Y = foot - H; g.imageSmoothingQuality = 'high'; g.drawImage(d, i * q.w, 0, q.w, q.h, X, Y, W, H); if (o.hot) { const a = g.globalAlpha; g.globalAlpha = a * .5; if (q.hot) g.drawImage(q.hot, i * q.w, 0, q.w, q.h, X, Y, W, H); g.globalAlpha = a }
  const E = NITE > .6 && EYES[k]; if (E) { const e = E[i % E.length], r = e[4] * W, a = g.globalAlpha, beat = .8 + Math.sin(T * 5) * .2; for (const [x, y] of [[e[0], e[1]], [e[2], e[3]]]) { const cx = X + x * W, cy = Y + y * H; g.globalAlpha = a * .3 * beat; ell(cx, cy, r * 2.7, r * 2.4, '#ff1030'); g.globalAlpha = a * .55; ell(cx, cy, r * 1.7, r * 1.4, '#ff1030'); g.globalAlpha = a; ell(cx, cy, r * 1.15, r * .92, '#ff2440'); ell(cx, cy, r * .5, r * .5, '#ffe3e6') } }
};
const inNight = (n, f) => (...a) => { const was = NITE; NITE = n; f(...a); NITE = was };
const nightIcon = l => { const k = LEVELS[l].boss; g.save(); g.beginPath(); g.arc(0, 0, 14, 0, TAU); g.fillStyle = '#1a0612'; g.fill(); g.clip(); inNight(.7, () => pic(k, 31, 17))(); g.restore(); g.strokeStyle = '#ff1f3f'; g.lineWidth = 2.6; g.beginPath(); g.arc(0, 0, 14, 0, TAU); g.stroke() };

/* ---------- who they are ---------- */
const NIGHT_OF = LEVELS.map((l, i) => canNight(i) ? l.boss : null).filter(Boolean);
EYES.vesper = [[.583, .517, .783, .522, .042]];
/* Watame's hive can be reached from the Nightmare Glasshouse. She isn't in NIGHT_OF, because that list is about levels */
for (const k of [...NIGHT_OF, 'vesper']) {
  const o = FOES[k], x = 'x' + k; FOES[x] = { ...o, n: 'Nightmare ' + o.n, of: k, secret: 1, night: 1, xp: o.xp * 2, pearl: o.pearl * 2, hard: (o.hard || 1) * 2.775, bite: (o.bite || 1) * 1.35, d: `This is what ${o.n.split(',')[0]} turns into when the nightmare gets hold of her. She’s much faster and far less friendly. The Nightmare Haze shoots at you too, and it protects her for a few seconds every time she gets angrier.` };
  const base = SPRITE[k]; SPRITE[x] = f => { const a = g.globalAlpha; for (let i = 0; i < 3; i++) { g.globalAlpha = a * (.2 - i * .05); ell(Math.sin(f.ph * 1.7 + i * 2) * 8, o.r * .2 + i * 4, o.r * (1.25 + i * .22), o.r * (1.15 + i * .2), '#5c0a22') } g.globalAlpha = a; inNight(.7, base)({ ...f, mad: false }) }
}
/* Suisei's second form: the same chainsaw with every colour running over it */
FOES.scald2 = { ...FOES.scald, n: 'Hoshimachi Suisei, at Full Power', of: 'scald', secret: 1, xp: 0, hard: FOES.scald.hard * .8, bite: (FOES.scald.bite || 1) * 1.08, d: 'She was only warming up. This is what a real concert looks like.' };
const HUE = ['#ff3b5c', '#ff9d3c', '#ffe23c', '#4dff8a', '#3cc8ff', '#8f6bff', '#ff5ce0'];
SPRITE.scald2 = f => {
  const q = PICS.scald; if (!q?.im) return SPRITE.scald(f); const i = Math.floor(f.ph / q.s) % q.n; dimBuf.width = q.w; dimBuf.height = q.h; const x = dimBuf.getContext('2d'); x.drawImage(q.im, q.ox + i * q.w, q.oy, q.w, q.h, 0, 0, q.w, q.h); x.globalCompositeOperation = 'source-atop'; const L = x.createLinearGradient(0, 0, q.w, q.h), s = T * .55 % 1; for (let n = 0; n <= 7; n++) L.addColorStop(n / 7, HUE[(n + Math.floor(s * 7)) % 7]); x.globalAlpha = .46; x.fillStyle = L; x.fillRect(0, 0, q.w, q.h); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  const H = 184, W = H * q.w / q.h, foot = 52, a = g.globalAlpha; for (let n = 0; n < 7; n++) { g.globalAlpha = a * .22; const b = T * 2 + n * TAU / 7; ell(Math.cos(b) * 62, foot - H * .45 + Math.sin(b) * 50, 24, 24, HUE[n]) } g.globalAlpha = a; g.save(); if (f.st === 'act') spinAt(Math.sin(f.ph * 10) * .08, foot); const k = 1 + Math.sin(f.ph * 4) * .03; squash(1 / k, k, foot); g.drawImage(dimBuf, -W / 2, foot - H, W, H); g.restore()
};

/* ---------- what they do ----------
   Each one keeps the feel of the ordinary fight and adds things that only happen here. */
Object.assign(SCORES, {
  /* Watame: the whole hive is awake. This is meant to be about as hard as Suisei's second form */
  xvesper: { rest: .45, poke: .55, near: 210, phases: [
    [1, [['spiral', { m: 6, k: 48, turn: .14 }], ['snake', { n: 4, k: 16 }], ['charge', { k: 5, dur: .36, v: 1000, w: .28, end: 10 }], ['orbit', { n: 14, rings: 2, hold: 2.2, aim: 1 }], ['jets', { n: 3, k: 5, c: '#ffd257' }], ['homing', { n: 7, k: 3 }]], '', .9, ['ring', { n: 6, v: 120 }, 1.7]],
    [.75, [['flower', { n: 18, k: 7, g: .34, c: 1.1 }], ['curtain', { k: 6, v: 255, g: .8 }], ['mines', { n: 12 }], ['hands', { m: 3, turn: .58, dur: 4.6, c: '#ffd257', with: 1 }], ['pulse', { k: 4, gaps: 3, g: .8, v: 178 }], ['call', { kinds: ['bean', 'gust'], n: 4 }]], 'The whole hive is waking up!', .8, ['rain', { n: 1, v: 205 }, .4]],
    [.5, [['charge', { k: 7, dur: .34, v: 1040, w: .22, end: 12, trail: 1 }], ['cage', { k: 4, g: 1.2, v: 108 }], ['spiral', { m: 8, k: 60, turn: .11, v: 172 }], ['snake', { n: 5, k: 18 }], ['toll', { k: 7, g: .44, v: 230, n: 30 }], ['orbit', { n: 16, rings: 3, hold: 2.2, aim: 1 }]], 'Her crown is glowing red!', .7, ['walls', { n: 1, v: 205 }, .42]],
    [.25, [['hands', { m: 4, turn: .5, dur: 5, c: '#ffd257', with: 1 }], ['flower', { n: 22, k: 8, g: .31, c: 1.1 }], ['curtain', { k: 7, v: 268, g: .74 }], ['charge', { k: 8, dur: .32, v: 1070, w: .19, end: 12, trail: 1 }], ['homing', { n: 9, k: 4 }], ['jets', { n: 4, k: 6, g: .6, c: '#ffd257' }]], 'Every bee in the hive is coming for you!', .6, ['rain', { n: 1, v: 225 }, .26]]] },
  /* Haachama: shockwaves with gaps, clones that flex with her, and poisoned cooking all over the floor */
  xduke: { rest: .62, near: 110, poke: .8, phases: [
    [1, [['hop', { k: 4, r: 108, n: 12, w: .3 }], ['pulse', { k: 3, gaps: 3 }], ['clones', { n: 2, t: 6, m: 3, every: 1.3 }], ['charge', { k: 3, v: 820, w: .34, end: 8 }], ['pools', { n: 5, k: 3, z: { pep: 1, hold: 1.2 } }]]],
    [.66, [['hop', { k: 5, r: 112, n: 14, w: .25 }], ['pulse', { k: 4, gaps: 3, g: .8 }], ['clones', { n: 3, t: 7, m: 4, every: 1.2 }], ['meteor', { k: 3 }], ['charge', { k: 5, v: 900, w: .27, end: 10 }], ['call', { kinds: ['ant'], n: 6 }]], 'She doesn’t get tired in here.', .8],
    [.33, [['meteor', { k: 4, g: .85, n: 3 }], ['pulse', { k: 5, gaps: 2, g: .75, v: 175 }], ['clones', { n: 4, t: 8, m: 3, every: 1.1 }], ['hop', { k: 7, r: 112, n: 14, w: .2 }], ['spiral', { m: 4, k: 44 }]], 'The floor is cracking under her feet!', .66, ['ring', { n: 5, v: 115 }, 1.6]]] },
  /* Kaela: molten hammers, a grid of hot metal, and trails of sparks */
  xjuicer: { rest: .6, near: 150, poke: .8, phases: [
    [1, [['meteor', { k: 3, n: 2 }], ['grid', { k: 4 }], ['comet', { n: 3, k: 2 }], ['whip', { k: 44, two: 1 }], ['hop', { k: 4, r: 96, n: 10, w: .28 }]]],
    [.66, [['grid', { k: 5, g: .85 }], ['comet', { n: 4, k: 3, g: .7 }], ['lob', { n: 5, k: 3, p: 14 }], ['meteor', { k: 4, n: 3, g: .95 }], ['orbit', { n: 14, hold: 2.4 }], ['call', { kinds: ['lemon', 'ant'], n: 4 }]], 'She’s been grinding for six hundred hours.', .78],
    [.33, [['grid', { k: 7, g: .72, warn: .85 }], ['comet', { n: 5, k: 3, g: .65 }], ['whip', { k: 66, two: 1, v: 290 }], ['meteor', { k: 5, n: 3, g: .8 }], ['spiral', { m: 5, k: 48 }]], 'The anvil is white hot!', .64, ['rain', { n: 1, v: 200 }, .4]]] },
  /* Bae: the dice decide, and she keeps throwing them */
  xjar: { rest: .55, near: 200, poke: .8, phases: [
    [1, [['dice', {}], ['dice', {}], ['pools', { n: 6, k: 3, z: { jam: 1, hold: .35 } }], ['juggle', { n: 4, k: 2 }], ['flower', { n: 14, k: 5 }], ['cage', { k: 2 }]]],
    [.66, [['dice', {}], ['dice', {}], ['steps', { t: 6 }], ['clones', { n: 3, t: 7, shot: 'ring', m: 5, every: 1.7 }], ['spiral', { m: 4, k: 46 }], ['call', { kinds: ['berry'], n: 6 }]], 'Every side of the die is a six now.', .75],
    [.33, [['dice', {}], ['dice', {}], ['juggle', { n: 6, k: 3, g: .5, b: 4 }], ['cage', { k: 3, g: 1.2, v: 104 }], ['flower', { n: 20, k: 8, g: .32 }], ['steps', { t: 7, g0: .14 }]], 'It’s all just chaos from here!', .6, ['dice', {}, 5.5]]] },
  /* Lamy: a blizzard that hangs in the air, and floors that freeze */
  xicebox: { rest: .58, near: 170, poke: .75, phases: [
    [1, [['freeze', { n: 30 }], ['stars', { n: 14, k: 3, g: .8 }], ['falls', { k: 4, v: 215 }], ['charge', { k: 4, v: 860, w: .32, end: 10 }], ['pulse', { k: 3 }]]],
    [.66, [['freeze', { n: 40 }], ['limelight', { t: 7 }], ['stars', { n: 16, k: 4, g: .7 }], ['orbit', { n: 16, rings: 2, hold: 2.4 }], ['cage', { k: 3, g: 1.35 }], ['call', { kinds: ['cube', 'tin'], n: 4 }]], 'You can see your own breath.', .78],
    [.33, [['freeze', { n: 36, k: 2, g: 2.2 }], ['limelight', { t: 8, r1: 92, v: 120 }], ['jets', { n: 4, k: 6, g: .6, c: '#c9f2ff' }], ['spiral', { m: 6, k: 50, v: 175 }], ['falls', { k: 6, v: 235, g: .85 }]], 'Nothing here is ever going to thaw.', .64, ['rain', { n: 2, v: 175 }, .26]]] },
  /* Moona: tides that pull you in, moonbeams that sweep the pond */
  xswan: { rest: .5, near: 140, poke: .6, phases: [
    [1, [['charge', { k: 5, v: 900, w: .28, trail: 1, end: 10 }], ['vortex', { k: 6 }], ['sweep', { k: 3 }], ['waves', { n: 5, k: 13 }], ['homing', { n: 6, k: 2 }]]],
    [.68, [['sweep', { k: 4, g: 1.35, v: 290 }], ['vortex', { k: 8, n: 18, g: .45 }], ['orbit', { n: 16, rings: 2, hold: 2.2, aim: 1 }], ['charge', { k: 6, v: 960, w: .23, trail: 1, end: 12 }], ['toll', { k: 6, v: 215, n: 26 }], ['call', { kinds: ['bubble', 'skip'], n: 5 }]], 'There isn’t any moon tonight.', .74],
    [.34, [['pull', { k: 9, n: 14 }], ['sweep', { k: 5, g: 1.15, v: 320, gap: 82 }], ['waves', { n: 7, k: 17 }], ['curtain', { k: 7, v: 268, g: .74 }], ['charge', { k: 8, v: 1010, w: .19, trail: 1, end: 12 }], ['vortex', { k: 10, n: 18, g: .4 }]], 'The water is rising!', .58, ['ring', { n: 7, v: 130 }, 1.3]]] },
  /* Towa: the lights go out, and everywhere you've stood burns */
  xbrew: { rest: .45, near: 150, poke: .5, phases: [
    [1, [['blackout', { t: 6 }], ['hop', { k: 6, r: 90, n: 12, w: .22 }], ['steps', { t: 6 }], ['charge', { k: 7, dur: .33, v: 1020, w: .22, end: 8 }], ['juggle', { n: 5, k: 3, v: 260 }], ['twin', { m: 3, k: 38 }]]],
    [.68, [['blackout', { t: 7 }], ['steps', { t: 7, g0: .14 }], ['walls', { k: 34, n: 2, g: .12 }], ['clones', { n: 3, t: 7, m: 4, every: 1 }], ['charge', { k: 9, dur: .3, v: 1080, w: .18, end: 8 }], ['pulse', { k: 4, g: .75 }], ['call', { kinds: ['bean'], n: 6 }]], 'She hasn’t slept in a very long time.', .68],
    [.34, [['blackout', { t: 9 }], ['spiral', { m: 7, k: 56, v: 210 }], ['steps', { t: 9, g0: .13 }], ['walls', { k: 46, n: 3, g: .11 }], ['ring', { n: 28, k: 7, g: .3 }], ['charge', { k: 10, dur: .3, v: 1120, w: .16, end: 10 }]], 'You can only see her eyes now!', .52, ['homing', { n: 2, v: 150, k: 99 }, 2]]] },
  /* Fauna: roots everywhere, seeds that turn into more seeds */
  xcan: { rest: .5, near: 170, poke: .65, phases: [
    [1, [['mines', { n: 14, p: 8 }], ['whip', { k: 56, two: 1 }], ['comet', { n: 3, k: 3, g: .65 }], ['rows', { k: 9 }], ['lob', { n: 5, k: 3, p: 14 }], ['flower', { n: 16, k: 6 }]]],
    [.68, [['mines', { n: 18, p: 10 }], ['snake', { n: 4, k: 17 }], ['waves', { n: 6, k: 15 }], ['limelight', { t: 8 }], ['falls', { k: 5, v: 230, g: .9 }], ['call', { kinds: ['snap', 'drip'], n: 4 }]], 'The Glasshouse is growing teeth.', .74, ['rain', { n: 1, v: 200 }, .28]],
    [.34, [['snake', { n: 6, k: 19, turn: 1.05 }], ['mines', { n: 22, p: 10 }], ['hands', { m: 3, turn: .7, dur: 5, with: 1 }], ['cage', { k: 4, g: 1.1, v: 108 }], ['whip', { k: 74, two: 1, v: 300 }], ['comet', { n: 5, k: 3 }]], 'You aren’t allowed to leave the forest.', .6, ['rain', { n: 1, v: 220 }, .19]]] },
  /* Kronii: time stops over and over */
  xclock: { rest: .45, near: 200, poke: .6, phases: [
    [1, [['freeze', { n: 40 }], ['hands', { m: 4, turn: .62, dur: 4.6, with: 1 }], ['stars', { n: 16, k: 4, g: .7 }], ['grid', { k: 5, g: .85 }], ['cage', { k: 4, g: 1.2 }], ['blink', {}]]],
    [.7, [['freeze', { n: 40, k: 2, g: 2.2 }], ['hands', { m: 5, turn: .54, dur: 5, with: 1 }], ['clones', { n: 3, t: 8, shot: 'ring', m: 6, every: 1.5 }], ['toll', { k: 8, g: .4, v: 230, n: 28 }], ['grid', { k: 7, g: .72, warn: .85 }], ['call', { kinds: ['cog', 'jackbox'], n: 4 }]], 'You’ve been here for hours already.', .68, ['ring', { n: 7, v: 122 }, 1.4]],
    [.36, [['freeze', { n: 46, k: 3, g: 2 }], ['hands', { m: 6, turn: .46, dur: 5.6, with: 1 }], ['flower', { n: 24, k: 9, g: .28, c: 1.1 }], ['cage', { k: 5, g: .95, v: 116 }], ['grid', { k: 6, both: 1, g: 1.05, s: 230 }], ['vortex', { k: 9, n: 18, g: .42 }]], 'This is the last second you’ll ever get.', .54, ['ring', { n: 9, v: 128 }, 1]]] },
  /* Marine: cannon fire from every side, and the ship's lights sweeping the roof */
  xvane: { rest: .48, near: 230, poke: .55, phases: [
    [1, [['rockets', { n: 5, k: 4, g: .5 }], ['sweep', { k: 3, v: 290 }], ['charge', { k: 6, v: 960, w: .28, end: 10 }], ['windup', { v: 190 }], ['walls', { k: 30 }], ['stars', { n: 14, k: 3 }]]],
    [.68, [['rockets', { n: 6, k: 5, g: .45, p: 8 }], ['walls', { k: 42, n: 3, g: .12 }], ['sweep', { k: 5, v: 320, g: 1.2 }], ['comet', { n: 5, k: 3, g: .65 }], ['windup', { v: 230 }], ['orbit', { n: 18, rings: 2, hold: 2, aim: 1 }], ['call', { kinds: ['plane', 'gust'], n: 5 }]], 'The crew went down with the ship a long time ago.', .7],
    [.35, [['rain', { n: 3, k: 70, v: 290, vx: 90 }], ['meteor', { k: 6, n: 4, g: .7 }], ['walls', { k: 56, n: 3, g: .1 }], ['charge', { k: 9, v: 1080, w: .18, end: 12 }], ['curtain', { k: 8, v: 280, g: .68 }], ['sweep', { k: 6, v: 340, g: 1.05 }]], 'All cannons are firing at once!', .55, ['rockets', { n: 1, k: 9 }, 1.5]]] },
  /* Pekora: she has mined the whole site */
  xpeko: { rest: .6, near: 170, poke: .8, phases: [
    [1, [['mines', { n: 16 }], ['rockets', { n: 5, k: 4, g: .5 }], ['hop', { k: 5, r: 98, n: 12, w: .26 }], ['juggle', { n: 5, k: 2 }], ['steps', { t: 5 }]]],
    [.66, [['mines', { n: 20, p: 10 }], ['meteor', { k: 4, n: 3 }], ['rockets', { n: 6, k: 5, g: .45 }], ['clones', { n: 3, t: 6, m: 5 }], ['pulse', { k: 3 }], ['call', { kinds: ['carrot'], n: 5 }]], 'She isn’t laughing any more.', .78],
    [.33, [['steps', { t: 8, g0: .14 }], ['mines', { n: 24, p: 10 }], ['meteor', { k: 6, n: 4, g: .8 }], ['hop', { k: 8, r: 100, n: 14, w: .18 }], ['spiral', { m: 5, k: 50 }]], 'She’s going to blow up the whole site!', .62, ['rockets', { n: 1, k: 9 }, 1.3]]] },
  /* Polka: a circus that nobody can leave */
  xpolka: { rest: .55, near: 190, poke: .75, phases: [
    [1, [['juggle', { n: 6, k: 3, b: 4 }], ['limelight', { t: 7 }], ['pulse', { k: 4, gaps: 3, g: .8 }], ['orbit', { n: 16, rings: 2, hold: 2.4 }], ['clones', { n: 2, t: 6, shot: 'ring', m: 5 }]]],
    [.66, [['juggle', { n: 7, k: 3, g: .5, b: 5 }], ['limelight', { t: 8, r1: 95, v: 125 }], ['waves', { n: 6, k: 14 }], ['pulse', { k: 5, gaps: 2, g: .75 }], ['vortex', { k: 7 }], ['call', { kinds: ['clown', 'hatter'], n: 4 }]], 'The audience stopped clapping hours ago.', .75],
    [.33, [['juggle', { n: 9, k: 3, g: .5, b: 5 }], ['pulse', { k: 7, gaps: 2, g: .65, v: 180 }], ['limelight', { t: 9, r1: 88, v: 135 }], ['spiral', { m: 7, k: 56, turn: .12 }], ['orbit', { n: 18, rings: 3, hold: 2, aim: 1 }]], 'The show must go on forever!', .6, ['juggle', { n: 1, k: 99 }, 1.6]]] },
  /* Botan: you're being hunted in the dark */
  xbotan: { rest: .5, near: 280, poke: .7, phases: [
    [1, [['blackout', { t: 7 }], ['snipe', { k: 5, w: .32, lead: 1 }], ['walls', { k: 30 }], ['mines', { n: 14 }], ['jets', { n: 4, k: 4, g: .65 }], ['charge', { k: 4, v: 920, w: .28, end: 8 }]]],
    [.67, [['snipe', { k: 7, w: .26, n: 7, lead: 1 }], ['blackout', { t: 8 }], ['rockets', { n: 6, k: 5, g: .45 }], ['grid', { k: 5, g: .8 }], ['clones', { n: 3, t: 7, m: 3, v: 340, every: .9 }], ['call', { kinds: ['ssrb', 'loaf'], n: 4 }]], 'You can hear her, but you can’t tell where she is.', .72],
    [.34, [['blackout', { t: 9 }], ['snipe', { k: 9, w: .21, n: 7, lead: 1 }], ['walls', { k: 56, n: 3, g: .1 }], ['meteor', { k: 5, n: 4, g: .75 }], ['spiral', { m: 6, k: 52, v: 205 }], ['grid', { k: 8, g: .65, warn: .8 }]], 'The hunt is almost over.', .56, ['walls', { n: 1, k: 99 }, .55]]] },
  /* Shiori: she's writing your ending */
  xshiori: { rest: .48, near: 200, poke: .65, phases: [
    [1, [['staff', { k: 36, lines: 7, v: 270 }], ['blackout', { t: 6 }], ['stars', { n: 15, k: 4, g: .7 }], ['snake', { n: 4, k: 16 }], ['cage', { k: 3, g: 1.3 }], ['clones', { n: 2, t: 6, shot: 'ring', m: 6 }]]],
    [.68, [['staff', { k: 46, lines: 8, v: 285, flip: 1 }], ['freeze', { n: 38 }], ['snake', { n: 5, k: 18 }], ['orbit', { n: 18, rings: 2, hold: 2.2, aim: 1, step: .05 }], ['limelight', { t: 8 }], ['call', { kinds: ['tome', 'spook'], n: 4 }]], 'Your name is already in the book.', .72, ['stars', { n: 4, r: 240 }, 1.8]],
    [.35, [['staff', { k: 60, lines: 8, v: 300, flip: 1, g: .15 }], ['blackout', { t: 9 }], ['freeze', { n: 44, k: 2, g: 2.1 }], ['cage', { k: 5, g: 1, v: 112 }], ['snake', { n: 7, k: 20 }], ['flower', { n: 23, k: 9, g: .3 }]], 'There’s only one page left.', .56, ['stars', { n: 5, r: 250 }, 1.35]]] },
  /* Ayame: two swords, a hundred ghost fires */
  xayame: { rest: .4, near: 105, poke: .6, dodge: 1, phases: [
    [1, [['slashes', { wave: 1, w: .2 }], ['orbit', { n: 16, rings: 2, hold: 2, aim: 1, step: .05 }], ['charge', { k: 6, v: 1040, w: .25, end: 8, trail: 1 }], ['clones', { n: 3, t: 6, m: 3, v: 270 }], ['toll', { k: 6, g: .45, v: 220 }], ['hands', { m: 4, turn: .6, dur: 4.4 }]]],
    [.68, [['slashes', { wave: 1, w: .15 }], ['slashes', { wave: 1, w: .15 }], ['orbit', { n: 20, rings: 3, hold: 2, aim: 1, step: .05 }], ['steps', { t: 7, g0: .14 }], ['sweep', { k: 5, v: 340, g: 1.1 }], ['waves', { n: 7, k: 17 }], ['call', { kinds: ['neko', 'frog'], n: 5 }]], 'The lanterns have all turned red.', .68, ['ring', { n: 7, v: 130 }, 1.4]],
    [.36, [['slashes', { wave: 1, w: .11 }], ['charge', { k: 10, v: 1140, w: .16, end: 12, trail: 1 }], ['orbit', { n: 22, rings: 3, hold: 1.7, aim: 1, step: .04 }], ['toll', { k: 10, g: .34, v: 250, n: 32 }], ['spiral', { m: 8, k: 64, v: 190, turn: .12 }], ['blackout', { t: 8 }]], 'She isn’t playing any more!', .52, ['rain', { n: 1, v: 235 }, .18]]] },
  /* Suisei at full power */
  scald2: { rest: .5, near: 170, poke: .6, phases: [
    [1, [['tetris', { k: 4 }], ['comet', { n: 5, k: 3, g: .65 }], ['charge', { k: 5, v: 980, w: .28, end: 14, trail: 1 }], ['limelight', { t: 7 }], ['pulse', { k: 4, g: .8 }], ['hands', { m: 4, turn: .56, dur: 5, c: '#eaf8ff', with: 1 }]]],
    [.72, [['tetris', { k: 5, g: 1.05, v: 235 }], ['freeze', { n: 40 }], ['waves', { n: 7, k: 17 }], ['orbit', { n: 20, rings: 2, hold: 2.1, aim: 1, step: .05 }], ['comet', { n: 6, k: 3 }], ['sweep', { k: 4, v: 320, g: 1.2 }], ['call', { kinds: ['halo', 'ssrb'], n: 4 }]], 'The whole arena is singing along with her!', .74, ['rain', { n: 1, v: 205 }, .34]],
    [.45, [['tetris', { k: 7, g: .92, v: 250 }], ['cage', { k: 4, g: 1.1, v: 112 }], ['limelight', { t: 9, r1: 92, v: 130 }], ['flower', { n: 24, k: 9, g: .3, c: 1.1 }], ['clones', { n: 4, t: 8, shot: 'ring', m: 7, every: 1.3 }], ['grid', { k: 7, g: .72 }]], 'She’s hitting every single note!', .64, ['ring', { n: 8, v: 130 }, 1.3]],
    [.2, [['tetris', { k: 9, g: .82, v: 265 }], ['spiral', { m: 9, k: 74, v: 185, turn: .11 }], ['comet', { n: 7, k: 4, g: .55 }], ['hands', { m: 6, turn: .44, dur: 6, c: '#ffd0c4', with: 1 }], ['charge', { k: 8, v: 1080, w: .18, end: 16, trail: 1 }], ['pulse', { k: 8, gaps: 2, g: .62, v: 185 }]], 'This is the last song of the night!', .52, ['rain', { n: 1, v: 240 }, .17]]] }
});
for (const k in SCORES) if (k !== 'migo') BOSS[k] = perform;

/* the second form only happens at the bigger shows */
const ENCORE_STEEP = 3; let encore = null;
const killPlain = kill; kill = function (f, src) {
  if (f.kind === 'scald' && !f.dead && p.mode === 'main' && p.steep >= ENCORE_STEEP && mode !== 'dying') {
    if (encore) return;
    shots = shots.filter(s => s.mine); zones = []; beams = []; for (const q of foes) if (q !== f && !q.dead) { q.dead = true; puff(q.x, q.y, '#fff6e4', 6) } stage.black = 0; stage.lime = null; encore = { t: 3.6, m: 3.6, f }; f.hp = 1; as('mad').tune(523, 659, 784, 988, 1175, 1319); mode = 'encore'; $('hud').hidden = true; return
  }
  const two = f.kind === 'scald2' && !f.dead; if (two) { META.foes.scald = (META.foes.scald || 0) + 1; f.kind = 'scald'; try { p.encore = 1; killPlain(f, src) } finally { f.kind = 'scald2' } META.foes.scald2 = (META.foes.scald2 || 0) + 1; META.foes.scald--; return }
  killPlain(f, src);
};
function encoreTick(dt) {
  if (!encore) return; if ((encore.t -= dt) > 0) return; const f = encore.f, n = foe('scald2', f.x, f.y, 'b'); encore = null; /* hits that were still on their way must not find her any more, or they would start all of this again */ f.dead = true; f.stitch = null; Object.assign(n, { st: 'rest', t: 1.3 }); foes = foes.filter(q => q !== f && !q.dead); foes.push(n); boss = n; p.focus = null; mode = 'play'; $('hud').hidden = false; bump(18); ring(n.x, n.y, 420, '#fff6e4'); for (const c of HUE) puff(n.x, n.y, c, 10, 420, 8); heal(S.hp * .3, 1); moreTea(); say('Suisei is at full power!', 2.4); chat('encore', n); last = performance.now()
}
function encoreArt() {
  if (!encore) return; const u = 1 - encore.t / encore.m, a = Math.min(1, u * 6, (1 - u) * 8), q = PICS.powerup; g.save(); g.globalAlpha = a; g.fillStyle = '#05060f'; g.fillRect(0, 0, W, H); if (q?.im) { const h = Math.min(H * .74, W * .9 * q.h / q.w), w = h * q.w / q.h, x = W / 2 - w / 2, y = H * .46 - h / 2, k = 1 + u * .06; for (let i = 0; i < 7; i++) { g.globalAlpha = a * .5; g.fillStyle = HUE[(i + (T * 8 | 0)) % 7]; g.fillRect(x - 14 + i * 2, y - 14 + i * 2, w + 28 - i * 4, h + 28 - i * 4) } g.globalAlpha = a; g.translate(W / 2, H * .46); g.scale(k, k); const i = Math.min(q.n - 1, Math.floor(u * q.n * 1.05)); g.drawImage(q.im, q.ox + i * q.w, q.oy, q.w, q.h, -w / 2, -h / 2, w, h); g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0) }
  g.globalAlpha = a * Math.min(1, Math.max(0, u * 4 - 1.4)); g.textAlign = 'center'; g.font = `900 ${Math.min(58, W * .06)}px Grandstander,sans-serif`; g.lineWidth = 10; g.lineJoin = 'round'; g.strokeStyle = '#12182f'; g.strokeText('Suisei isn’t finished yet!', W / 2, H * .93); g.fillStyle = '#fff6e4'; g.fillText('Suisei isn’t finished yet!', W / 2, H * .93); g.restore()
}
/* drawn with each boss: copies, and the number on the die */
function bossBits(vis) {
  const f = boss; if (!f || f.dead) return; if (f.twins) for (const q of f.twins) { const a = g.globalAlpha; shadow(q.x, q.y + 40, 40); g.save(); g.translate(q.x, q.y); g.scale(.72 * (p.x < q.x ? -1 : 1), .72); g.globalAlpha = Math.min(.8, q.t); SPRITE[f.kind]({ ...f, st: 'rest', ph: f.ph + q.x, x: q.x, y: q.y, mad: false }); g.restore(); g.globalAlpha = a }
  if (f.dieT > T) { const n = f.dieT - T > .3 ? 1 + (T * 14 | 0) % 6 : f.pip; g.save(); g.translate(f.x, f.y - f.r - 84); g.rotate(f.dieT - T > .3 ? Math.sin(T * 22) * .5 : 0); box('#2a0510', -30, -30, 60, 60, 12); box('#ff2440', -26, -26, 52, 52, 9); const D = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[n]; for (const [x, y] of D) ell(x * 14, y * 14, 5, 5, '#fff'); g.restore() }
}
/* a nightmare level is watched by things that aren't fans */
function nightWatch() { if (!A.nite) return; for (let i = 0; i < 26; i++) { const x = hash(i, 71) * (mapW + 200) - 100, side = i % 4, X = side === 0 ? x : side === 1 ? x : side === 2 ? -58 - hash(i, 5) * 60 : mapW + 58 + hash(i, 5) * 60, Y = side === 0 ? -44 - hash(i, 9) * 50 : side === 1 ? mapH + 48 + hash(i, 9) * 40 : hash(i, 33) * mapH, on = Math.sin(T * (.5 + hash(i, 3)) + i * 2) > -.3; if (!on) continue; const s = 4 + hash(i, 12) * 4; for (const k of [-1, 1]) { g.globalAlpha = .35; ell(X + k * s * 1.7, Y, s * 1.8, s * 1.5, '#ff1030'); g.globalAlpha = 1; ell(X + k * s * 1.7, Y, s, s * .7, '#ff3048') } } }
