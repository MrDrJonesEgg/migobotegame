/* Penlight Knights: Miko’s second phase. It only happens on a World Tour, and only after you’ve already beaten her, so losing it never costs you the win.
   It is a bullet hell: eleven spell cards and no breaks in between. Eight of them have their own slice of her health. The other three have `hold`: nothing can hurt her, and you have to last that many seconds.
   She also can't be hurt for the first few seconds of every card (`f.shield`), and hits from far away do less to her (farSoft).
   A card has `n` (its name), `seat` (where she wants to be) and `go(f, q)`, which runs every frame. q belongs to the card, and it has t (seconds so far), dt, a (the way to you) and rate, which creeps up the longer you take.
   every(q, name, seconds) is true once in that many seconds. bolt() is one shot, and `look` and `hue` only change how it’s drawn. */
const ELITE_SHOW = 5;
FOES.migo2 = { ...FOES.migo, n: 'Sakura Miko, in Elite Mode', of: 'migo', secret: 1, xp: 0, hard: FOES.migo.hard * 2.35, bite: FOES.migo.bite * 1.3, d: 'She let you win the first time, because she wanted to see the look on your face.' };
const isMiko = f => !!f && baseKind(f.kind) === 'migo';

/* ---------- how she looks: herself, with every color running over her ---------- */
const eliteBuf = document.createElement('canvas');
SPRITE.migo2 = f => {
  const k = 2, w = 290, h = 300, ox = 140, oy = 190; eliteBuf.width = w * k; eliteBuf.height = h * k; const x = eliteBuf.getContext('2d'); into(x, () => { g.scale(k, k); g.translate(ox, oy); SPRITE.migo({ ...f, voy: 0, mad: true }) });
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-atop'; const L = x.createLinearGradient(0, 0, w * k, h * k), s = T * .55 % 1; for (let n = 0; n <= 7; n++) L.addColorStop(n / 7, HUE[(n + Math.floor(s * 7)) % 7]); x.globalAlpha = .46; x.fillStyle = L; x.fillRect(0, 0, w * k, h * k); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  const a = g.globalAlpha; for (let n = 0; n < 7; n++) { g.globalAlpha = a * .22; const b = T * 2 + n * TAU / 7; ell(Math.cos(b) * 86, -20 + Math.sin(b) * 74, 30, 30, HUE[n]) } g.globalAlpha = a; g.drawImage(eliteBuf, -ox, -oy, w, h);
  /* while nothing can hurt her there's a ring of light around her, and it runs out like a clock */
  if (f.shield > 0 && f === boss) { const u = f.shield / (SPELLS[f.card]?.hold || SHIELD + (SPELLS[f.card]?.last ? 3 : 0)); g.save(); g.lineCap = 'round'; g.globalAlpha = .16; ell(0, -18, 112, 104, '#ffffff'); g.globalAlpha = .9; g.strokeStyle = '#12182f'; g.lineWidth = 11; g.beginPath(); g.ellipse(0, -18, 114, 106, 0, -Math.PI / 2, -Math.PI / 2 + TAU * u); g.stroke(); g.strokeStyle = '#ffe08a'; g.lineWidth = 5.5; g.stroke(); g.restore() }
};

/* ---------- her shots: red with a white edge like everybody’s, but in the shape of petals, charms, stars and lanterns ---------- */
const bolt = (f, x, y, a, v, o = {}) => { if (shots.length < 760) shots.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a0: a, r: 7, t: 11, d: f.dmg * .6, k: f.kind, by: f, look: 'petal', hue: 0, ...o }) };
const SHOT_SHAPE = {
  petal: r => { g.beginPath(); g.moveTo(r * 1.5, 0); g.quadraticCurveTo(r * .3, r * 1.15, -r * 1.2, r * .35); g.lineTo(-r * .8, 0); g.lineTo(-r * 1.2, -r * .35); g.quadraticCurveTo(r * .3, -r * 1.15, r * 1.5, 0) },
  charm: r => { g.beginPath(); g.rect(-r * 1.35, -r * .85, r * 2.7, r * 1.7) }, star: r => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, d = i % 2 ? r * .62 : r * 1.35; g.lineTo(Math.cos(a) * d, Math.sin(a) * d) } g.closePath() }, orb: r => { g.beginPath(); g.arc(0, 0, r, 0, TAU) }
};
/* there can be hundreds of these at once, so each kind is drawn once and then used as a picture */
const SHOT_PIC = {};
function shotPic(look, r, hue) {
  return SHOT_PIC[look + r + '|' + hue] ??= (() => { const e = document.createElement('canvas'), n = Math.ceil(r * 1.5 + 13); e.width = e.height = n * 4; into(e.getContext('2d'), () => { g.scale(2, 2); g.translate(n, n); g.globalAlpha = .34; ell(0, 0, r + 9, r + 9, HUE[hue]); g.globalAlpha = 1; g.lineJoin = 'round'; SHOT_SHAPE[look](r); g.strokeStyle = '#2a0510'; g.lineWidth = 9; g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 5.5; g.stroke(); g.fillStyle = DANGER; g.fill(); ell(-r * .1, -r * .2, r * .34, r * .3, '#ffc9d4') }); return e })()
}
function eliteShot(s) { const im = shotPic(s.look, s.r, ((s.hue % 7) + 7) % 7), n = im.width / 2, a = s.look === 'orb' ? 0 : s.look === 'star' ? T * 4 : !s.vx && !s.vy ? s.a0 || 0 : Math.atan2(s.vy, s.vx); g.save(); g.translate(s.x, s.y); if (a) g.rotate(a); g.drawImage(im, -n / 2, -n / 2, n, n); g.restore() }

