/* Penlight Knights: the sets. Every level is built like a real place, with its own floor, back wall, furniture, layout and air. This file has the machinery, and
   sets-one.js and sets-two.js have the places. A set in SETS can have:
     out      the colour outside the stage, behind the fans
     floor()  paints the whole floor once, from (0, 0) to (mapW, mapH)
     rim()    paints the border just inside the edge
     wall()   paints the back wall once. y goes from -230 at the top to 0, where the floor starts
     props    furniture: { r, wide, box: [width, up, down], n, art(v), live(o) }. art is drawn once and kept, and live is drawn every frame on top of it
     plan     a list of layouts. Each one returns [name, x, y] places, and a room uses the ones that fit. fill is what goes in the gaps
     air()    what floats around in the room
     scar()   what the nightmare did to the floor, and gloom() is what is in the nightmare’s air
     medal    how the owner’s portrait is worked into the floor. size makes the ordinary rooms wider or taller
     keep     keep(x, y, name) says whether a piece of furniture can stand there
   A prop called lamp gives off light, which matters in dark levels. NT is true while a nightmare is being drawn, and dn(a, b) picks a on ordinary days. */
const SETS = {}; let NT = false; const dn = (a, b) => NT ? b : a;
const setKey = () => stage.type === 'hub' ? null : p.side && SETS[p.side] ? p.side : levOf(A), setNow = () => SETS[setKey()], topPad = () => setNow() ? 176 : 112;
const tone = (c, k) => mixc(c, k < 0 ? '#000000' : '#ffffff', Math.abs(k)), into = (q, f) => { const was = g; g = q; g.save(); try { f() } finally { g.restore(); g = was } }, wrapN = (v, n) => ((v % n) + n) % n;

