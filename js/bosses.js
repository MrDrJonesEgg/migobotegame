/* Penlight Knights: later foes, and a shared set of attack patterns that the later bosses are composed from. */
Object.assign(AI, {
  dummy() { }, /* the Straw Knight only stands there */
  bubble(f, d, a, go, dt, to) { go(f.spd * (d < 160 ? 1.5 : 1), a + Math.sin(f.ph * 1.7) * .6); if (d < f.r + p.r + 2) { bonk(f, a); f.popped = 1; kill(f, 'self') } },
  skip(f, d, a, go, dt, to) {
    if (f.st === 'chase') { go(f.spd); if (d < 280 && f.t <= 0) { to('wind', .45); f.n = 0; f.tell = { x: p.x, y: p.y, r: 44 } } }
    else if (f.st === 'wind') { if (f.t <= 0) { to('go', .3); f.sx = f.x; f.sy = f.y } }
    else if (f.st === 'go') { const u = clamp(1 - f.t / .3, 0, 1), q = f.tell; f.x = f.sx + (q.x - f.sx) * u; f.y = f.sy + (q.y - f.sy) * u; f.z = Math.sin(u * Math.PI) * 50; if (f.t <= 0) { f.z = 0; ring(f.x, f.y, 44, '#8fd6ee'); if (dist(f, p) < 52) bonk(f, a); if (++f.n < 3) { to('wind', .22); f.tell = { x: p.x, y: p.y, r: 44 } } else { f.tell = null; to('rest', 1.5) } } }
    else if (f.t <= 0) to('chase', rnd(.4, 1))
  },
  bean(f, d, a, go, dt, to) {
    if (f.st === 'chase') { go(f.spd, a + Math.sin(f.ph * 7) * 1.1); if (d < 230 && f.t <= 0) { to('wind', .28); f.n = 0; f.a = a } }
    else if (f.st === 'wind') { if (f.t <= 0) to('go', .2) }
    else if (f.st === 'go') { go(640, f.a); if (d < f.r + p.r) bonk(f, f.a); if (f.t <= 0) { if (++f.n < 3) { to('wind', .2); f.a = a + rnd(-.5, .5) } else to('rest', 1.1) } }
    else if (f.t <= 0) to('chase', rnd(.3, .9))
  },
  mug(f, d, a, go, dt, to) { if (f.st === 'chase') { go(f.spd); if (d < 190 && f.t <= 0) { to('wind', .6); f.a = a } } else if (f.st === 'wind') { if (f.t <= 0) { for (let i = -2; i <= 2; i++) shoot(f, f.a + i * .2, 300 - Math.abs(i) * 25, 9, f.dmg, { t: .75 }); const x = f.x + Math.cos(f.a) * 120, y = f.y + Math.sin(f.a) * 120; zone(x, y, 48, .25, f.dmg * .7, { coffee: 1, hold: .2 }); as('eshot').snd(230, .2, 'sawtooth', .05, 110); to('rest', 1.3) } } else if (f.t <= 0) to('chase', rnd(.3, .9)) },
  wick(f, d, a, go, dt, to) { go(f.spd, a + Math.sin(f.ph * 1.3) * .9); if (d < f.r + p.r + 2 && f.st !== 'rest') { bonk(f, a); to('rest', .9) } if ((f.drip = (f.drip || 0) - dt) <= 0) { f.drip = .75; if (zones.length < 60) zone(f.x, f.y, 25, .5, f.dmg * .7, { pep: 1, hold: 1.8 }) } if (f.st === 'rest' && f.t <= 0) to('chase', 0) },
  cork(f, d, a, go, dt, to) {
    if (f.st === 'chase') { go(f.spd); if (d < 320 && f.t <= 0) { to('wind', .55); f.a = a } }
    else if (f.st === 'wind') { if (f.t <= 0) { to('go', 1.5); as('eshot').snd(500, .1, 'square', .06, 900) } }
    else if (f.st === 'go') { go(560, f.a); if (f.x < f.r + 12 || f.x > mapW - f.r - 12) f.a = Math.PI - f.a; if (f.y < f.r + 34 || f.y > mapH - f.r - 12) f.a = -f.a; if (d < f.r + p.r) bonk(f, f.a); if (f.t <= 0) to('rest', 1.3) }
    else if (f.t <= 0) to('chase', rnd(.4, 1))
  },
  shade(f, d, a, go, dt, to) { if (f.st === 'chase') { go(f.spd * 1.2, d < 120 ? a + 1.2 : a); if (d < 82 && f.t <= 0) { to('wind', .55); f.tell = { x: p.x, y: p.y, r: 62 } } } else if (f.st === 'wind') { if (f.t <= 0) { ring(f.tell.x, f.tell.y, 62, '#c5e36b'); if (Math.hypot(p.x - f.tell.x, p.y - f.tell.y) < 66) bonk(f, a); as('ebonk').snd(320, .15, 'sawtooth', .05, 90); f.tell = null; to('rest', 1.2) } } else if (f.t <= 0) to('chase', rnd(.8, 1.6)) }
});

