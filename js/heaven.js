/* Penlight Knights: the way up. Two more levels above the plaza, what lives there, and Migo at the very top. */
const HEAVEN = 12, ARK = 13, CUR_CAP = 35;
LEVELS.push(
  { name: 'The Angel Stairs', base: '#cf86a8', alt: '#dc9dba', bush: '#8f4468', top: '#ffe6ef', bloom: ['#ffffff', '#ffd257', '#ff5c86'], ground: 'grass', patch: null, wind: 1, root: 392, kinds: ['halo', 'plume', 'chime', 'mochi', 'gust'], stages: ['clear', 'gather', 'taps', 'hunt', 'boss'], boss: 'bell', road: 'Harder than the opera house' },
  { name: 'The Sakura Shrine', base: '#c993bb', alt: '#d6a8c9', bush: '#7d3f6d', top: '#fff3f8', bloom: ['#ffffff', '#ffd257', '#ff8fb8'], ground: 'grass', patch: 'stream', root: 440, kinds: ['harp', 'halo', 'mochi', 'chime', 'plume'], stages: ['survive', 'clear', 'taps', 'hunt', 'boss'], boss: 'migo' }
);
Object.assign(FOES, {
  halo:  { n: 'Snow Tako', hp: 78, dmg: 15, r: 20, spd: 95, xp: 25, coin: 2, d: 'It floats in circles around you and lets go of rings of light.' },
  plume: { n: 'Flying Mofu', hp: 66, dmg: 15, r: 18, spd: 120, xp: 24, coin: 2, d: 'It darts past you and leaves feathers hanging in the air, which then fly at you.' },
  chime: { n: 'Cheering 35P', hp: 74, dmg: 16, r: 18, spd: 85, xp: 24, coin: 2, d: 'It jumps from place to place, and it cheers every time it lands.' },
  mochi: { n: 'Hungry 35P', hp: 118, dmg: 17, r: 23, spd: 88, xp: 22, coin: 2, d: 'It’s soft and very slow, and it splits in two when you beat it.' },
  harp:  { n: 'Little Luna', hp: 84, dmg: 15, r: 22, spd: 45, xp: 27, coin: 3, d: 'She won’t leave her piano, and every note she plays shoots straight across the room.' },
  bell:  { n: 'Amane Kanata, the Choir Angel', r: 56, spd: 85, xp: 420, coin: 150, boss: 1, at: 23, hard: 1.35, bite: 1.45, deep: 7.5, d: 'She sings in every morning up here, and she’s very strict about visitors.' },
  migo:  { n: 'Sakura Miko, the Ark of Heavens', r: 66, spd: 95, xp: 600, coin: 600, boss: 1, at: 27, hard: 16, bite: 3.6, d: 'She has looked after the shrine in the sky since long before the first stream, and nobody has ever beaten her.' }
});
CARDS.push(['Dancing Kanata', 'She practices this in front of the clouds.'], ['Padoru Kanata', 'She can crush the presents with one hand, but she’s trying not to.'], ['Kobo Calling for Help', 'Her umbrella is broken.'], ['Smol Miko', 'She gave you a thumbs up, and she meant it.'], ['Elite 35P', 'He has been a fan since the first stream.'], ['Miko in Glasses', 'She’s much more elite with these on.']);
CUPS.push({ id: 'ark', n: 'Elite Pink', a: '#ffb3cf', b: '#ff8fb8', rim: '#ffffff', bonus: 'You have 35 more max health, and your critical chance is 3.5% higher.', how: 'Beat Miko the Ark of Heavens.', ok: m => m.foes.migo > 0 });
PATTERN.ark = () => { for (const [x, y, s] of [[-14, -8, 1], [2, -10, .7], [-4, 1, .8]]) { g.save(); g.translate(x, y); g.scale(s, s); blossom(0, 0, 5); g.restore() } stroke('#e0344f', 1.8, 'M-24 -14 Q-7 -9 11 -14') };
Object.assign(FRIENDS, {
  bell: ['You may stay, as long as you wipe your feet.', 'I still sing every morning, but I do it more quietly now.', 'I shook somebody’s hand and I had to say sorry afterwards.'],
  migo: ['Would you like to visit the shrine? There’s room for everyone.', 'I’ve looked down at this plaza so many times, and I never once came to see it.', 'Nobody has ever beaten me before, because I’m elite. I’m still thinking about it.']
});