/* ---------- parts of the cards ---------- */
const every = (q, k, s) => { q[k] = (q[k] ?? s * .5) - q.dt; if (q[k] > 0) return false; q[k] += s / q.rate; return true };
/* a ring in the shape of a flower with five petals. The tips fly faster, so it opens up as it travels */
const bloomRing = (f, turn, n = 50, v = 118, w = 78) => { for (let i = 0; i < n; i++) { const a = i / n * TAU, c = Math.abs(Math.cos(2.5 * (a - turn))); bolt(f, f.x + Math.cos(a) * 34, f.y + Math.sin(a) * 34, a, v + w * c, { hue: Math.round(c * 6) }) } as('eheal').snd(620, .3, 'sine', .05, 930) };
/* arms that turn faster and faster, until they turn the other way */
const pinwheel = (f, q, arms, v, step = .0135) => { q.w = (q.w || 0) + step; q.an = (q.an || 0) + q.w; for (let i = 0; i < arms; i++) { const a = q.an + i * TAU / arms; bolt(f, f.x + Math.cos(a) * 30, f.y + Math.sin(a) * 30, a, v, { look: 'charm', r: 6.5, hue: i }) } if ((q.wn = (q.wn || 0) + 1) % 5 === 0) as('eshot').snd(420, .05, 'triangle', .03) };
const fanAt = (f, a, n, gap, v, o) => { for (let i = 0; i < n; i++) bolt(f, f.x, f.y, a + (i - (n - 1) / 2) * gap, v, { look: 'star', r: 8, hue: i, ...o }) };
/* she flies straight through you, and the petals she leaves behind come after you a moment later */
function swoop(f, q, gap) {
  if (q.dash > 0) { q.dash -= q.dt; f.x = clamp(f.x + Math.cos(f.a) * 1350 * q.dt, f.r, mapW - f.r); f.y = clamp(f.y + Math.sin(f.a) * 1350 * q.dt, f.r + 30, mapH - f.r); if ((q.leaf = (q.leaf || 0) - q.dt) <= 0) { q.leaf = .028; for (const s of [-1, 1]) bolt(f, f.x + Math.cos(f.a + 1.57 * s) * 30, f.y + Math.sin(f.a + 1.57 * s) * 30, f.a, 0, { frz: .75 + q.dash * .6, thaw: 'p', v0: 250, hue: q.n++ }) } if (q.dash <= 0) f.goal = null; return true }
  if (q.aim > 0) { q.aim -= q.dt; if (q.aim <= 0) { f.line = null; q.dash = .52; as('edash').snd(140, .5, 'sawtooth', .1, 420); bump(6) } return true }
  if (every(q, 'swoopT', gap)) { q.aim = .42; q.n ??= 0; f.a = q.a; f.line = { L: 720 }; as('eblink').snd(900, .15, 'sine', .06, 1400); return true } return false
}
const floodNow = (f, q, gap, n) => { if (!flood && every(q, 'floodT', gap)) startFlood(f, n, 112) };

/* charms that hang around you in a circle with one way out, before they close in */
const cageNow = (f, q, n, R = 215, v = 215) => { const o = rnd(0, TAU), skip = Math.random() * n | 0; for (let i = 0; i < n; i++) if ((i - skip + n) % n > 1) { const b = o + i / n * TAU, x = p.x + Math.cos(b) * R, y = p.y + Math.sin(b) * R; if (x > 10 && x < mapW - 10 && y > 20 && y < mapH - 10) bolt(f, x, y, b + Math.PI, 0, { look: 'charm', r: 7, hue: i, frz: .85 + i * .03, thaw: 'p', v0: v }) } as('freeze').snd(1200, .3, 'sine', .05, 500) };
const lamps = (f, q, m, v, n, pv, x = f.x, y = f.y) => { q.n = (q.n || 0) + 1; for (let i = 0; i < m; i++) bolt(f, x, y, q.n * .52 + i * TAU / m, v, { look: 'orb', r: 17, hue: q.n, t: 1.35, pop: { n, v: pv } }); as('ehome').snd(300, .2, 'sine', .05, 500) };

