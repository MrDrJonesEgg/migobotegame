/* Penlight Knights: the Ancient Tako. It's the easiest of the three superbosses (Miko and Sora are the others), and a lot harder than everyone else.
   When it loses enough health it does one of its DIVES, and nothing can hurt it until that is over. Each one can go differently:
   break its arms, find the real one, or live through the whirlpool. Afterwards it's worn out for a moment. The dives start in breakpoints() in haze.js. */
const DIVES = {
  1: { t: 16, k: 'arms', s: 'It’s hiding behind its arms! You can’t hurt it until you break them all.' },
  2: { t: 16, k: 'ink', s: 'It’s hiding in its own ink! Hit the one that has bubbles coming out of it.' },
  3: { t: 11, k: 'whirl', s: 'It’s pulling the whole room in! You can’t hurt it until it stops.' }
};
const diveProp = o => prop({ dive: 1, ...o }), dropDive = () => { for (const o of pots) if (o.dive) o.gone = 1; stage.black = 0 };
function startDive(f) {
  const D = DIVES[f.stop]; if (!D) return false; const q = f.dive = { ...D, m: D.t, a: rnd(0, TAU), n: 0, u: 1.6, v: 2.4 }; Object.assign(f, { safe: 1, stun: 0, lull: 0, sc: 0, ch: 0, ice: 0, pull: 0, dashT: 0, hopT: 0, z: 0, ghost: 0, stepsT: 0, tell: null, line: null, st: 'rest', t: 9 }); f.twins = []; stage.lime = null; shots = shots.filter(s => s.mine); beams = []; zones = []; say(D.s, 3); bump(14); as('mad').snd(90, 1.1, 'sawtooth', .13, 45);
  for (const o of foes) if (o !== f && !o.dead) { o.dead = true; puff(o.x, o.y, '#7d69a8', 8) }
  if (q.k === 'arms') { const n = 6; q.l = Array.from({ length: n }, (_, i) => { const a = q.a + i / n * TAU, o = offRocks({ x: clamp(mapW / 2 + Math.cos(a) * mapW * .33, 90, mapW - 90), y: clamp(mapH / 2 + Math.sin(a) * mapH * .32, 130, mapH - 80) }); return diveProp({ ...o, r: 28, big: 34, hits: 5, k: i, w: 1.6 + i * .35, on: o => tapped(o), look: armLook }) }) }
  if (q.k === 'ink') hideInInk(f, q); if (q.k === 'whirl') { q.dir = Math.random() < .5 ? 1 : -1; q.hole = rnd(0, TAU) } return true
}
/* four copies and the real one, all swimming around in the same circle */
function hideInInk(f, q) {
  for (const o of pots) if (o.dive) o.gone = 1; const n = 5; q.me = Math.random() * n | 0; q.a = rnd(0, TAU); q.w = 1.1; q.hit = 0; q.v = 2.2; stage.black = q.t + .2; puff(f.x, f.y, '#2b1d4a', 40, 380, 9); as('eblink').snd(220, .5, 'sine', .09, 60);
  q.l = Array.from({ length: n }, (_, i) => i === q.me ? null : diveProp({ x: 0, y: 0, r: 40, big: 58, i, on(o) { if (q.w > 0) return; o.gone = 1; puff(o.x, o.y, '#2b1d4a', 26, 300, 8); num(o.x, o.y - 50, 'That’s only ink!', '#cdbcf5', 1); for (let j = 0; j < 14; j++) shoot({ ...f, x: o.x, y: o.y, r: 16 }, j / 14 * TAU, 185, 9, f.dmg * .6, { calm: .35 }) }, look: o => SPRITE_AT(f, o) })); inkSpots(f, q)
}
const inkAt = (q, i) => ({ x: mapW / 2 + Math.cos(q.a + i / 5 * TAU) * mapW * .31, y: mapH / 2 + 20 + Math.sin(q.a + i / 5 * TAU) * mapH * .28 });
const inkSpots = (f, q) => { Object.assign(f, inkAt(q, q.me)); for (const o of q.l) if (o) Object.assign(o, inkAt(q, o.i)) };
function endDive(f, won) {
  const q = f.dive; f.dive = 0; f.safe = 0; f.pull = 0; dropDive(); beams = []; shots = shots.filter(s => s.mine); f.phase = f.stop; f.mad = true; f.sigT = 6; ring(f.x, f.y, 200, '#cdbcf5');
  stagger(f, won ? 3.2 : 1.6, q.k === 'arms' ? won ? 'No more arms!' : 'It’s coming back out!' : q.k === 'ink' ? won ? 'You found it!' : 'It’s coming back out!' : 'It’s dizzy!'); const line = SCORES.dregs.phases[f.phase][2]; after(won ? 2.6 : 1.2, () => { if (!f.dead) say(line, 2) })
}
function diveTick(f, dt) {
  const q = f.dive, at0 = (o, r = 20) => ({ ...f, x: o.x, y: o.y, r }), D = f.dmg; f.safe = 1; f.stun = 0; f.st = 'rest'; f.t = 9; f.kx = f.ky = 0; f.sigT = 6; q.t -= dt;
  if (q.k !== 'ink') { f.x += (mapW / 2 - f.x) * Math.min(1, dt * 2.4); f.y += (mapH * .48 - f.y) * Math.min(1, dt * 2.4); if (dist(f, p) < f.r + p.r - 4 && q.m - q.t > 1.4) bonk(f, Math.atan2(p.y - f.y, p.x - f.x)) }
  if (q.k === 'arms') {
    q.l = q.l.filter(o => !o.gone); if (!q.l.length) return endDive(f, true); if (q.t <= 0) return endDive(f, false);
    /* each arm slams down in your direction, and the ones that are left get quicker */
    for (const o of q.l) if ((o.w -= dt) <= 0) { o.w = 1.5 + q.l.length * .22; const a = Math.atan2(p.y - o.y, p.x - o.x); for (let i = 1; i < 8; i++) zone(o.x + Math.cos(a) * i * 62, o.y + Math.sin(a) * i * 62, 37, .8 + i * .05, D * .8, { hold: .25, by: f }) }
    if ((q.u -= dt) <= 0) { q.u = .3; const n = q.n++; for (let i = 0; i < 4; i++) shoot(f, n * .23 + i * TAU / 4, 165, 9, D * .6) }
  }
  if (q.k === 'ink') {
    if (q.hit) { q.found = (q.found || 0) + 1; for (let i = 0; i < 20; i++) shoot(f, i / 20 * TAU, 175, 9, D * .6, { calm: .3 }); if (q.found > 1) return endDive(f, true); num(f.x, f.y - f.r - 20, 'You found it, but it’s hiding again!', '#ffdc7e', 1); hideInInk(f, q) } if (q.t <= 0) return endDive(f, false);
    q.w -= dt; q.a += dt * .3; inkSpots(f, q); if (Math.random() < dt * 16) fx.push({ x: f.x + rnd(-26, 26), y: f.y - 34, vx: rnd(-12, 12), vy: rnd(-120, -70), c: '#c9f2ff', r: rnd(4, 9), t: 1, m: 1 });
    if ((q.v -= dt) <= 0) { q.v = .46; const L = [f, ...q.l.filter(o => o && !o.gone)], o = L[q.n++ % L.length], a = Math.atan2(p.y - o.y, p.x - o.x); for (let i = -1; i < 2; i++) shoot(at0(o), a + i * .24, 205, 9, D * .65) }
  }
  if (q.k === 'whirl') {
    if (q.t <= 0) return endDive(f, false); f.pull = q.m - q.t > 1 ? 1 : 0; if (q.t < 1) return;
    /* rings with three ways through that turn a little each time, and shots that are dragged in from the edges */
    if ((q.u -= dt) <= 0) { q.u = 1.35; q.hole += q.dir * .5; const n = 42; for (let i = 0; i < n; i++) { const b = i / n * TAU; let ok = 1; for (let k = 0; k < 3; k++) { const c = b - q.hole - k * TAU / 3; if (Math.abs(Math.atan2(Math.sin(c), Math.cos(c))) < .29) ok = 0 } if (ok) shoot(f, b, 150, 9, D * .7) } as('eslam').snd(130, .3, 'sine', .08, 260) }
    if ((q.v -= dt) <= 0) { q.v = .5; const b = q.n++ * .9 * q.dir, o = { x: clamp(mapW / 2 + Math.cos(b) * mapW * .5, 24, mapW - 24), y: clamp(mapH / 2 + Math.sin(b) * mapH * .5, 44, mapH - 24) }; shoot(at0(o, 1), Math.atan2(f.y - o.y, f.x - o.x) + q.dir * .5, 175, 10, D * .65, { curve: -q.dir * .25, calm: .4 }) }
  }
}
/* the camera moves back, so that you can see its arms, its eyes and its copies wherever they are */
BOSS.dregs = function (f, d, a, go, dt, to) { if (!stage.fit && stage.type === 'boss') stage.fit = { x: 0, y: 0, w: mapW, h: mapH + 60 }; if (!f.dive) perform(f, d, a, go, dt, to) };
/* hitting the real one in the ink counts, but followers and burns don't look for it for you */
const hurtTk = hurt; hurt = function (f, m, o = {}) { if (f.dive?.k === 'ink' && !f.dead) { if (f.dive.w <= 0 && o.src !== 'friend' && o.src !== 'scald') f.dive.hit = 1; return 0 } return hurtTk(f, m, o) };

