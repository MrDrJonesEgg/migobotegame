/* Penlight Knights: eleven more kinds of rooms. Most of them are fights where the foes follow a different rule.
   They work like the ones in rooms.js: ROOM has the name and how often it turns up, GOALS has what to do, and RULES has how it works.
   `fell(R, f)` runs whenever a foe is beaten in that room. */

/* ---------- parts ---------- */
const newRoom = (id, n, o, goal, rules) => { ROOM[id] = { n, w: 1.4, pay: 4, ...o }; GOALS[id] = goal; RULES[id] = rules; FIGHTS.push(id) };
const TWISTY = new Set(['split', 'fuse', 'guards', 'race', 'trio', 'pass']); /* the ones that can have a twist */
const killRoom = kill; kill = function (f, src) { const was = f.dead; killRoom(f, src); if (!was && f.dead && !stage.done && p.mode === 'main' && !p.side) RULES[stage.type]?.fell?.(stage.R, f) };
/* how many more foes than usual, for later levels, bigger shows, nightmares and the crowd twist */
const moreFoes = (own = 5) => Math.min(14, Math.round(own * (crowdK() - 1))) + (stage.nite ? 1 : 0) + (p.twist === 'crowd' ? 2 : 0), alive = () => foes.some(f => !f.dead);
const kindsBig = () => A.kinds.filter(k => BIG(k) && k !== 'mochi'), bigKind = () => pick(kindsBig().length ? kindsBig() : A.kinds);
/* spots that are far away from each other and from you */
function farSpots(n, gap = 300, from = 330) { const l = []; for (let i = 0; i < n; i++) { let q; for (let k = 0; k < 40; k++) { q = openSpot(60, from); if (l.every(o => Math.hypot(o.x - q.x, o.y - q.y) > gap)) break } l.push(q) } return l }
const packOf = (q, n, camp, kinds = A.kinds) => Array.from({ length: n }, (_, j) => { const [gx, gy] = inGroup(j, n), f = foe(pick(kinds), clamp(q.x + gx, 60, mapW - 50), clamp(q.y + gy, 80, mapH - 50), camp); if (j > 6) f.called = true; foes.push(f); return f });
/* the parts of a foe's turn that every foe has, for the ones in here that move in their own way. It says no if the foe can't move */
function plainTurn(f, dt) {
  acting = f; f.hit = Math.max(0, f.hit - dt); f.leafCd -= dt; f.tof -= dt; f.ph += dt; f.slow = Math.max(0, f.slow - dt);
  if (f.sc > 0 && (f.scT -= dt) <= 0) { f.scT = .5; const d = Math.max(2, f.sc * .25); f.sc -= d; hurt(f, 0, { src: 'scald', flat: d * (C.bellows ? 1.75 : 1), quiet: 1 }); if (f.sc < 2) f.sc = 0; if (f.dead) return false }
  f.x += f.kx * dt; f.y += f.ky * dt; const k = Math.pow(.002, dt); f.kx *= k; f.ky *= k; if (f.ice > 0) { f.ice -= dt; return false } if (f.ch > 0 && (f.chT -= dt) <= 0) f.ch = 0; if (f.stun > 0) { f.stun -= dt; return false } return true
}
const thinkRoom = think; think = function (f, dt) { if (f.run) return runTurn(f, dt); if (f.flee) return fleeTurn(f, dt); thinkRoom(f, dt) };
const roomStar = (x, y, r, c) => { g.globalAlpha = .75; g.strokeStyle = c; g.lineWidth = 4; g.setLineDash([12, 8]); g.lineDashOffset = -T * 40; g.beginPath(); g.ellipse(x, y, r, r * .6, 0, 0, TAU); g.stroke(); g.setLineDash([]); g.globalAlpha = 1 };

/* ---------- splitting foes: big ones break into two middle ones, and those break into two small ones ---------- */
newRoom('split', 'Splitting foes', { big: 1, w: 1.5 }, 'Beat the giants. Each one splits in two when it goes down, and so do the halves', {
  init(R) { const l = farSpots(Math.min(7, Math.round(2.4 + crowdK() * .6) + (stage.nite ? 1 : 0)), 300); l.forEach((q, i) => this.add(bigKind(), q.x, q.y, 2, 'g' + i)); if (p.twist === 'crowd') packOf(l[0], 4, 'g0') },
  add(k, x, y, n, camp, was) { const f = foe(k, clamp(x, 60, mapW - 60), clamp(y, 80, mapH - 60), camp); f.size = n; f.r *= [.92, 1.35, 1.95][n]; f.hp = f.max = f.max * [.55, 1.25, 2.7][n]; f.xp *= [.5, .8, 1.6][n]; if (was) { f.st = 'chase'; f.t = rnd(.5, 1); f.called = true } foes.push(f); return f },
  fell(R, f) { if (!f.size) return; ring(f.x, f.y, f.r + 34, '#ffdc7e'); for (const s of [-1, 1]) { const q = this.add(f.kind, f.x + s * 26, f.y + rnd(-14, 14), f.size - 1, f.camp, 1); q.kx = s * 330; q.ky = rnd(-120, 120); q.stun = .35 } as('eblink').snd(420, .16, 'triangle', .06, 220) },
  tick() { if (!alive()) finishStage() }, goal: () => { const n = foes.reduce((a, f) => a + (f.size ? [1, 3, 7][f.size] : 1), 0); return `${n} left to beat, counting the halves` }
});