/* ---------- foes ---------- */
Object.assign(AI, {
  halo(f, d, a, go, dt, to) { if (f.st === 'chase') { if (d > 300) go(f.spd); else if (d < 170) go(-f.spd); else go(f.spd, a + Math.PI / 2 * (f.ph % 8 < 4 ? 1 : -1)); if (f.t <= 0 && d < 460) to('wind', .5) } else if (f.t <= 0) { const n = f.elite ? 14 : extraFire(4) ? 12 : 9, r = f.n = (f.n || 0) + 1; for (let i = 0; i < n; i++) shoot(f, (i + r % 2 / 2) / n * TAU, 165, 8, f.dmg * .75); as('eshot').snd(680, .14, 'sine', .05, 990); r % (knows(6) ? 3 : 2) ? to('wind', .38) : to('chase', rnd(2, 3)) } },
  plume(f, d, a, go, dt, to) {
    if (f.st === 'chase') { go(f.spd, a + Math.sin(f.ph * 2.4) * .9); if (d < 300 && f.t <= 0) { to('wind', .42); f.a = a } } else if (f.st === 'wind') { if (f.t <= 0) { to('go', .5); f.fire = 0 } }
    else if (f.st === 'go') { go(600, f.a); if (d < f.r + p.r) bonk(f, f.a); if ((f.fire -= dt) <= 0) { f.fire = f.elite ? .07 : extraFire(3) ? .09 : .12; if (shots.length < 500) shots.push({ x: f.x, y: f.y, vx: 0, vy: 0, r: 8, t: 5, d: f.dmg * .7, k: f.kind, by: f, wait: .9, v: shotV(f, 290) }) } if (f.t <= 0) to('rest', .9) } else if (f.t <= 0) to('chase', rnd(.6, 1.4))
  },
  chime(f, d, a, go, dt, to) {
    if (f.st === 'chase') { go(f.spd); if (d < 330 && f.t <= 0) { to('wind', .5); f.n = 0; f.tell = { x: p.x, y: p.y, r: 50 } } } else if (f.st === 'wind') { if (f.t <= 0) { to('go', .36); f.sx = f.x; f.sy = f.y } }
    else if (f.st === 'go') { const u = clamp(1 - f.t / .36, 0, 1), q = f.tell; f.x = f.sx + (q.x - f.sx) * u; f.y = f.sy + (q.y - f.sy) * u; f.z = Math.sin(u * Math.PI) * 60; if (f.t <= 0) { f.z = 0; ring(f.x, f.y, 50, '#ffd257'); as('eheal').snd(1050, .3, 'sine', .06, 1040); if (dist(f, p) < 58) bonk(f, a); for (let i = 0; i < 6; i++) shoot(f, i / 6 * TAU + f.n, 175, 8, f.dmg * .7); if (++f.n < (f.elite ? 4 : 2) + knows(4)) { to('wind', .3); f.tell = { x: p.x, y: p.y, r: 50 } } else { f.tell = null; to('rest', 1.5) } } } else if (f.t <= 0) to('chase', rnd(.4, 1))
  },
  mochi(f, d, a, go, dt, to) { if (f.st === 'chase') { go(f.spd * (.5 + Math.abs(Math.sin(f.ph * 3)))); if (d < 150 && f.t <= 0) { to('wind', .5); f.tell = { x: p.x, y: p.y, r: f.r * 2.3 } } } else if (f.st === 'wind') { if (f.t <= 0) { to('go', .4); f.sx = f.x; f.sy = f.y } } else if (f.st === 'go') { const u = clamp(1 - f.t / .4, 0, 1), q = f.tell; f.x = f.sx + (q.x - f.sx) * u; f.y = f.sy + (q.y - f.sy) * u; f.z = Math.sin(u * Math.PI) * 46; if (f.t <= 0) { f.z = 0; ring(f.x, f.y, q.r, '#ffb3cf'); as('eslam').snd(120, .2, 'sine', .08, 60); if (dist(f, p) < q.r + 6) bonk(f, a); if (!f.mini && extraFire(3)) for (let i = 0; i < 6; i++) shoot(f, i / 6 * TAU + f.ph, 165, 8, f.dmg * .6, { t: 2.2 }); f.tell = null; to('rest', 1.1) } } else if (f.t <= 0) to('chase', rnd(.3, .9)) },
  harp(f, d, a, go, dt, to) { if (f.st === 'chase') { if (d > 420) go(f.spd); if (f.t <= 0 && d < 620) { to('wind', .9); const n = f.elite || knows(5) ? 5 : 3; for (let i = 0; i < n; i++) beams.push({ f, by: f, a: a + (i - (n - 1) / 2) * .28, turn: 0, len: 760, w: 15, warn: .85, t: .3, d: f.dmg }); as('ebeam').snd(520, .3, 'triangle', .05, 780) } } else if (f.t <= 0) to('chase', rnd(1.7, 2.6)) }
});
function splitMochi(f) { if (f.kind !== 'mochi' || f.mini || stage.done) return; for (const s of knows(6) ? [-1, 0, 1] : [-1, 1]) { const q = foe('mochi', clamp(f.x + s * 24, 40, mapW - 40), f.y, f.camp); q.mini = 1; q.called = !f.elite; q.r = f.r * .66; q.max = q.hp = f.max * .36; q.st = 'chase'; q.t = rnd(.4, .9); q.kx = s * 260; foes.push(q) } }

