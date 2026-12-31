/* Penlight Knights: the Nightmare Haze, and what happens when a boss reaches the end of a phase.
   Every nightmare boss has the haze around it. It fires patterns of its own from openings that show up around the stage, so there is always
   something to look out for besides the boss. Every time a nightmare boss starts a new phase, the haze keeps it safe for GUARD seconds.
   NO_SKIP bosses aren't protected, but one very big hit can't take them through more than one phase at once. */
const GUARD = 5, NO_SKIP = new Set(['tallow', 'dregs', 'bell', 'vesper']), hazy = f => !!FOES[f.kind]?.night;
let haze = null;
/* a wall and a place along it, as a position just inside the stage */
const hazeWall = (s, u) => s === 0 ? { x: 26, y: 70 + u * (mapH - 110) } : s === 1 ? { x: mapW - 26, y: 70 + u * (mapH - 110) } : s === 2 ? { x: 40 + u * (mapW - 80), y: 46 } : { x: 40 + u * (mapW - 80), y: mapH - 26 };
const hazeOpen = (o, warn, go) => haze.holes.push({ ...o, w: warn, m: warn, t: .5, go });
const hazeShot = (o, a, v, r = 9, more = {}) => { const f = haze.f; if (shots.length < 560) shots.push({ x: o.x, y: o.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r, t: 7, d: f.dmg * .7, k: f.kind, by: f, haze: 1, ...more }) };
/* things that happen a little later, as long as the fight is still going */
const hazeAfter = (t, go) => { const h = haze; after(t, () => { if (haze === h && !h.f.dead) go() }) };
/* the direction to you, or to where you're about to be */
const toYou = (o, lead) => { const t = lead ? Math.min(.9, Math.hypot(p.x - o.x, p.y - o.y) / 260) : 0; return Math.atan2(p.y + p.hy + (p.my || 0) * 150 * t - o.y, p.x + p.hx + (p.mx || 0) * 150 * t - o.x) };
/* s is how strong the haze is, from about 1 to 3 */
const HAZE = {
  /* a few openings that each throw a small fan at you */
  crossfire(s) { const n = 2 + Math.round(s), m = s > 2 ? 5 : 3, u0 = rnd(0, 1); for (let i = 0; i < n; i++) { const o = hazeWall(i % 4, (u0 + i * .37) % 1); hazeOpen(o, .8 + i * .22, q => { for (let k = 0; k < 3; k++) hazeAfter(k * .38, () => { const a = toYou(q, k === 1); for (let j = 0; j < m; j++) hazeShot(q, a + (j - (m - 1) / 2) * .2, 205 + s * 16) }) }) } },
  /* lines of shots that cross the stage, with two ways through */
  rows(s) { const d = Math.random() < .5 ? 0 : 2, e = d + (Math.random() < .5 ? 1 : 0), L = d ? mapW : mapH, n = Math.floor(L / 58), k0 = 1 + Math.round(s * .8); for (let i = 1; i < 8; i += 2) hazeOpen(hazeWall(e, i / 8), 1.05); let hole = Math.random() * n | 0; for (let k = 0; k < k0; k++) { const h1 = hole, h2 = (hole + (n >> 1)) % n; hole = clamp(hole + (Math.random() < .5 ? -3 : 3), 1, n - 3); hazeAfter(1.05 + k * 1.05, () => { for (let i = 0; i < n; i++) if ((i - h1 + n) % n > 2 && (i - h2 + n) % n > 2) hazeShot(hazeWall(e, (i + .5) / n), [0, Math.PI, Math.PI / 2, -Math.PI / 2][e], 165 + s * 14, 9, { t: 11 }) }) } },
  /* two corners that turn while they fire */
  corners(s) { const flip = Math.random() < .5, C = flip ? [[60, 90], [mapW - 60, mapH - 60]] : [[mapW - 60, 90], [60, mapH - 60]], n = 14 + Math.round(s * 5); C.forEach(([x, y], c) => hazeOpen({ x, y }, .9, q => { const a0 = Math.atan2(mapH / 2 - y, mapW / 2 - x), d = c ? 1 : -1; for (let i = 0; i < n; i++) hazeAfter(i * .12, () => { hazeShot(q, a0 + d * Math.sin(i / n * TAU) * .85, 205 + s * 10, 8); if (s > 1.9) hazeShot(q, a0 - d * Math.sin(i / n * TAU) * .85, 175, 8) }) })) },
  /* openings out on the stage that burst into rings, never right next to you */
  bursts(s) { const n = 2 + Math.round(s * .8), m = 9 + Math.round(s * 2); for (let i = 0; i < n; i++) { let o, k = 0; do o = { x: rnd(110, mapW - 110), y: rnd(130, mapH - 100) }; while (Math.hypot(o.x - p.x, o.y - p.y) < 230 && k++ < 20); hazeOpen(o, 1.1 + i * .35, q => { const a = rnd(0, 1); for (let j = 0; j < m; j++) hazeShot(q, a + j / m * TAU, 150 + s * 14); if (s > 2.2) hazeAfter(.45, () => { for (let j = 0; j < m; j++) hazeShot(q, a + (j + .5) / m * TAU, 140) }) }) } },
  /* slow shots that follow you for a while */
  hunters(s) { const n = 2 + Math.round(s); for (let i = 0; i < n; i++) hazeOpen(hazeWall((i + (haze.n & 1)) % 4, rnd(.1, .9)), .9 + i * .16, q => { const a = toYou(q); for (const k of [-1, 1]) hazeShot(q, a + k * .5, 165 + s * 12, 11, { home: 1, t: 5.5 }) }) },
  /* streams of shots straight across, from both sides */
  lanes(s) { const up = Math.random() < .4, n = 4 + Math.round(s), k0 = 9 + Math.round(s * 2), off = rnd(-.04, .04); for (let i = 0; i < n; i++) { const e = (up ? 2 : 0) + i % 2; hazeOpen(hazeWall(e, clamp((i + .5) / n + off, .03, .97)), .95 + (i % 2) * .5, q => { for (let j = 0; j < k0; j++) hazeAfter(j * .15, () => hazeShot(q, [0, Math.PI, Math.PI / 2, -Math.PI / 2][e], 225, 8)) }) } }
};
const HAZE_FIRST = ['crossfire', 'bursts', 'lanes'], HAZE_ALL = Object.keys(HAZE);

