/* Penlight Knights: two harder roads, Hajime's dance hall and the guard dog manor of FUWAMOCO, with their foes and bosses.
   The sisters are two foes on the stage at the same time. duo.js looks after that, and the rooms and the bosses' tricks are in rooms-four.js. */
LEVELS.push(
  { name: 'Bancho Dance Hall', base: '#4b4578', alt: '#554e86', bush: '#231f42', top: '#c9b8ff', bloom: ['#c9b8ff', '#fff6e4', '#7de0e8'], ground: 'tile', patch: 'vent', root: 294, kinds: ['tabi', 'breakboo', 'ririka', 'ssrb', 'gust'], boss: 'hajime', road: 'Harder, extra perk' },
  { name: 'Guard Dog Manor', base: '#4a4468', alt: '#544d76', bush: '#241c38', top: '#ff9cc4', bloom: ['#ff9cc4', '#8fc8ff', '#fff6e4'], ground: 'tile', patch: 'toad', root: 311, kinds: ['fluffy', 'fuzzy', 'ankimo', 'gigipup', 'cork'], boss: 'fuwamoco', road: 'Harder, extra perk' },
  /* Mio's place, next to the Sakura Shrine. It has a map of its own and no foes, see sun.js */
  { name: 'The Sun', base: '#f6c65c', alt: '#f9d37c', bush: '#7cc0ea', top: '#fff3c8', bloom: ['#ffd257', '#fff6e4', '#ff9d6b'], ground: 'grass', patch: null, root: 262, kinds: ['ant'], boss: 'mio' }
);
Object.assign(FOES, {
  tabi: { n: 'Dancing Ina', hp: 48, dmg: 12, r: 20, spd: 60, xp: 17, coin: 2, d: 'She takes three quick steps in time with the music, and she throws a ring of shots on the fourth one.' },
  breakboo: { n: 'Breakdancing Biboo', hp: 56, dmg: 13, r: 21, spd: 70, xp: 18, coin: 2, d: 'She spins across the whole floor on her hands and bounces off the walls. She has to sit down for a moment afterwards.' },
  ririka: { n: 'Ichijou Ririka', hp: 44, dmg: 13, r: 19, spd: 74, xp: 17, coin: 2, d: 'She points at you from far away. The shots follow the red line, and they get faster on the way.' },
  fluffy: { n: 'Fluffy Ruffian', hp: 60, dmg: 13, r: 20, spd: 78, xp: 20, coin: 2, d: 'Fluffy Ruffians keep their distance and bark at you three times in a row.' },
  fuzzy: { n: 'Fuzzy Ruffian', hp: 66, dmg: 14, r: 20, spd: 92, xp: 20, coin: 2, d: 'Fuzzy Ruffians roll straight at you, and they come back once more after they hit a wall.' },
  ankimo: { n: 'Ankimo', hp: 118, dmg: 15, r: 24, spd: 40, xp: 26, coin: 3, d: 'He has his headphones on and turns the bass all the way up. Stay out of the red circle around him.' },
  gigipup: { n: 'Puppy Gigi', hp: 50, dmg: 14, r: 19, spd: 128, xp: 19, coin: 2, d: 'This puppy jumps at anybody who stands still. Every jump lands with a splash of shots.' },
  hajime: { n: 'Todoroki Hajime, the Bancho', r: 54, spd: 130, xp: 215, coin: 65, boss: 1, at: 8, hard: 1.16, bite: 1.1, d: 'She’s the smallest bancho you’ll ever meet, and nobody at this school can dance like she does.' },
  fuwamoco: { n: 'FUWAMOCO, the Guard Dogs', r: 48, spd: 105, xp: 345, coin: 115, boss: 1, at: 14, hard: 1.24, bite: .98, d: 'Fuwawa and Mococo guard this place together. If one of them has to sit down, the other one fights twice as hard.' },
  mococo: { n: 'Mococo Abyssgard, the Fuzzy One', r: 48, spd: 125, xp: 0, coin: 0, boss: 1, hidden: 1, at: 14, hard: 1.24, bite: .98, d: '' }
});
Object.assign(FRIENDS, {
  hajime: ['I’ll teach you that step if you teach me how to slide like that.', 'I’m not short. You’re standing too far away.', 'I practiced that routine two hundred times, so it’s fine that you missed one step.'],
  fuwamoco: ['Bau bau! You were a really good guest!', 'Mococo says that you can come back whenever you want. Fuwawa says that too.', 'We’re supposed to be scary guard dogs, so please tell everybody that we were scary.']
});
TOUR.splice(TOUR.indexOf('polka') + 1, 0, 'hajime'); TOUR.splice(TOUR.indexOf('shiori') + 1, 0, 'fuwamoco');