/* ---------- new attacks ---------- */
Object.assign(MOVES, {
  twin: { w: .55, go(f, o) { const m = o.m || 3; for (let i = 0; i < m; i++) { shoot(f, f.n * .15 + i * TAU / m, o.v || 185, 8, f.dmg * .65); shoot(f, -f.n * .15 + i * TAU / m + .5, (o.v || 185) * .82, 8, f.dmg * .65) } if (f.n % 5 === 0) as('eshot').snd(420, .06, 'triangle', .03); return f.n >= (o.k || 34) ? -1 : o.g || .1 } },
  /* oars: a line of light walks across the deck, with one place to stand or one slide to make */
  oars: { w: .4, go(f, o) { const k = o.k || 8, side = (f.oar ??= Math.random() < .5 ? 0 : 1), x = 90 + (side ? k - 1 - f.n : f.n) * (mapW - 180) / (k - 1); beams.push({ by: f, x, y: 20, a: Math.PI / 2, turn: 0, len: mapH, w: 30, warn: .85, t: .4, d: f.dmg, c: 0 }); if (f.n % 2 === 0) as('ebeam').snd(240, .2, 'sawtooth', .035, 520); if (f.n + 1 >= k) { f.oar = undefined; return -1 } return o.g || .28 } },
  toll: { w: .6, go(f, o) { const n = o.n || 26, hole = Math.random() * n | 0, hold = o.hold || 3; for (let i = 0; i < n; i++) { let gap = 0; for (let q = 0; q < hold; q++) if ((hole + q) % n === i || (hole + q + (n >> 1)) % n === i) gap = 1; if (!gap) shoot(f, i / n * TAU, o.v || 200, 11, f.dmg * .8, { t: 6 }) } ring(f.x, f.y, 120, '#ffd257'); as('ehome').snd(196, 1, 'sine', .1, 194); bump(5); return f.n + 1 >= (o.k || 4) ? -1 : o.g || .62 } },
  wings: { w: .5, go(f, o) { const u = f.n / (o.k || 22), n = o.m || 2; for (const s of [-1, 1]) for (let i = 0; i < n; i++) shoot(f, Math.PI / 2 + s * (.2 + u * 2.6) + i * .09 * s, (o.v || 250) - i * 40, 8, f.dmg * .7); if (f.n % 4 === 0) as('eshot').snd(560, .06, 'sine', .035, 300); return f.n >= (o.k || 22) ? -1 : o.g || .07 } }
});
Object.assign(SCORES, {
  bell: { rest: .52, near: 200, poke: .62, phases: [
    [1, [['toll', { k: 5, g: .54 }], ['hop', { k: 4, r: 108, n: 12, w: .3 }], ['wings', { k: 26, m: 3 }], ['stars', { n: 13, k: 3, g: .85 }], ['charge', { k: 4, v: 900, end: 10 }], ['twin', { m: 3, k: 36 }]]],
    [.75, [['toll', { k: 6, g: .48, v: 222, n: 28 }], ['falls', { k: 5, v: 230, g: .92 }], ['cage', { k: 3, g: 1.45 }], ['oars', { k: 8 }], ['pulse', { k: 4, gaps: 3, g: .82 }], ['call', { kinds: ['chime', 'halo'], n: 3 }]], 'Kanata is singing louder!', .82, ['ring', { n: 6, v: 122 }, 1.6]],
    [.5, [['hop', { k: 6, r: 112, n: 14, w: .25 }], ['jets', { n: 4, k: 5, c: '#ffe7a0' }], ['twin', { m: 4, k: 46 }], ['orbit', { n: 16, rings: 2, hold: 2.2, aim: 1 }], ['wings', { k: 30, m: 4, g: .06 }], ['limelight', { t: 7, v: 118 }]], 'The whole choir is singing with her!', .73, ['rain', { n: 1, v: 210 }, .38]],
    [.25, [['toll', { k: 8, g: .4, v: 238, n: 32 }], ['hands', { m: 4, turn: .48, dur: 5, c: '#ffe7a0', with: 1 }], ['charge', { k: 6, v: 990, end: 12, w: .25 }], ['stars', { n: 15, k: 4, g: .7 }], ['oars', { k: 10, g: .22 }], ['flower', { n: 20, k: 7, g: .33, c: 1.1 }], ['wings', { k: 34, m: 4, g: .055 }]], 'She’s ringing every bell in the sky!', .61, ['ring', { n: 8, v: 135 }, 1.1]]] },
  migo: { rest: .62, near: 210, poke: .6, phases: [
    [1, [['charge', { k: 3, v: 900, w: .36, end: 12, trail: 1 }], ['wings', { k: 26, m: 3 }], ['twin', { m: 3, k: 38 }], ['toll', { k: 5, g: .55 }], ['oars', { k: 8 }], ['hop', { k: 3, r: 115, n: 14, w: .32 }]]],
    [.8002, [['curtain', { k: 5, v: 250, g: .88 }], ['stars', { n: 14, k: 3, g: .8 }], ['charge', { k: 4, v: 960, w: .3, end: 14, trail: 1 }], ['flower', { n: 18, k: 6, g: .36 }], ['oars', { k: 9, g: .24 }], ['homing', { n: 7, k: 2, v: 170 }]], 'Miko is calling the whole shrine to help her!', .82],
    [.6002, [['toll', { k: 7, g: .44, v: 235, n: 30 }], ['cage', { k: 3, g: 1.35, v: 104 }], ['twin', { m: 4, k: 46 }], ['jets', { n: 4, k: 5, g: .62 }], ['wings', { k: 30, m: 4, g: .055 }], ['hop', { k: 5, r: 118, n: 14, w: .24 }]], 'The whole sky is moving with her!', .74, ['rain', { n: 1, v: 200 }, .42]],
    [.4002, [['hands', { m: 3, turn: .55, dur: 5, with: 1 }], ['falls', { k: 6, v: 240, g: .85 }], ['charge', { k: 6, v: 1020, w: .24, end: 14, trail: 1 }], ['flower', { n: 22, k: 7, g: .32, c: 1.1 }], ['oars', { k: 10, g: .2 }], ['homing', { n: 9, k: 3, v: 180 }]], 'Miko is angry, and the light is getting brighter!', .66, ['rain', { n: 1, v: 215 }, .32]],
    [.2002, [['hands', { m: 4, turn: .48, dur: 5.5, with: 1 }], ['twin', { m: 5, k: 60, v: 195 }], ['cage', { k: 4, g: 1.1, v: 112 }], ['toll', { k: 9, g: .36, v: 250, n: 32 }], ['curtain', { k: 7, v: 270, g: .74 }], ['wings', { k: 36, m: 4, g: .05 }], ['charge', { k: 7, v: 1080, w: .2, end: 14, trail: 1 }]], 'This is everything she has left!', .55, ['rain', { n: 1, v: 235 }, .22]]] }
});
BOSS.bell = perform;