/* ---------- the first phase: petals on top of her ordinary attacks. 0 to 4 are the five parts of the fight, and 5 to 8 are the times when she can't be hurt ---------- */
const SKY = [
  (f, q) => { if (every(q, 'ring', .95)) bloomRing(f, q.turn = (q.turn || 0) + .23, 44, 126, 86); if (every(q, 'fan', 1.3)) fanAt(f, q.a, 5, .16, 315) },
  (f, q) => { if (q.t % 5 < 3.6 && every(q, 'pin', .075)) pinwheel(f, q, 4, 205); if (every(q, 'back', 1.1)) for (const s of [-1, 1]) bolt(f, p.x + s * 330 < 12 || p.x + s * 330 > mapW - 12 ? 14 : p.x + s * 330, clamp(p.y + rnd(-60, 60), 50, mapH - 30), s > 0 ? Math.PI : 0, 185, { look: 'star', r: 8, hue: 3, calm: .35 }) },
  (f, q) => { if (every(q, 'lamp', 1.15)) lamps(f, q, 3, 185, 13, 135); if (every(q, 'ring', 1.7)) bloomRing(f, q.turn = (q.turn || 0) - .27, 40, 118, 74) },
  (f, q) => { if (every(q, 'cage', 3.1)) cageNow(f, q, 16); if (every(q, 'ring', 1.35)) { q.n = (q.n || 0) + 1; for (let i = 0; i < 26; i++) bolt(f, f.x, f.y, (i + q.n % 2 * .5) / 26 * TAU, 140, { look: 'orb', r: 9, hue: i % 2 * 4 }) } if (every(q, 'fan', 1.8)) fanAt(f, q.a, 5, .15, 315) },
  (f, q) => { const c = (q.t / 5 | 0) % 3; if (c === 0) { if (every(q, 'ring', .8)) bloomRing(f, q.turn = (q.turn || 0) + .23, 46, 126, 88) } else if (c === 1) { if (every(q, 'pin', .064)) pinwheel(f, q, 5, 212) } else { if (every(q, 'lamp', .8)) lamps(f, q, 3, 190, 14, 138); if (every(q, 'cage', 2.7)) cageNow(f, q, 16) } if (every(q, 'fan', 1.5)) fanAt(f, q.a, 5, .15, 320) },
  (f, q) => { if (every(q, 'ring', 1.3)) bloomRing(f, q.turn = (q.turn || 0) + .23, 40, 116, 78); if (every(q, 'snow', .2)) bolt(f, rnd(20, mapW - 20), 24, Math.PI / 2 + rnd(-.35, .35), rnd(100, 155), { hue: q.t * 3 | 0 }) },
  (f, q) => { if (every(q, 'fan', 1.15)) fanAt(f, q.a, 5, .2, 285); if (every(q, 'lamp', 1.35)) lamps(f, q, 3, 185, 13, 135); if (every(q, 'snow', .26)) bolt(f, rnd(20, mapW - 20), 24, Math.PI / 2 + rnd(-.3, .3), rnd(100, 150), { hue: q.t * 3 | 0 }) },
  (f, q) => { if (every(q, 'cage', 2.4)) cageNow(f, q, 16); if (every(q, 'curl', .42)) for (let i = 0; i < 5; i++) bolt(f, f.x, f.y, q.t * .9 + i * TAU / 5, 185, { curve: -.4, hue: i }) },
  (f, q) => { if (every(q, 'pin', .09)) pinwheel(f, q, 4, 200); if (every(q, 'fan', 1.2)) fanAt(f, q.a, 5, .18, 300); if (every(q, 'cage', 3.4)) cageNow(f, q, 16) }
];
function shrineSky(f, dt, a, part) { if (f.lull > 0 || f.ghost > 0) return; let q = f.sky; if (!q || q.part !== part) q = f.sky = { part, t: 0, dt: 0, rate: 1 + loopN() * .05 }; q.dt = dt; q.t += dt; q.a = a; SKY[part]?.(f, q) }