/* ---------- short fuses: beaten foes blow up, and that hurts the other ones too ---------- */
newRoom('fuse', 'Short fuses', { mid: 1, w: 1.5, oops: 'You were standing too close when a foe blew up.' }, 'Foes blow up right after you beat them. Get out of the red circle, and let it hit the others', {
  init(R) { R.b = []; R.ch = 0; R.cT = 0; farSpots(4, 260, 280).forEach((q, i) => packOf(q, 5 + (moreFoes() >> (i % 2)), 'f' + i)) },
  fell(R, f) { R.b.push({ x: f.x, y: f.y, t: .95, m: .95, r: f.elite ? 125 : 96 }); as('trap').snd(700, .3, 'square', .04, 1100) },
  tick(R, dt) {
    if ((R.cT -= dt) <= 0) R.ch = 0;
    for (const b of R.b) if ((b.t -= dt) <= 0) {
      b.off = 1; bump(6); ring(b.x, b.y, b.r, '#ff9d3c'); puff(b.x, b.y, '#ffcf70', 18, 300, 7); as('eboom').snd(120, .3, 'sawtooth', .08, 45); if (touches(b, b.r)) burn(.9, Math.atan2(p.y - b.y, p.x - b.x)); if (mode !== 'play') return; let n = 0;
      for (const f of around(b.x, b.y, b.r)) { hurt(f, .6, { src: 'pop', flat: f.max * .55, kb: 220, ang: Math.atan2(f.y - b.y, f.x - b.x) }); n += f.dead ? 1 : 0 } if (n) { R.ch += n; R.cT = 1.6; if (R.ch >= 4 && !R.cP) { R.cP = 1; num(b.x, b.y - 40, 'Chain reaction!', '#ffdc7e', 1); spill(b.x, b.y, 6); cheerFor(.6) } }
    }
    if (R.cT <= 0) R.cP = 0; R.b = R.b.filter(b => !b.off); if (mode === 'play' && !alive() && !R.b.length) finishStage()
  },
  floor(R) { for (const b of R.b) dangerDisc(b.x, b.y, b.r, 1 - b.t / b.m, b.t < .1) }, draw: R => R.b.map(b => [b.y, () => at(b.x, b.y, () => { const k = 1 + Math.sin(T * 40) * .12; g.scale(k, k); ell(0, 0, 17, 17, '#2a2438'); line('#c08a35', 4, 6, -13, 14, -24); ell(14, -25, 5, 5, Math.sin(T * 50) > 0 ? '#fff' : '#ff9d3c') })]),
  goal: () => `${foes.length} foe${foes.length === 1 ? '' : 's'} left`
});

/* ---------- pass the crown: only the one wearing it counts ---------- */
newRoom('pass', 'Pass the crown', { mid: 1, w: 1.5 }, 'Beat whoever is wearing the crown. It flies to another foe and makes that one stronger', {
  init(R) { Object.assign(R, { got: 0, need: 4, s: 3 }); const [q] = farSpots(1); packOf(q, 4 + moreFoes(), 'called'); for (const f of foes) { f.st = 'chase'; f.t = rnd(.8, 1.6); f.called = true } this.crown(R, foes[0]) },
  crown(R, f) { const k = foe(BIG(f.kind) ? f.kind : bigKind(), f.x, f.y, 'king', true); k.hp = k.max = k.max * (.5 + R.got * .07); k.xp *= .55; k.st = 'chase'; k.t = .8; f.dead = true; foes.push(k); R.king = k; R.fly = null; R.s = 2.6; ring(k.x, k.y, 90, '#ffdc7e'); puff(k.x, k.y, '#ffdc7e', 18, 240); as('mad').tune(523, 659, 784) },
  next(R) { const l = foes.filter(f => !f.dead && f !== R.king); return l.length ? l.sort((a, b) => dist(a, R.fly || p) - dist(b, R.fly || p))[0] : callFoe(bigKind(), edge()) },
  fell(R, f) { if (f !== R.king) return; R.got++; if (R.got >= R.need) return finishStage(); R.fly = { x: f.x, y: f.y, z: 0, x0: f.x, y0: f.y, t: 0 }; R.fly.to = this.next(R) },
  tick(R, dt) {
    crew(dt, 2.8, 2, 6); const q = R.fly; if (q) { if (q.to.dead) q.to = this.next(R); q.t += dt / .85; const u = Math.min(1, q.t); q.x = q.x0 + (q.to.x - q.x0) * u; q.y = q.y0 + (q.to.y - q.y0) * u; q.z = Math.sin(u * Math.PI) * 120; if (u >= 1) this.crown(R, q.to); return }
    const f = R.king; if (f.dead) { R.got++; if (R.got >= R.need) return finishStage(); R.fly = { x: f.x, y: f.y, z: 0, x0: f.x, y0: f.y, t: 0 }; R.fly.to = this.next(R); return } if ((R.s -= dt) <= 0 && !(f.stun > 0)) { R.s = Math.max(2, 3.6 - hardness() * .15); const n = 8 + Math.min(6, hardness() | 0); for (let i = 0; i < n; i++) shoot(f, i / n * TAU + T, 165, 9, f.dmg * .6); as('eshot').snd(260, .14, 'square', .045) }
  },
  floor(R) { const f = R.king; if (f && !f.dead) roomStar(f.x, f.y + f.r * .7, f.r + 22, '#ffdc7e') }, draw: R => R.fly ? [[9000, () => { glowAt(R.fly.x, R.fly.y - R.fly.z, 60, '#ffdc7e', .9); crown(R.fly.x, R.fly.y - R.fly.z, '#ffdc7e'); }]] : [],
  goal: R => `The crown has to fall ${R.need - R.got} more time${R.need - R.got === 1 ? '' : 's'}`, points: R => R.fly ? [R.fly] : [R.king]
});

