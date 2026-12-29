/* Penlight Knights: five more levels, the foes that live in them, and a second library of boss attacks. */
LEVELS.push(
  { name: 'Usada Construction', base: '#a8763c', alt: '#b48448', bush: '#59391c', top: '#ffb35c', bloom: ['#ff9d3c', '#8fd6ee', '#fff6e4'], ground: 'tile', patch: 'toad', root: 294, kinds: ['carrot', 'robo', 'ant', 'cube', 'puff'], boss: 'peko' },
  { name: 'Polka Circus', base: '#8a3d68', alt: '#974875', bush: '#451a36', top: '#ffcf5c', bloom: ['#ffcf5c', '#ff8fb8', '#8fd6ee'], ground: 'tile', patch: 'toad', root: 330, kinds: ['clown', 'hatter', 'skip', 'berry', 'bubble'], boss: 'polka' },
  { name: 'Safari Range', base: '#857642', alt: '#92834d', bush: '#40391c', top: '#d9c27a', bloom: ['#f2e6b0', '#c5e36b', '#ff9d6b'], ground: 'grass', patch: 'thorn', root: 247, kinds: ['ssrb', 'loaf', 'tin', 'pepper', 'bean'], boss: 'botan' },
  { name: 'Forbidden Archive', base: '#403a5e', alt: '#4a446b', bush: '#1e1a30', top: '#a99be0', bloom: ['#e8e0ff', '#ffcf70', '#ff8fb8'], ground: 'tile', patch: 'swirl', root: 208, dark: .3, kinds: ['tome', 'spook', 'shade', 'mug', 'cork'], boss: 'shiori' },
  { name: 'Oni Summer Festival', base: '#7c3038', alt: '#8a3a42', bush: '#3a1218', top: '#ff9d5c', bloom: ['#ffcf5c', '#ff6b6b', '#fff6e4'], ground: 'tile', patch: 'vent', root: 262, kinds: ['frog', 'neko', 'wick', 'whisk', 'gust'], boss: 'ayame' }
);
Object.assign(FOES, {
  carrot: { n: 'Runaway Carrot', hp: 34, dmg: 11, r: 19, spd: 95, xp: 13, pearl: 1, d: 'It digs underground and comes up right below you, so keep an eye on the dirt.' },
  robo: { n: 'Ame Bot', hp: 46, dmg: 11, r: 20, spd: 62, xp: 15, pearl: 2, d: 'It rolls around on its treads and takes its time to aim before it fires three quick shots.' },
  clown: { n: 'Clown Gigi', hp: 44, dmg: 12, r: 20, spd: 80, xp: 15, pearl: 2, d: 'The balls that she juggles bounce off the walls a few times.' },
  hatter: { n: 'Magic Tako', hp: 40, dmg: 12, r: 18, spd: 70, xp: 16, pearl: 2, d: 'It vanishes and reappears somewhere else, and then it throws a handful of cards at you.' },
  ssrb: { n: 'Breakdancing SSRB', hp: 60, dmg: 13, r: 20, spd: 105, xp: 18, pearl: 2, d: 'It spins on its head and shots fly out in every direction. It gets dizzy afterwards.' },
  loaf: { n: 'Sleepy Raora', hp: 48, dmg: 15, r: 19, spd: 40, xp: 18, pearl: 2, d: 'She lines up one very fast shot from far away, so get out of the way when you see the red line.' },
  tome: { n: 'Ao-chan', hp: 62, dmg: 13, r: 20, spd: 72, xp: 20, pearl: 2, d: 'This book rips out its own pages. They hang in the air for a moment before they fly at you.' },
  spook: { n: 'Bedsheet Mumei', hp: 52, dmg: 14, r: 18, spd: 118, xp: 18, pearl: 2, d: 'She drifts from side to side while she comes for you, and she takes some of your energy if she touches you.' },
  frog: { n: 'Kiara Frog', hp: 72, dmg: 15, r: 21, spd: 70, xp: 21, pearl: 2, d: 'It takes one enormous jump and splashes everything around the place where it lands.' },
  neko: { n: 'Kiara Cat', hp: 58, dmg: 14, r: 19, spd: 150, xp: 20, pearl: 2, d: 'It walks in circles around you until it suddenly runs through you twice.' },
  thief: { n: 'Scheming Otomo', hp: 26, dmg: 9, r: 18, spd: 112, xp: 9, pearl: 1, d: 'It only cares about the merch, and it runs straight for it.' },
  speaker: { n: 'Rehearsal Speaker', hp: 1, dmg: 10, r: 30, spd: 0, xp: 0, pearl: 0, hidden: 1, d: '' },
  peko: { n: 'Usada Pekora, the Construction Boss', r: 54, spd: 95, xp: 130, pearl: 40, boss: 1, at: 5, bite: .8, hard: .84, d: 'She’s building an amusement park here, and she doesn’t have a permit for any of it.' },
  polka: { n: 'Omaru Polka, the Ringmaster', r: 54, spd: 95, xp: 180, pearl: 50, boss: 1, at: 8, hard: .95, d: 'She sold a ticket to everybody in the plaza, and now she has to put on a show for them.' },
  botan: { n: 'Shishiro Botan, the Lioness', r: 54, spd: 100, xp: 230, pearl: 60, boss: 1, at: 11, hard: .98, d: 'She is very relaxed about all of this, and she almost never misses.' },
  shiori: { n: 'Shiori Novella, the Archivist', r: 54, spd: 80, xp: 290, pearl: 90, boss: 1, at: 14, hard: 1, d: 'She collects everything that somebody would like to forget, and she’d like to add you to the shelf.' },
  ayame: { n: 'Nakiri Ayame, the Festival Oni', r: 54, spd: 125, xp: 340, pearl: 110, boss: 1, at: 17, hard: 1, bite: 1.05, d: 'She only comes out once in a while, and everybody lines up to see her when she does.' }
});
CARDS.push(['Pekora’s Blueprint', 'It’s a drawing of a very large carrot with a door in it.'], ['Pickled Carrot', 'Somebody has already taken a bite.'], ['Safety Helmet', 'There are two holes in it for the ears.'],
  ['Circus Ticket', 'It’s good for one person, and the seat is behind a pole.'], ['Juggling Ball', 'It has been dropped many times.'], ['Tiny Top Hat', 'It fits a tako perfectly.'],
  ['Lion Plush', 'It’s soft, but it looks at you like it knows something.'], ['Bowl of Ramen', 'Botan eats this almost every day.'], ['Target Practice', 'Every single hole is in the middle.'],
  ['Overdue Book', 'It should have been returned forty years ago.'], ['Bookmark', 'Somebody stopped reading right before the ending.'], ['Library Card', 'It’s for a library that doesn’t exist any more.'],
  ['Goldfish Bag', 'The goldfish seems to be happy with how things turned out.'], ['Oni Mask', 'It’s only scary for the first few seconds.'], ['Paper Fan', 'It smells a little bit like grilled squid.']);
