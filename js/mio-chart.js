/* Penlight Knights: Mio's fight, as a list of things that happen on exact beats of “Howling”. Nothing in here is random.
   Every hazard is a pure function of the song's beat, so the fight is the same every time and can never drift away from the music.
   The song is 175 beats a minute from start to finish, and beat 0 is at SONG_P seconds. A bar is 4 beats.
   Each event has t0 and t1 (when it exists), and either test(b, x, y, r) or dots(b) for what hurts, and draw(b) for how it looks. */
const SONG_B = 60 / 175, SONG_P = .096, MW = 1120, MH = 780, MX = MW / 2, MY = MH / 2, MIO_END = 662;
const EV = [], CUES = [], MIO_AT = [], CARDS_OF = [];
const mrnd = (a, b = 0) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296 };
const lerp = (a, b, u) => a + (b - a) * u, cl = (v, a, b) => v < a ? a : v > b ? b : v, sm = u => u * u * (3 - 2 * u), ON = .24;
/* on beat b she starts moving to x, y and it takes her `move` beats */
const mioAt = b => { const L = MIO_AT; let i = 0; while (i + 1 < L.length && L[i + 1][0] <= b) i++; const q = L[i], w = L[Math.max(0, i - 1)], u = sm(cl((b - q[0]) / (q[3] || 1), 0, 1)); return [lerp(w[1], q[1], u), lerp(w[2], q[2], u)] };

/* ---------- things that hit an area on one beat ---------- */
/* look: 'plain', 'claw', 'card', 'bolt', 'fang' or 'howl'. warn is how many beats ahead you can see it */
const strike = (b, o) => EV.push({ kind: 'strike', b, on: ON, warn: 1.5, look: 'plain', ...o, test: (t, x, y, r) => o.test(x, y, r), t0: b - (o.warn ?? 1.5), t1: b + 1 });
/* stripes across the whole stage, w wide with gaps of the same size. odd swaps them */
const mStripes = (b, ang, w, odd = 0, o = {}) => { const c = Math.cos(ang), s = Math.sin(ang), off = (o.off || 0) + (odd ? w : 0); strike(b, { ...o, stripes: { c, s, w, off, ang }, test: (x, y, r) => { let u = ((x - MX) * c + (y - MY) * s - off) % (2 * w); if (u < 0) u += 2 * w; return u < w + r || u > 2 * w - r } }) };
/* everything except some rectangles */
const allBut = (b, safe, o = {}) => strike(b, { ...o, safe, test: (x, y, r) => !safe.some(([X, Y, w, h]) => x > X + r && x < X + w - r && y > Y + r && y < Y + h - r) });
const rects = (b, L, o = {}) => strike(b, { ...o, rects: L, test: (x, y, r) => L.some(([X, Y, w, h]) => x > X - r && x < X + w + r && y > Y - r && y < Y + h + r) });
const discs = (b, L, o = {}) => strike(b, { ...o, discs: L, test: (x, y, r) => L.some(([X, Y, R]) => (x - X) ** 2 + (y - Y) ** 2 < (R + r) ** 2) });
/* straight beams: [x, y, angle, width], going through that point across the whole stage */
const mWeb = (b, L, o = {}) => strike(b, { ...o, web: L, test: (x, y, r) => L.some(([X, Y, a, w]) => Math.abs((y - Y) * Math.cos(a) - (x - X) * Math.sin(a)) < w / 2 + r) });
/* the whole stage at once. Only a slide gets you through */
const howl = (b, o = {}) => { strike(b, { on: .2, warn: 2, look: 'howl', all: 1, ...o, test: () => true }); CUES.push(b) };
/* two rows of teeth that snap shut and leave a band open. down: the band is upright instead */
const jaws = (b, at, half, o = {}) => strike(b, { warn: 2, look: 'fang', ...o, jaws: { at, half, side: o.side }, test: (x, y, r) => { const v = o.side ? x : y, q = o.side ? y : x, t = Math.abs(((q / 56) % 1 + 1) % 1 - .5) * 2 * 20; return Math.abs(v - at) > half - r - 20 + t * .999 } });

/* ---------- things that move ---------- */
/* a ring that grows from a point. gaps: [[angle, half its width], ...]. Without any you have to slide through it */
const ringOut = (b, x, y, v, o = {}) => { const w = o.w || 30, r0 = o.r0 ?? 30, far = o.far || 1000, life = (far - r0) / v; EV.push({ kind: 'ring', t0: b - .5, t1: b + life, b, x, y, v, w, r0, gaps: o.gaps, ...o,
  test(t, X, Y, r) { if (t < b) return false; const R = r0 + (t - b) * v, d = Math.hypot(X - x, Y - y); if (Math.abs(d - R) > w / 2 + r) return false; if (!o.gaps) return true; const a = Math.atan2(Y - y, X - x); for (const [g, h] of o.gaps) { const e = Math.abs(Math.atan2(Math.sin(a - g), Math.cos(a - g))); if (e < h - (r + 2) / Math.max(40, d)) return false } return true } }) };