/* ---------- brushes ---------- */
const rect = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h) }, faint = (a, f) => { const b = g.globalAlpha; g.globalAlpha = b * a; f(); g.globalAlpha = b };
const each = (a, b, step, f) => { let i = 0; for (let x = a; x < b; x += step) f(x, i++) }, H1 = (i, k) => hash(i * 7 + (p.idx | 0) * 131, k * 13 + 5), roll = (n, f) => { for (let i = 0; i < n; i++) f(H1(i, 1) * mapW, H1(i, 2) * mapH, i) };
const ringOf = (x, y, rx, ry, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.stroke() };
const checks = (s, a, b, seam) => { rect(a, 0, 0, mapW, mapH); each(0, mapW, s, (x, i) => each(0, mapH, s, (y, j) => { if ((i + j) % 2) rect(b, x, y, s, s); faint(hash(i + 3, j + 9) * .1, () => rect(hash(j, i) > .5 ? '#fff' : '#000', x, y, s, s)); if (seam) { rect(seam, x, y, s, 2); rect(seam, x, y, 2, s) } })) };
const planks = (h, cols, seam, len = 260) => each(0, mapH, h, (y, j) => { let x = -hash(j, 3) * len, i = 0; while (x < mapW) { const w = len * (.75 + hash(j, i + 20) * .5); rect(cols[hash(i, j + 50) * cols.length | 0], x, y, w, h); faint(.16, () => { rect('#fff', x, y + 2, w, 2); for (let k = 0; k < 2; k++) rect(seam, x + 14, y + h * (.35 + k * .3), w * (.3 + hash(i, k + j) * .5), 1.5) }); rect(seam, x, y, 3, h); x += w; i++ } rect(seam, 0, y, mapW, 3) });
const slabs = (w, h, cols, seam) => { rect(seam, 0, 0, mapW, mapH); each(0, mapH, h, (y, j) => each(-(j % 2) * w / 2, mapW, w, (x, i) => { box(cols[hash(i, j) * cols.length | 0], x + 2, y + 2, w - 4, h - 4, 5); faint(.14, () => rect('#fff', x + 6, y + 4, w - 12, 3)) })) };
const dotsOf = (n, c, a, r0, r1, flat = .6) => roll(n, (x, y, i) => faint(a * (.5 + H1(i, 4) * .5), () => ell(x, y, r0 + H1(i, 3) * (r1 - r0), (r0 + H1(i, 3) * (r1 - r0)) * flat, Array.isArray(c) ? c[i % c.length] : c)));
const trail = (w, c, a, wave = .12) => faint(a, () => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'butt'; g.beginPath(); g.moveTo(-10, mapH / 2); g.bezierCurveTo(mapW * .3, mapH * (.5 - wave), mapW * .65, mapH * (.5 + wave), mapW + 10, mapH / 2); g.stroke() });
const crack = (x, y, L, c, w = 3) => { let a = hash(x | 0, y | 0) * TAU; for (let b = 0; b < 3; b++) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); let X = x, Y = y, d = a + b * 2.1; for (let i = 0; i < 5; i++) { d += (hash(i + b * 9, x | 0) - .5) * 1.5; X += Math.cos(d) * L / 5; Y += Math.sin(d) * L / 5; g.lineTo(X, Y) } g.stroke() } };
const cracks = (n, L, c = '#0a0309', w = 3) => roll(n, (x, y, i) => crack(x, y, L * (.6 + H1(i, 8) * .8), c, w));
const web = (x, y, s, dx = 1) => { for (let i = 0; i < 4; i++) { const a = i / 3 * Math.PI / 2; line('#b9b0c4', 1.4, x, y, x + Math.cos(a) * s * dx, y + Math.sin(a) * s) } for (let r = 1; r < 4; r++) { g.strokeStyle = '#b9b0c4'; g.lineWidth = 1.1; g.beginPath(); for (let i = 0; i < 4; i++) { const a = i / 3 * Math.PI / 2; g.lineTo(x + Math.cos(a) * s * dx * r / 3.4, y + Math.sin(a) * s * r / 3.4) } g.stroke() } };
/* a solid block seen from slightly above: a front, and a lighter top */
const block = (c, x, w, h, d, foot = 14, r = 3) => { box(tone(c, .22), x - w / 2, foot - h - d, w, d + r, r); box(c, x - w / 2, foot - h, w, h, r); faint(.25, () => rect('#000', x - w / 2 + 2, foot - 6, w - 4, 5)) };
const flameArt = (x, y, s, t = 0, c = ['#ff7a2c', '#ffd25c']) => { const k = 1 + Math.sin(T * 11 + t) * .12, b = Math.sin(T * 7 + t) * s * .12; poly(c[0], `M${x - s * .5} ${y} Q${x - s * .6} ${y - s * .7} ${x + b} ${y - s * 1.5 * k} Q${x + s * .6} ${y - s * .7} ${x + s * .5} ${y}Z`); poly(c[1], `M${x - s * .26} ${y} Q${x - s * .3} ${y - s * .4} ${x + b * .5} ${y - s * .85 * k} Q${x + s * .3} ${y - s * .4} ${x + s * .26} ${y}Z`) };
const paperLamp = (x, y, w, h, c, s) => { box('#2a1512', x - w * .3, y - h / 2 - 5, w * .6, 6, 2); box('#2a1512', x - w * .3, y + h / 2 - 1, w * .6, 6, 2); ell(x, y, w / 2, h / 2, c); faint(.3, () => { for (let i = -1; i < 2; i++) line('#000', 1.3, x - w * .42, y + i * h * .24, x + w * .42, y + i * h * .24) }); faint(.45, () => ell(x, y, w * .22, h * .34, '#ffe9a8')); if (s) sayOn(s, x, y + 5, w * .5, '#fff6e4') };
/* soft light, kept as one picture per colour because it is drawn so often */
const LITE = {}, lite = (x, y, r, c, a = .5) => { const k = LITE[c] ??= (() => { const e = document.createElement('canvas'); e.width = e.height = 128; const q = e.getContext('2d'), l = q.createRadialGradient(64, 64, 2, 64, 64, 64); l.addColorStop(0, c); l.addColorStop(.4, c + '66'); l.addColorStop(1, c + '00'); q.fillStyle = l; q.fillRect(0, 0, 128, 128); return e })(), b = g.globalAlpha; g.globalAlpha = b * a; g.drawImage(k, x - r, y - r, r * 2, r * 2); g.globalAlpha = b };
/* things that float by. They belong to the room, so they don’t follow the camera around */
const drift = (n, vx, vy, f) => { const w = W / Z + 160, h = H / Z + 160, x0 = cam.x - w / 2, y0 = cam.y - h / 2; for (let i = 0; i < n; i++) { const k = .7 + hash(i, 6) * .6; f(x0 + wrapN(hash(i, 1) * w + vx * k * T - x0, w), y0 + wrapN(hash(i, 2) * h + vy * k * T - y0, h), i) } g.globalAlpha = 1 };
const fog = (c, a = .1, n = 7, v = 14) => drift(n, v, 0, (x, y, i) => { g.save(); g.translate(x, y); g.scale(1, .45); lite(0, 0, 210 + hash(i, 4) * 130, c, a); g.restore() });