/* ---------- its other trick: eyes that open along the walls ---------- */
SIGN.eyes = { t: 11, line: 'Its eyes are opening on the walls! Hit them to close them.', go(q) { const u = rnd(.2, .5); q.l = Array.from({ length: 4 }, (_, i) => { const w = hazeWall(i, (u + i * .27) % .7 + .15), o = offRocks({ x: clamp(w.x, 64, mapW - 64), y: clamp(w.y, 100, mapH - 64) }); return sigProp({ ...o, r: 28, big: 34, hits: 4, w: 1.2 + i * .55, k: i, on: o => tapped(o), look: eyeLook }) }) },
  tick(q, f, dt) { q.l = q.l.filter(o => !o.gone); if (!q.l.length) { stagger(f, 2.6, 'It can’t see you!'); return true } for (const o of q.l) { o.w -= dt; if (o.w > .05) o.a = Math.atan2(p.y + p.hy - o.y, p.x + p.hx - o.x); if (o.w <= 0) { o.w = 2.3; beams.push({ by: f, x: o.x, y: o.y, a: o.a, turn: 0, len: 1500, w: 30, warn: .8, t: .45, d: f.dmg * .9 }); as('ebeam').snd(200, .3, 'sawtooth', .05, 520) } } } };
function eyeLook(o) { const b = Math.min(1, .25 + Math.max(0, (Math.sin(T * 1.3 + o.k * 2) + .97)) * 9); shadow(o.x, o.y + 26, 30); ell(o.x, o.y, 37, 32 * b + 5, '#0f0a1e'); ell(o.x, o.y, 31, 26 * b, '#f4ecff'); if (b > .5) { const a = o.a || 0, x = o.x + Math.cos(a) * 11, y = o.y + Math.sin(a) * 8; ell(x, y, 15, 17, '#7a4fd0'); ell(x, y, 6, 14, '#12082a'); ell(x - 5, y - 6, 4, 4, '#fff') } crackBar(o, 4) }
/* they glow and always show their health, because the stage has some harmless arms in it as decoration */
function armLook(o) { shadow(o.x, o.y + 16, 34); glowAt(o.x, o.y - 30, 110, '#ff8fd0', .9); ell(o.x, o.y + 14, 36, 16, '#0f191d'); const up = o.w < .45 ? 1.25 : 1; for (let i = 0; i < 10; i++) { const u = i / 10, x = o.x + Math.sin(T * 3 + i * .5 + o.k) * 30 * u, y = o.y + 12 - i * 13 * up; ell(x, y, 20 * (1 - u * .72), 16 * (1 - u * .6), i % 2 ? '#c2559c' : '#d86db0'); if (i % 2) ell(x + 8 * (1 - u), y, 4, 4, '#ffe6f6') } crackBar(o, 6) }