/* ---------- the spell cards ---------- */
const middle = () => ({ x: mapW / 2, y: mapH * .42 }), wander = () => ({ x: mapW * rnd(.26, .74), y: mapH * rnd(.26, .5) });
const SPELLS = [
  { n: 'Sakura Sign: Full Bloom', seat: wander, go(f, q) { if (every(q, 'ring', .42)) bloomRing(f, q.turn = (q.turn || 0) + .23, 58, 140, 104); if (every(q, 'fan', .7)) fanAt(f, q.a, 7, .15, 340); if (every(q, 'snow', .17)) bolt(f, rnd(20, mapW - 20), 24, Math.PI / 2 + rnd(-.3, .3), rnd(110, 165), { hue: q.t * 3 | 0 }) } },
  /* a long winding tunnel. She rides along inside it, so you have to follow her to hit her */
  { n: 'Shrine Sign: Path of a Thousand Gates', seat: null, go(f, q) {
    const V = 235, mid = t => mapH * .53 + Math.sin(t * .62) * mapH * .24 + Math.sin(t * 1.27) * mapH * .07, half = Math.max(71, 300 - q.t * 72), late = (mapW - f.x) / V, seat = { x: mapW * .66, y: mid(q.t - Math.min(late, q.t)) }; f.x += (seat.x - f.x) * Math.min(1, q.dt * 2); f.y += (seat.y - f.y) * Math.min(1, q.dt * 3);
    if (every(q, 'wall', .165)) { const c = mid(q.t); q.wn = (q.wn || 0) + 1; for (let y = 44; y < mapH; y += 46) if (Math.abs(y - c) > half && Math.abs(y - c) < half + 170) bolt(f, mapW - 8, y, Math.PI, V, { look: 'charm', r: 7, t: 7, hue: q.wn }); if (q.wn % 3 === 0) for (let y = 40 + q.wn % 2 * 46; y < mapH; y += 92) if (Math.abs(y - c) >= half + 170) bolt(f, mapW - 8, y, Math.PI, V, { look: 'orb', r: 17, t: 7, hue: q.wn }) }
    if (q.t > 2 && every(q, 'one', .4)) { for (const s of [-.17, 0, .17]) bolt(f, f.x, f.y, q.a + s, 285, { look: 'star', r: 8, hue: 3 }); as('eshot').snd(520, .08, 'square', .035) }
    if (q.t > 4 && every(q, 'back', .48)) { const y = clamp(p.y + rnd(-70, 70), 50, mapH - 30); for (const s of [-34, 34]) bolt(f, 10, y + s, Math.atan2(p.y - y, p.x - 10), 205, { hue: 5, t: 6 }) } } },
  { n: 'Elite Sign: FAQ', seat: wander, go(f, q) { if (swoop(f, q, 3.5)) return; if (q.t % 2.6 < 2.25 && every(q, 'stream', .08)) { q.k = (q.k || 0) + 1; for (const s of [-.29, 0, .29]) bolt(f, f.x, f.y, q.a + s + rnd(-.03, .03), 395, { look: 'star', r: 7, hue: q.k }); if (q.k % 4 === 0) as('eshot').snd(700, .05, 'square', .03) } if (every(q, 'ring', .7)) { const n = 36, o = rnd(0, 1); for (let i = 0; i < n; i++) bolt(f, f.x, f.y, i / n * TAU + o, 126, { look: 'orb', r: 9, hue: i % 2 * 4 }) } } },
  /* petals appear all over the shrine, hang in the air, and then all come for you at once */
  { n: 'Time Sign: Everybody Hold Still', hold: 24, seat: middle, go(f, q) { if (every(q, 'field', 2.3)) { const n = 60; for (let i = 0; i < n; i++) { let x, y, k = 0; do { x = rnd(20, mapW - 20); y = rnd(50, mapH - 20) } while (Math.hypot(x - p.x, y - p.y) < 135 && k++ < 12); bolt(f, x, y, rnd(0, TAU), 0, { hue: i, frz: 1.15 + i * .018, thaw: 'p', v0: 195 }) } as('freeze').snd(1500, .5, 'sine', .06, 400); ring(f.x, f.y, 300, '#c9f2ff') } if (every(q, 'ring', 1.05)) { q.n = (q.n || 0) + 1; for (let i = 0; i < 30; i++) bolt(f, f.x, f.y, (i + q.n % 2 * .5) / 30 * TAU, 138, { look: 'orb', r: 9, hue: i % 2 * 4 }) } if (every(q, 'fan', 1.1)) fanAt(f, q.a, 5, .17, 310) } },
  /* big lanterns that burst into rings, and the tide coming in underneath them */
  { n: 'Lantern Sign: Festival of the Drowned Moon', seat: middle, go(f, q) { floodNow(f, q, 3.4, 2); if (every(q, 'lamp', .4)) lamps(f, q, 4, 190, 16, 148); if (every(q, 'aim', .75)) fanAt(f, q.a, 5, .24, 290) } },
  { n: 'Wind Sign: The Border Between Petal and Storm', seat: middle, go(f, q) { if (every(q, 'pin', .048)) pinwheel(f, q, q.t > 14 ? 8 : 7, 240); if (every(q, 'fan', .85)) fanAt(f, q.a, 5, .17, 325) } },
  /* three of her, taking turns. The other two are only pictures, but what they throw is real */
  { n: 'Mirror Sign: Which One Is Miko?', hold: 26, seat: null, go(f, q) { const at = i => { const b = q.t * .42 + i * TAU / 3; return { x: mapW / 2 + Math.cos(b) * mapW * .34, y: mapH * .47 + Math.sin(b) * mapH * .32, t: 1 } }, me = at(0); f.x += (me.x - f.x) * Math.min(1, q.dt * 3); f.y += (me.y - f.y) * Math.min(1, q.dt * 3); f.twins = [at(1), at(2)]; if (q.t < 1.4) return; const spot = [f, ...f.twins];
    if (every(q, 'ring', .4)) { const s = spot[(q.n = (q.n || 0) + 1) % 3], n = 34; for (let i = 0; i < n; i++) { const b = i / n * TAU, c = Math.abs(Math.cos(2.5 * (b - q.n * .3))); bolt(f, s.x + Math.cos(b) * 34, s.y + Math.sin(b) * 34, b, 116 + 70 * c, { hue: q.n % 3 * 2 }) } as('eheal').snd(560 + q.n % 3 * 90, .25, 'sine', .05, 900) } if (every(q, 'aim', .44)) { const s = spot[(q.m = (q.m || 0) + 1) % 3], b = Math.atan2(p.y - s.y, p.x - s.x); for (const o of [-.14, 0, .14]) bolt(f, s.x, s.y, b + o, 300, { look: 'star', r: 8, hue: q.m }) } } },
  /* turning beams, and charms that hang around you in a circle before they close in */
  { n: 'Light Sign: Nobody Leaves the Shrine', seat: middle, go(f, q) { if (every(q, 'beam', 5.6)) { q.dir = -(q.dir || 1); beams = []; const o = rnd(0, TAU); for (let i = 0; i < 6; i++) beams.push({ f, a: o + i * TAU / 6, turn: .38 * q.dir, len: 1200, w: 24, warn: 1, t: 4.5, d: f.dmg * .85 }); as('ebeam').snd(200, .7, 'sawtooth', .06, 700) } if (every(q, 'cage', 1.15)) cageNow(f, q, 18, 210, 225); if (every(q, 'curl', .24)) for (let i = 0; i < 7; i++) { const b = q.t * .9 + i * TAU / 7; bolt(f, f.x, f.y, b, 190, { curve: .42 * q.dir, hue: i }) } } },
  /* the whole crowd throws penlights at you, and the spotlight is the only place where you’re safe from the dark */
  { n: 'Fan Sign: Everyone, Together Now!', seat: null, go(f, q) { hype = 1.6; if (!stage.lime) stage.lime = { x: q.t < 1 ? p.x : clamp(p.x, 260, mapW - 260), y: clamp(p.y, 260, mapH - 220), r: 250, r1: 170, t: 12, m: 12, warn: 1.4, to: null, v: 91, d: f.dmg * .7, by: f }; const L = stage.lime, x = clamp(L.x, 110, mapW - 110), y = clamp(L.y - 150, 120, mapH - 120); f.x += (x - f.x) * Math.min(1, q.dt * 1.6); f.y += (y - f.y) * Math.min(1, q.dt * 1.6); if (every(q, 'crowd', .055)) { const s = Math.random() * 4 | 0, [X, Y] = [[12, rnd(60, mapH - 40)], [mapW - 12, rnd(60, mapH - 40)], [rnd(40, mapW - 40), 30], [rnd(40, mapW - 40), mapH - 12]][s]; bolt(f, X, Y, Math.atan2(p.y - Y, p.x - X) + rnd(-.32, .32), 235, { look: 'charm', r: 6.5, hue: s * 2, calm: .25 }) } if (every(q, 'ring', .78)) { q.n = (q.n || 0) + 1; for (let i = 0; i < 26; i++) bolt(f, f.x, f.y, (i + q.n % 2 * .5) / 26 * TAU, 165, { hue: i }) } } },
  /* the last thing before the last card: the tide never stops, and neither does anything else */
  { n: 'Ark Sign: The Sky Comes Down', hold: 30, seat: middle, go(f, q) { floodNow(f, q, 3.3, q.t > 15 ? 1 : 2); if (every(q, 'snow', .085)) bolt(f, rnd(20, mapW - 20), 24, Math.PI / 2 + rnd(-.35, .35), rnd(130, 200), { hue: q.t * 3 | 0 }); if (every(q, 'pin', .085)) pinwheel(f, q, 5, 205); if (every(q, 'fan', 1.05)) fanAt(f, q.a, 5, .17, 310) } },
  /* everything at once, one after another, and faster every time */
  { n: 'Last Word: Miko Is Always Number One', seat: middle, last: 1, go(f, q) {
    const c = (q.t / 6.5 | 0) % 4; if (c !== q.c) { q.c = c; q.w = q.an = 0; beams = []; stage.lime = null; f.goal = null; f.line = null; q.aim = q.dash = 0; if (q.t > 1) say(['She’s blooming again!', 'She’s turning up the wind!', 'She’s coming right at you!', 'She’s lighting every lantern!'][c], 1.1) } if (every(q, 'snow', .1)) bolt(f, rnd(20, mapW - 20), 24, Math.PI / 2 + rnd(-.35, .35), rnd(95, 150), { hue: q.t * 3 | 0 });
    if (c === 0) { if (every(q, 'ring', .4)) bloomRing(f, q.turn = (q.turn || 0) - .27, 58, 144, 106); if (every(q, 'fan', .64)) fanAt(f, q.a, 7, .15, 350); if (every(q, 'cage', 2.4)) cageNow(f, q, 17) } if (c === 1) { if (every(q, 'pin', .048)) pinwheel(f, q, 8, 245, .016); if (every(q, 'fan', .8)) fanAt(f, q.a, 5, .18, 335); if (every(q, 'cage', 2.8)) cageNow(f, q, 17) }
    if (c === 2) { if (swoop(f, q, 1.15)) return; if (every(q, 'ring2', .6)) for (let i = 0; i < 24; i++) bolt(f, f.x, f.y, i / 24 * TAU + q.t, 165, { look: 'star', hue: i }) } if (c === 3) { if (every(q, 'lamp', .44)) { q.n = (q.n || 0) + 1; for (let i = 0; i < 4; i++) bolt(f, f.x, f.y, q.n * .41 + i * TAU / 4, 205, { look: 'orb', r: 17, hue: q.n, t: 1.2, pop: { n: 13, v: 140 } }) } if (every(q, 'one', .22)) bolt(f, f.x, f.y, q.a, 330, { look: 'star', r: 8, hue: 1 }) } } }
];
/* how much of her health is left when each card ends */
const CARD_END = [.88, .765, .65, .65, .535, .42, .42, .295, .16, .16, 0], SHIELD = 7;
/* from across the room she only takes a little more than half */
const farSoft = f => f.kind === 'migo2' ? 1 - .45 * clamp((dist(f, p) - 270) / 280, 0, 1) : 1;
function startCard(f, i) { f.card = i; f.phase = Math.min(3, i / 3 | 0); f.shield = SPELLS[i].hold || SHIELD + (SPELLS[i].last ? 3 : 0); f.twins = null; f.sc = f.ch = f.ice = 0; f.floor = f.max * CARD_END[i]; f.safe = 0; f.q = { t: 0, dt: 0, rate: 1 }; f.goal = f.line = f.tell = null; shots = shots.filter(s => s.mine || s.by !== f && !(s.k === f.kind)); beams = []; zones = []; flood = null; stage.lime = null; f.ghost = i ? .7 : 1.1; f.cut = 1.5; bump(12); ring(f.x, f.y, 260, '#fff6e4'); for (const c of HUE) puff(f.x, f.y, c, 5, 380, 7); as('mad').tune(784, 988, 1175); if (i) chat('spell', f) }
/* the furniture goes away, because it would stop half of her shots, and the camera moves back so that you can see all of them coming */
function eliteField(f) { for (const o of rocks) if (o.k !== 'none') puff(o.x, o.y, '#ffb3cf', 8, 200); rocks = []; patches = []; for (const o of pots) o.gone = true; chest = poi = null; clouds = []; stage.fit = { x: 0, y: 0, w: mapW, h: mapH + 90 }; stage.elite = { graze: 0 }; f.mad = true; if (dist(f, p) < 300) { p.x = mapW / 2; p.y = mapH * .84 } f.x = mapW / 2; f.y = mapH * .36; startCard(f, 0) }
BOSS.migo2 = (f, d, a, go, dt) => {
  if (!f.q) eliteField(f); const q = f.q, C = SPELLS[f.card]; if (f.ghost > 0) f.ghost -= dt; f.cut -= dt; f.shield = Math.max(0, (f.shield || 0) - dt); if ((f.safe || C.hold && q.t > C.hold) && f.card < SPELLS.length - 1) return startCard(f, f.card + 1);
  q.dt = dt; q.t += dt; q.a = a; q.rate = 1 + Math.min(.35, q.t / 110) + (C.last ? .06 : 0) + loopN() * .05; const busy = q.dash > 0 || q.aim > 0;
  if (C.seat && !busy) { if (!f.goal || (f.goalT -= dt) <= 0) { f.goal = C.seat(); f.goalT = 2.3 } const D = Math.hypot(f.goal.x - f.x, f.goal.y - f.y), v = Math.min(D, 230 * dt); if (D > 2) { f.x += (f.goal.x - f.x) / D * v; f.y += (f.goal.y - f.y) / D * v } }
  C.go(f, q); if (d < (q.dash > 0 ? f.r + p.r - 6 : f.r * .55 + p.r)) bonk(f, a);
  /* a shot that only just misses you gives you a little energy */
  for (const s of shots) if (!s.mine) { if (s.x < -50 || s.y < -50 || s.x > mapW + 50 || s.y > mapH + 50) s.t = 0; else if (!s.gz && !(s.frz > 0) && toFace(s) < s.r + 27) { s.gz = 1; if (p.inv <= 0) { stage.elite.graze++; p.steam = Math.min(100, p.steam + .7); if (fx.length < 200) fx.push({ x: s.x, y: s.y, vx: rnd(-60, 60), vy: rnd(-60, 60), c: '#fff', r: 3, t: .25, m: .25 }) } } }
};
const summonPlain = summonBoss; summonBoss = (k, t) => summonPlain(p.prac?.k === 'migo2' ? 'migo2' : k, t);