/* ---------- the owner’s portrait, made out of tiny emotes ---------- */
const nearTiles = {};
function portrait(who, X, Y, w, h, bg, a = .55) {
  const P = PICS[who], z = 10, cols = Math.ceil(w / z), rows = Math.ceil(h / z); if (!P?.im || !TILE_IMG.complete || !TILE_IMG.naturalWidth) return; const c = document.createElement('canvas'); c.width = cols; c.height = rows; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = bg; x.fillRect(0, 0, cols, rows); const h1 = rows * .98, w1 = h1 * P.w / P.h; x.drawImage(P.im, P.ox, P.oy, P.w, P.h, (cols - w1) / 2, rows - h1, w1, h1);
  const D = x.getImageData(0, 0, cols, rows).data, S0 = TILES.size; for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const i = (r * cols + k) * 4, t = [D[i], D[i + 1], D[i + 2]], l = nearTiles[t[0] >> 4 << 8 | t[1] >> 4 << 4 | t[2] >> 4] ??= TILES.colors.map((o, n) => [(o[0] - t[0]) ** 2 + (o[1] - t[1]) ** 2 + (o[2] - t[2]) ** 2, n]).sort((m, n) => m[0] - n[0]).slice(0, 8).map(o => o[1]), n = l[hash(k, r) * 8 | 0]; g.drawImage(TILE_IMG, n % TILES.across * S0, (n / TILES.across | 0) * S0, S0, S0, X + k * z, Y + r * z, z, z); rect(`rgba(${t},${a})`, X + k * z, Y + r * z, z, z) }
}
const whoHere = () => p.side && PICS[p.side] ? p.side : A.boss === 'migo' ? 'miko' : baseKind(A.boss) === 'dregs' && PICS.dregs ? 'dregs' : baseKind(A.boss) || 'duke';
function medalArt(D) {
  const M = D.medal; if (!M || p.side === 'mirror' || ROOM[stage.type]?.size || ROOM[stage.type]?.calm || ['dance', 'whack'].includes(stage.type)) return; const R = Math.min(mapH * .33, 300), X = mapW * (M.at?.[0] ?? .5), Y = mapH * (M.at?.[1] ?? .5), w = R * (M.w || 1), h = R * (M.h || 1);
  g.save(); g.beginPath(); if (M.shape === 'rect') g.roundRect(X - w, Y - h, w * 2, h * 2, 12); else if (M.shape === 'eight') for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * TAU; g.lineTo(X + Math.cos(a) * w * 1.06, Y + Math.sin(a) * h * 1.06) } else g.ellipse(X, Y, w, h, 0, 0, TAU); g.closePath(); g.clip(); portrait(whoHere(), X - w * 1.08, Y - h * 1.08, w * 2.16, h * 2.16, M.bg); faint(M.wash ?? .54, () => rect(M.bg, X - w * 1.1, Y - h * 1.1, w * 2.2, h * 2.2)); g.restore(); M.frame?.(X, Y, w, h)
}