/* Between phases nothing can hurt Migo. You have to last until her light runs out. */
const VOYAGE = [
  { t: 18, s: 'Miko is calling the wind. You can’t hurt her until it stops!' }, { t: 20, s: 'The sky is flooding. Get to the clouds!' },
  { t: 20, s: 'Miko is shining too brightly to touch. Keep moving!' }, { t: 26, s: 'This is the last flood. You just have to live through it!' }
];
let flood = null;
BOSS.migo = (f, d, a, go, dt, to) => {
  if (f.leg === undefined) { f.leg = 0; f.floor = f.max * .8; /* the camera moves back, so that you can see everything she throws */ if (stage.type === 'boss') stage.fit = { x: 0, y: 0, w: mapW, h: mapH + 60 } }
  if (f.safe && !f.voy) { const v = VOYAGE[f.leg]; f.voy = v.t; f.voyN = 0; f.voyT = 1.6; f.voyU = .8; f.tell = f.line = null; f.dashT = f.hopT = 0; f.pull = 0; f.z = 0; shots = shots.filter(s => s.mine); beams = []; f.sc = f.ch = f.ice = f.stun = 0; f.dx0 = f.x; f.dy0 = f.y; f.rise = 1; say(v.s, 3); bump(14); as('rise').tune(523, 659, 784, 1047); for (const q of foes) if (q !== f && !q.dead) { q.dead = true; puff(q.x, q.y, '#ffe6ef', 8) } }
  if (!f.voy) { perform(f, d, a, go, dt, to); shrineSky(f, dt, a, f.leg); return }
  f.sc = 0; f.voy -= dt; f.x += (mapW / 2 - f.x) * Math.min(1, dt * 2.4); f.y += (mapH * .42 - f.y) * Math.min(1, dt * 2.4); if (d < f.r + p.r - 4 && f.voy < VOYAGE[f.leg].t - 1.5) bonk(f, a);
  if (f.voy <= 0) { f.voy = 0; f.safe = 0; f.leg++; f.floor = f.leg < 4 ? f.max * (.8 - f.leg * .2) : 0; flood = null; beams = []; shots = shots.filter(s => s.mine); f.hp -= 1; f.st = 'rest'; f.t = 2.6; ring(f.x, f.y, 200, '#ffd257'); puff(f.x, f.y, '#ffb3cf', 40, 360, 8); as('mad').tune(784, 659, 523); say('Her light has gone out! Now’s your chance!', 1.8); f.phase = f.leg; f.mad = true; const line = SCORES.migo.phases[f.leg][2]; after(2.2, () => { if (!f.dead) say(line, 2) }); f.lull = 2.6; return }
  /* patterns borrow the ordinary attacks, one beat at a time */
  const beat = (k, o) => { const n = f.n; f.n = f.voyN++; MOVES[k].go(f, o, a, d); f.n = n }, leg = f.leg; f.voyT -= dt; f.voyU -= dt;
  if (f.voy < 1.2) return; shrineSky(f, dt, a, leg + 5);
  if (leg === 0) { if (f.voyT <= 0) { f.voyT = 1.1; beat(f.voyN % 3 === 2 ? 'falls' : 'curtain', { v: 240, gap: 66 }) } if (f.voyU <= 0) { f.voyU = 1.5; for (const s of [-.16, 0, .16]) shoot(f, a + s, 290, 9, f.dmg * .65) } }
  if (leg === 1) { if (!flood) startFlood(f, [3, 2, 2, 1][Math.min(3, f.wave = (f.wave ?? -1) + 1)], 96); if (f.voyT <= 0) { f.voyT = 1.35; beat('ring', { n: 20, v: 155, k: 99 }) } }
  if (leg === 2) { if (!f.lit) { f.lit = 1; for (let i = 0; i < 5; i++) beams.push({ f, a: .4 + i * TAU / 5, turn: .36, len: 1100, w: 26, warn: 1.2, t: f.voy - 1.6, d: f.dmg * .9 }) } if (f.voyT <= 0) { f.voyT = 1.25; beat('flower', { n: 16, v: 155, c: .7, k: 99 }) } if (f.voyU <= 0) { f.voyU = 3.4; beat('homing', { n: 3, v: 150, k: 99 }) } }
  if (leg === 3) { if (!flood) startFlood(f, [2, 2, 1, 1, 1][Math.min(4, f.wave2 = (f.wave2 ?? -1) + 1)], 92); if (f.voyU <= 0) { f.voyU = .2; beat('rain', { n: 1, v: 210, k: 999 }) } if (f.voyT <= 0) { f.voyT = .24; const n = f.voyN++; for (let i = 0; i < 3; i++) shoot(f, n * .19 + i * TAU / 3, 160, 8, f.dmg * .65) } }
};
/* the flood: everywhere but the clouds is about to be underwater. Every cloud starts close enough to reach. */
function startFlood(f, n, r) {
  const isles = []; for (let k = 0; k < 90 && isles.length < n; k++) { const b = rnd(0, TAU), D = isles.length ? rnd(180, 520) : rnd(170, 330), x = clamp(p.x + Math.cos(b) * D, 130, mapW - 130), y = clamp(p.y + Math.sin(b) * D, 150, mapH - 120); if (Math.hypot(x - f.x, y - f.y) > f.r + r + 20 && isles.every(q => Math.hypot(q.x - x, q.y - y) > r * 2 + 30) && Math.hypot(x - p.x, y - p.y) > 90) isles.push({ x, y, r }) }
  if (!isles.length) isles.push({ x: 160, y: mapH / 2, r }); flood = { warn: 2.3, m: 2.3, on: 1.25, isles, d: f.dmg, by: f }; as('flood').snd(140, 1.6, 'sine', .08, 300);
}
function floodTick(dt) {
  if (!flood) return; if (!boss || !isMiko(boss) || boss.dead) { flood = null; return } if (flood.warn > 0) { flood.warn -= dt; if (flood.warn <= 0) { bump(10); as('eslam').snd(90, .9, 'sawtooth', .1, 50) } return }
  flood.on -= dt; if (!flood.isles.some(q => Math.hypot(q.x - p.x, q.y - p.y) < q.r + 6)) ouch(flood.d * 1.15, Math.PI / 2, flood.by, 'flood'); if (flood.on <= 0) flood = null;
}
function drawFlood() {
  if (!flood) return; const F = flood, on = F.warn <= 0, u = on ? 1 : 1 - F.warn / F.m; g.save(); g.beginPath(); g.rect(0, 0, mapW, mapH); for (const q of F.isles) { g.moveTo(q.x + q.r, q.y); g.arc(q.x, q.y, q.r, 0, TAU, true) } g.fillStyle = DANGER; g.globalAlpha = on ? .62 : .12 + u * .26; g.fill('evenodd'); g.globalAlpha = 1;
  for (const q of F.isles) { g.globalAlpha = .55; for (let i = 0; i < 7; i++) ell(q.x + Math.cos(i * TAU / 7) * q.r * .6, q.y + Math.sin(i * TAU / 7) * q.r * .6, q.r * .36, q.r * .34, '#ffffff'); g.globalAlpha = 1; g.strokeStyle = '#2a0510'; g.lineWidth = 8; g.beginPath(); g.arc(q.x, q.y, q.r, 0, TAU); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 4.5; g.stroke(); if (!on) { g.strokeStyle = '#ffd257'; g.lineWidth = 6; g.beginPath(); g.arc(q.x, q.y, q.r + 9, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); g.stroke() } } g.restore();
}