/* Each pattern: `w` is the wind-up; `start` shows the warning; `go` runs a beat and returns the wait until the next one, or -1 when finished. */
const MOVES = {
  ring: { w: .5, go(f, o) { const n = o.n || 14; for (let i = 0; i < n; i++) shoot(f, i / n * TAU + f.n * .17, o.v || 190, o.r || 9, f.dmg * .75, o.s); as('eshot').snd(240, .15, 'square', .045); return f.n + 1 >= (o.k || 3) ? -1 : o.g || .5 } },
  spiral: { w: .6, go(f, o) { const m = o.m || 3; for (let i = 0; i < m; i++) shoot(f, f.n * (o.turn || .21) * (f.dir || 1) + i * TAU / m, o.v || 185, 9, f.dmg * .7); if (f.n % 4 === 0) as('eshot').snd(330, .06, 'square', .03); if (f.n >= (o.k || 34)) { f.dir = -(f.dir || 1); return -1 } return o.g || .085 } },
  fan: { w: .45, go(f, o, a) { const n = o.n || 7; for (let i = 0; i < n; i++) shoot(f, a + (i - (n - 1) / 2) * (o.gap || .17), o.v || 250, 9, f.dmg * .75, o.s); as('eshot').snd(280, .12, 'square', .045); return f.n + 1 >= (o.k || 3) ? -1 : o.g || .5 } },
  pools: { w: .45, go(f, o) { for (let i = 0; i < (o.n || 3); i++) zone(p.x + (i ? rnd(-180, 180) : p.mx * 60), p.y + (i ? rnd(-150, 150) : p.my * 60), rnd(48, 62), .95 + i * .05, f.dmg, { hold: .4, ...o.z }); return f.n + 1 >= (o.k || 3) ? -1 : o.g || .7 } },
  rows: { w: .5, go(f, o) { const gap = rnd(130, mapH - 130), k = o.k || 8, x = f.n % 2 ? mapW - 120 - f.n * 125 : 120 + f.n * 125; for (let y = 80; y < mapH; y += 92) if (Math.abs(y - gap) > 85) zone(x, y, 50, 1.1, f.dmg, { hold: .4, ...o.z }); return f.n + 1 >= k ? -1 : o.g || .45 } },
  curtain: { w: .5, go(f, o) { const side = f.n % 2 ? 1 : -1, gap = clamp(p.y + rnd(-190, 190), 120, mapH - 120); for (let y = 50; y < mapH - 20; y += o.dy || 40) if (Math.abs(y - gap) > (o.gap || 72)) shots.push({ x: side < 0 ? 25 : mapW - 25, y, vx: -side * (o.v || 215), vy: 0, r: 9, t: 7, d: f.dmg * .75, k: f.kind, by: f }); as('eshot').snd(150, .3, 'triangle', .07, 300); return f.n + 1 >= (o.k || 3) ? -1 : o.g || 1.15 } },
  homing: { w: .5, go(f, o, a) { const n = o.n || 4; for (let i = 0; i < n; i++) shoot(f, a + (i - (n - 1) / 2) * .7, o.v || 150, 11, f.dmg * .8, { home: o.turn || 1.7, t: 4 }); as('ehome').snd(520, .2, 'sine', .06, 260); return f.n + 1 >= (o.k || 2) ? -1 : .8 } },
  call: { w: .6, go(f, o) { if (foes.length < 9) for (let i = 0; i < (o.n || 3); i++) callFoe(pick(o.kinds), { x: clamp(f.x + rnd(-150, 150), 50, mapW - 50), y: clamp(f.y + rnd(-130, 130), 70, mapH - 50) }); return -1 } },
  charge: { w: .7, start(f, o, a) { f.a = a; f.line = { L: 560 } }, go(f, o, a) { if (f.n % 2 === 0) { f.line = null; f.dashT = o.dur || .6; f.dashV = o.v || 700; as('edash').snd(120, .5, 'sawtooth', .09, 300); return f.dashT + .02 } f.dashT = 0; if (o.end) for (let i = 0; i < o.end; i++) shoot(f, i / o.end * TAU, 200, 9, f.dmg * .7); if ((f.n + 1) / 2 >= (o.k || 1)) return -1; f.a = a; f.line = { L: 560 }; return o.w || .45 } },
  hop: { w: .55, start(f, o) { f.tell = { x: p.x, y: p.y, r: o.r || 95 } }, go(f, o) { if (f.n % 2 === 0) { f.sx = f.x; f.sy = f.y; f.hopT = f.hopD = o.air || .42; return f.hopD } f.z = 0; f.x = f.tell.x; f.y = f.tell.y; const R = f.tell.r; bump(9); ring(f.x, f.y, R + 8, '#fff1b8'); puff(f.x, f.y + 26, '#fff1d0', 14, 240); as('eslam').snd(90, .3, 'sawtooth', .11, 40); if (dist(f, p) < R) bonk(f, Math.atan2(p.y - f.y, p.x - f.x), 1.15); for (let i = 0; i < (o.n || 0); i++) shoot(f, i / o.n * TAU + f.n, 185, 8, f.dmg * .7); if ((f.n + 1) / 2 >= (o.k || 3)) { f.tell = null; return -1 } f.tell = { x: p.x, y: p.y, r: R }; return o.w || .4 } },
  nova: { w: .75, start(f, o) { f.tell = { self: 1, r: o.r || 150 } }, go(f, o, a, d) { const R = f.tell.r; ring(f.x, f.y, R, '#fff'); puff(f.x, f.y, '#fff1b8', 24, 330, 8); bump(9); as('eslam').snd(100, .4, 'sawtooth', .1, 420); if (d < R + 6) bonk(f, a, 1.1); if (f.n + 1 >= (o.k || 1)) { f.tell = null; return -1 } f.tell = { self: 1, r: R + 55 }; return .55 } },
  blink: { w: .3, go(f, o) { puff(f.x, f.y, '#c5e36b', 16, 200); const b = p.face > 0 ? -1 : 1; f.x = clamp(p.x + b * rnd(150, 230), 80, mapW - 80); f.y = clamp(p.y + rnd(-140, 140), 90, mapH - 80); puff(f.x, f.y, '#c5e36b', 16, 200); return -1 } },
  pull: { w: .5, start(f) { f.pull = 1 }, go(f, o) { const n = o.n || 10; for (let i = 0; i < n; i++) shoot(f, i / n * TAU + f.n * .3, 160, 9, f.dmg * .7); if (f.n + 1 >= (o.k || 6)) { f.pull = 0; return -1 } return .5 } },
  slashes: { w: .35, start(f, o, a) { const x = f.x + Math.cos(a) * 46, y = f.y + Math.sin(a) * 46; f.a = a; f.st = 'swing'; f.tell = { x, y, r: o.r || 68 } }, go(f, o, a) { const q = f.tell; ring(q.x, q.y, q.r, '#dfe8f2'); as('eslam').snd(520, .1, 'sine', .08, 240); if (Math.hypot(p.x - q.x, p.y - q.y) < q.r + 8) bonk(f, f.a, f.n === 2 ? 1.3 : 1); if (f.n + 1 >= 3) { f.tell = null; if (o.wave) for (const s of [-.3, 0, .3]) shoot(f, a + s, 330, 13, f.dmg * .8); return -1 } f.kx = Math.cos(a) * 330; f.ky = Math.sin(a) * 330; f.a = a; const x = f.x + Math.cos(a) * 80, y = f.y + Math.sin(a) * 80; f.tell = { x, y, r: q.r }; return o.w || .3 } },
  drink: { w: .2, start(f) { f.tough = 6 }, go(f) { if (f.n === 0) return 1.5; if (f.tough > 0) { const v = f.max * .08; f.hp = Math.min(f.max, f.hp + v); num(f.x, f.y - 30, 'Sip', '#a9e6cd', 1) } else num(f.x, f.y - 30, 'Spilled!', '#ffdc7e', 1); return -1 } }
};
/* phases: [health fraction where it starts, moves, line, pace] */
const SCORES = {
  swan: { rest: .72, near: 125, poke: .8, phases: [
    [1, [['charge', { k: 3, v: 760, w: .4, trail: 1 }], ['fan', { n: 9, k: 4, g: .4 }], ['curtain', { k: 3, v: 225 }], ['homing', { n: 4, k: 2 }], ['hop', { k: 3, r: 92, n: 8, w: .32 }]]],
    [.68, [['charge', { k: 4, v: 840, w: .34, trail: 1, end: 8 }], ['curtain', { k: 4, v: 240, g: 1 }], ['ring', { n: 18, k: 4, g: .45 }], ['pools', { n: 5, k: 3 }], ['homing', { n: 5, k: 2 }], ['call', { kinds: ['bubble', 'skip'], n: 3 }]], 'Moona is furious!', .85],
    [.34, [['charge', { k: 5, v: 900, w: .28, trail: 1, end: 10 }], ['spiral', { m: 4, k: 36, v: 195 }], ['curtain', { k: 5, v: 255, g: .85 }], ['hop', { k: 5, r: 92, n: 10, w: .26 }], ['fan', { n: 11, k: 5, g: .32 }]], 'She’s not holding back any more!', .68]] },
  brew: { rest: .65, near: 145, poke: .7, phases: [
    [1, [['hop', { k: 4, r: 88, n: 8, w: .32 }], ['spiral', { m: 3, k: 34 }], ['charge', { k: 4, dur: .35, v: 920, w: .3 }], ['pools', { n: 4, k: 3, z: { coffee: 1 } }], ['fan', { n: 7, k: 4, g: .38 }]]],
    [.68, [['hop', { k: 5, r: 88, n: 10, w: .26 }], ['spiral', { m: 4, k: 40, v: 205 }], ['charge', { k: 5, dur: .35, v: 980, w: .26, end: 6 }], ['fan', { n: 9, k: 5, g: .32 }], ['curtain', { k: 4, v: 240, g: .95 }], ['call', { kinds: ['bean'], n: 4 }]], 'The Baroness had another espresso!', .78],
    [.34, [['charge', { k: 7, dur: .32, v: 1040, w: .22, end: 6 }], ['spiral', { m: 5, k: 44, v: 210 }], ['ring', { n: 22, k: 5, g: .36 }], ['homing', { n: 6, k: 3 }], ['hop', { k: 6, r: 88, n: 10, w: .22 }]], 'Way too much caffeine!', .6]] },
  tallow: { rest: 1, poke: 1.1, near: 170, phases: [
    [1, [['homing', { n: 4, k: 2 }], ['pools', { n: 4, k: 3, z: { pep: 1, hold: 1.6 } }], ['ring', { n: 16, k: 3 }], ['nova', { r: 160 }], ['call', { kinds: ['wick'], n: 2 }]]],
    [.6, [['homing', { n: 6, k: 2 }], ['rows', { k: 8, z: { pep: 1, hold: .7 } }], ['nova', { r: 150, k: 3 }], ['spiral', { m: 3, k: 38 }], ['call', { kinds: ['wick', 'shade'], n: 3 }]], 'Nerissa made it even darker!', .85],
    [.25, [['homing', { n: 8, k: 2, v: 175 }], ['curtain', { k: 4, v: 230 }], ['nova', { r: 170, k: 3 }], ['blink', {}], ['spiral', { m: 5, k: 40 }]], 'Her flame turned blue!', .7]] },
  dregs: { rest: .85, poke: 1, near: 190, phases: [
    [1, [['pull', { k: 6, n: 10 }], ['curtain', { k: 3 }], ['homing', { n: 5, k: 2 }], ['blink', {}], ['spiral', { m: 3, k: 34 }]]],
    [.66, [['pull', { k: 8, n: 12 }], ['rows', { k: 9 }], ['nova', { r: 160, k: 3 }], ['blink', {}], ['ring', { n: 20, k: 4 }], ['call', { kinds: ['shade', 'berry'], n: 3 }]], 'It opened a third eye!', .85],
    [.33, [['pull', { k: 9, n: 14 }], ['curtain', { k: 5, v: 245, g: .95 }], ['spiral', { m: 6, k: 44, v: 175 }], ['homing', { n: 8, k: 3 }], ['blink', {}], ['charge', { k: 3, v: 850, end: 10 }]], 'It’s giving everything it has!', .7]] },
  mirror: { rest: .5, near: 70, dodge: 1, phases: [
    [1, [['slashes', {}], ['slashes', {}], ['charge', { k: 2, dur: .24, v: 860, w: .28 }], ['nova', { r: 125 }], ['fan', { n: 5, k: 2, v: 300 }]]],
    [.55, [['slashes', { wave: 1, w: .24 }], ['slashes', { wave: 1, w: .24 }], ['charge', { k: 4, dur: .24, v: 920, w: .2 }], ['nova', { r: 125, k: 2 }], ['drink', {}], ['homing', { n: 4, k: 2 }]], 'It’s learning your moves!', .8],
    [.2, [['slashes', { wave: 1, w: .18 }], ['charge', { k: 6, dur: .22, v: 980, w: .16, end: 6 }], ['nova', { r: 135, k: 3 }], ['spiral', { m: 4, k: 28 }]], 'It’s starting to crack!', .6]] },
  vesper: { rest: .65, poke: .6, near: 210, phases: [
    [1, [['spiral', { m: 4, k: 40, turn: .17 }], ['charge', { k: 3, dur: .4, v: 900, w: .36 }], ['fan', { n: 9, k: 4, g: .4 }], ['homing', { n: 5, k: 2 }]]],
    [.6, [['spiral', { m: 6, k: 46, turn: .13 }], ['curtain', { k: 4, v: 235, g: .95 }], ['charge', { k: 4, dur: .4, v: 960, w: .3, end: 8 }], ['pools', { n: 5, k: 3 }], ['ring', { n: 24, k: 4, g: .42 }]], 'The Queen is furious!', .8],
    [.25, [['spiral', { m: 7, k: 60, turn: .11, v: 170 }], ['homing', { n: 9, k: 3 }], ['charge', { k: 6, dur: .36, v: 1020, w: .24, end: 8 }], ['curtain', { k: 5, v: 250, g: .8 }]], 'She’s going all out!', .65]] },
  first: { rest: .7, poke: .8, near: 180, phases: [
    [1, [['hop', { k: 3, r: 105, n: 10 }], ['curtain', { k: 4 }], ['nova', { r: 170, k: 3 }], ['homing', { n: 6, k: 2 }]]],
    [.75, [['spiral', { m: 5, k: 42 }], ['charge', { k: 4, v: 900, end: 10, w: .32 }], ['rows', { k: 9 }], ['pools', { n: 6, k: 3 }], ['ring', { n: 22, k: 4 }]], 'It’s starting to crack open!', .85],
    [.5, [['pull', { k: 9, n: 14 }], ['curtain', { k: 5, v: 245, g: .9 }], ['hop', { k: 5, r: 105, n: 12, w: .28 }], ['homing', { n: 8, k: 3 }], ['blink', {}]], 'The cracks are glowing!', .72],
    [.22, [['spiral', { m: 8, k: 60, turn: .1, v: 170 }], ['charge', { k: 6, v: 1000, end: 12, w: .22 }], ['nova', { r: 170, k: 4 }], ['curtain', { k: 6, v: 255, g: .78 }], ['rows', { k: 9, g: .32 }]], 'Almost there, don’t let up!', .6]] }
};
function perform(f, d, a, go, dt, to) {
  const C = SCORES[f.kind], ph = C.phases; let i = f.phase || 0; while (i + 1 < ph.length && f.hp < f.max * ph[i + 1][0]) i++;
  if (i !== (f.phase || 0)) { f.phase = i; f.mad = true; if (i === ph.length - 1) f.fury = true; say(ph[i][2], 2); bump(12); as('mad').snd(200, .7, 'sawtooth', .11, 600); shots = shots.filter(s => s.mine); beams = []; f.st = 'rest'; f.t = .9; f.tell = f.line = null; f.dashT = f.hopT = 0; f.z = 0; f.pull = 0 } const pace = (ph[i][3] || 1) * .93 ** Math.min(8, loopN());
  if (f.ghost > 0) f.ghost -= dt;
  if (f.dashT > 0) { f.dashT -= dt; go(f.dashV, f.a); if (d < f.r + p.r) bonk(f, f.a, 1.15); fx.push({ x: f.x, y: f.y + f.r * .5, vx: 0, vy: 0, c: '#fff6e4', r: f.r * .3, t: .3, m: .3 }); if (f.move?.[1].trail && (f.gap = (f.gap || 0) - dt) <= 0) { f.gap = .075; zone(f.x, f.y + 14, 36, .45, f.dmg * .6, { hold: 1.1, wet: 1 }) } }
  if (f.hopT > 0 && !f.tell) f.hopT = 0; if (f.hopT > 0) { f.hopT -= dt; const u = clamp(1 - f.hopT / f.hopD, 0, 1); f.x = f.sx + (f.tell.x - f.sx) * u; f.y = f.sy + (f.tell.y - f.sy) * u; f.z = Math.sin(u * Math.PI) * 110 }
  if (f.tell?.self) { f.tell.x = f.x; f.tell.y = f.y }
  if (C.dodge && p.sw > 0 && d < 125 && f.st === 'rest' && !(f.dodgeT > T)) { f.dodgeT = T + 1.5; f.ghost = .3; f.kx = Math.cos(a + 1.9) * 800; f.ky = Math.sin(a + 1.9) * 800; as('eblink').snd(300, .15, 'sine', .07, 700) }
  if (f.lull > 0) f.lull -= dt; else undertow(f, ph[i][4], a, d, dt);
  if (f.st === 'rest') { if (C.poke && !(f.lull > 0) && (f.pk = (f.pk ?? C.poke) - dt) <= 0) { f.pk = C.poke * pace; for (const o of i ? [-.12, .12] : [0]) shoot(f, a + o, 260, 9, f.dmg * .6) } if (d > C.near) go(f.spd * (i ? 1.2 : 1)); else if (d < C.near * .5) go(-f.spd * .5); if (f.t <= 0) { let m; do m = pick(ph[i][1]); while (m[0] === f.last && ph[i][1].some(x => x[0] !== f.last) && m[0] !== 'slashes'); f.last = m[0]; f.move = m; f.n = 0; f.st = 'act'; f.t = MOVES[m[0]].w * (.5 + pace * .5); MOVES[m[0]].start?.(f, m[1], a) } return }
  if (f.t <= 0) { const [k, o] = f.move, w = MOVES[k].go(f, o, a, d); f.n++; if (w < 0) { f.line = f.tell = null; f.z = 0; f.st = 'rest'; f.t = k === 'blink' ? .15 : C.rest * pace } else f.t = w }
}
for (const k in SCORES) BOSS[k] = perform;