/* ---------- painting the floor and the wall ---------- */
let backdrop = null; const mosaicSets = mosaicFloor;
mosaicFloor = function () {
  const D = setNow(); backdrop = null; if (!D) return mosaicSets(); NT = !!A.nite; ground = document.createElement('canvas'); ground.width = mapW; ground.height = mapH;
  try {
    into(ground.getContext('2d'), () => { D.floor(); g.globalAlpha = 1; if (!NT || D.medal?.night) medalArt(D); g.globalAlpha = 1; if (NT) { g.save(); g.globalCompositeOperation = 'multiply'; rect(mixc(D.murk || '#6a5470', '#ffffff', .2), 0, 0, mapW, mapH); g.restore(); D.scar?.(); g.globalAlpha = 1 } D.rim?.(); g.globalAlpha = 1; faint(D.dim ?? .1, () => rect('#0b1030', 0, 0, mapW, mapH)); if (D.bright) return; const L = g.createRadialGradient(mapW / 2, mapH / 2, Math.min(mapW, mapH) * .3, mapW / 2, mapH / 2, Math.max(mapW, mapH) * .62); L.addColorStop(0, '#00000000'); L.addColorStop(1, dn('#00000050', '#00000099')); g.fillStyle = L; g.fillRect(0, 0, mapW, mapH) });
    const c = document.createElement('canvas'); c.width = mapW + 480; c.height = 230; into(c.getContext('2d'), () => { g.translate(240, 230); rect(D.out, -240, -230, mapW + 480, 230); D.wall(); g.globalAlpha = 1; if (NT) { g.save(); g.globalCompositeOperation = 'multiply'; rect('#7d6680', -240, -230, mapW + 480, 230); g.restore(); D.wreck?.(); g.globalAlpha = 1 } if (D.bright) return; const L = g.createLinearGradient(0, -230, 0, 0); L.addColorStop(0, '#05030fbb'); L.addColorStop(.55, '#05030f22'); L.addColorStop(1, '#05030f55'); g.fillStyle = L; g.fillRect(-240, -230, mapW + 480, 230) }); backdrop = c
  } finally { NT = false }
};
/* things alongOf the back wall, one after another */
const alongOf = (step, list, from = 40) => each(from, mapW - 20, step, (x, i) => { g.save(); g.translate(x, 0); list[(i + (p.idx | 0)) % list.length](i); g.restore() }), paper = c => rect(c, -240, -230, mapW + 480, 230), wallTiles = (w, h, c, seam) => { paper(seam); each(-230, 0, h, (y, j) => each(-240 - (j % 2) * w / 2, mapW + 240, w, (x, i) => rect(tone(c, (hash(i, j) - .5) * .12), x + 1, y + 1, w - 2, h - 2))) }, skirt = (c, h = 16) => { rect(c, -240, -h, mapW + 480, h); rect(tone(c, .25), -240, -h, mapW + 480, 3) };