/* ---------- the end of a phase ---------- */
function breakpoints(f, dt) {
  const ph = SCORES[f.kind]?.phases; if (!ph) return; f.stop ??= 0; if (f.dive) return diveTick(f, dt);
  if (f.guard > 0) { f.guard -= dt; f.safe = 1; if (f.guard > 0) return; f.guard = 0; f.safe = 0; ring(f.x, f.y, f.r + 90, '#ffdc7e'); as('unlock').tune(523, 784) }
  const next = ph[f.stop + 1]; if (next && f.hp < f.max * next[0]) {
    f.stop++; f.shield = 0; f.safe = 0; dropSign(); f.sigT = Math.max(f.sigT || 0, 5); f.stun = f.tof = 0; f.lull = 0;
    if (hazy(f)) { f.guard = GUARD; f.safe = 1; f.sigT = GUARD + 2.5; if (haze) haze.t = .7; if (!p.hazeG) { p.hazeG = 1; say(`The haze is protecting her. You can’t hurt her for ${GUARD} seconds.`, 3) } }
  }
  const then = ph[f.stop + 1]; f.floor = then ? Math.floor(f.max * then[0] * .995) : 0; if (f.kind === 'dregs' && f.stop !== (f.dived || 0)) { f.dived = f.stop; startDive(f) }
}
/* how strong the haze is: later stages, bigger shows, later phases, and a little extra while the boss can't be hurt */
const hazeForce = f => Math.min(3.2, 1 + showN() * .09 + Math.min(8, stage.slot ?? (p.idx / STG | 0)) * .09 + (f.stop || 0) * .35 + (f.guard > 0 ? .3 : 0));
function hazeTick(dt) {
  const f = boss; if (!f || f.dead) { if (f?.dive) { f.dive = 0; dropDive() } haze = null; return }
  if (hazy(f) || NO_SKIP.has(f.kind)) breakpoints(f, dt); if (!hazy(f)) { haze = null; return }
  if (haze?.f !== f) { haze = { f, t: 3.4, n: 0, holes: [], last: '', u: 0 }; if (!p.hazeT) { p.hazeT = 1; say('The Nightmare Haze is rolling in! It will shoot at you too.', 3) } }
  haze.u = Math.min(1, haze.u + dt * .5);
  for (const o of haze.holes) { if (o.w > 0) { if ((o.w -= dt) <= 0) { o.go?.(o); puff(o.x, o.y, '#ff3b7a', 8, 120); as('eshot').snd(150, .22, 'sawtooth', .04, 70) } } else o.t -= dt } haze.holes = haze.holes.filter(o => o.w > 0 || o.t > 0);
  if ((haze.t -= dt) > 0) return; const s = hazeForce(f), L = f.stop || showN() > 3 ? HAZE_ALL : HAZE_FIRST; let k; do k = pick(L); while (k === haze.last); haze.last = k; haze.n++; HAZE[k](s); /* from the second phase on, two things often happen at once */ if (f.stop && haze.n % 2 === 0) { const j = pick(L.filter(q => q !== k && q !== 'rows')); hazeAfter(.6, () => HAZE[j](s * .75)) }
  haze.t = Math.max(1.3, 3.3 - s * .68) * (f.guard > 0 ? .8 : 1)
}
const bossExtrasHz = bossExtras; bossExtras = function (dt) { bossExtrasHz(dt); if (mode === 'play') hazeTick(dt) };
const wipeHz = wipe; wipe = function () { haze = null; wipeHz() };