/* ---------- from “You beat Miko!” to the second phase ---------- */
const LOOK_AT = { dark: 2.3, peek: 3.2, words: 4.9, end: 8 };
function fakeWin(f) {
  shots = shots.filter(s => s.mine); zones = []; beams = []; flood = null; f.safe = 0; f.voy = 0; f.hp = 1; stage.lime = null; for (const q of foes) if (q !== f && !q.dead) { q.dead = true; puff(q.x, q.y, '#fff6e4', 6) } const again = !!META.flags.elite;
  if (!inPractice()) { /* this is where the run is won. Nothing after this can take it away */ p.won = true; p.elite = 1; META.flags.elite = true; META.foes.migo = (META.foes.migo || 0) + 1; (META.beat ??= {}).migo = Math.max(META.beat.migo || 0, p.steep + 1); deed('boss'); bond(40); if (p.tool !== 'spoon') deed('friendboss'); const n = Math.round(FOES.migo.pearl * (p.loop ? .4 * loopPay() : .5) * S.pearl); p.pearls += n; p.earned += n; deed('pearl', n); openDoors(META); checkCups(); checkUnlocks(); save() }
  toasts = []; $('toast').style.opacity = 0; encore = { miko: 1, f, m: LOOK_AT.end, t: again ? LOOK_AT.end - LOOK_AT.dark + .5 : LOOK_AT.end }; mode = 'encore'; $('hud').hidden = true; if (!again) as('clear').tune(523, 659, 784, 1047, 1319, 1568)
}
const killElite = kill; kill = function (f, src) {
  if (f.kind === 'migo' && !f.dead && p.mode === 'main' && p.steep >= ELITE_SHOW && mode !== 'dying') { if (!encore) fakeWin(f); return }
  if (f.kind !== 'migo2' || f.dead) return killElite(f, src); const real = !inPractice(), n = META.foes.migo || 0; if (real) p.elite = 2; f.kind = 'migo'; try { killElite(f, src) } finally { f.kind = 'migo2' } if (n) META.foes.migo = n; META.foes.migo2 = (META.foes.migo2 || 0) + 1; if (real) { (META.beat ??= {}).migo2 = p.steep + 1; checkCups(); save(); say('You beat Miko in Elite Mode! She’s going to be thinking about this for years.', 4) }
};
const encoreTick1 = encoreTick; encoreTick = function (dt) {
  if (!encore?.miko) return encoreTick1(dt); const E0 = encore, was = E0.m - E0.t; E0.t -= dt; const now = E0.m - E0.t, at0 = s => was < s && now >= s; if (at0(LOOK_AT.dark)) as('eblink').snd(420, .9, 'sine', .1, 40); if (at0(LOOK_AT.words)) as('eheal').tune(330, 311, 294); if (at0(LOOK_AT.end - .5)) as('mad').tune(523, 659, 784, 988, 1175, 1319, 1568);
  if (E0.t > 0) return; const n = foe('migo2', E0.f.x, E0.f.y, 'b'); E0.f.dead = true; E0.f.stitch = null; encore = null; foes = [n]; boss = n; p.focus = null; mode = 'play'; $('hud').hidden = false; p.hp = S.hp; fillTea(); p.steam = 100; p.inv = 1.4; p.bell = false; say(inPractice() ? 'Miko is in Elite Mode!' : 'You’ve already won this run, so this one is only for bragging rights!', 3); after(3.4, () => { if (boss?.kind === 'migo2') say('Miko is harder to hurt from far away.', 3) }); chat('miko2', n); last = performance.now()
};
const encoreArt1 = encoreArt; encoreArt = function () {
  if (!encore?.miko) { encoreArt1(); cardName(); return } const e = encore.m - encore.t, L = LOOK_AT, big = (s, y, a, k = 1) => { g.globalAlpha = a; g.textAlign = 'center'; g.font = `900 ${Math.min(64, W * .06) * k}px Grandstander,sans-serif`; g.lineWidth = 11; g.lineJoin = 'round'; g.strokeStyle = '#12182f'; g.strokeText(s, W / 2, y); g.fillStyle = '#fff6e4'; g.fillText(s, W / 2, y) }; g.save();
  if (e < L.dark + .5) { const u = Math.min(1, e * 4); for (let i = 0; i < 70; i++) { const x = hash(i, 1) * W, y = (hash(i, 2) * H + e * (120 + hash(i, 3) * 160)) % H; g.save(); g.translate(x, y); g.rotate(e * 4 + i); g.globalAlpha = u; g.fillStyle = HUES[i % HUES.length]; g.fillRect(-6, -3, 12, 6); g.restore() } big('You beat Miko!', H * .42, u, .7 + .3 * easeO(u)); big('Congratulations!', H * .42 + Math.min(64, W * .06), Math.max(0, Math.min(1, e * 4 - 2)), .55) }
  g.globalAlpha = clamp((e - L.dark) * 5, 0, 1); g.fillStyle = '#06040c'; g.fillRect(0, 0, W, H); const q = PICS.mikolook;
  if (e > L.peek && q?.im) { const u = clamp((e - L.peek) / 1.5, 0, 1), z = 1 + Math.max(0, e - L.words) * .035, h = Math.min(H * .8, W * .92 * q.h / q.w), w = h * q.w / q.h; g.globalAlpha = 1; g.save(); g.beginPath(); g.rect(W / 2 - w / 2, H * .45 - h / 2, w, h); g.clip(); g.translate(W / 2, H * .45 + (1 - (1 - (1 - u) ** 3)) * h * .98); g.scale(z, z); g.imageSmoothingQuality = 'high'; g.drawImage(q.im, q.ox, q.oy, q.w, q.h, -w / 2, -h / 2, w, h); g.restore() }
  if (e > L.words) big('You thought you could beat Miko?', H * .945, Math.min(1, (e - L.words) * 5), .82); if (e > L.end - .45) { g.globalAlpha = (e - L.end + .45) / .45; for (let i = 0; i < 7; i++) { g.fillStyle = HUE[(i + (T * 20 | 0)) % 7]; g.fillRect(0, i * H / 7, W, H / 7 + 1) } } g.restore()
};
/* the name of the card in the corner, the way these fights always have it */
function cardName() {
  const f = boss; if (f?.kind !== 'migo2' || f.card === undefined || mode === 'dying') return; const u = easeO(clamp((1.5 - f.cut) * 1.6, 0, 1)), s = SPELLS[f.card].n, fs = W < 700 ? 14 : 20, X = W - 18 + (1 - u) * 260, Y = W < 700 ? 240 : 142; g.save(); g.globalAlpha = u; g.textAlign = 'right'; g.font = `900 ${fs}px Grandstander,sans-serif`; g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = '#12182f'; g.strokeText(s, X, Y); g.fillStyle = '#ffe3ee'; g.fillText(s, X, Y); const w = g.measureText(s).width; for (let i = 0; i < 7; i++) { g.fillStyle = HUE[i]; g.fillRect(X - w + i * w / 7, Y + 7, w / 7 + .5, 3) } g.font = `700 ${fs * .72}px Grandstander,sans-serif`; const t = `Card ${f.card + 1} of ${SPELLS.length}   Near misses ${stage.elite.graze}`; g.strokeText(t, X, Y + 27); g.fillStyle = '#fff6e4'; g.fillText(t, X, Y + 27); if (f.shield > 0) { const w2 = `${SPELLS[f.card].hold ? 'Stay alive' : 'You can’t hurt her'} for ${Math.ceil(f.shield)} more second${f.shield > 1 ? 's' : ''}`; g.strokeText(w2, X, Y + 49); g.fillStyle = '#ffe08a'; g.fillText(w2, X, Y + 49) } g.restore()
}