/* ---------- bodyguards, the other way around: nobody in a group can be hurt until its leader is beaten ---------- */
newRoom('guards', 'Follow the leader', { big: 1, w: 1.5 }, 'Beat the leader of each group first. The others are protected until then', {
  init(R) { R.g = farSpots(3 + (crowdK() > 2.6 ? 1 : 0) + (crowdK() > 5 ? 1 : 0), 320).map((q, i) => { const c = foe(bigKind(), q.x, q.y, 'q' + i, true); c.hp = c.max *= .65; foes.push(c); const l = packOf(q, 4 + (moreFoes() >> 1), 'q' + i); for (const f of l) { f.safe = 1; f.grd = c } return { c, l } }) },
  tick(R) { for (const q of R.g) if (q.c.dead && !q.off) { q.off = 1; for (const f of q.l) if (!f.dead) { f.safe = 0; f.grd = null; f.stun = 2; f.tof = 3.5; f.st = 'chase'; puff(f.x, f.y, '#ffdc7e', 8) } num(q.c.x, q.c.y - 40, 'They’re lost without their leader!', '#ffdc7e', 1); as('unlock').tune(659, 784, 988) } if (!alive()) finishStage() },
  floor(R) { for (const q of R.g) if (!q.off) { roomStar(q.c.x, q.c.y + q.c.r * .7, q.c.r + 20, '#ffdc7e'); for (const f of q.l) if (!f.dead) { g.globalAlpha = .5; line('#ffdc7e', 3, q.c.x, q.c.y + 8, f.x, f.y + 8); g.globalAlpha = 1 } } },
  draw: R => R.g.filter(q => !q.off).flatMap(q => q.l.filter(f => !f.dead).map(f => [f.y + 1, () => { g.globalAlpha = .28; ell(f.x, f.y, f.r + 9, f.r + 9, '#ffdc7e'); g.globalAlpha = .9; g.strokeStyle = '#ffdc7e'; g.lineWidth = 2.5; g.beginPath(); g.arc(f.x, f.y, f.r + 9, 0, TAU); g.stroke(); g.globalAlpha = 1 }])),
  goal: R => { const n = R.g.filter(q => !q.off).length; return n ? `${n} leader${n === 1 ? '' : 's'} left` : `${foes.length} foe${foes.length === 1 ? '' : 's'} left` }, points: R => { const l = R.g.filter(q => !q.off).map(q => q.c); return l.length ? l : foes }
});