/* ---------- the people watching, and everything outside the stage ---------- */
const crowdHub = crowdArt; crowdArt = function (vis) {
  const D = setNow(); if (!D || !backdrop) return crowdHub(vis); hype = Math.max(0, hype - .007); const list = fansOf(levOf(A)), vw = W / Z / 2, vh = H / Z / 2, x0 = Math.floor((cam.x - vw - 60) / 50), x1 = Math.ceil((cam.x + vw + 60) / 50), nite = !!A.nite, out = nite ? mixc(D.out, '#050208', .7) : D.out;
  g.fillStyle = out; g.fillRect(-600, -500, mapW + 1200, 500); g.fillRect(-600, mapH, mapW + 1200, 500); g.fillRect(-600, -4, 600, mapH + 8); g.fillRect(mapW, -4, 600, mapH + 8);
  if (cam.y - vh < 0) { g.drawImage(backdrop, -240, -230); NT = nite; D.alive?.(vis); NT = false; g.globalAlpha = 1 }
  const people = () => {
    g.save(); g.beginPath(); g.rect(-600, -400, mapW + 1200, 398); g.rect(-600, mapH + 8, mapW + 1200, 500); g.rect(-600, 0, 592, mapH + 10); g.rect(mapW + 8, 0, 592, mapH + 10); g.clip();
    const top = D.fans ?? .4; if (cam.y - vh < 10 && top) for (let i = x0; i <= x1; i++) if (hash(Math.floor(i / 3), 61) < top) fan(i * 50, 6, i, 1, list, 52);
    if (cam.y + vh > mapH - 20) for (let r = 0; r < 3; r++) for (let i = x0; i <= x1; i++) { const x = i * 50 + r % 2 * 25, y = mapH + 78 + r * 32; if (hash(i, r + 40) < .4) { g.save(); g.translate(x + 24, y - 34); g.rotate(Math.sin(T * 3.4 + i * .5) * .42); pic(GLOW[hash(i, r + 9) * 6 | 0], 44, 8); g.restore() } fan(x, y, i, r + 5, list) }
    for (const s of [-1, 1]) { const X = s < 0 ? 0 : mapW; if (Math.abs(X - cam.x) < vw + 160) for (let i = 0; i < mapH / 46 + 1; i++) { const y = i * 46 + 50; if (Math.abs(y - cam.y) < vh + 80) for (let r = 1; r >= 0; r--) fan(X + s * (58 + r * 48), y + r * 18, i, r + (s < 0 ? 11 : 17), list) } } g.restore()
  };
  if (D.around) { D.around(); g.globalAlpha = 1 } else if (nite) inNight(.72, people)(); else people(); if (!D.around) faint(nite ? .3 : .22, () => { g.fillStyle = '#0b1030'; g.fillRect(-600, mapH + 3, mapW + 1200, 500); g.fillRect(-600, 0, 597, mapH + 3); g.fillRect(mapW + 3, 0, 597, mapH + 3) }); nightWatch();
  g.strokeStyle = '#0b0818'; g.lineWidth = 6; g.strokeRect(-2, -2, mapW + 4, mapH + 4); g.strokeStyle = nite ? mixc(D.edge || A.top, '#5a1020', .6) : D.edge || A.top; g.lineWidth = 3; g.strokeRect(-2, -2, mapW + 4, mapH + 4);
  if (D.bulbs && !nite) for (let i = 0; i < mapW; i += 52) for (const y of [-3, mapH + 3]) if (Math.abs(i - cam.x) < vw + 40) { g.globalAlpha = .4 + .6 * (Math.sin(T * 5 - i * .02) > 0); ell(i + 20, y, 3.4, 3.4, '#fff6e4') } g.globalAlpha = 1;
  if (boss && !calm) for (let i = 0; i < 4; i++) { const a = Math.sin(T * .7 + i * 1.7) * .5, x = mapW * (i + .5) / 4; g.globalAlpha = .06; g.fillStyle = nite ? '#ff3b5c' : ['#ff8fb8', '#8fd6ee', '#ffdc7e', '#cdbcf5'][i]; g.beginPath(); g.moveTo(x, -40); g.lineTo(x + Math.tan(a) * mapH - 110, mapH); g.lineTo(x + Math.tan(a) * mapH + 110, mapH); g.closePath(); g.fill() } g.globalAlpha = 1
};