/* ---------- loops ---------- */
const loopN = () => p?.loop || 0, /* how far past the start of the first loop you are, counted in loops */ loopFar = () => loopN() - 1 + Math.min(1, p.idx / (STG * 7)),
  /* health and damage grow exponentially from there, a little with every room, because builds snowball too */
  loopHp = () => loopN() ? 5 * 7 ** loopFar() ** 1.35 : 1, loopDmg = () => loopN() ? 1.6 * 2.1 ** loopFar() : 1,
  /* loops are for fun and not for coins: a quarter as many in the first one, and half as many again in each one after that */ loopPay = () => loopN() ? .25 * .5 ** (loopN() - 1) : 1,
  farOf = (l, i) => l * 1000 + i + 1, farText = n => n > 1000 ? `Loop ${n / 1000 | 0}, room ${n % 1000}` : n ? `Room ${n}` : 'None';
function nextLoop(night) { p.loop = loopN() + 1; p.idx = 0; p.route = [0]; p.nite = [night ? 1 : 0]; p.hiveN = 0; p.hiveAt = -1; p.curG = p.lvSeen = undefined; p.side = null; p.sawMirror = false; p.hives = 0; p.thumb = -1; p.twist = null; p.reward = 'perk'; p.mapAt = -1; loadStage(0); say(`Welcome to loop ${p.loop}. Everything is a lot stronger this time, and there are far fewer coins.`, 3) }
/* once there are no perks left to learn, these three go on forever */
const ENDLESS = [{ id: 'pow', w: '', n: 'A little stronger', d: 'You deal 10% more damage. You can take this as many times as you like.', max: 1e9 }, { id: 'vit', w: '', n: 'A little tougher', d: 'You have 10% more max health. You can take this as many times as you like.', max: 1e9 }, { id: 'swi', w: '', n: 'A little quicker', d: 'You swing 8% faster. You can take this as many times as you like.', max: 1e9 }];
const more = k => p.more?.[k] || 0;