/* ---------- foes ---------- */
Object.assign(AI, {
  /* three steps and a pose, a little under half a second each */
  tabi(f, d, a, go, dt, to) {
    if (f.st === 'chase') { if (d > 330) go(f.spd * 1.5); if (f.t <= 0 && d < 520) { f.n = 0; to('go', .42); f.a = a + 1.3 } }
    else if (f.st === 'go') { go(f.t > .2 ? 330 : 0, f.a); if (d < f.r + p.r) bonk(f, a); if (f.t <= 0) { f.n++; if (f.n >= 3) to('wind', .5); else { f.a = f.n % 2 ? a - 1.3 : a + .3; to('go', .42) } } }
    else if (f.st === 'wind') { if (f.t <= 0) { const n = f.elite ? 14 : extraFire(2) ? 11 : 8; for (let i = 0; i < n; i++) shoot(f, i / n * TAU + f.ph, 190, 8, f.dmg * .7); as('eshot').snd(392, .16, 'triangle', .06, 784); if (knows(4) && !f.again) { f.again = 1; f.n = 0; f.a = a - 1.3; to('go', .42) } else { f.again = 0; to('rest', .9) } } }
    else if (f.t <= 0) to('chase', rnd(.5, 1.3))
  },
  /* one long spin that bounces off the walls */
  breakboo(f, d, a, go, dt, to) {
    if (f.st === 'chase') { go(f.spd); if (f.t <= 0 && d < 520) { to('wind', .6); f.a = a; f.line = { L: 420 } } }
    else if (f.st === 'wind') { if (f.t > .25) f.a = a; if (f.t <= 0) { f.line = null; to('go', knows(4) ? 2.3 : 1.8); f.fire = .2 } }
    else if (f.st === 'go') {
      go(420, f.a); if (f.x < f.r + 14 || f.x > mapW - f.r - 14) { f.a = Math.PI - f.a; f.x = clamp(f.x, f.r + 15, mapW - f.r - 15) } if (f.y < f.r + 36 || f.y > mapH - f.r - 14) { f.a = -f.a; f.y = clamp(f.y, f.r + 37, mapH - f.r - 15) }
      if (d < f.r + p.r + 3 && !(f.bt > T)) { f.bt = T + .6; bonk(f, f.a) } if ((f.fire -= dt) <= 0) { f.fire = f.elite ? .2 : .32; for (const s of [-1, 1]) shoot(f, f.a + s * 1.57, 130, 8, f.dmg * .6, { t: 2.6 }) } if (f.t <= 0) to('rest', 1.6)
    } else if (f.t <= 0) to('chase', rnd(.6, 1.4))
  },
  ririka(f, d, a, go, dt, to) {
    if (f.st === 'chase') { if (d < 260) go(-f.spd); else if (d > 420) go(f.spd); else go(f.spd * .6, a + 1.57); if (f.t <= 0 && d < 640) { to('aim', .85); f.a = a; f.line = { L: 700, shot: 1 } } }
    else if (f.st === 'aim') { if (f.t > .32) f.a = a; if (f.t <= 0) { f.line = null; const n = f.elite ? 7 : extraFire(3) ? 5 : 4; for (let i = 0; i < n; i++) after(i * .09, () => { if (!f.dead) shoot(f, f.a, 170, 9, f.dmg * .75, { acc: 1.5, t: 4 }) }); as('eshot').snd(620, .14, 'square', .05, 900); if (knows(5) && !f.again) { f.again = 1; to('aim', .6); f.a = a; f.line = { L: 700, shot: 1 } } else { f.again = 0; to('chase', rnd(1.6, 2.6)) } } }
  },
  fluffy(f, d, a, go, dt, to) {
    if (f.st === 'chase') { if (d < 210) go(-f.spd * 1.2); else if (d > 330) go(f.spd); else go(f.spd * .7, a + (f.ph % 6 < 3 ? 1.5 : -1.5)); if (f.t <= 0 && d < 500) { to('wind', .5); f.n = 0 } }
    else if (f.st === 'wind') { if (f.t <= 0) { const m = f.elite ? 5 : 3 + (extraFire(3) ? 1 : 0); for (let i = 0; i < m; i++) shoot(f, a + (i - (m - 1) / 2) * .26, 225 + f.n * 25, 9, f.dmg * .7); f.bau = .4; as('eshot').snd(330 + f.n * 60, .12, 'square', .05, 220); if (++f.n < 3) to('wind', .34); else to('chase', rnd(1.9, 2.8)) } }
  },
  fuzzy(f, d, a, go, dt, to) {
    if (f.st === 'chase') { go(f.spd, a + Math.sin(f.ph * 3) * .5); if (f.t <= 0 && d < 420) { to('wind', .55); f.a = a; f.n = 0; f.line = { L: 480 } } }
    else if (f.st === 'wind') { if (f.t > .2) f.a = a; if (f.t <= 0) { f.line = null; to('go', 1.15) } }
    else if (f.st === 'go') {
      go(560, f.a); if (d < f.r + p.r + 2 && !(f.bt > T)) { f.bt = T + .6; bonk(f, f.a) }
      if (f.x < f.r + 14 || f.x > mapW - f.r - 14 || f.y < f.r + 36 || f.y > mapH - f.r - 14 || f.t <= 0) { f.x = clamp(f.x, f.r + 15, mapW - f.r - 15); f.y = clamp(f.y, f.r + 37, mapH - f.r - 15); if (f.n++ < 1 + knows(5)) { for (let i = 0, n = f.elite ? 8 : 5; i < n; i++) shoot(f, i / n * TAU + f.ph, 160, 8, f.dmg * .55, { t: 3 }); to('wind', .4); f.a = a; f.line = { L: 480 } } else to('rest', 1.2) }
    } else if (f.t <= 0) to('chase', rnd(.7, 1.6))
  },
  ankimo(f, d, a, go, dt, to) {
    if (f.st === 'chase') { go(f.spd); if (f.t <= 0 && d < 400) { to('wind', .9); f.tell = { x: f.x, y: f.y, r: 122 } } }
    else if (f.st === 'wind') { if (f.t <= 0) { f.tell = null; ring(f.x, f.y, 122, '#ff5c86'); bump(5); as('eslam').snd(70, .35, 'sine', .1, 40); if (dist(f, p) < 122 + p.r * .5) bonk(f, a); const n = f.elite ? 16 : extraFire(3) ? 14 : 10; for (let i = 0; i < n; i++) shoot(f, i / n * TAU + f.ph, 170, 9, f.dmg * .6); if ((f.n = (f.n || 0) + 1) % (knows(4) ? 3 : 2)) { to('wind', .75); f.tell = { x: f.x, y: f.y, r: 122 } } else to('rest', 1.6) } }
    else if (f.t <= 0) to('chase', rnd(1, 2))
  },
  gigipup(f, d, a, go, dt, to) {
    if (f.st === 'chase') { go(f.spd, a + (d < 240 ? .9 : 0)); if (d < 300 && f.t <= 0) { to('wind', .5); f.tell = { x: p.x, y: p.y, r: 60 } } } else if (f.st === 'wind') { if (f.t <= 0) { to('go', .42); f.sx = f.x; f.sy = f.y } }
    else if (f.st === 'go') { const u = clamp(1 - f.t / .42, 0, 1), q = f.tell; f.x = f.sx + (q.x - f.sx) * u; f.y = f.sy + (q.y - f.sy) * u; f.z = Math.sin(u * Math.PI) * 60; if (f.t <= 0) { f.z = 0; f.tell = null; ring(f.x, f.y, 62, '#ffcf8a'); as('eslam').snd(200, .14, 'triangle', .06, 120); if (dist(f, p) < 66) bonk(f, a); const n = f.elite ? 9 : 5; for (let i = 0; i < n; i++) shoot(f, i / n * TAU, 165, 8, f.dmg * .55, { t: 3 }); if ((f.n = (f.n || 0) + 1) % (2 + knows(4))) { to('wind', .4); f.tell = { x: p.x, y: p.y, r: 60 } } else to('rest', 1.2) } } else if (f.t <= 0) to('chase', rnd(.5, 1.3))
  }
});
const rollArt = (k, H) => f => { const wind = f.st === 'wind'; g.save(); g.translate(0, -2 - (f.st === 'go' ? 0 : Math.abs(Math.sin(f.ph * 6)) * 4)); if (wind) g.translate(Math.sin(f.ph * 55) * 2, 0); if (f.st === 'go') g.rotate(f.ph * 15 * (Math.cos(f.a) < 0 ? -1 : 1)); else g.rotate(Math.sin(f.ph * 3) * .16); pic(k, H, H / 2, { hot: wind && Math.sin(f.ph * 28) > -.4 }); g.restore(); if ((f.bau || 0) > 0) { f.bau -= 1 / 60; pic('bau', 24, -26 - (.4 - f.bau) * 30, { x: 14 }) } };
Object.assign(SPRITE, {
  tabi: foeArt('tabi', 62), breakboo: foeArt('breakboo', 54), ririka: foeArt('ririka', 58, hop), fluffy: rollArt('fluffy', 46), fuzzy: rollArt('fuzzy', 46), gigipup: foeArt('gigipup', 50, hop),
  ankimo: foeArt('ankimo', 72, (f, foot) => { const k = 1 + Math.max(0, Math.sin(f.ph * 8)) * .05; squash(k, 1 / k, foot) }),
  hajime: bossArt('hajime', 142)
});
/* each sister has her own picture, and the two of them share one wherever only one picture fits */
const sisterArt = { fuwawa: bossArt('fuwawa', 138), mococo: bossArt('mococo', 138), both: bossArt('fuwamoco', 118) };
SPRITE.fuwamoco = SPRITE.mococo = f => sisterArt[f.who || 'both'](f);