/* ---------- furniture ---------- */
const KEPT = new Map();
/* a piece of furniture is drawn once at double size, gets a dark outline, and is then used as a picture */
function propPic(key, name, v, nite) {
  const id = `${key}|${name}|${v}|${nite ? 1 : 0}`; let c = KEPT.get(id); if (c) return c; if (KEPT.size > 90) KEPT.clear(); const o = SETS[key].props[name], [w, up, down] = o.box, k = 2, mk = () => { const e = document.createElement('canvas'); e.width = (w + 12) * k; e.height = (up + down + 12) * k; return e }, a = mk(), q = a.getContext('2d'); NT = nite;
  try { into(q, () => { g.scale(k, k); g.translate(w / 2 + 6, up + 6); o.art(v) }) } finally { NT = false } if (nite) { q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(20,6,26,.4)'; q.fillRect(0, 0, a.width, a.height); q.globalCompositeOperation = 'source-over' }
  const s = mk(), x = s.getContext('2d'); x.drawImage(a, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = '#17121f'; x.fillRect(0, 0, s.width, s.height); c = mk(); const y = c.getContext('2d'); for (let i = 0; i < 12; i++) y.drawImage(s, Math.cos(i / 12 * TAU) * 4, Math.sin(i / 12 * TAU) * 4); y.drawImage(a, 0, 0); KEPT.set(id, c); return c
}
const bushSets = bush; bush = o => {
  const key = setKey(), D = SETS[key]; if (!D || o.crate) return bushSets(o); if (!o.prop || !D.props[o.prop]) { const l = D.fill.filter(n => !D.props[n].wide); o.prop = o.k === 'lamp' ? 'lamp' : l[hash(o.x | 0, o.y | 0) * l.length | 0] } const Q = D.props[o.prop], [w, up, down] = Q.box, X = o.x + (o.dx || 0), nite = !!A.nite, im = propPic(key, o.prop, (o.v ??= hash(o.x | 0, o.y | 0) * (Q.n || 1) | 0), nite);
  if (!Q.flat) { g.globalAlpha = .34; ell(X, o.y + Math.min(down - 4, o.r * .5), (Q.wide || Q.split || 0) + o.r * 1.15, o.r * .5, '#06060f') } const hid = p.hp > 0 && p.y < o.y && p.y > o.y - up + 10 && Math.abs(p.x - X) < w / 2 + 6; o.see = (o.see ?? 1) + ((hid ? .42 : 1) - (o.see ?? 1)) * .15; g.globalAlpha = o.see; g.imageSmoothingQuality = 'high'; g.drawImage(im, X - w / 2 - 6, o.y - up - 6, w + 12, up + down + 12);
  if (Q.live) { g.save(); g.translate(o.x, o.y); NT = nite; Q.live(o); NT = false; g.restore() } g.globalAlpha = 1
};
/* where the furniture goes: a layout is dealt out first, and then whatever is left is put in the gaps */
const partsOf = Q => { if (Q.split) return [-Q.split, Q.split]; if (!Q.wide) return [0]; const n = Math.ceil(Q.wide * 2 / Q.r) + 1; return Array.from({ length: n }, (_, i) => -Q.wide + i * Q.wide * 2 / (n - 1)) };
const hedgeOld = hedge; hedge = function (n, ok) {
  const D = setNow(); if (!D) return hedgeOld(n, ok); if (n <= 0) return; let left = n * (stage.type === 'boss' ? 1.6 : 1.1), lamps = 0;
  const put = (name, x, y, gap = 52) => { const Q = D.props[name]; if (!Q || Q.max && rocks.filter(o => o.prop === name).length >= Q.max) return false; const L = partsOf(Q); x = clamp(x, 60 + (Q.wide || 0) + Q.r * .4, mapW - 60 - (Q.wide || 0) - Q.r * .4); y = clamp(y, 84, mapH - 58); if (stage.type === 'boss' && x + (Q.wide || 0) + Q.r > mapW - 170) return false; for (const d of L) if (Math.hypot(x + d - p.x, y - p.y) < 180 || !ok(x + d, y) || !clear(x + d, y, Q.r + gap) || D.keep && !D.keep(x + d, y, name)) return false; const grp = { x, y, w: (Q.wide || 0) + Q.r }; if (Q.split) for (const d of L) rocks.push({ x: x + d, y, r: 15, k: d < 0 ? 'prop' : 'none', prop: name, s: 0, grp, dx: -d }); else for (const d of L) if (d || !Q.wide) rocks.push({ x: x + d, y, r: Q.r, k: Q.wide ? 'none' : name === 'lamp' ? 'lamp' : 'prop', prop: name, s: 0, grp }); if (Q.wide) { const m = rocks.find(o => o.grp === grp && Math.abs(o.x - x) < Q.r); if (m) { m.k = 'prop'; m.x = x } else rocks.push({ x, y, r: Q.r, k: 'prop', prop: name, s: 0, grp }) } for (const o of rocks) if (o.grp === grp) grp.n = (grp.n || 0) + 1; left -= 1 + (Q.wide ? .55 : 0); if (name === 'lamp') lamps++; return true };
  for (const [name, x, y] of shuffle(pick(D.plan)())) if (left > 0) put(name, x, y); const want = Math.ceil(n * (A.dark ? .3 : .14)); for (let t = 0; t < 300 && lamps < want; t++) put('lamp', rnd(60, mapW - 60), rnd(80, mapH - 60)); for (let t = 0; t < 500 && left > 0; t++) put(pick(D.fill), rnd(60, mapW - 60), rnd(80, mapH - 60))
};
/* layouts */
const inRows = (names, ys, dx, x0 = 300) => () => ys.flatMap((y, j) => { const L = []; each(x0 + (j % 2) * dx * .5, mapW - 120, dx, (x, i) => L.push([names[(i + j) % names.length], x, mapH * y])); return L });
const inRing = (names, n, kx, ky, off = 0) => () => Array.from({ length: n }, (_, i) => { const a = (i + off) / n * TAU; return [names[i % names.length], mapW / 2 + Math.cos(a) * mapW * kx, mapH / 2 + Math.sin(a) * mapH * ky] });
const inBunches = (names, n, k, R = 120) => () => { const L = []; for (let i = 0; i < n; i++) { const x = rnd(260, mapW - 220), y = rnd(140, mapH - 120); L.push([names[0], x, y]); for (let j = 1; j < k; j++) { const a = j / (k - 1) * TAU + i; L.push([names[j % names.length], x + Math.cos(a) * R, y + Math.sin(a) * R * .8]) } } return L };
const alongWalls = (names, dx = 210) => () => { const L = []; each(200, mapW - 90, dx, (x, i) => { L.push([names[i % names.length], x, 92], [names[(i + 1) % names.length], x + dx / 2, mapH - 66]) }); return L }, both = (...f) => () => f.flatMap(q => q());
/* if a room clears part of a piece away, the rest of it goes too */
const loadSets = loadStage; loadStage = function (i) { loadSets(i); /* nothing stands where the rewards and the portals will be */ if (p.mode === 'main') rocks = rocks.filter(o => o.crate || freeOf(o.x, o.y, o.r * .8)); tidyRocks() }; const tidyRocks = () => { const n = new Map(); for (const o of rocks) if (o.grp) n.set(o.grp, (n.get(o.grp) || 0) + 1); rocks = rocks.filter(o => !o.grp || n.get(o.grp) >= o.grp.n) };
/* the Endurance Stream moves from place to place, so its furniture has to move too */
const turnOld = turnPage; turnPage = function (l) { turnOld(l); rocks = rocks.filter(o => o.crate); hedge(9, (x, y) => Math.hypot(x - mapW / 2, y - mapH / 2) > 200 && freeOf(x, y, 40) && foes.every(f => Math.hypot(f.x - x, f.y - y) > f.r + 60) && drops.every(d => Math.hypot(d.x - x, d.y - y) > 70)); for (const o of pots) if (!clear(o.x, o.y, 18)) o.gone = true; tidyRocks(); patches = []; sow() };
/* nobody gets stuck behind a long piece: they slide alongOf it towards the end that is closer to you */
let stepDt = 0; const updSets = update; update = function (dt) { stepDt = dt; updSets(dt) }; const settleOpen = settle; settle = function (o, r) {
  /* the front and back of a long piece are flat, even though it is made out of circles */
  for (const k of rocks) if (!k.dx && k.grp?.w > 45 && k.k !== 'none' && Math.abs(o.x - k.grp.x) < k.grp.w - k.r) { const m = k.r * .8 + r; if (Math.abs(o.y - k.y) < m) o.y = k.y + (o.y < k.y ? -m - .1 : m + .1) }
  settleOpen(o, r); if (o === p || o.hp === undefined || !(o.st === 'chase' || isBoss(o) && o.st === 'rest')) return;
  const v = 132 * stepDt; for (const k of rocks) if (!k.dx && k.grp?.w > 45 && Math.hypot(o.x - k.x, o.y - k.y) < k.r * .8 + r + 3) { const q = k.grp; if ((p.y - q.y) * (o.y - q.y) < 0 && Math.abs(p.x - q.x) < q.w + 90) { const a = q.x - q.w - r, b = q.x + q.w + r; o.x += Math.abs(o.x - a) + Math.abs(p.x - a) < Math.abs(o.x - b) + Math.abs(p.x - b) ? -v : v } break }
};

/* ---------- the air ---------- */
const topSets = vfxTop; vfxTop = function () { const D = setNow(); if (D && mode !== 'title') { NT = !!A.nite; (NT ? D.gloom || (() => fog('#8a7a9a', .13)) : D.air)?.(); NT = false; g.globalAlpha = 1 } topSets() };
/* patches of floor that belong to one place. SKIN[level][kind] draws one instead of the usual picture */
const SKIN = {}, patchSets = patchArt; patchArt = o => { const f = !o.life && SKIN[setKey()]?.[o.k]; if (!f || o.hide) return patchSets(o); g.save(); g.translate(o.x, o.y); f(o); g.restore() }; const toadSets = toadstool; toadstool = o => { const f = SKIN[setKey()]?.toad; if (!f) return toadSets(o); shadow(o.x, o.y + 12, 30); g.save(); g.translate(o.x, o.y); f(o); g.restore() };