/* ---------- stampede: they run straight through the room in lanes ---------- */
function runTurn(f, dt) { if (!plainTurn(f, dt)) return; const v = f.run.v * (f.slow > 0 ? .55 : 1) * (1 - Math.min(.3, (f.ch || 0) * .05)); f.x += f.run.x * v * dt; f.y += f.run.y * v * dt; if (f.run.x) { f.face = f.run.x; f.y += (f.run.at - f.y) * Math.min(1, dt * 3) } else f.x += (f.run.at - f.x) * Math.min(1, dt * 3); if (dist(f, p) < f.r + p.r + 2) bonk(f, Math.atan2(f.run.y, f.run.x)); if (f.x < -70 && f.run.x < 0 || f.x > mapW + 70 && f.run.x > 0 || f.y < -70 && f.run.y < 0 || f.y > mapH + 70 && f.run.y > 0) f.dead = true }
newRoom('stampede', 'Stampede', { size: [1240, 860], fit: 1, bare: 1, pay: 10, w: 1.5, oops: 'You were run over in the stampede.' }, 'Find a gap in the stampede. The red lanes show where they’re about to run', {
  init(R) { Object.assign(R, { n: 0, all: easeN(9, 12), w: [], next: 1.2, beat: 0 }); p.x = mapW / 2; p.y = mapH / 2 + 30 },
  lane: (side, i) => side ? { at: 62 + (i + .5) * 124, x: i * 124, y: 24, w: 124, h: 836 } : { at: 40 + (i + .5) * 136, x: 0, y: 40 + i * 136, w: 1240, h: 136 },
  wave(R) {
    const h = hardness(), side = R.n > 1 && Math.random() < .45 ? 1 : 0, all = side ? 9 : 6, me = clamp(Math.floor(side ? (p.x - 62) / 124 : (p.y - 40) / 136), 0, all - 1), open = new Set(), near = me === 0 ? 1 : me === all - 1 ? all - 2 : me + pick([-1, 1]); open.add(near); while (open.size < (side ? 3 : 2) - (h > 5 && !side ? 1 : 0)) open.add(Math.random() * all | 0);
    const d = pick([-1, 1]); R.w.push({ side, d, t: Math.max(Math.max(.95, 1.3 - h * .035) * ease(1, .9), 136 / walkS() + .16), l: Array.from({ length: all }, (_, i) => i).filter(i => !open.has(i)), gold: Math.random() < .6 }); R.w.at(-1).m = R.w.at(-1).t; R.n++; as('alarm').snd(220, .35, 'sawtooth', .05, 320)
  },
  tick(R, dt) {
    const h = hardness(); if (R.n < R.all && (R.next -= dt) <= 0) { R.next = Math.max(1.75, 2.75 - h * .1) * ease(1, .86); this.wave(R) }
    for (const w of R.w) if ((w.t -= dt) <= 0 && !w.off) { w.off = 1; bump(5); const gold = w.gold ? pick(w.l) : -1; for (const i of w.l) for (let k = 0; k < 1 + (Math.random() < .35 + h * .04); k++) { const L = this.lane(w.side, i), f = callFoe(pick(A.kinds), w.side ? { x: L.at, y: w.d > 0 ? -30 - k * 80 : mapH + 30 + k * 80 } : { x: w.d > 0 ? -30 - k * 80 : mapW + 30 + k * 80, y: L.at }); f.hp = f.max *= .75; f.run = { x: w.side ? 0 : w.d, y: w.side ? w.d : 0, v: 345 + h * 13, at: L.at }; if (i === gold && !k) f.gold = 1 } }
    R.w = R.w.filter(w => !w.off); if (R.n >= R.all && !R.w.length && !alive()) { say(R.beat ? `You got through all of them, and you beat ${R.beat}.` : 'You got through all of them!', 1.8); finishStage() }
  },
  fell(R, f) { R.beat++; if (f.gold) { spill(f.x, f.y, 8); num(f.x, f.y - 30, 'The golden one!', '#ffdc7e', 1); as('chest').tune(659, 880, 1109) } },
  floor(R) { for (const w of R.w) { const u = 1 - w.t / w.m; for (const i of w.l) { const L = this.lane(w.side, i); g.globalAlpha = .16 + u * .26; g.fillStyle = DANGER; g.fillRect(L.x + 3, L.y + 3, L.w - 6, L.h - 6); g.globalAlpha = .9; for (let k = 0; k < (w.side ? 5 : 7); k++) { const n = w.side ? 5 : 7, s = ((k + (T * 1.6 % 1) * w.d + n) % n + .5) / n; at(w.side ? L.at : s * mapW, w.side ? 24 + s * L.h : L.at, () => { g.rotate(w.side ? w.d * Math.PI / 2 : w.d > 0 ? 0 : Math.PI); poly('#fff', 'M-14 -16 L14 0 L-14 16 L-6 0Z') }) } g.globalAlpha = 1 } } for (const f of foes) if (f.gold && !f.dead) glowAt(f.x, f.y, 80, '#ffdc7e', 1) },
  goal: R => `${Math.max(0, R.all - R.n + R.w.length)} stampede${R.all - R.n + R.w.length === 1 ? '' : 's'} still to come`, points: () => []
});