/* ---------- the floor turns into a night sky with a seal turning on it ---------- */
const floorElite = vfxFloor; vfxFloor = function () {
  const f = boss; if (f?.kind === 'migo2' && f.q) {
    g.save(); g.globalAlpha = .8; g.fillStyle = '#150a28'; g.fillRect(0, 0, mapW, mapH); g.globalAlpha = 1; for (let i = 0; i < 90; i++) { const y = (hash(i, 2) * mapH + T * (14 + hash(i, 4) * 26)) % mapH; g.globalAlpha = .28 + hash(i, 5) * .3; ell(hash(i, 1) * mapW, y, 1.6, 1.6, i % 4 ? '#ffd9e6' : '#8fd6ee') } const c = HUE[f.card % 7];
    g.translate(f.x, f.y + 6); g.globalAlpha = .3; g.strokeStyle = c; for (const [r, w, v] of [[150, 4, .5], [235, 7, -.32], [330, 3, .2]]) { g.save(); g.rotate(T * v); g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); const n = r === 235 ? 5 : r === 150 ? 6 : 12; g.beginPath(); for (let i = 0; i <= n; i++) { const a = i * (n === 5 ? 2 : 1) / n * TAU; g.lineTo(Math.cos(a) * r, Math.sin(a) * r) } g.stroke(); for (let i = 0; i < n; i++) { const a = i / n * TAU; blossom(Math.cos(a) * r, Math.sin(a) * r, 13, c, '#fff') } g.restore() } g.restore();
    if (f.cut > 0) { const u = 1 - f.cut / 1.5, a = Math.sin(Math.min(1, u) * Math.PI); g.globalAlpha = a * .4; pic('mikolook', 560, mapH * .5 + 280, { x: mapW * (.86 - u * .16), still: 1 }) } g.globalAlpha = 1
  } floorElite()
};