Object.assign(FRIENDS, {
  peko: ['I’m not cleaning up any of those holes, peko.', 'You should invest in my amusement park.', 'I laughed so hard that I scared the saplings.'],
  polka: ['Did you like the show? You can tell me the truth.', 'I still have about two hundred tickets left over.', 'I can juggle five things, but four of them have to be the same.'],
  botan: ['Nice moves out there. I’m not even joking.', 'I’m going to get some ramen. Do you want any?', 'I could have hit you, you know. I was being nice.'],
  shiori: ['I wrote down everything you did, in case you want to read it later.', 'Would you like to join my book club? It’s only slightly cursed.', 'I like it out here. It’s quieter than the archive.'],
  ayame: ['The festival is over already? I only just woke up!', 'I’ll be here again tomorrow. Or maybe next month.', 'Do you want to play a round of cards with me?']
});
TOUR.splice(0, TOUR.length, 'duke', 'juicer', 'peko', 'swan', 'jar', 'polka', 'icebox', 'botan', 'brew', 'can', 'shiori', 'clock', 'vane', 'ayame', 'scald', 'tallow', 'dregs');

/* ---------- foes ---------- */
Object.assign(AI, {
  carrot(f, d, a, go, dt, to) {
    if (f.st === 'chase') { f.ghost = 0; go(f.spd, a + Math.sin(f.ph * 4) * .6); if (f.t <= 0 && d < 460) { to('go', 1.15); puff(f.x, f.y + 10, '#8a5a3c', 10) } }
    else if (f.st === 'go') { f.ghost = 1; go(Math.min(300, d * 2.6)); if (Math.random() < .35) fx.push({ x: f.x + rnd(-10, 10), y: f.y + 12, vx: 0, vy: -20, c: '#8a5a3c', r: 5, t: .35, m: .35 }); if (f.t <= 0) { to('wind', .55); f.tell = { x: f.x, y: f.y, r: 62 } } }
    else if (f.st === 'wind') { if (f.t <= 0) { f.ghost = 0; f.tell = null; ring(f.x, f.y, 62, '#ff9d3c'); as('eslam').snd(160, .2, 'sawtooth', .06, 320); if (d < 68) bonk(f, a); for (let i = 0; i < (f.elite ? 10 : 5); i++) shoot(f, i / (f.elite ? 10 : 5) * TAU + f.ph, 175, 8, f.dmg * .65); to('rest', 1) } }
    else if (f.t <= 0) to('chase', rnd(.8, 1.8))
  },
  robo(f, d, a, go, dt, to) { if (f.st === 'chase') { if (d < 210) go(-f.spd); else if (d > 340) go(f.spd); else go(f.spd * .7, a + 1.57); if (f.t <= 0 && d < 560) { to('aim', .75); f.a = a } } else if (f.st === 'aim') { if (f.t > .3) f.a = a; if (f.t <= 0) { to('go', .42); f.fire = 0 } } else if (f.st === 'go') { if ((f.fire -= dt) <= 0) { f.fire = .13; shoot(f, f.a, 430, 8, f.dmg * .75); as('eshot').snd(520, .06, 'square', .035) } if (f.t <= 0) to('chase', rnd(1.5, 2.4)) } },
  clown(f, d, a, go, dt, to) { if (f.st === 'chase') { if (d < 170) go(-f.spd); else if (d > 300) go(f.spd); else go(f.spd * .6, a + (f.ph % 5 < 2.5 ? 1.5 : -1.5)); if (f.t <= 0 && d < 480) to('wind', .45) } else if (f.t <= 0) { for (const o of f.elite ? [-.8, -.3, .3, .8] : [-.35, .35]) shoot(f, a + o, 215, 11, f.dmg * .8, { bnc: 2, t: 6 }); as('eshot').snd(420, .1, 'triangle', .05, 620); to('chase', rnd(2, 3)) } },
  hatter(f, d, a, go, dt, to) { if (f.st === 'chase') { go(f.spd * .6, a + 1.4); if (f.t <= 0) { puff(f.x, f.y, '#cdbcf5', 12); const b = rnd(0, TAU); f.x = clamp(p.x + Math.cos(b) * 210, 60, mapW - 60); f.y = clamp(p.y + Math.sin(b) * 190, 80, mapH - 60); puff(f.x, f.y, '#cdbcf5', 12); to('wind', .55); as('eblink').snd(500, .12, 'sine', .05, 900) } } else if (f.st === 'wind') { if (f.t <= 0) { const n = f.elite ? 7 : 4; for (let i = 0; i < n; i++) shoot(f, a + (i - (n - 1) / 2) * .2, 240, 8, f.dmg * .75); to('rest', 1.2) } } else if (f.t <= 0) to('chase', rnd(1, 2)) },
  ssrb(f, d, a, go, dt, to) { if (f.st === 'chase') { go(f.spd); if (d < 260 && f.t <= 0) to('wind', .5) } else if (f.st === 'wind') { if (f.t <= 0) { to('go', 1.7); f.fire = 0; f.n = 0 } } else if (f.st === 'go') { go(f.spd * .7); if (d < f.r + p.r + 2) bonk(f, a); if ((f.fire -= dt) <= 0) { f.fire = .17; f.n++; const m = f.elite ? 3 : 2; for (let i = 0; i < m; i++) shoot(f, f.n * .5 + i * TAU / m, 185, 8, f.dmg * .65) } if (f.t <= 0) to('rest', 1.5) } else if (f.t <= 0) to('chase', rnd(.4, 1.2)) },
  loaf(f, d, a, go, dt, to) { if (f.st === 'chase') { if (d < 240) go(-f.spd * 1.5); if (f.t <= 0) { to('aim', 1.05); f.a = a } } else if (f.st === 'aim') { if (f.t > .3) f.a = a; if (f.t <= 0) { for (const o of f.elite ? [-.1, 0, .1] : [0]) shoot(f, f.a + o, 640, 11, f.dmg); as('eshot').snd(900, .12, 'square', .06, 200); f.kx = -Math.cos(f.a) * 160; f.ky = -Math.sin(f.a) * 160; to('chase', rnd(1.8, 2.8)) } } },
  tome(f, d, a, go, dt, to) { if (f.st === 'chase') { if (d > 280) go(f.spd); else go(f.spd * .7, a + 1.7); if (f.t <= 0 && d < 520) to('wind', .5) } else if (f.t <= 0) { const n = f.elite ? 8 : 4; for (let i = 0; i < n; i++) { const b = i / n * TAU + f.ph; shots.push({ x: f.x + Math.cos(b) * 46, y: f.y + Math.sin(b) * 46, vx: 0, vy: 0, r: 8, t: 5.5, d: f.dmg * .75, k: f.kind, by: f, wait: .55 + i * .16, v: 300 }) } as('ehome').snd(660, .15, 'triangle', .05, 900); to('chase', rnd(2.4, 3.4)) } },
  spook(f, d, a, go, dt, to) { if (f.st === 'chase') { go(f.spd, a + Math.sin(f.ph * 2.6) * 1.05); if (d < f.r + p.r + 4) { bonk(f, a); p.steam = Math.max(0, p.steam - 15); to('rest', 1.1) } } else { go(-f.spd * .8); if (f.t <= 0) to('chase', 0) } },
  frog(f, d, a, go, dt, to) {
    if (f.st === 'chase') { go(f.spd); if (d < 420 && f.t <= 0) { to('wind', .6); f.tell = { x: p.x, y: p.y, r: 78 } } } else if (f.st === 'wind') { if (f.t <= 0) { to('go', .55); f.sx = f.x; f.sy = f.y } }
    else if (f.st === 'go') { const u = clamp(1 - f.t / .55, 0, 1), q = f.tell; f.x = f.sx + (q.x - f.sx) * u; f.y = f.sy + (q.y - f.sy) * u; f.z = Math.sin(u * Math.PI) * 90; if (f.t <= 0) { f.z = 0; f.tell = null; ring(f.x, f.y, 80, '#8fd6ee'); bump(4); as('eslam').snd(110, .22, 'sawtooth', .06, 60); if (dist(f, p) < 84) bonk(f, a); const n = f.elite ? 12 : 7; for (let i = 0; i < n; i++) shoot(f, i / n * TAU, 180, 8, f.dmg * .6); to('rest', 1.4) } } else if (f.t <= 0) to('chase', rnd(.6, 1.5))
  },
  neko(f, d, a, go, dt, to) { if (f.st === 'chase') { if (d > 230) go(f.spd); else go(f.spd, a + 1.5 * (f.ph % 9 < 4.5 ? 1 : -1)); if (f.t <= 0 && d < 290) { to('wind', .45); f.a = a; f.n = 0; f.line = { L: 330 } } } else if (f.st === 'wind') { if (f.t <= 0) { f.line = null; to('go', .4) } } else if (f.st === 'go') { go(780, f.a); if (d < f.r + p.r + 2) bonk(f, f.a); if (f.t <= 0) { if (f.n++ < 1) { to('wind', .32); f.a = a; f.line = { L: 330 } } else to('rest', 1.1) } } else if (f.t <= 0) to('chase', rnd(.8, 1.8)) },
  thief(f, d, a, go, dt, to) { const R = f.goal; if (!R) { go(f.spd); if (d < f.r + p.r + 4 && f.t <= 0) { f.t = 1; bonk(f, a) } return } go(f.spd * (1 + stage.lv * .05), Math.atan2(R.y - f.y, R.x - f.x) + Math.sin(f.ph * 5) * .35) }
});
Object.assign(SPRITE, {
  carrot: f => { if (f.st === 'go' || (f.st === 'wind' && f.ghost)) { ell(0, 16, 24, 9, '#5c3a20'); ell(0, 12, 17, 8, '#8a5a3c'); return } g.save(); hop(f); pic('carrot', 56, 18, { still: 0 }); g.restore() },
  robo: foeArt('robo', 52), clown: foeArt('clown', 52, hop), hatter: foeArt('hatter', 52, f => { g.translate(0, Math.sin(f.ph * 4) * 3) }), ssrb: foeArt('ssrb', 50), loaf: foeArt('loaf', 44), tome: foeArt('tome', 48, f => { g.translate(0, Math.sin(f.ph * 3) * 5 - 3) }), spook: foeArt('spook', 54, f => { g.translate(0, Math.sin(f.ph * 4) * 4) }), frog: foeArt('frog', 54), neko: foeArt('neko', 50, hop), thief: foeArt('thief', 46, hop), speaker: () => { },
  peko: bossArt('peko', 150), polka: bossArt('polka', 156), botan: bossArt('botan', 152), shiori: bossArt('shiori', 160, { float: 1 }), ayame: bossArt('ayame', 156)
});
const sofaArt = () => { box('#5b3f94', -62, -20, 124, 34, 12); box('#7a5cc2', -66, 0, 24, 30, 9); box('#7a5cc2', 42, 0, 24, 30, 9); box('#8f6fd0', -44, 6, 43, 20, 6); box('#8f6fd0', 1, 6, 43, 20, 6); pic('hug', 46, 8, { x: -20 }); pic('burger', 24, 12, { x: 26 }) };