/* a closed ring that reaches a distance of d on beat b */
const howlRing = (b, x, y, v, d, o = {}) => { ringOut(b - (d - (o.r0 ?? 30)) / v, x, y, v, { ...o, howl: 1 }); CUES.push(b) };
/* a grid of moons that all move together, one step on every beat */
const moons = (b0, b1, o) => { const s = o.s || 121, r = o.r || 34, st = o.step ?? 50, D = o.dirs, off = b => { let x = o.x0 || 0, y = o.y0 || 0; const n = Math.max(0, b - b0), k = Math.floor(n); for (let i = 0; i < k; i++) { const d = D[i % D.length]; x += d[0] * st; y += d[1] * st } const d = D[k % D.length], u = sm(n - k); return [x + d[0] * st * u, y + d[1] * st * u] };
  EV.push({ kind: 'dots', look: o.look || 'moon', t0: b0 - 2, t1: b1 + .5, live: b0, dies: b1, dots(b) { const [ox, oy] = off(b), out = [], grow = b < b0 ? .15 + .85 * sm(cl((b - b0 + 2) / 2, 0, 1)) : b > b1 ? 1 - (b - b1) * 2 : 1, X0 = ((ox % s) + s) % s - s, Y0 = ((oy % s) + s) % s - s, kx = Math.floor(ox / s), ky = Math.floor(oy / s); for (let i = 0; X0 + i * s < MW + s; i++) for (let j = 0; Y0 + j * s < MH + s; j++) { if (o.skip && o.skip(i - kx, j - ky)) continue; out.push(X0 + i * s, Y0 + j * s, r * grow) } return out } }) };
/* any other set of dots. f(b) gives a flat list of x, y, r */
const mDots = (b0, b1, f, look = 'orb', o = {}) => EV.push({ kind: 'dots', look, t0: b0 - (o.warn ?? 1.5), t1: b1 + .5, live: b0, dies: b1, dots(b) { const L = f(Math.max(b, b0 - (o.warn ?? 1.5))), k = b < b0 ? .15 + .85 * sm(cl((b - b0) / (o.warn ?? 1.5) + 1, 0, 1)) : b > b1 ? 1 - (b - b1) * 2 : 1; if (k !== 1) for (let i = 2; i < L.length; i += 3) L[i] *= k; return L }, ...o });
/* rows of dots that slide past each other. up: columns instead of rows */
const rows = (b0, b1, o) => { const { s = 186, h = 130, r = 13, v = 34, y0 = 65 } = o, A = o.up ? MH : MW, B = o.up ? MW : MH, n = Math.ceil((A + 2 * s) / s), W = n * s; mDots(b0, b1, b => { const L = []; for (let j = 0; y0 + j * h < B + r; j++) for (let i = 0; i < n; i++) { const u = ((i * s + (j & 1 ? s / 2 : 0) + (b - b0) * (j & 1 ? -v : v)) % W + W) % W - s, q = y0 + j * h; o.up ? L.push(q, u, r) : L.push(u, q, r) } return L }, o.look || 'orb', { warn: o.warn ?? 2 }) };
/* beams that turn around a point the whole time. ang(b) is where the first one points */
const wheel = (b0, b1, x, y, n, ang, o = {}) => { const w = o.w || 22, r0 = o.r0 || 60, len = o.len || 900, pos = typeof x === 'function' ? x : () => [x, y]; EV.push({ kind: 'wheel', t0: b0 - 2, t1: b1 + .4, live: b0, dies: b1, n, ang, w, r0, len, pos, look: o.look || 'beam',
  test(b, X, Y, r) { if (b < b0 || b > b1) return false; const [x, y] = pos(b), d = Math.hypot(X - x, Y - y); if (d < r0 - r || d > len + r) return false; const st = 2 * Math.PI / n; let a = (Math.atan2(Y - y, X - x) - ang(b)) % st; if (a < 0) a += st; a = Math.min(a, st - a); return a < 1.5 && Math.sin(a) * d < w / 2 + r } }) };
/* a light that you have to stand in whenever the beat hits */
const lantern = (b0, b1, every, at, rad) => { EV.push({ kind: 'lantern', t0: b0 - 2, t1: b1, live: b0, at, rad, every, b0, test(b, x, y, r) { if (b < b0) return false; const k = (b - b0) % every; if (k > ON || b > b1) return false; const [X, Y] = at(b); return Math.hypot(x - X, y - Y) > rad(b) - r } }) };
/* a wall of lightning that runs across the stage, one column at a time. You have to slide through it. dir: 0 right, 1 left, 2 down, 3 up */
const mWave = (b, dir, o = {}) => { const n = o.n || 16, gap = o.gap ?? .2, L = dir < 2 ? MW : MH, w = L / n, hold = .3; EV.push({ kind: 'wave', t0: b - 2, t1: b + n * gap + 1, b, dir, n, gap, w, hold, test(t, x, y, r) { const v = dir === 0 ? x : dir === 1 ? MW - x : dir === 2 ? y : MH - y; for (let i = Math.max(0, Math.floor((v - r) / w)); i <= Math.min(n - 1, Math.floor((v + r) / w)); i++) { const s = b + i * gap; if (t >= s && t < s + hold) return true } return false } }); if (o.cue !== undefined) CUES.push(o.cue) };
const card = (b, n, name, tint) => CARDS_OF.push({ b, n, name, tint });
const mio = (b, x, y, move) => MIO_AT.push([b, x, y, move]);
/* beams from all around that leave room around one point */
const webFor = (seed, n, x, y, room, w = 20) => { const L = []; for (let i = 0, k = 0; L.length < n && k < 400; k++) { const a = mrnd(seed, k) * Math.PI, d = (mrnd(seed + 77, k) - .5) * 1300, X = MX - Math.sin(a) * d, Y = MY + Math.cos(a) * d; if (Math.abs((y - Y) * Math.cos(a) - (x - X) * Math.sin(a)) > room + w / 2 && L.every(q => Math.abs(q[4] - d) > 26 || Math.abs(Math.sin(q[2] - a)) > .3)) L.push([X, Y, a, w, d]) } return L };
const PI = Math.PI;
const RI = [1, 0], LE = [-1, 0], UP = [0, -1], DO = [0, 1], NO = [0, 0];