/* ---------- attacks ---------- */
Object.assign(MOVES, {
  /* wide stripes of light across the floor. They swap places on every beat, so you have to step from one to the next */
  bands: { w: .4, start(f) { f.way = f.way ? 0 : 1 }, go(f, o) { const s = o.s || 270, odd = f.n % 2 * s / 2, down = f.way, L = down ? mapH : mapW; for (let x = s / 4 + odd - s; x < L + s; x += s) if (x > 6 && x < L - 6) beams.push(down ? { by: f, x: 0, y: x, a: 0, turn: 0, len: mapW, w: o.w || 92, band: o.warn || .95, warn: o.warn || .95, t: .26, d: f.dmg * .9 } : { by: f, x, y: 20, a: Math.PI / 2, turn: 0, len: mapH, w: o.w || 92, band: o.warn || .95, warn: o.warn || .95, t: .26, d: f.dmg * .9 }); as('ebeam').snd([262, 330, 392, 523][f.n % 4], .22, 'triangle', .07, 180); return f.n + 1 >= (o.k || 4) ? -1 : o.g || .95 } },
  /* dance steps: she slides to a new place on every beat and throws a small ring from there */
  shuffle: { w: .35, go(f, o, a) { if (f.n % 2 === 0) { f.dashV = o.v || 620; f.dashT = o.dur || .3; f.a = a + (f.n % 4 ? -1 : 1) * (o.side ?? 1.25); as('edash').snd(420, .12, 'triangle', .05, 640); return (o.dur || .3) + .04 } const n = o.n || 10; for (let i = 0; i < n; i++) shoot(f, a + (i + (f.n % 4 > 1 ? .5 : 0)) / n * TAU, o.s || 195, 9, f.dmg * .65); as('eshot').snd(520, .1, 'square', .05, 340); return (f.n + 1) / 2 >= (o.k || 4) ? -1 : o.g || .3 } },
  /* a spin on the floor: arms of shots that change direction half way */
  headspin: { w: .55, go(f, o) { const m = o.m || 4, h = (o.k || 40) / 2, u = f.n < h ? f.n : 2 * h - f.n; for (let i = 0; i < m; i++) shoot(f, u * (o.turn || .13) + i / m * TAU, o.v || 190, 9, f.dmg * .65); if (f.n % 5 === 0) as('eshot').snd(300 + u * 8, .06, 'square', .03); return f.n + 1 >= (o.k || 40) ? -1 : f.n + 1 === (h | 0) ? .45 : .09 } },
  /* barking: short wide arcs, one after the other */
  bau: { w: .4, go(f, o, a) { const n = o.n || 7, w = o.wide || .2; for (let i = 0; i < n; i++) shoot(f, a + (i - (n - 1) / 2) * w + (f.n % 2 ? w / 2 : 0), o.v || 225, 10, f.dmg * .7); f.barkT = .45; as('eshot').snd(f.who === 'mococo' ? 420 : 340, .13, 'square', .06, 230); return f.n + 1 >= (o.k || 4) ? -1 : o.g || .42 } },
  /* bones that spin away and come back */
  bones: { w: .5, go(f, o, a) { const n = o.n || 3; for (let i = 0; i < n; i++) shoot(f, a + (i - (n - 1) / 2) * (o.wide || .7), o.v || 330, 14, f.dmg * .85, { acc: -1.15, t: 1.75, bone: 1 }); after(1.55, () => { if (!f.dead && boss) for (const s of shots) if (s.bone && s.by === f && s.t < .4) { const b = Math.atan2(f.y - s.y, f.x - s.x); s.bone = 2; s.acc = 1.1; s.t = 2.4; s.vx = Math.cos(b) * 150; s.vy = Math.sin(b) * 150 } }); as('edash').snd(260, .2, 'triangle', .06, 520); return f.n + 1 >= (o.k || 2) ? -1 : o.g || .9 } }
});