/* ---------- how the dives look ---------- */
const roomFloorTk = roomFloor; roomFloor = function () {
  roomFloorTk(); const q = boss?.dive; if (q?.k !== 'whirl') return; const f = boss, u = Math.min(1, (q.m - q.t) * .8, q.t); g.save(); g.translate(f.x, f.y); g.globalAlpha = .5 * u; ell(0, 0, 190, 150, '#1a1038'); g.strokeStyle = '#8f7be0'; g.lineCap = 'round'; for (let i = 0; i < 5; i++) { g.globalAlpha = .4 * u; g.lineWidth = 7; g.beginPath(); for (let k = 0; k < 26; k++) { const r = 40 + k * 17, b = i * TAU / 5 + q.dir * (k * .13 - T * 2.2); g.lineTo(Math.cos(b) * r, Math.sin(b) * r * .8) } g.stroke() } g.restore()
};
const drawBeamsTk = drawBeams; drawBeams = function () { drawBeamsTk(); const f = boss, q = f?.dive; if (!q || f.dead || q.k === 'ink') return; protectArt(f, q.t / q.m, q.k === 'arms' ? `${q.l.length} ${q.l.length === 1 ? 'arm' : 'arms'} left` : `Protected for ${Math.ceil(Math.max(0, q.t))}s`, '#a98cff', '#d9ccff', '#5a3fb0') };