/* ---------- drawings ---------- */
function blossom(x, y, r, c = '#fff', m = '#ffd257') { for (let i = 0; i < 5; i++) { const a = i * TAU / 5 - Math.PI / 2; ell(x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62, r * .46, r * .46, c) } ell(x, y, r * .26, r * .26, m) }
const wing = (s, k = 0) => { for (let i = 3; i >= 0; i--) { g.save(); g.rotate(-.25 - i * .3 - k); ell(s * (.52 + i * .07), 0, s * (.52 + i * .05), s * .17, i % 2 ? '#ffe6ef' : '#ffffff'); g.restore() } };
const haloArt = (x, y, r) => { g.strokeStyle = '#c08a35'; g.lineWidth = r * .3; g.beginPath(); g.ellipse(x, y, r, r * .34, 0, 0, TAU); g.stroke(); g.strokeStyle = '#ffe08a'; g.lineWidth = r * .18; g.stroke() };
Object.assign(SPRITE, {
  halo(f) { const b = Math.sin(f.ph * 3) * 3; ell(0, 7 + b, 21, 8, '#ff8fb8'); ell(0, 4 + b, 21, 8, '#fff'); ell(0, 3 + b, 14, 5, '#ffd9e6'); frown(0, 3 + b, 5); haloArt(0, -14 + b, f.st === 'wind' ? 15 + Math.sin(f.ph * 30) * 2 : 12); for (const s of [-1, 1]) { g.save(); g.translate(s * 17, 1 + b); g.scale(s * .5, .5); wing(24, Math.sin(f.ph * 9) * .3); g.restore() } },
  plume(f) { g.save(); g.rotate(f.st === 'go' ? 1.3 : .35 + Math.sin(f.ph * 5) * .1); line('#e0344f', 5, 0, 24, 0, 4); ell(0, 25, 4, 4, '#ffd257'); for (let i = 0; i < 7; i++) { g.save(); g.translate(0, 2); g.rotate(-1.2 + i * .4 + Math.sin(f.ph * 8 + i) * .08); ell(0, -13, 5, 13, i % 2 ? '#ffb3cf' : '#ffffff'); g.restore() } ell(0, 0, 9, 8, '#ff8fb8'); frown(-1, 0, 4); g.restore() },
  chime(f) { g.save(); g.rotate(Math.sin(f.ph * 7) * .16); stroke('#e0344f', 3.5, 'M0 -16 Q-13 -27 -15 -16 Q-12 -9 0 -16 Q13 -27 15 -16 Q12 -9 0 -16'); ell(0, 3, 17, 17, '#ffd257'); ell(-5, -4, 6, 5, '#fff0b3'); line('#c08a35', 3, -16, 4, 16, 4); ell(0, 13, 3.6, 3.6, '#7a4a1c'); line('#7a4a1c', 3, 0, 13, 0, 20); frown(0, -2, 5); g.restore() },
  mochi(f) { const s = 1 + Math.sin(f.ph * 6) * .05; ell(0, 11, 23, 9, '#d97a9e'); ell(0, 4, 22 * s, 17 / s, '#ffb3cf'); ell(-7, -4, 8, 5, '#ffd9e6'); poly('#5f9a62', 'M-23 5 Q-12 -4 0 8 Q12 -4 23 5 Q22 20 0 20 Q-22 20 -23 5Z'); stroke('#3f7a4a', 1.6, 'M-18 10 Q-8 6 0 14 Q8 6 18 10'); ell(0, -13, 5, 4, '#ff5c86'); frown(0, -1, 5) },
  harp(f) { const w = f.st === 'wind'; ell(0, 23, 18, 5, '#c08a35'); stroke('#ffd257', 7, 'M-15 22 L-15 -20 Q-4 -31 4 -20 Q12 -10 20 -18 Q20 4 -11 21'); for (let i = 0; i < 5; i++) line(w ? '#ff1744' : '#fff', 1.8, -10 + i * 6, -19 + i * 3 + (w ? Math.sin(f.ph * 60 + i) * 1.5 : 0), -10 + i * 6, 17 - i * 5); ell(-15, -22, 6, 6, '#fff'); blossom(-15, -22, 7, '#ff8fb8'); frown(-15, 2, 3); g.save(); g.translate(-18, 0); g.scale(-.6, .6); wing(26, Math.sin(f.ph * 5) * .2); g.restore() },
  bell(f) {
    const s = Math.sin(f.ph * 3) * (f.st === 'act' ? .13 : .05), fl = Math.sin(f.ph * 5) * .22; for (const q of [-1, 1]) { g.save(); g.translate(q * 34, -18); g.scale(q, 1); wing(52, fl); g.restore() } haloArt(0, -74, 24); g.save(); g.rotate(s); ell(0, 46, 9, 9, '#a8752a'); ell(-2, 44, 4, 4, '#ffe9a8');
    poly('#ffe08a', 'M0 -56 Q30 -54 34 -10 Q36 22 54 38 L-54 38 Q-36 22 -34 -10 Q-30 -54 0 -56Z'); poly('#e8b23f', 'M12 -54 Q30 -48 34 -10 Q36 22 54 38 L20 38 Q20 -10 12 -54Z'); ell(0, 38, 54, 9, '#fff0b3'); ell(0, 39, 46, 6, '#8a5a1c'); stroke('#ffffff', 6, 'M-35 6 Q0 16 35 6'); stroke('#ff8fb8', 3, 'M-35 6 Q0 16 35 6'); for (const x of [-22, 0, 22]) blossom(x, 20 + (x ? -1 : 2), 8, '#ff8fb8', '#fff'); ell(-15, -32, 6, 12, '#fff6d6', .3);
    stroke('#e0344f', 7, 'M0 -56 Q-26 -78 -30 -58 Q-26 -44 0 -56 Q26 -78 30 -58 Q26 -44 0 -56'); ell(0, -56, 7, 6, '#ff5c86'); eyes(-6, -14, .9); stroke(K, 3.4, f.mad ? 'M-6 2 q7 -6 14 0' : 'M-5 1 h12'); g.restore()
  },
  migo(f) {
    const b = Math.sin(f.ph * 1.8) * 4, fl = Math.sin(f.ph * 3.2) * .16, up = f.voy > 0 ? 1 : 0; g.save(); g.translate(0, b);
    /* clouds she sails on */
    for (const [x, y, r] of [[-62, 58, 20], [-30, 66, 24], [6, 68, 26], [42, 62, 22], [70, 54, 15]]) ell(x, y, r, r * .55, '#ffffff'); for (const [x, y, r] of [[-46, 64, 17], [18, 72, 20], [58, 62, 14]]) ell(x, y, r, r * .5, '#ffe0ec');
    /* far wing, mast, sails */
    g.save(); g.translate(-10, 6); g.scale(-1, 1); g.rotate(-.35); wing(78, fl); g.restore(); line('#fff3f8', 7, -4, 14, -4, -86); line('#d9a0b8', 2.4, -2, 14, -2, -86);
    poly('#ffffff', 'M2 -82 Q58 -62 44 -8 Q22 -16 2 -10Z'); poly('#ffd9e6', 'M2 -82 Q34 -58 26 -12 Q12 -14 2 -10Z'); blossom(27, -40, 15, '#ff8fb8', '#ffd257'); poly('#ff8fb8', 'M-10 -74 Q-48 -52 -44 -8 Q-26 -16 -10 -10Z'); poly('#ffb3cf', 'M-10 -74 Q-26 -50 -26 -13 Q-18 -14 -10 -10Z'); poly('#e0344f', `M-4 -86 L${-32 + fl * 20} -94 L-4 -101Z`); ell(-4, -87, 5, 5, '#ffd257'); haloArt(-2, -112, 21);
    /* the little house on deck, with a red roof */
    box('#fff6fa', -44, -10, 26, 24, 3); poly('#e0344f', 'M-50 -8 L-31 -24 L-12 -8Z'); box('#ffd257', -35, 0, 8, 14, 3);
    /* hull: pink above, white below, gold rail, red cord with a bell at the prow */
    poly('#ff9fc2', 'M-78 6 Q-84 -10 -92 -14 Q-66 -4 -60 8 L62 8 Q84 0 94 -26 Q104 12 60 46 Q0 64 -46 48 Q-74 34 -78 6Z'); poly('#ffffff', 'M-72 24 Q0 44 86 16 Q78 34 60 46 Q0 64 -46 48 Q-64 38 -72 24Z'); poly('#f0739c', 'M-60 8 L62 8 Q76 3 84 -8 Q80 14 60 18 L-60 18 Q-72 14 -78 6Z'); stroke('#ffd257', 5, 'M-78 5 Q-66 9 -58 9 L60 9 Q80 4 92 -20'); stroke('#ffd9e6', 3, 'M-66 31 Q0 50 80 25');
    for (const [x, y, r] of [[-52, 33, 7], [-34, 41, 5.5], [70, 24, 6]]) blossom(x, y, r, '#ff8fb8', '#ffd257'); stroke('#e0344f', 6, 'M84 -8 Q70 -26 64 -10 Q68 0 84 -8 Q94 -28 104 -14 Q102 -2 84 -8'); line('#e0344f', 3.5, 82, -6, 76, 10); line('#e0344f', 3.5, 86, -6, 92, 9); ell(84, 2, 9, 9, '#ffd257'); line('#a8752a', 2, 76, 3, 92, 3); ell(84, 7, 2, 2, '#7a4a1c');
    /* near wing and face: her eyes are green */
    g.save(); g.translate(-30, 16); g.scale(-1, 1); g.rotate(.18); wing(62, -fl); g.restore(); for (const x of [16, 42]) { ell(x, 26, 7.5, 9.5, '#fff'); ell(x + 1.5, 27, 5, 7, '#2f9e78'); ell(x + 1.5, 28.5, 2.6, 4, '#123b2e'); ell(x + 3, 23.5, 2, 2.4, '#fff') } if (f.mad) { line('#a8325c', 3.5, 7, 13, 21, 18); line('#a8325c', 3.5, 51, 12, 37, 17) } ell(6, 36, 5, 3, '#ff5c86'); ell(53, 34, 5, 3, '#ff5c86'); stroke('#a8325c', 3, f.mad ? 'M24 41 q6 -5 12 0' : 'M24 38 q6 5 12 0'); g.restore();
    if (up) { g.save(); g.globalAlpha = .2 + Math.sin(f.ph * 6) * .06; ell(0, -8, 122, 118, '#fff6d6'); g.globalAlpha = .95; g.strokeStyle = '#ffd257'; g.lineWidth = 5; g.beginPath(); g.ellipse(0, -8, 122, 118, 0, 0, TAU); g.stroke(); for (let i = 0; i < 8; i++) { const a = f.ph * .8 + i * TAU / 8; blossom(Math.cos(a) * 122, -8 + Math.sin(a) * 118, 11, i % 2 ? '#ff8fb8' : '#fff') } g.restore() }
  }
});
ICON.loop = () => { g.strokeStyle = '#ffdc7e'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 11, -.4, 4.6); g.stroke(); poly('#ffdc7e', 'M2 -18 L13 -9 L-1 -4Z') };
ICON.heaven = () => { g.save(); g.scale(.17, .17); SPRITE.migo({ ph: 0 }); g.restore() };
CARD_ART.push(
  () => { g.save(); g.rotate(.4); ell(0, 0, 13, 20, '#ffb3cf'); poly('#1b4450', 'M-4 -21 L0 -13 L4 -21Z'); stroke('#ff8fb8', 1.8, 'M0 -10 V14 M0 -2 L-6 4 M0 4 L6 9'); g.restore() },
  () => haloArt(0, 0, 21),
  () => { g.globalAlpha *= .5; box('#dff6fb', -16, -14, 32, 34, 7); g.globalAlpha /= .5; for (const [x, y, r] of [[-6, 4, 7], [2, 0, 9], [8, 6, 6]]) ell(x, y, r, r * .8, '#fff'); box('#c98a4c', -13, -21, 26, 8, 3) },
  () => { g.rotate(-.15); box('#fff6fa', -25, -13, 50, 26, 4); box('#ff8fb8', -25, -13, 14, 26, 4); blossom(-18, 0, 8); for (let i = 0; i < 3; i++) line('#d9a0b8', 2.5, -5, -5 + i * 6, 18 - i * 5, -5 + i * 6); g.rotate(.15) },
  () => { stroke('#e0344f', 4, 'M0 -14 Q-14 -26 -15 -14 Q-12 -8 0 -14 Q14 -26 15 -14 Q12 -8 0 -14'); ell(0, 5, 18, 18, '#ffd257'); ell(-6, -3, 6, 5, '#fff0b3'); line('#c08a35', 3, -17, 6, 17, 6); ell(0, 15, 3.6, 3.6, '#7a4a1c'); line('#7a4a1c', 3, 0, 15, 0, 22) },
  () => { stroke('#ff8fb8', 5, 'M0 -14 V20 M-18 6 Q-14 22 0 21 Q14 22 18 6 M-9 -5 H9'); g.strokeStyle = '#ff8fb8'; g.lineWidth = 4; g.beginPath(); g.arc(0, -19, 5, 0, TAU); g.stroke() }
);