/* the stripes are drawn as wide as they really are, and they fill up until they light up */
const drawBeamsBand = drawBeams; drawBeams = function () {
  const all = beams, l = all.filter(b => b.band); if (!l.length) return drawBeamsBand(); for (const b of l) { const up = b.a > 1, w = b.w, x = up ? b.x - w / 2 : 0, y = up ? 0 : b.y - w / 2, W1 = up ? w : mapW, H1 = up ? mapH : w, on = b.warn <= 0, u = on ? 1 : 1 - b.warn / b.band; g.globalAlpha = on ? .8 : .14; g.fillStyle = DANGER; g.fillRect(x, y, W1, H1); if (!on) { g.globalAlpha = .3; if (up) g.fillRect(x + w / 2 - w * u / 2, y, w * u, H1); else g.fillRect(x, y + w / 2 - w * u / 2, W1, w * u) } g.globalAlpha = on ? 1 : .55 + u * .4; g.strokeStyle = on ? '#fff' : u > .7 ? '#fff' : '#ff8f9f'; g.lineWidth = on ? 7 : 3; g.beginPath(); if (up) { g.moveTo(x, y); g.lineTo(x, y + H1); g.moveTo(x + w, y); g.lineTo(x + w, y + H1) } else { g.moveTo(x, y); g.lineTo(x + W1, y); g.moveTo(x, y + w); g.lineTo(x + W1, y + w) } g.stroke(); g.globalAlpha = 1 }
  beams = all.filter(b => !b.band); drawBeamsBand(); beams = all
};