/* ---------- shots with more to them ----------
   bnc: bounces off the walls that many times. acc: speeds up. wav: weaves from side to side. orb: circles a boss before it flies off. frz: hangs in the air. rip: leaves more shots behind. */
function shotExtra(s, h, fresh) {
  if (s.frz > 0) { s.frz -= h; if (s.frz <= 0) { if (s.thaw === 'p') { const b = aimFace(s) + rnd(-.2, .2), v = s.v0 || 260; s.vx = Math.cos(b) * v; s.vy = Math.sin(b) * v } else { s.vx = s.fx0; s.vy = s.fy0 } } return }
  if (s.orb) { const o = s.orb; if (o.f.dead) { s.orb = 0; s.t = Math.min(s.t, .2); return } o.a += o.w * h; o.R += o.grow * h; s.x = o.f.x + Math.cos(o.a) * o.R; s.y = o.f.y + Math.sin(o.a) * o.R + s.lift; if ((o.t -= h) <= 0) { s.orb = 0; const b = o.aim ? aimFace(s) : o.a; s.vx = Math.cos(b) * o.v; s.vy = Math.sin(b) * o.v; s.t = 5 } return }
  if (s.acc) { const k = 1 + s.acc * h; s.vx *= k; s.vy *= k } if (s.wav) { s.ph0 = (s.ph0 || 0) + h; const c = Math.cos(s.ph0 * 5) * s.wav * h, v = Math.hypot(s.vx, s.vy) || 1; s.x += -s.vy / v * c; s.y += s.vx / v * c }
  if (s.bnc > 0) { if ((s.x < 14 && s.vx < 0) || (s.x > mapW - 14 && s.vx > 0)) { s.vx *= -1; s.bnc-- } if ((s.y < 30 && s.vy < 0) || (s.y > mapH - 14 && s.vy > 0)) { s.vy *= -1; s.bnc-- } }
  if (s.rip && (s.ripT = (s.ripT ?? s.rip) - h) <= 0) { s.ripT = s.rip; const a = Math.atan2(s.vy, s.vx); for (const k of [-1, 1]) fresh.push({ x: s.x, y: s.y, vx: Math.cos(a + k * 1.57) * 95, vy: Math.sin(a + k * 1.57) * 95, r: 7, t: 2.6, d: s.d * .7, k: s.k, by: s.by }) }
}
const put = (f, x, y, a, v, r, d, o = {}) => { if (shots.length < 620) shots.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r, t: 6, d, k: f.kind, by: f, ...o }) };
/* tetris pieces, as squares on a small grid */
const TETRO = [[[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [1, 1]], [[0, 0], [0, 1], [1, 1], [2, 1]], [[2, 0], [0, 1], [1, 1], [2, 1]], [[1, 0], [2, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [1, 1], [2, 1]]];
Object.assign(MOVES, {
  juggle: { w: .5, go(f, o, a) { const n = o.n || 3; for (let i = 0; i < n; i++) shoot(f, a + (i - (n - 1) / 2) * .55 + rnd(-.12, .12), o.v || 230, o.r || 13, f.dmg * .85, { bnc: o.b || 3, t: o.t || 7 }); as('eshot').snd(420, .12, 'triangle', .06, 700); return f.n + 1 >= (o.k || 3) ? -1 : o.g || .6 } },
  /* a solid ring with a few ways through it */
  pulse: { w: .6, go(f, o) { const n = o.n || 44, gaps = o.gaps || 3, off = rnd(0, TAU), wide = o.wide || .27; for (let i = 0; i < n; i++) { const b = i / n * TAU; let ok = true; for (let q = 0; q < gaps; q++) { const c = off + q * TAU / gaps; if (Math.abs(Math.atan2(Math.sin(b - c), Math.cos(b - c))) < wide) ok = false } if (ok) shoot(f, b, o.v || 160, 9, f.dmg * .75) } as('eslam').snd(150, .3, 'sine', .08, 320); return f.n + 1 >= (o.k || 3) ? -1 : o.g || .95 } },
  /* rockets land in a line and burst */
  rockets: { w: .45, start(f, o, a) { f.a = a }, go(f, o, a) { const n = o.n || 3; for (let i = 0; i < n; i++) { const x = i ? p.x + rnd(-300, 300) : p.x + p.mx * 90, y = i ? p.y + rnd(-230, 230) : p.y + p.my * 90; zone(x, y, o.r || 56, o.warn || 1, f.dmg, { hold: .3, burst: o.p || 6, by: f }) } as('ehome').snd(700, .3, 'sawtooth', .04, 200); return f.n + 1 >= (o.k || 4) ? -1 : o.g || .55 } },
  snipe: { w: .6, start(f, o, a) { f.a = a; f.line = { L: 1300, shot: 1 } }, go(f, o, a) { if (f.n % 2 === 0) { f.line = null; for (let i = 0; i < (o.n || 5); i++) after(i * .05, () => { if (!f.dead) shoot(f, f.a, o.v || 660, 10, f.dmg * .85) }); as('eshot').snd(900, .12, 'square', .07, 200); return .3 } if ((f.n + 1) / 2 >= (o.k || 3)) return -1; f.a = a + (o.lead ? p.mx * .1 : 0); f.line = { L: 1300, shot: 1 }; return o.w || .42 } },
  orbit: { w: .5, go(f, o) { const n = o.n || 14; for (let r = 0; r < (o.rings || 1); r++) for (let i = 0; i < n; i++) if (shots.length < 620) shots.push({ x: f.x, y: f.y, vx: 0, vy: 0, r: o.r || 10, t: 14, d: f.dmg * .75, k: f.kind, by: f, orb: { f, a: i / n * TAU, R: 70 + r * 60, w: (r % 2 ? -1 : 1) * (o.w0 || 1.7), grow: o.grow || 26, t: (o.hold || 3) + r * .5 + (o.step || 0) * i, v: o.v || 260, aim: o.aim } }); as('ehome').snd(330, .5, 'sine', .06, 660); return -1 } },
  /* five lines of music, with shots running along them */
  staff: { w: .4, start(f, o) { f.off = rnd(0, 60) }, go(f, o) { const L = o.lines || 6, gap = (mapH - 120) / L; for (let i = 0; i < L; i++) if ((f.n + i * 2) % (o.every || 4) < (o.on || 2)) { const r = (i + (o.flip ? f.n / 24 | 0 : 0)) % 2; put(f, r ? mapW - 20 : 20, 80 + i * gap + f.off * .4, r ? Math.PI : 0, o.v || 250, 8, f.dmg * .7, { t: 7 }) } if (f.n % 6 === 0) as('eshot').snd(440 + f.n % 5 * 60, .1, 'sine', .05); return f.n + 1 >= (o.k || 30) ? -1 : o.g || .17 } },
  /* copies of the boss that shoot along with it */
  clones: { w: .5, go(f, o) { f.twins = []; const n = o.n || 2; for (let i = 0; i < n; i++) { const b = i / n * TAU + rnd(0, 1), x = clamp(mapW / 2 + Math.cos(b) * 430, 90, mapW - 90), y = clamp(mapH / 2 + Math.sin(b) * 320, 110, mapH - 90); f.twins.push({ x, y, t: o.t || 7, fire: 1 + i * .3, every: o.every || 1.1, shot: o.shot || 'fan', m: o.m || 5, v: o.v || 235 }); puff(x, y, '#ff3b5c', 18, 200) } as('eblink').snd(200, .4, 'sine', .08, 700); return -1 } },
  /* thin beams on a grid, then the lines in between them */
  grid: { w: .3, go(f, o) { const s = o.s || 190, odd = f.n % 2 * s / 2, v = o.both ? 2 : 1; for (let d = 0; d < v; d++) { const down = o.both ? d : (f.n / 2 | 0) % 2; for (let x = 60 + odd; x < (down ? mapH : mapW); x += s) beams.push(down ? { by: f, x: 0, y: x, a: 0, turn: 0, len: mapW, w: 20, warn: o.warn || 1, t: .35, d: f.dmg } : { by: f, x, y: 20, a: Math.PI / 2, turn: 0, len: mapH, w: 20, warn: o.warn || 1, t: .35, d: f.dmg }) } as('ebeam').snd(220, .3, 'sawtooth', .04, 600); return f.n + 1 >= (o.k || 4) ? -1 : o.g || .95 } },
  /* everything hangs still, and then it all comes for you */
  freeze: { w: .5, go(f, o) { const n = o.n || 34; for (const s of shots) if (!s.mine && !s.orb && !(s.wait > 0)) { s.fx0 = s.vx; s.fy0 = s.vy; s.vx = s.vy = 0; s.frz = 1.3 } for (let i = 0; i < n; i++) { let x, y, k = 0; do { x = rnd(50, mapW - 50); y = rnd(70, mapH - 50) } while (Math.hypot(x - p.x, y - p.y) < 175 && k++ < 9); shots.push({ x, y, vx: 0, vy: 0, r: 9, t: 7, d: f.dmg * .7, k: f.kind, by: f, frz: 1 + i * (o.step ?? .035), thaw: 'p', v0: o.v || 260 }) } fx.push({ ring: 700, x: f.x, y: f.y, t: .5, m: .5, c: '#8fd6ee' }); as('freeze').snd(1300, .5, 'sine', .07, 300); return f.n + 1 >= (o.k || 1) ? -1 : o.g || 2.6 } },
  snake: { w: .45, start(f, o, a) { f.a = a }, go(f, o, a) { for (let q = 0; q < (o.n || 2); q++) shoot(f, f.a + q * TAU / (o.n || 2), o.v || 215, 10, f.dmg * .75, { home: o.turn || 1.15, t: o.t || 5.5 }); if (f.n % 3 === 0) as('ehome').snd(300, .08, 'sawtooth', .03, 420); return f.n + 1 >= (o.k || 16) ? -1 : o.g || .09 } },
  /* the light is the only safe place, and it keeps moving */
  limelight: { w: .3, go(f, o) { stage.lime = { x: p.x, y: p.y, r: o.r || 190, r1: o.r1 || 105, t: o.t || 7, m: o.t || 7, warn: 1.6, to: null, v: o.v || 105, d: f.dmg * .8, by: f }; say2('Stay in the light'); return -1 } },
  /* walls of light that sweep across, with one gap */
  sweep: { w: .3, go(f, o) { const side = (f.n + (f.sw = f.sw || 0)) % 2, gap = clamp(p.y + rnd(-220, 220), 130, mapH - 130), h = o.gap || 88, V = (side ? -1 : 1) * (o.v || 260), x = side ? mapW - 12 : 12; beams.push({ by: f, x, y: 20, a: Math.PI / 2, turn: 0, len: gap - h - 20, w: 22, warn: .7, t: mapW / Math.abs(V) + .1, d: f.dmg, mx: V }, { by: f, x, y: gap + h, a: Math.PI / 2, turn: 0, len: mapH - gap - h, w: 22, warn: .7, t: mapW / Math.abs(V) + .1, d: f.dmg, mx: V }); as('ebeam').snd(180, .5, 'sawtooth', .05, 500); if (f.n + 1 >= (o.k || 3)) { f.sw++; return -1 } return o.g || 1.6 } },
  /* a die that decides what happens */
  dice: { w: .3, go(f, o, a) { if (f.n === 0) { f.pip = 1 + (Math.random() * 6 | 0); f.dieT = T + 1.15; as('eblink').snd(500, .3, 'square', .05, 900); return .95 } const n = f.pip, D = f.dmg; if (n === 1) for (let i = 0; i < 60; i++) shoot(f, i * .31, 90 + i * 4, 8, D * .7); else if (n === 2) for (const s of [-1, 1]) beams.push({ f, a: a + s * .8, turn: -s * .5, len: 1100, w: 26, warn: .7, t: 2.4, d: D * .8 }); else if (n === 3) for (let q = 0; q < 3; q++) after(q * .4, () => { if (!f.dead) for (let i = 0; i < 24; i++) shoot(f, i / 24 * TAU + q * .13, 190, 9, D * .7) }); else if (n === 4) for (let i = 0; i < 4; i++) zone([.25, .75, .25, .75][i] * mapW, [.27, .27, .75, .75][i] * mapH, 170, 1.1, D * 1.1, { hold: .5, burst: 12, by: f }); else if (n === 5) for (let i = 0; i < 5; i++) shoot(f, a + (i - 2) * .5, 210, 16, D, { bnc: 4, t: 8 }); else for (let i = 0; i < 6; i++) after(i * .22, () => { if (!f.dead) zone(p.x, p.y, 62, .75, D, { hold: .3, burst: 6, by: f }) }); return -1 } },
  meteor: { w: .5, go(f, o) { zone(p.x + p.mx * 70, p.y + p.my * 70, o.r || 130, o.warn || 1.35, f.dmg * 1.15, { hold: .4, burst: o.p || 18, by: f }); for (let i = 0; i < (o.n || 2); i++) zone(rnd(90, mapW - 90), rnd(110, mapH - 90), rnd(70, 110), (o.warn || 1.35) + .15 * i, f.dmg, { hold: .4, burst: 8, by: f }); as('ehome').snd(120, .8, 'sawtooth', .06, 50); return f.n + 1 >= (o.k || 3) ? -1 : o.g || 1.1 } },
  mines: { w: .4, go(f, o) { for (let i = 0; i < (o.n || 9); i++) { let x, y, k = 0; do { x = rnd(60, mapW - 60); y = rnd(80, mapH - 60) } while (Math.hypot(x - p.x, y - p.y) < 120 && k++ < 9); put(f, x, y, 0, 0, 13, f.dmg * .9, { calm: .7, t: 3 + rnd(0, 2.5), pop: { n: o.p || 8, v: 170 } }) } as('trap').snd(300, .15, 'square', .06, 140); return -1 } },
  /* falling blocks with one column left open */
  tetris: { w: .4, go(f, o) { const c = 46, cols = Math.floor((mapW - 40) / c), hole = clamp(Math.floor((p.x + rnd(-260, 260)) / c), 2, cols - 4), v = o.v || 215; let x = 0; while (x < cols) { const T0 = pick(TETRO), w = Math.max(...T0.map(q => q[0])) + 1; if (x + w > hole && x < hole + 3) { x = hole + 3; continue } for (const [i, j] of T0) for (const [u, w2] of [[-10, -10], [10, -10], [-10, 10], [10, 10]]) put(f, 30 + (x + i) * c + u, 10 - j * c + w2 - (o.jag ? hash(x, f.n) * 90 : 0), Math.PI / 2, v, 11, f.dmg * .8, { t: 8 }); x += w } as('eslam').snd(220, .15, 'square', .05, 180); return f.n + 1 >= (o.k || 4) ? -1 : o.g || 1.2 } },
  blackout: { w: .4, go(f, o) { stage.black = o.t || 6; say2('The lights went out'); as('eblink').snd(300, .8, 'sine', .08, 40); return -1 } },
  /* everywhere you have been blows up a moment later */
  steps: { w: .3, go(f, o) { f.stepsT = o.t || 6; f.stepsG = o.g0 || .17; return -1 } },
  /* everything is pulled inwards along a curve */
  vortex: { w: .5, go(f, o) { const n = o.n || 16, R = o.R || 560, dir = f.n % 2 ? 1 : -1; for (let i = 0; i < n; i++) { const b = i / n * TAU + f.n * .2; put(f, clamp(f.x + Math.cos(b) * R, 16, mapW - 16), clamp(f.y + Math.sin(b) * R, 32, mapH - 16), b + Math.PI + dir * .55, o.v || 185, 9, f.dmg * .7, { curve: -dir * .28, t: 5, calm: .35 }) } as('ehome').snd(200, .3, 'sine', .05, 90); return f.n + 1 >= (o.k || 6) ? -1 : o.g || .5 } },
  waves: { w: .45, go(f, o, a) { const n = o.n || 5; for (let i = 0; i < n; i++) shoot(f, a + (i - (n - 1) / 2) * .3, o.v || 230, 9, f.dmg * .7, { wav: (i % 2 ? -1 : 1) * (o.amp || 230) }); if (f.n % 3 === 0) as('eshot').snd(360, .08, 'sine', .05); return f.n + 1 >= (o.k || 12) ? -1 : o.g || .17 } },
  /* big shots that leave a trail of small ones */
  comet: { w: .5, go(f, o, a) { const n = o.n || 3; for (let i = 0; i < n; i++) shoot(f, a + (i - (n - 1) / 2) * .6, o.v || 300, 15, f.dmg, { rip: o.rip || .13, t: 4 }); as('edash').snd(500, .3, 'sawtooth', .06, 160); return f.n + 1 >= (o.k || 2) ? -1 : o.g || .8 } },
  /* one shot at a time from every wall, always aimed at you */
  walls: { w: .4, go(f, o) { for (let i = 0; i < (o.n || 2); i++) { const s = (f.n + i) % 4, q = s === 0 ? [16, rnd(60, mapH - 40)] : s === 1 ? [mapW - 16, rnd(60, mapH - 40)] : s === 2 ? [rnd(40, mapW - 40), 34] : [rnd(40, mapW - 40), mapH - 16]; put(f, ...q, Math.atan2(p.y - q[1], p.x - q[0]) + rnd(-.1, .1), o.v || 240, 9, f.dmg * .7, { calm: .3 }) } if (f.n % 4 === 0) as('eshot').snd(300, .06, 'square', .03); return f.n + 1 >= (o.k || 26) ? -1 : o.g || .13 } }
});
/* things a boss leaves running */
function bossExtras(dt) {
  if (stage.black > 0) stage.black -= dt; if (stage.lime) { const L = stage.lime; if (!boss || boss.dead) stage.lime = null; else if (L.warn > 0) L.warn -= dt; else { L.t -= dt; const u = 1 - L.t / L.m, R = L.r + (L.r1 - L.r) * u; if (!L.to || Math.hypot(L.to.x - L.x, L.to.y - L.y) < 16) L.to = { x: rnd(170, mapW - 170), y: rnd(170, mapH - 150) }; const b = Math.atan2(L.to.y - L.y, L.to.x - L.x); L.x += Math.cos(b) * L.v * dt; L.y += Math.sin(b) * L.v * dt; L.now = R; if (Math.hypot(p.x - L.x, p.y - L.y) > R) ouch(L.d, Math.atan2(p.y - L.y, p.x - L.x), L.by, 'lime'); if (L.t <= 0) stage.lime = null } }
  const f = boss; if (!f || f.dead) return;
  if (f.stepsT > 0) { f.stepsT -= dt; if ((f.stepsN = (f.stepsN || 0) - dt) <= 0) { f.stepsN = f.stepsG; zone(p.x, p.y, 40, .85, f.dmg * .8, { hold: .25 }) } }
  if (f.twins?.length) { for (const q of f.twins) { q.t -= dt; if ((q.fire -= dt) <= 0) { q.fire = q.every; const a = Math.atan2(p.y - q.y, p.x - q.x), e = { ...f, x: q.x, y: q.y, twins: null, ghost: 9 }; if (q.shot === 'ring') for (let i = 0; i < q.m * 2; i++) shoot(e, i / q.m / 2 * TAU + q.t, q.v * .8, 9, f.dmg * .65); else for (let i = 0; i < q.m; i++) shoot(e, a + (i - (q.m - 1) / 2) * .18, q.v, 9, f.dmg * .65) } if (q.t <= 0) puff(q.x, q.y, '#ff3b5c', 14) } f.twins = f.twins.filter(q => q.t > 0) }
}
function drawLime() {
  const L = stage.lime; if (!L) return; const R = L.now || L.r, on = L.warn <= 0; g.save(); g.beginPath(); g.rect(0, 0, mapW, mapH); g.moveTo(L.x + R, L.y); g.arc(L.x, L.y, R, 0, TAU, true); g.fillStyle = on ? DANGER : '#ff1744'; g.globalAlpha = on ? .3 + Math.sin(T * 12) * .04 : .1 + (1.6 - L.warn) * .08; g.fill('evenodd'); g.globalAlpha = 1; g.strokeStyle = '#2a0510'; g.lineWidth = 9; g.beginPath(); g.arc(L.x, L.y, R, 0, TAU); g.stroke(); g.strokeStyle = '#fff6c8'; g.lineWidth = 5; g.stroke(); g.restore();
}

Object.assign(SCORES, {
  peko: { rest: 1, near: 170, poke: 1, phases: [
    [1, [['rockets', { n: 3, k: 3 }], ['hop', { k: 3, r: 90, n: 8 }], ['fan', { n: 7, k: 3 }], ['juggle', { n: 3, k: 2 }]]],
    [.6, [['rockets', { n: 4, k: 4, g: .5 }], ['hop', { k: 4, r: 95, n: 10, w: .32 }], ['mines', { n: 7 }], ['pulse', { k: 2 }], ['call', { kinds: ['carrot'], n: 3 }]], 'Pekora is laughing even louder, peko!', .82]] },
  polka: { rest: .85, near: 190, poke: 1, phases: [
    [1, [['juggle', { n: 3, k: 3 }], ['pulse', { k: 2, gaps: 4 }], ['hop', { k: 3, r: 92, n: 8 }], ['spiral', { m: 2, k: 34 }], ['call', { kinds: ['clown'], n: 2 }]]],
    [.62, [['juggle', { n: 4, k: 3, g: .5 }], ['pulse', { k: 3, gaps: 3 }], ['flower', { n: 12, k: 5 }], ['orbit', { n: 12, hold: 2.4 }], ['call', { kinds: ['clown', 'hatter'], n: 3 }]], 'Polka is starting the second act!', .82],
    [.3, [['juggle', { n: 5, k: 3, g: .5, r: 14 }], ['pulse', { k: 4, gaps: 3, g: .8 }], ['spiral', { m: 4, k: 46 }], ['orbit', { n: 14, rings: 2, hold: 2.4, aim: 1 }]], 'It’s time for the grand finale!', .7]] },
  botan: { rest: .75, near: 260, poke: .85, phases: [
    [1, [['snipe', { k: 3 }], ['lob', { n: 3, k: 2 }], ['charge', { k: 2, v: 800 }], ['fan', { n: 9, k: 3, v: 290 }], ['jets', { n: 2, k: 3 }]]],
    [.62, [['snipe', { k: 4, w: .36, lead: 1 }], ['mines', { n: 9 }], ['lob', { n: 4, k: 3, p: 12 }], ['walls', { k: 24 }], ['charge', { k: 3, v: 880, end: 8 }], ['call', { kinds: ['ssrb', 'loaf'], n: 2 }]], 'Botan has stopped holding back!', .82],
    [.28, [['snipe', { k: 6, w: .3, lead: 1 }], ['rockets', { n: 5, k: 4 }], ['walls', { k: 34, g: .11 }], ['jets', { n: 4, k: 5 }], ['spiral', { m: 5, k: 44 }]], 'She’s smiling now, and that’s bad news!', .7]] },
  shiori: { rest: .75, near: 200, poke: .8, phases: [
    [1, [['stars', { n: 11, k: 2 }], ['staff', { k: 26 }], ['homing', { n: 5, k: 2 }], ['flower', { n: 13, k: 5 }], ['cage', { k: 2 }]]],
    [.66, [['staff', { k: 34, lines: 7, v: 265 }], ['orbit', { n: 14, hold: 2.6, aim: 1 }], ['stars', { n: 13, k: 3, g: .85 }], ['snake', { n: 2, k: 15 }], ['call', { kinds: ['tome', 'spook'], n: 3 }]], 'Shiori turned to the next chapter!', .8, ['stars', { n: 3, r: 210 }, 2.2]],
    [.33, [['staff', { k: 42, lines: 7, v: 280, flip: 1 }], ['cage', { k: 3, g: 1.35 }], ['snake', { n: 3, k: 17 }], ['flower', { n: 18, k: 7, g: .35 }], ['blink', {}]], 'She already knows how this ends!', .67, ['stars', { n: 4, r: 230 }, 1.8]]] },
  ayame: { rest: .6, near: 110, poke: .75, phases: [
    [1, [['slashes', { wave: 1, w: .28 }], ['orbit', { n: 12, hold: 2, aim: 1 }], ['charge', { k: 3, v: 960, w: .34, trail: 1 }], ['toll', { k: 4 }], ['hands', { m: 2, turn: .8, dur: 3.6, c: '#ffb08a' }]]],
    [.66, [['slashes', { wave: 1, w: .22 }], ['slashes', { wave: 1, w: .22 }], ['orbit', { n: 16, hold: 2.2, aim: 1, step: .06 }], ['charge', { k: 5, v: 1000, w: .28, end: 8, trail: 1 }], ['pulse', { k: 3 }], ['call', { kinds: ['neko', 'frog'], n: 3 }]], 'Ayame drew her second sword!', .78],
    [.33, [['slashes', { wave: 1, w: .16 }], ['orbit', { n: 16, rings: 2, hold: 2, aim: 1, step: .05 }], ['toll', { k: 7, g: .42, v: 230, n: 28 }], ['charge', { k: 6, v: 1060, w: .22, end: 10, trail: 1 }], ['spiral', { m: 6, k: 50, v: 185 }]], 'The whole festival is watching now!', .64, ['rain', { n: 1, v: 210 }, .3]]] }
});
/* the three on the harder roads don't go easy on anyone */
Object.assign(SCORES, {
  swan: { rest: .55, near: 125, poke: .65, phases: [
    [1, [['charge', { k: 4, v: 820, w: .34, trail: 1, end: 6 }], ['fan', { n: 11, k: 4, g: .36 }], ['curtain', { k: 4, v: 235, g: 1 }], ['homing', { n: 5, k: 2 }], ['hop', { k: 4, r: 92, n: 10, w: .28 }]]],
    [.7, [['charge', { k: 5, v: 900, w: .28, trail: 1, end: 10 }], ['curtain', { k: 5, v: 250, g: .88 }], ['toll', { k: 4, v: 200 }], ['orbit', { n: 14, hold: 2.2, aim: 1 }], ['pools', { n: 6, k: 3 }], ['call', { kinds: ['bubble', 'skip'], n: 4 }]], 'Moona is furious!', .78],
    [.38, [['charge', { k: 6, v: 960, w: .23, trail: 1, end: 12 }], ['spiral', { m: 5, k: 44, v: 200 }], ['curtain', { k: 6, v: 262, g: .78 }], ['waves', { n: 5, k: 14 }], ['pulse', { k: 4, g: .8 }], ['fan', { n: 13, k: 5, g: .3 }]], 'She’s not holding back any more!', .62, ['ring', { n: 6, v: 125 }, 1.5]]] },
  brew: { rest: .5, near: 145, poke: .55, phases: [
    [1, [['hop', { k: 5, r: 88, n: 10, w: .27 }], ['spiral', { m: 4, k: 38 }], ['charge', { k: 5, dur: .35, v: 960, w: .26, end: 6 }], ['pools', { n: 5, k: 3, z: { coffee: 1 } }], ['juggle', { n: 4, k: 3, v: 260 }]]],
    [.7, [['hop', { k: 6, r: 88, n: 12, w: .22 }], ['twin', { m: 3, k: 38 }], ['charge', { k: 7, dur: .33, v: 1020, w: .22, end: 8 }], ['steps', { t: 5 }], ['curtain', { k: 5, v: 255, g: .85 }], ['call', { kinds: ['bean'], n: 5 }]], 'Towa had another espresso!', .7],
    [.38, [['charge', { k: 9, dur: .3, v: 1080, w: .18, end: 8 }], ['spiral', { m: 6, k: 50, v: 215 }], ['ring', { n: 26, k: 6, g: .32 }], ['steps', { t: 7, g0: .14 }], ['homing', { n: 7, k: 3 }], ['hop', { k: 7, r: 88, n: 12, w: .18 }]], 'Way too much caffeine!', .54]] },
  clock: { rest: .55, near: 200, poke: .7, phases: [
    [1, [['hands', { m: 3, turn: .66, dur: 4.4 }], ['ring', { n: 16, k: 5, g: .45 }], ['stars', { n: 14, k: 3, g: .9 }], ['flower', { n: 14, k: 6 }], ['freeze', { n: 24 }], ['blink', {}]]],
    [.7, [['hands', { m: 4, turn: .58, dur: 4.8, with: 1 }], ['cage', { k: 4, g: 1.3 }], ['jets', { n: 4, k: 5, g: .65 }], ['freeze', { n: 34 }], ['spiral', { m: 5, k: 52 }], ['call', { kinds: ['cog', 'jackbox'], n: 3 }]], 'Kronii is speeding up!', .72, ['ring', { n: 6, v: 120 }, 1.7]],
    [.38, [['hands', { m: 5, turn: .5, dur: 5.2, with: 1 }], ['freeze', { n: 40, k: 2, g: 2.3 }], ['flower', { n: 21, k: 8, g: .3 }], ['cage', { k: 4, g: 1.05, v: 110 }], ['toll', { k: 7, g: .42, v: 225, n: 28 }], ['blink', {}]], 'Time’s nearly up!', .58, ['ring', { n: 8, v: 125 }, 1.15]]] }
});
Object.assign(FOES.swan, { hard: (FOES.swan.hard || 1) * 1.22, bite: (FOES.swan.bite || 1) * 1.12 }); Object.assign(FOES.brew, { hard: (FOES.brew.hard || 1) * 1.22, bite: (FOES.brew.bite || 1) * 1.12 }); Object.assign(FOES.clock, { hard: FOES.clock.hard * 1.2, bite: FOES.clock.bite * 1.1 });
for (const k in SCORES) if (k !== 'migo') BOSS[k] = perform;