/* ---------- against the clock: three waves, and a bonus for each one that you beat in time ---------- */
newRoom('race', 'Against the clock', { mid: 1, w: 1.5 }, 'Beat each wave before the timer runs out for a bonus. The next wave comes either way', {
  init(R) { Object.assign(R, { n: 0, all: 3, t: 0, gap: .8, win: 0 }) },
  wave(R) { R.n++; R.t = R.m = 13 + moreFoes() * .4; R.on = 1; const n = 5 + R.n + moreFoes(), a0 = rnd(0, TAU); for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, q = { x: clamp(p.x + Math.cos(a) * 430, 50, mapW - 50), y: clamp(p.y + Math.sin(a) * 340, 70, mapH - 50) }, f = callFoe(i || R.n < 3 ? pick(A.kinds) : bigKind(), dist(q, p) < 200 ? edge() : q); f.t = rnd(.7, 1.4) } num(p.x, p.y - 50, `Wave ${R.n}`, '#ffdc7e', 1); as('eblink').snd(400, .2, 'square', .05, 700) },
  tick(R, dt) {
    if (R.gap > 0) { if ((R.gap -= dt) <= 0) this.wave(R); return } R.t -= dt; if (R.on && !alive()) { R.on = 0; if (R.t > 0) { R.win++; spill(p.x, p.y, 6); num(p.x, p.y - 34, 'In time!', '#a9e6cd', 1); as('yes').tune(784, 988, 1175); heal(S.hp * .03) } if (R.n >= R.all) { say(`You beat ${R.win} of the ${R.all} waves in time.`, 1.8); return finishStage() } R.gap = .7; return }
    if (R.on && R.t <= 0 && R.n < R.all) { num(p.x, p.y - 34, 'Out of time', '#ff9d84', 1); this.wave(R) }
  },
  draw: R => R.t > 0 && R.on ? [[p.y + 60, () => { meterArt(p.x, p.y - 2, 42, R.t / R.m, R.t < 4 ? '#ff8f9f' : '#a9e6cd') }]] : [],
  goal: R => R.on ? `Wave ${R.n} of ${R.all}${R.t > 0 ? `, ${Math.ceil(R.t)} seconds left for the bonus` : ''}` : 'Get ready'
});

/* ---------- shrinking stage: beating foes pushes the edge back ---------- */
newRoom('shrink', 'Shrinking stage', { size: [1160, 900], fit: 1, bare: 1, w: 1.4, pay: 6, oops: 'You were standing outside of the light.' }, 'Stay in the light. It keeps getting smaller, and every foe you beat makes it bigger', {
  init(R) { Object.assign(R, { x: mapW / 2, y: mapH / 2 + 10, r: 420, got: 0, need: Math.min(70, Math.round(20 * crowdK() ** .8)) }); p.x = R.x - 60; p.y = R.y; stage.spawn = .6 },
  tick(R, dt) { const h = hardness(); R.r = Math.max(150, R.r - (24 + h * 1.6) * dt * (R.r > 260 ? 1 : .55)); R.pop = Math.max(0, (R.pop || 0) - dt); if (Math.hypot((p.x - R.x), (p.y - R.y) / .86) > R.r) { R.out = (R.out || 0) + dt; if (R.out > .3) { R.out = 0; burn(.55, Math.atan2(R.y - p.y, R.x - p.x)) } } else R.out = 0; if (mode !== 'play') return; crew(dt, 1.35, 3, 9) },
  fell(R) { R.got++; R.r = Math.min(430, R.r + 27); R.pop = .25; if (R.got >= R.need) finishStage() },
  floor(R) { g.save(); const q = new Path2D(); q.rect(-4, -4, mapW + 8, mapH + 8); q.ellipse(R.x, R.y, R.r, R.r * .86, 0, 0, TAU); g.globalAlpha = .62; g.fillStyle = '#14060f'; g.fill(q, 'evenodd'); g.globalAlpha = .22; g.fillStyle = DANGER; g.fill(q, 'evenodd'); g.restore(); g.globalAlpha = .14; ell(R.x, R.y, R.r, R.r * .86, '#fff6c8'); g.globalAlpha = 1; g.strokeStyle = R.pop > 0 ? '#a9e6cd' : R.out > 0 ? '#fff' : '#ff8f9f'; g.lineWidth = R.pop > 0 ? 10 : 6; g.beginPath(); g.ellipse(R.x, R.y, R.r, R.r * .86, 0, 0, TAU); g.stroke() },
  goal: R => `${Math.max(0, R.need - R.got)} more foes to beat`, points: () => []
});

/* ---------- rival group: three crowned foes that take turns, and get angrier as their friends go down ---------- */
newRoom('trio', 'Rival group', { w: 1.4 }, 'Beat all three members of the group. The others get angrier each time one of them goes down', {
  init(R) { const l = shuffle([...kindsBig()]); while (l.length < 3) l.push(bigKind()); R.l = l.slice(0, 3).map((k, i) => { const f = foe(k, mapW * .66 + (i === 1 ? 90 : 0), mapH * (.28 + i * .22), 'trio', true); f.hp = f.max = f.max * .85 * (1 + Math.min(6, moreFoes()) * .06); f.xp *= 1.25; f.st = 'chase'; f.t = 1.2 + i * .4; f.i = i; offRocks(f, f.r + 4); foes.push(f); return f }); R.t = 2.8; R.k = 0; R.mad = 0 },
  fell(R, f) { if (f.camp !== 'trio') return; R.mad++; for (const q of R.l) if (!q.dead) { q.spd *= 1.14; q.hp = Math.min(q.max, q.hp + q.max * .15); ring(q.x, q.y, 80, '#ff5c86'); num(q.x, q.y - 40, 'Angry!', '#ff9d84', 1) } R.t = Math.max(R.t, 1.2) },
  tick(R, dt) {
    const l = R.l.filter(f => !f.dead); if (!l.length) return finishStage(); if ((R.t -= dt) > 0) { R.lead = R.t < .7 ? l[R.k % l.length] : null; return } const f = l[R.k++ % l.length], h = hardness(); R.t = Math.max(1.3, 3 - R.mad * .55 - h * .09); if (f.stun > 0 || f.ice > 0) return; const a = Math.atan2(p.y - f.y, p.x - f.x);
    if (f.i === 0) for (let i = 0; i < 12 + (h | 0); i++) shoot(f, i / (12 + (h | 0)) * TAU, 175, 9, f.dmg * .6); else if (f.i === 1) for (let i = -2; i < 3; i++) shoot(f, a + i * .19, 255, 9, f.dmg * .6); else for (let i = 0; i < 3; i++) zone(p.x + p.mx * 60 + (i ? rnd(-150, 150) : 0), p.y + p.my * 60 + (i ? rnd(-150, 150) : 0), 62, 1, f.dmg * .8, { hold: .3 }); as('eshot').snd([240, 420, 160][f.i], .16, 'square', .05)
  },
  floor(R) { for (const f of R.l) if (!f.dead) roomStar(f.x, f.y + f.r * .7, f.r + 18, f === R.lead ? '#fff' : ['#ff8fb8', '#8fd6ee', '#ffdc7e'][f.i]) }, draw: R => R.lead && !R.lead.dead ? [[9000, () => { ell(R.lead.x, R.lead.y - R.lead.r - 54, 13, 13, '#2a0510'); label('!', R.lead.x, R.lead.y - R.lead.r - 48, '#ff8f9f') }]] : [],
  goal: R => `${R.l.filter(f => !f.dead).length} of 3 members left`, points: R => R.l.filter(f => !f.dead)
});