/* ---------- what you get for it, and what people say ---------- */
CUPS.push({ id: 'elite', n: 'Rainbow Penlight', a: '#ff5ce0', b: '#8f6bff', rim: '#ffffff', bonus: 'It doesn’t do anything except show everybody that you beat Miko in Elite Mode.', how: 'This one is a secret.', ok: m => m.foes.migo2 > 0 });
const penlightOne = penlight; penlight = function (id, L = 46) { if (id !== 'elite') return penlightOne(id, L); penlightOne(id, L); const a = g.globalAlpha; g.save(); g.beginPath(); g.roundRect(13, -4.2, L - 14, 8.4, 4.2); g.clip(); for (let i = -1; i < 8; i++) { g.fillStyle = HUE[((i + (T * 5 | 0)) % 7 + 7) % 7]; g.fillRect(13 + (i + T * 5 % 1) * (L - 14) / 7, -5, (L - 14) / 7 + .5, 10) } g.restore(); g.globalAlpha = a; box('#ffffffcc', 17, -2.6, L - 24, 1.7, .8) };
LINES.miko2 = [WOW, ['SHE WAS PRETENDING?', 'I KNEW IT. I KNEW THAT WAS TOO EASY.', 'That look on her face!', 'Nye.', 'We already won, so why are my hands shaking?', 'Of course she has a second phase.', 'ELITE! ELITE! ELITE!', 'Is this a Touhou game now?', 'Nobody has ever survived this. Good luck!']];
LINES.spell = [WOW, ['She has another one!', 'How many cards does she have?', 'There’s no space! Where do you stand?', 'I can’t even see the floor.', 'You’re threading a needle out there!', 'Just don’t get hit. It’s that easy.', 'This is art, and it hurts.', '35P, get your penlights up!']];