/* ---------- how it looks ---------- */
let hazeArt = null;
const hazePuff = () => { if (hazeArt) return hazeArt; const c = hazeArt = document.createElement('canvas'); c.width = c.height = 256; const q = c.getContext('2d'), l = q.createRadialGradient(128, 128, 0, 128, 128, 128); l.addColorStop(0, 'rgba(150,20,90,.55)'); l.addColorStop(.55, 'rgba(90,10,80,.28)'); l.addColorStop(1, 'rgba(60,0,60,0)'); q.fillStyle = l; q.fillRect(0, 0, 256, 256); return c };
/* clouds that drift along the edges of the stage, under everything that matters */
function hazeFloor() {
  if (!haze) return; const c = hazePuff(), n = 18, strong = .5 + (haze.f.stop || 0) * .14 + (haze.f.guard > 0 ? .2 : 0); g.save(); for (let i = 0; i < n; i++) { const e = i % 4, u = ((hash(i, 21) + T * (.008 + hash(i, 4) * .012) * (i % 3 ? 1 : -1)) % 1 + 1) % 1, o = hazeWall(e, u), R = 190 + hash(i, 8) * 170 + Math.sin(T * .7 + i) * 24; g.globalAlpha = Math.min(1, strong * haze.u * (.6 + .4 * Math.sin(T * .5 + i * 1.7))); g.drawImage(c, o.x - R, o.y - R * .7, R * 2, R * 1.4) } g.restore()
}
/* a ring that runs out like a clock, for as long as a boss can't be hurt */
function protectArt(f, u, words, c1 = '#ff6aa8', c2 = '#ffb3d1', c3 = '#c81e78') { const y = f.y - 14 - (f.z || 0), R = f.r + 44; g.save(); g.lineCap = 'round'; g.globalAlpha = .2; ell(f.x, y, R, R, c3); g.globalAlpha = 1; for (const [c, w] of [['#1c0216', 13], [c1, 7]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(f.x, y, R, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(u, .001, 1)); g.stroke() } label(words, f.x, y - R - 16, c2); g.restore() }
/* the openings grow until they fire */
function hazeTop() {
  const f = boss; if (haze) for (const o of haze.holes) { const u = o.w > 0 ? 1 - o.w / o.m : o.t / .5, r = 9 + 21 * u; g.save(); g.translate(o.x, o.y); g.globalAlpha = .35 * u; ell(0, 0, r * 1.9, r * 1.9, '#ff3b7a'); g.globalAlpha = 1; ell(0, 0, r + 4, r + 4, '#fff'); ell(0, 0, r, r, '#4a0a3c'); g.strokeStyle = '#ff3b7a'; g.lineWidth = 4; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(0, 0, r * .62, T * 5 + i * 2.1, T * 5 + i * 2.1 + 1.2); g.stroke() } ell(0, 0, r * .25, r * .25, '#1c0216'); g.restore() }
  if (f && !f.dead && f.guard > 0) protectArt(f, f.guard / GUARD, `Protected for ${Math.ceil(f.guard)}s`)
}
const roomFloorHz = roomFloor; roomFloor = function () { roomFloorHz(); hazeFloor() };
const drawBeamsHz = drawBeams; drawBeams = function () { drawBeamsHz(); hazeTop() };