/* ---------- bowling: heavy balls that you knock into groups of foes ---------- */
const bowlArt = o => { shadow(o.x, o.y + 22, 28); at(o.x, o.y, () => { ell(0, 0, 29, 29, '#12182f'); ell(0, 0, 26, 26, o.c); g.rotate(o.turn || 0); for (const [x, y] of [[-6, -8], [6, -8], [0, 3]]) ell(x, y, 4.4, 4.4, '#12182f'); g.rotate(-(o.turn || 0)); ell(-10, -13, 6, 4, '#ffffff88') }); g.globalAlpha = .7; g.strokeStyle = '#ffdc7e'; g.lineWidth = 3; g.beginPath(); g.ellipse(o.x, o.y + 18, 34, 15, 0, 0, TAU); g.stroke(); g.globalAlpha = 1 };
newRoom('bowl', 'Bowling', { size: [1320, 860], bare: 1, w: 1.4, pay: 5 }, 'Beat all of the foes. Knocking a bowling ball into them does a lot of damage', {
  init(R) { R.b = ['#5a4fd0', '#d0457a', '#2f9e8a', '#d98a2f'].map((c, i) => prop({ x: 230 + i % 2 * 120, y: mapH * (.2 + i * .2), r: 28, ball: 1, drag: .42, c, set: new Set(), on: o => { o.set = new Set(); o.hot = 0; kick(o, 800) }, look: bowlArt })); const n = moreFoes(); [[.52, .28], [.52, .72], [.8, .5]].forEach(([x, y], k) => { let c = 0; for (let r = 0; r < 5; r++) for (let i = 0; i <= r; i++) { if (c >= 6 + n) continue; c++; const f = foe(pick(A.kinds), mapW * x + r * 52, mapH * y + (i - r / 2) * 54, 'b' + k); f.hp = f.max *= 1.25; foes.push(f) } }) },
  tick(R) { for (const o of R.b) { const v = Math.hypot(o.vx || 0, o.vy || 0); if (v < 150) continue; for (const f of around(o.x, o.y, o.r + 4)) if (!o.set.has(f)) { o.set.add(f); hurt(f, 4, { src: 'pop', flat: f.max * (f.elite ? .6 : 1.25), kb: 420, ang: Math.atan2(o.vy, o.vx) }); o.vx *= .93; o.vy *= .93; as('clank').snd(300, .1, 'square', .06, 900); bump(3); if (o.set.size === 4) { num(o.x, o.y - 40, 'Strike!', '#ffdc7e', 1); spill(o.x, o.y, 5); cheerFor(.6); as('chest').tune(659, 880, 1109) } } } if (!alive()) finishStage() },
  goal: () => `${foes.length} foe${foes.length === 1 ? '' : 's'} left`
});