/* ---------- newer foes ---------- */
Object.assign(AI, {
  snap(f, d, a, go, dt, to) { f.kx = f.ky = 0; if (f.st === 'chase') { if (d < 520 && f.t <= 0) to('wind', .6) } else if (f.st === 'wind') { if (f.t <= 0) { to('go', 2.1); f.n = 0; f.fire = 0 } } else if (f.st === 'go') { if ((f.fire = (f.fire || 0) - dt) <= 0) { f.fire = .16; f.n++; for (let i = 0; i < (f.elite ? 3 : 2); i++) shoot(f, f.n * .42 + i * TAU / (f.elite ? 3 : 2), 165, 7, f.dmg * .8) } if (f.t <= 0) { f.fire = 0; to('chase', rnd(1.4, 2.2)) } } },
  drip(f, d, a, go, dt, to) { if (f.st === 'chase') { if (d < 170) go(-f.spd); else if (d > 300) go(f.spd); if (f.t <= 0 && d < 430) { to('wind', .45); f.a = a } } else if (f.st === 'wind') { if (f.t <= 0) { to('go', 1.3); f.fire = 0 } } else if (f.st === 'go') { if ((f.fire -= dt) <= 0) { f.fire = .085; shoot(f, f.a + Math.sin(f.t * 6) * .6, 270, 7, f.dmg * .75) } if (f.t <= 0) to('chase', rnd(1.5, 2.4)) } },
  cog(f, d, a, go, dt) { f.a ??= a + rnd(-.5, .5); go(f.spd, f.a); if (f.x < f.r + 12 || f.x > mapW - f.r - 12) { f.a = Math.PI - f.a + rnd(-.12, .12); f.x = clamp(f.x, f.r + 13, mapW - f.r - 13) } if (f.y < f.r + 34 || f.y > mapH - f.r - 12) { f.a = -f.a + rnd(-.12, .12); f.y = clamp(f.y, f.r + 35, mapH - f.r - 13) } for (const k of rocks) if (Math.hypot(k.x - f.x, k.y - f.y) < k.r * .8 + f.r + 2) f.a = Math.atan2(f.y - k.y, f.x - k.x) + rnd(-.4, .4); if (d < f.r + p.r + 2 && f.t <= 0) { f.t = .7; bonk(f, a); f.a = a + Math.PI } },
  jackbox(f, d, a, go, dt, to) { if (f.st === 'chase') { go(f.spd); if (f.t <= 0 && d < 560) { puff(f.x, f.y, '#a97fd9', 12); f.x = clamp(p.x + rnd(-90, 90), 60, mapW - 60); f.y = clamp(p.y + rnd(-90, 90), 80, mapH - 60); puff(f.x, f.y, '#a97fd9', 12); to('wind', .75); f.tell = { x: f.x, y: f.y, r: 84 } } } else if (f.st === 'wind') { if (f.t <= 0) { f.tell = null; to('go', .3); ring(f.x, f.y, 84, '#ffdc7e'); as('eblink').snd(300, .2, 'square', .07, 900); if (d < 90) bonk(f, a); for (let i = 0; i < 8; i++) shoot(f, i / 8 * TAU, 190, 8, f.dmg * .65) } } else if (f.st === 'go') { if (f.t <= 0) to('rest', 1.6) } else if (f.t <= 0) to('chase', rnd(1, 2)) },
  plane(f, d, a, go, dt, to) { f.a ??= a; const df = Math.atan2(Math.sin(a - f.a), Math.cos(a - f.a)); f.a += clamp(df, -1.5 * dt, 1.5 * dt); go(f.spd, f.a); f.face = Math.cos(f.a) > 0 ? 1 : -1; if (d < f.r + p.r && f.t <= 0) { f.t = .8; bonk(f, f.a) } if ((f.fire = (f.fire || 1) - dt) <= 0) { f.fire = .5; shoot(f, f.a + Math.PI / 2, 110, 7, f.dmg * .7); shoot(f, f.a - Math.PI / 2, 110, 7, f.dmg * .7) } if (f.x < 30 || f.x > mapW - 30 || f.y < 60 || f.y > mapH - 30) f.a = Math.atan2(mapH / 2 - f.y, mapW / 2 - f.x) },
  gust(f, d, a, go, dt, to) { if (f.st === 'chase') { if (d > 210) go(f.spd); else go(f.spd * .6, a + 1.5); if (f.t <= 0 && d < 330) { to('wind', .5); f.a = a } } else if (f.st === 'wind') { if (f.t <= 0) { to('go', 1.4); f.fire = 0 } } else if (f.st === 'go') { const c = Math.abs(Math.atan2(Math.sin(a - f.a), Math.cos(a - f.a))); if (d < 380 && c < .7 && p.dash <= 0 && !p.lunge && !p.leap) { p.x += Math.cos(f.a) * 190 * dt; p.y += Math.sin(f.a) * 190 * dt } if ((f.fire -= dt) <= 0) { f.fire = .3; shoot(f, f.a + rnd(-.45, .45), 300, 8, f.dmg * .7, { t: 1.6 }) } if (f.t <= 0) to('rest', 1) } else if (f.t <= 0) to('chase', rnd(.6, 1.6)) }
});