Object.assign(SCORES, {
  /* Hajime never stands still for long. Everything she does has a beat to it */
  hajime: { rest: .7, near: 180, poke: .95, phases: [
    [1, [['shuffle', { k: 4, n: 9 }], ['bands', { k: 4 }], ['headspin', { m: 3, k: 34 }], ['hop', { k: 3, r: 92, n: 9 }], ['call', { kinds: ['tabi'], n: 2 }]]],
    [.64, [['shuffle', { k: 5, n: 11, v: 680 }], ['bands', { k: 6, g: .85, warn: .88 }], ['headspin', { m: 4, k: 40 }], ['charge', { k: 4, v: 860, w: .32, end: 8 }], ['pulse', { k: 3, gaps: 4 }], ['call', { kinds: ['tabi', 'breakboo'], n: 2 }]], 'Hajime is turning the music up!', .8],
    [.3, [['shuffle', { k: 7, n: 12, v: 740, g: .24 }], ['bands', { k: 8, g: .76, warn: .82 }], ['headspin', { m: 5, k: 46 }], ['charge', { k: 6, v: 920, w: .26, end: 9 }], ['orbit', { n: 14, rings: 2, hold: 2.2, aim: 1 }]], 'This is the last chorus, and she isn’t even out of breath!', .68]] },
  /* Fuwawa stays back and fills the stage */
  fuwamoco: { rest: 1.5, near: 260, poke: 1.5, phases: [
    [1, [['bau', { k: 4, n: 7 }], ['bones', { n: 3, k: 1 }], ['homing', { n: 4, k: 1 }], ['waves', { n: 3, k: 9 }], ['pulse', { k: 2, gaps: 4 }]]],
    [.68, [['bau', { k: 5, n: 8, g: .38 }], ['bones', { n: 4, k: 2 }], ['homing', { n: 5, k: 2 }], ['pulse', { k: 2, gaps: 3 }], ['orbit', { n: 10, hold: 2.2 }], ['call', { kinds: ['fluffy', 'fuzzy'], n: 2 }]], 'BAU BAU! Now they’re barking at the same time!', .85],
    [.34, [['bau', { k: 6, n: 9, g: .34 }], ['bones', { n: 5, k: 2, wide: .55 }], ['pulse', { k: 3, gaps: 3 }], ['spiral', { m: 3, k: 36 }], ['homing', { n: 6, k: 2 }]], 'The guard dogs are off the leash!', .74]] },
  /* Mococo runs at you */
  mococo: { rest: 1.45, near: 150, poke: 0, phases: [
    [1, [['charge', { k: 3, v: 760, w: .4, end: 6 }], ['hop', { k: 3, r: 84, n: 7 }], ['bau', { k: 2, n: 5, v: 260 }], ['shuffle', { k: 3, n: 7 }]]],
    [.68, [['charge', { k: 4, v: 820, w: .35, end: 7 }], ['hop', { k: 4, r: 88, n: 8, w: .32 }], ['bau', { k: 3, n: 6, v: 270 }], ['shuffle', { k: 4, n: 8 }], ['snake', { n: 2, k: 12 }]], '', .85],
    [.34, [['charge', { k: 5, v: 880, w: .3, end: 8 }], ['hop', { k: 5, r: 92, n: 9, w: .28 }], ['shuffle', { k: 5, n: 9, v: 680 }], ['fan', { n: 7, k: 3, v: 280 }], ['bau', { k: 4, n: 7, v: 280 }]], '', .74]] },

  xhajime: { rest: .46, near: 180, poke: .6, phases: [
    [1, [['shuffle', { k: 6, n: 12, v: 760, g: .22 }], ['bands', { k: 6, g: .8, warn: .82 }], ['headspin', { m: 5, k: 44 }], ['charge', { k: 5, v: 940, w: .26, end: 10 }], ['clones', { n: 2, t: 6, m: 3, every: 1.2 }]]],
    [.67, [['shuffle', { k: 8, n: 13, v: 800, g: .2 }], ['bands', { k: 8, g: .72, warn: .78 }], ['headspin', { m: 6, k: 50 }], ['steps', { t: 6 }], ['orbit', { n: 16, rings: 2, hold: 2.2, aim: 1 }], ['call', { kinds: ['tabi', 'breakboo'], n: 4 }]], 'The mirrors are dancing without her!', .74],
    [.33, [['shuffle', { k: 10, n: 14, v: 840, g: .17 }], ['bands', { k: 10, g: .66, warn: .72 }], ['headspin', { m: 7, k: 58 }], ['charge', { k: 8, v: 1000, w: .19, end: 11 }], ['blackout', { t: 6 }], ['clones', { n: 4, t: 7, m: 3, every: 1.1 }]], 'The song is skipping, and she’s still on the beat!', .58, ['ring', { n: 6, v: 125 }, 1.5]]] },
  xfuwamoco: { rest: 1, near: 270, poke: 1.1, phases: [
    [1, [['bau', { k: 6, n: 9, g: .34 }], ['bones', { n: 5, k: 2, wide: .5 }], ['pulse', { k: 3, gaps: 3 }], ['homing', { n: 6, k: 2 }], ['vortex', { k: 5, n: 14 }]]],
    [.67, [['bau', { k: 8, n: 9, g: .3 }], ['bones', { n: 6, k: 3, wide: .45 }], ['orbit', { n: 14, rings: 2, hold: 2.2, aim: 1 }], ['pulse', { k: 4, gaps: 3, g: .85 }], ['mines', { n: 10 }], ['call', { kinds: ['fluffy', 'fuzzy'], n: 4 }]], 'You can hear a hundred dogs barking, and you can only see two!', .8],
    [.33, [['bau', { k: 9, n: 10, g: .27 }], ['bones', { n: 7, k: 3, wide: .42 }], ['spiral', { m: 5, k: 48 }], ['curtain', { k: 5, v: 245 }], ['homing', { n: 8, k: 3 }]], 'The leash has snapped!', .66, ['rain', { n: 1, v: 195 }, .5]]] },
  xmococo: { rest: .95, near: 140, poke: 0, phases: [
    [1, [['charge', { k: 5, v: 900, w: .3, end: 9 }], ['hop', { k: 5, r: 96, n: 10, w: .27 }], ['shuffle', { k: 5, n: 10, v: 740 }], ['bau', { k: 4, n: 7, v: 285 }]]],
    [.67, [['charge', { k: 6, v: 950, w: .25, end: 10, trail: 1 }], ['hop', { k: 6, r: 100, n: 11, w: .24 }], ['shuffle', { k: 6, n: 11, v: 780, g: .22 }], ['snake', { n: 3, k: 15 }], ['comet', { n: 3, k: 2 }]], '', .8],
    [.33, [['charge', { k: 8, v: 1000, w: .2, end: 11, trail: 1 }], ['hop', { k: 7, r: 104, n: 12, w: .21 }], ['shuffle', { k: 8, n: 12, v: 820, g: .18 }], ['fan', { n: 9, k: 4, v: 300 }], ['juggle', { n: 5, k: 3, v: 260 }]], '', .66]] }
});
for (const k of ['hajime', 'fuwamoco', 'mococo']) BOSS[k] = perform;