/* ---------- runaways: thieves who already have the coins ---------- */
function fleeTurn(f, dt) {
  if (plainTurn(f, dt)) { const d = dist(f, p), a = Math.atan2(f.y - p.y, f.x - p.x), Q = f.flee; let x = 0, y = 0; if (d < 330) { x += Math.cos(a) * 1.5; y += Math.sin(a) * 1.5 } Q.a += rnd(-4, 4) * dt; x += Math.cos(Q.a) * .75; y += Math.sin(Q.a) * .75; const m = 150, k = 2.1; if (f.x < m) x += k * (1 - f.x / m); if (f.x > mapW - m) x -= k * (1 - (mapW - f.x) / m); if (f.y < m + 30) y += k * (1 - (f.y - 30) / m); if (f.y > mapH - m) y -= k * (1 - (mapH - f.y) / m);
    Q.cd -= dt; if (d < 130 && Q.cd <= 0) { Q.cd = 4; Q.go = .3; puff(f.x, f.y, '#fff6e4', 6) } Q.go = Math.max(0, (Q.go || 0) - dt); const w = Math.atan2(y, x), v = (d < 330 ? 150 + Math.min(9, hardness()) * 3 : 70) * (Q.go > 0 ? 2 : 1) * (f.slow > 0 ? .55 : 1); Q.w ??= w; Q.w += Math.atan2(Math.sin(w - Q.w), Math.cos(w - Q.w)) * Math.min(1, dt * 7); f.x += Math.cos(Q.w) * v * dt; f.y += Math.sin(Q.w) * v * dt; f.face = Math.cos(Q.w) < 0 ? -1 : 1 } if (!f.dead) settle(f, f.r)
}
const bagArt = (x, y, k = 1) => at(x, y, () => { g.scale(k, k); poly('#7a5232', 'M-15 14 Q-19 -4 -6 -11 L-9 -18 H9 L6 -11 Q19 -4 15 14 Q0 20 -15 14Z'); poly('#a87843', 'M-11 12 Q-14 -2 -4 -8 H4 Q14 -2 11 12 Q0 16 -11 12Z'); ell(0, 3, 5.5, 5.5, '#ffdc7e') });
newRoom('runaway', 'Runaways', { mid: 1, w: 1.4, pay: 9 }, 'Catch the thieves before they get away. You keep the coins from every one that you catch', {
  init(R) { Object.assign(R, { t: 30, all: 8, got: 0 }); for (const q of farSpots(R.all, 150, 260)) { const f = foe('thief', q.x, q.y, 'run'); f.hp = f.max *= 1.1; f.st = 'chase'; f.flee = { a: rnd(0, TAU), cd: rnd(0, 1) }; foes.push(f) } },
  fell(R, f) { if (!f.flee) return; R.got++; spill(f.x, f.y, 3 + (stage.lv >> 1)); num(f.x, f.y - 26, 'Caught!', '#ffdc7e', 1); as('yes').tune(784, 1047); if (R.got >= R.all) { say('You caught every one of them!', 1.6); spill(p.x, p.y, 8); finishStage() } },
  tick(R, dt) { crew(dt, 4, 1, 11 - R.got); if ((R.t -= dt) <= 0) { say(`Time’s up! You caught ${R.got} of the ${R.all} thieves.`, 2); finishStage() } },
  draw: () => foes.filter(f => f.flee && !f.dead).map(f => [f.y + 1, () => { bagArt(f.x - f.face * 15, f.y - 20, .95) }]), floor() { for (const f of foes) if (f.flee && !f.dead) glowAt(f.x, f.y, 60, '#ffdc7e', .5) },
  goal: R => `${R.got} of ${R.all} caught, ${Math.max(0, Math.ceil(R.t))} seconds left`, points: () => foes.filter(f => f.flee && !f.dead)
});