/* ---------- denser patterns ----------
   shots can also: curve (turn steadily), acc (speed up), wait (hang, then fly at you), pop (burst into a ring), grow */
Object.assign(MOVES, {
  flower: { w: .55, go(f, o) { const n = o.n || 12, c = (f.n % 2 ? -1 : 1) * (o.c || .9); for (let i = 0; i < n; i++) shoot(f, i / n * TAU + f.n * .13, o.v || 175, 8, f.dmg * .7, { curve: c, t: 5 }); as('eshot').snd(290, .12, 'square', .04); return f.n + 1 >= (o.k || 5) ? -1 : o.g || .42 } },
  lob: { w: .55, go(f, o, a) { const n = o.n || 3; for (let i = 0; i < n; i++) shoot(f, a + (i - (n - 1) / 2) * .5, o.v || 165, 15, f.dmg, { t: o.f || 1.25, pop: { n: o.p || 10, v: 170 } }); as('ehome').snd(170, .2, 'triangle', .08, 90); return f.n + 1 >= (o.k || 2) ? -1 : o.g || .8 } },
  whip: { w: .5, start(f, o, a) { f.a = a }, go(f, o, a) { f.a += clamp(Math.atan2(Math.sin(a - f.a), Math.cos(a - f.a)), -.05, .05); const w = Math.sin(f.n * .27) * (o.arc || 1.1); for (const s of o.two ? [1, -1] : [1]) shoot(f, f.a + w * s, o.v || 265, 8, f.dmg * .65); if (f.n % 5 === 0) as('eshot').snd(400, .05, 'square', .025); return f.n >= (o.k || 42) ? -1 : o.g || .06 } },
  cage: { w: .5, go(f, o) { const n = o.n || 24, R = o.r || 270, hole = Math.random() * n | 0; for (let i = 0; i < n; i++) { if ([0, 1, 2, 3].some(q => (hole + q) % n === i)) continue; const a = i / n * TAU; shots.push({ x: p.x + Math.cos(a) * R, y: p.y + Math.sin(a) * R, vx: -Math.cos(a) * (o.v || 92), vy: -Math.sin(a) * (o.v || 92), r: 9, t: R / (o.v || 92) * 1.5, d: f.dmg * .7, k: f.kind, by: f, calm: .55 }) } as('ehome').snd(520, .3, 'sine', .06, 200); return f.n + 1 >= (o.k || 2) ? -1 : o.g || 1.7 } },
  rain: { w: .4, go(f, o) { for (let i = 0; i < (o.n || 2); i++) shots.push({ x: rnd(40, mapW - 40), y: 30, vx: rnd(-25, 25) + (o.vx || 0), vy: o.v || 230, r: 8, t: 6, d: f.dmg * .6, k: f.kind, by: f }); return f.n >= (o.k || 40) ? -1 : o.g || .09 } },
  stars: { w: .45, go(f, o) { const n = o.n || 10; for (let i = 0; i < n; i++) { const a = i / n * TAU + f.n * .3, R = o.r || 150; shots.push({ x: clamp(f.x + Math.cos(a) * R, 30, mapW - 30), y: clamp(f.y + Math.sin(a) * R, 45, mapH - 30), vx: 0, vy: 0, r: 10, t: 6, d: f.dmg * .75, k: f.kind, by: f, wait: .7 + i * .07, v: o.v || 330 }) } as('ehome').snd(880, .2, 'triangle', .05, 1200); return f.n + 1 >= (o.k || 2) ? -1 : o.g || 1.1 } },
  hands: { w: .7, start(f, o, a) { const n = o.m || 2; for (let i = 0; i < n; i++) beams.push({ f, a: a + .7 + i / n * TAU, turn: (o.turn || .8) * (Math.random() < .5 || n > 1 ? 1 : -1), len: o.len || 900, w: o.wd || 24, warn: .7, t: o.dur || 4, d: f.dmg * .8, c: o.c }) }, go(f, o, a) { if ((f.n + 1) * .55 >= (o.dur || 4)) return -1; if (o.with) shoot(f, a, 210, 9, f.dmg * .6); return .55 } },
  jets: { w: .3, go(f, o) { const n = o.n || 3; for (let i = 0; i < n; i++) { const v = (i + f.n) % 2, x = v ? rnd(100, mapW - 100) : i ? rnd(100, mapW - 100) : p.x, y = v ? (i ? rnd(100, mapH - 80) : p.y) : 0; beams.push(v ? { by: f, x: 0, y, a: 0, turn: 0, len: mapW, w: 26, warn: .95, t: .45, d: f.dmg, c: o.c } : { by: f, x, y: 20, a: Math.PI / 2, turn: 0, len: mapH, w: 26, warn: .95, t: .45, d: f.dmg, c: o.c }) } as('ebeam').snd(220, .3, 'sawtooth', .04, 600); return f.n + 1 >= (o.k || 4) ? -1 : o.g || .75 } },
  falls: { w: .5, go(f, o) { const gap = clamp(p.x + rnd(-230, 230), 140, mapW - 140); for (let x = 40; x < mapW - 20; x += o.dx || 42) if (Math.abs(x - gap) > (o.gap || 76)) shots.push({ x, y: 28, vx: 0, vy: o.v || 200, r: 9, t: 7, d: f.dmg * .7, k: f.kind, by: f }); as('eshot').snd(150, .3, 'triangle', .07, 300); return f.n + 1 >= (o.k || 3) ? -1 : o.g || 1.15 } },
  windup: { w: .3, go(f, o) { wind = { a: rnd(0, TAU), t: 2.6, v: o.v || 130 }; say2('The wind picks up'); return -1 } }
});
const say2 = s => { if (!toasts.length && toastT <= 0) say(s, 1) };
let beams = [], wind = null;
Object.assign(SCORES, {
  juicer: { rest: 1.05, near: 150, poke: 1, phases: [
    [1, [['lob', { n: 3, k: 2 }], ['whip', { k: 34 }], ['hop', { k: 3, r: 90, n: 8 }], ['fan', { n: 7, k: 3 }]]],
    [.6, [['lob', { n: 4, k: 3, p: 12 }], ['whip', { k: 44, two: 1 }], ['flower', { n: 10, k: 4 }], ['hop', { k: 4, r: 95, n: 10, w: .32 }], ['call', { kinds: ['lemon'], n: 3 }]], 'Big Squeeze is pressing harder!', .82]] },
  jar: { rest: .85, near: 200, poke: 1.1, phases: [
    [1, [['pools', { n: 4, k: 3, z: { jam: 1, hold: .3 } }], ['spiral', { m: 2, k: 36 }], ['fan', { n: 7, k: 3 }], ['lob', { n: 3, k: 2 }], ['call', { kinds: ['berry'], n: 3 }]]],
    [.6, [['pools', { n: 5, k: 3, z: { jam: 1, hold: .3 } }], ['flower', { n: 12, k: 5 }], ['spiral', { m: 3, k: 42 }], ['cage', { k: 1 }], ['stars', { n: 9, k: 2 }], ['call', { kinds: ['berry', 'puff'], n: 4 }]], 'Bae is rolling the dice!', .82],
    [.28, [['spiral', { m: 4, k: 46, v: 175 }], ['flower', { n: 14, k: 6 }], ['cage', { k: 2 }], ['fan', { n: 11, k: 4, g: .4 }]], 'She’s losing her patience!', .7]] },
  icebox: { rest: .8, near: 170, poke: .9, phases: [
    [1, [['stars', { n: 9, k: 2 }], ['ring', { n: 16, k: 3 }], ['charge', { k: 3, v: 760 }], ['falls', { k: 3 }], ['call', { kinds: ['cube', 'tin'], n: 2 }]]],
    [.6, [['stars', { n: 12, k: 3, g: .8 }], ['flower', { n: 14, k: 5 }], ['cage', { k: 2 }], ['falls', { k: 4, v: 220 }], ['charge', { k: 4, v: 860, end: 10 }]], 'Sir Frostwell drops the temperature!', .82],
    [.28, [['stars', { n: 14, k: 4, g: .65 }], ['jets', { n: 3, k: 5, c: '#c9f2ff' }], ['spiral', { m: 5, k: 44, v: 175 }], ['cage', { k: 2, v: 105 }]], 'No more manners!', .7]] },
  can: { rest: .75, near: 170, poke: .8, phases: [
    [1, [['rain', { k: 46 }], ['whip', { k: 44 }], ['lob', { n: 4, k: 2 }], ['charge', { k: 3, v: 760, trail: 1 }], ['flower', { n: 12, k: 5 }]]],
    [.66, [['whip', { k: 54, two: 1 }], ['falls', { k: 4, v: 215 }], ['stars', { n: 12, k: 2 }], ['flower', { n: 16, k: 6, g: .38 }], ['call', { kinds: ['snap', 'drip'], n: 2 }]], 'Fauna is pouring it on!', .8, ['rain', { n: 1, v: 200 }, .34]],
    [.33, [['hands', { m: 2, turn: .75, dur: 4.4, c: '#8fd6ee', with: 1 }], ['lob', { n: 5, k: 3, p: 14 }], ['whip', { k: 62, two: 1, v: 290 }], ['cage', { k: 2 }], ['curtain', { k: 4, v: 235 }]], 'The whole Glasshouse is flooding!', .68, ['rain', { n: 1, v: 215 }, .22]]] },
  clock: { rest: .7, near: 200, poke: .9, phases: [
    [1, [['hands', { m: 2, turn: .7, dur: 4.2 }], ['ring', { n: 12, k: 5, g: .5 }], ['stars', { n: 12, k: 2 }], ['flower', { n: 12, k: 5 }], ['blink', {}]]],
    [.66, [['hands', { m: 3, turn: .62, dur: 4.6, with: 1 }], ['cage', { k: 3, g: 1.5 }], ['jets', { n: 3, k: 4 }], ['spiral', { m: 4, k: 48 }], ['call', { kinds: ['cog', 'jackbox'], n: 2 }]], 'Madam Cuckoo is running fast!', .8],
    [.33, [['hands', { m: 4, turn: .55, dur: 5, with: 1 }], ['stars', { n: 12, k: 4, g: .7 }], ['flower', { n: 18, k: 7, g: .34 }], ['cage', { k: 3, g: 1.25, v: 104 }], ['blink', {}]], 'Time’s nearly up!', .66, ['ring', { n: 6, v: 120 }, 1.3]]] },
  vane: { rest: .65, near: 230, poke: .7, phases: [
    [1, [['charge', { k: 4, v: 900, w: .36, end: 6 }], ['curtain', { k: 4, v: 240, g: .95 }], ['whip', { k: 46 }], ['windup', {}], ['stars', { n: 10, k: 2 }]]],
    [.66, [['falls', { k: 5, v: 235, g: .9 }], ['charge', { k: 5, v: 960, w: .3, end: 8 }], ['homing', { n: 6, k: 2 }], ['windup', { v: 170 }], ['call', { kinds: ['plane', 'gust'], n: 3 }], ['flower', { n: 14, k: 5, c: 1.3 }]], 'A storm is blowing in!', .78],
    [.33, [['rain', { n: 3, k: 60, v: 270, vx: 70 }], ['charge', { k: 7, v: 1020, w: .24, end: 8 }], ['curtain', { k: 6, v: 265, g: .78 }], ['windup', { v: 200 }], ['spiral', { m: 6, k: 50, v: 180 }]], 'It’s a full gale!', .64]] },
  /* the end of the main road: four phases, and from the second on something is always falling */
  scald: { rest: .75, near: 170, poke: .8, phases: [
    [1, [['ring', { n: 18, k: 4, v: 200 }], ['charge', { k: 3, v: 860, w: .42, end: 10 }], ['pools', { n: 5, k: 3 }], ['whip', { k: 50, two: 1 }], ['rows', { k: 8 }], ['hands', { m: 2, turn: .7, dur: 4, c: '#eaf8ff' }]]],
    [.78, [['flower', { n: 16, k: 6, g: .38 }], ['lob', { n: 5, k: 3, p: 14, g: .7 }], ['curtain', { k: 4, v: 240, g: .95 }], ['jets', { n: 3, k: 5, c: '#eaf8ff' }], ['charge', { k: 4, v: 920, w: .34, end: 12 }], ['call', { kinds: ['cube', 'whisk', 'mug'], n: 4 }]], 'Suisei is revving her chainsaw!', .82, ['rain', { n: 1, v: 190 }, .5]],
    [.52, [['hands', { m: 3, turn: .62, dur: 5, c: '#eaf8ff', with: 1 }], ['cage', { k: 3, g: 1.5 }], ['stars', { n: 14, k: 3, g: .8 }], ['falls', { k: 5, v: 225, g: .95 }], ['spiral', { m: 6, k: 52, v: 180 }], ['homing', { n: 7, k: 2 }]], 'She’s completely furious!', .72, ['rain', { n: 1, v: 210 }, .34]],
    [.25, [['hands', { m: 4, turn: .5, dur: 5.5, c: '#ffd0c4', with: 1 }], ['flower', { n: 22, k: 8, g: .32, c: 1.1 }], ['cage', { k: 4, g: 1.15, v: 108 }], ['whip', { k: 80, two: 1, v: 300, arc: 1.5 }], ['jets', { n: 4, k: 6, g: .6, c: '#ffd0c4' }], ['spiral', { m: 8, k: 64, v: 175, turn: .13 }]], 'She’s swinging it around! Hang on!', .6, ['rain', { n: 1, v: 230 }, .24]]] }
});
for (const k in SCORES) BOSS[k] = perform;
/* something that keeps going underneath whatever else a boss is doing */
function undertow(f, bg, a, d, dt) { if (!bg) return; f.bgT = (f.bgT ?? bg[2]) - dt; if (f.bgT > 0) return; f.bgT = bg[2]; const n = f.n; f.bgN = (f.bgN || 0) + 1; f.n = 0; const keep = f.bgN; if (bg[0] === 'ring') { for (let i = 0; i < bg[1].n; i++) shoot(f, i / bg[1].n * TAU + keep * .4, bg[1].v, 9, f.dmg * .6) } else MOVES[bg[0]].go(f, bg[1], a, d); f.n = n }
function beamTick(dt) {
  for (const b of beams) { if (b.f) { if (b.f.dead) { b.t = -1; continue } b.x = b.f.x; b.y = b.f.y + (b.lift ??= p.hy); if (b.f.stun > 0) continue } if (b.warn > 0) { b.warn -= dt; b.a += b.turn * dt * .25; continue } b.t -= dt; b.a += b.turn * dt; if (b.mx) b.x += b.mx * dt; const dx = p.x + p.hx - b.x, dy = p.y + p.hy - b.y, u = dx * Math.cos(b.a) + dy * Math.sin(b.a), v = Math.abs(-dx * Math.sin(b.a) + dy * Math.cos(b.a)); if (u > (b.f ? 30 : 0) && u < b.len && v < b.w / 2 + FACE_R - 1) ouch(b.d, b.a + Math.PI / 2 * Math.sign(b.turn || 1), b.f || b.by, 'beam') } beams = beams.filter(b => b.t > 0);
}
function drawBeams() { for (const b of beams) { const x2 = b.x + Math.cos(b.a) * b.len, y2 = b.y + Math.sin(b.a) * b.len, x1 = b.x + Math.cos(b.a) * (b.f ? 30 : 0), y1 = b.y + Math.sin(b.a) * (b.f ? 30 : 0); if (b.warn > 0) { g.globalAlpha = .55 + Math.sin(T * 30) * .2; line('#fff', b.w * .45 + 4, x1, y1, x2, y2); line(DANGER, b.w * .45, x1, y1, x2, y2); g.globalAlpha = 1 } else { const w = b.w * Math.min(1, b.t * 6); line('#2a0510', w * 1.5, x1, y1, x2, y2); line('#fff', w * 1.2, x1, y1, x2, y2); line(DANGER, w * .8, x1, y1, x2, y2); line('#ffc9d4', w * .22, x1, y1, x2, y2) } } }