/* ---------- impostor: one of them isn't what it looks like ---------- */
newRoom('imposter', 'Find the impostor', { size: [1100, 820], fit: 1, bare: 1, w: 1.3, pay: 13 }, 'One of them is an impostor. It flickers red every few seconds, so watch closely and hit it', {
  init(R) { R.n = 0; R.all = easeN(5, 6); p.x = mapW / 2; p.y = mapH - 90; this.deal(R) },
  deal(R) { for (const o of R.l || []) o.gone = 1; const n = 8 + R.n + Math.min(4, hardness() / 2 | 0) + easeN(0, 3), k = pick(A.kinds.filter(q => q !== 'tin' || A.kinds.length < 2)); R.k = k; R.l = []; R.wait = 0; R.t = 1.6; R.b = 7;
    for (let i = 0; i < n; i++) { let x, y, c = 0; do { x = rnd(80, mapW - 80); y = rnd(110, mapH - 90) } while ((touches({ x, y }, 130) || R.l.some(o => Math.hypot(o.x - x, o.y - y) < 95)) && c++ < 50); const o = prop({ x, y, r: 22, real: !i, a: rnd(0, TAU), ph: rnd(0, 9), face: 1, on: o => this.guess(R, o), look: o => this.art(R, o) }); R.l.push(o) } R.real = R.l[0] },
  guess(R, o) { if (R.wait > 0) return; o.gone = 1; if (o.real) { R.n++; R.wait = .9; puff(o.x, o.y, '#ff5c86', 26, 300); ring(o.x, o.y, 90, '#ffdc7e'); num(o.x, o.y - 40, 'That’s the one!', '#ffdc7e', 1); spill(o.x, o.y, 4); cheerFor(.5); as('yes').tune(784, 988, 1175); if (R.n >= R.all) { for (const q of R.l) if (!q.gone) { q.gone = 1; puff(q.x, q.y, '#fff6e4', 5) } finishStage() } return } R.l = R.l.filter(q => q !== o); num(o.x, o.y - 40, 'That one was innocent!', '#ff9d84', 1); if (tight() > 0) { burn(tight() * .6); if (mode !== 'play') return } as('no').snd(200, .25, 'square', .06, 110); const f = callFoe(R.k, o); f.hp = f.max *= 2 },
  tick(R, dt) {
    if (R.wait > 0) { if ((R.wait -= dt) <= 0) this.deal(R); return } R.t -= dt; if (R.t <= 0) R.t = Math.max(1.7, 2.3 - hardness() * .05); if ((R.b -= dt) <= 0) { R.b = 5; const o = R.real; burstAt(o.x, o.y, 12 + (hardness() | 0), 180) }
    for (const o of R.l) { o.ph += dt; o.a += rnd(-5, 5) * dt; const v = 62 + hardness() * 4; let x = Math.cos(o.a), y = Math.sin(o.a); if (o.x < 90 && x < 0 || o.x > mapW - 90 && x > 0) { o.a = Math.PI - o.a; x = -x } if (o.y < 120 && y < 0 || o.y > mapH - 90 && y > 0) { o.a = -o.a; y = -y } for (const q of R.l) if (q !== o) { const d = Math.hypot(o.x - q.x, o.y - q.y) || 1; if (d < 84) { x += (o.x - q.x) / d; y += (o.y - q.y) / d } } o.x = clamp(o.x + x * v * dt, 60, mapW - 60); o.y = clamp(o.y + y * v * dt, 90, mapH - 60); if (Math.abs(x) > .2) o.face = x < 0 ? -1 : 1 }
  },
  art(R, o) { const D = FOES[R.k], on = o.real && R.t < ease(.5, .32) && !(R.wait > 0); shadow(o.x, o.y + D.r * .8, D.r * 1.05); if (on) glowAt(o.x, o.y, 74, '#ff1744', .9); at(o.x + (on ? Math.sin(T * 70) * 5 : 0), o.y, () => { g.scale(o.face, 1); if (on) g.filter = 'hue-rotate(150deg) saturate(3) brightness(.75)'; SPRITE[R.k]({ kind: R.k, st: 'chase', ph: o.ph, t: 1, look: 0, r: D.r, x: 0, y: 0, z: 0, a: 0, hit: 0, face: 1, hp: 1, max: 1 }); g.filter = 'none' }) },
  goal: R => `${R.all - R.n} impostor${R.all - R.n === 1 ? '' : 's'} left`, points: () => []
});

/* ---------- changes to the older rooms that need the parts above ---------- */
/* a stream that you fix knocks out everybody around it */
RULES.taps = { fell(R, f) { if (f.kind !== 'tap') return; ring(f.x, f.y, 270, '#8fd6ee'); num(f.x, f.y - 40, 'It’s loading again!', '#8fd6ee', 1); for (const q of around(f.x, f.y, 260)) stun(q, 1.8) } };
/* somebody big walks in twice, and leaves food behind */
RULES.survive = { tick(R) { const n = stage.t < 12 ? 2 : stage.t < 25 ? 1 : 0; if ((R.n || 0) < n) { R.n = n; const f = callFoe(bigKind(), edge(), true); f.guest = 1; say2('Somebody big just walked in!'); as('alarm').snd(180, .4, 'sawtooth', .06, 90) } }, fell(R, f) { if (f.guest) { drops.push({ x: f.x, y: f.y, heal: 1, t: 0 }); spill(f.x, f.y, 5) } }, points: () => { const l = foes.filter(f => f.guest); return l.length ? l : foes } };

/* more things for the chat to say */
for (const [k, m, ...l] of [['split', WOW, 'Now there are two of them!', 'It’s like cutting a worm in half.', 'Stop making more of them!'], ['fuse', WOW, 'Run away from it!', 'Everything in here explodes, and I love it.', 'Do a big chain!'], ['pass', WOW, 'Who has the crown now?', 'Not that one, the other one!', 'I would also like to wear the crown.'], ['guards', HAPPY, 'Go for the leader!', 'Those are very loyal employees.', 'Who’s in charge here?'], ['stampede', SAD, 'This is what the merch line looks like.', 'MOVE!', 'Why are they all running? Should I be running?'],
  ['race', WOW, 'Speedrun! Speedrun!', 'Tick tock!', 'You’ve got time. No, you don’t.'], ['shrink', SAD, 'It’s getting smaller!', 'Who’s in charge of the lights?', 'Personal space, please.'], ['trio', WOW, 'It’s a whole other group!', 'Are they better than us?', 'Their leader is so cool. I mean, boo!'], ['bowl', HAPPY, 'Strike!', 'I’m wearing the shoes and everything.', 'Go for the one in the middle!'], ['runaway', HAPPY, 'He has my wallet!', 'Cut him off!', 'They’re faster than they look.'], ['imposter', WOW, 'I saw that one flicker.', 'It’s always the quiet one.', 'I was in chat the whole time, I swear.']]) more1('r_' + k, m, ...l);
