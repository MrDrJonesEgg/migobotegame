/* Penlight Knights: Full House. The arenas, crowds, particles, portals and live chat, all made from emotes. Loaded after holo.js. */
const hash = (a, b = 0) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296 };
const at = (x, y, f) => { g.save(); g.translate(x, y); f(); g.restore() };

/* ---------- floors: a photomosaic of tiny emotes that adds up to a portrait of whoever runs the level ---------- */
const PORTRAIT = { 1: 'juicer', 3: 'icebox' }, rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
function mosaicFloor() {
  ground = document.createElement('canvas'); ground.width = mapW; ground.height = mapH; const q = ground.getContext('2d'), S0 = TILES.size, Z0 = 20, cols = Math.ceil(mapW / Z0), rows = Math.ceil(mapH / Z0), hub = mode === 'hub', lv = levOf(A), base = rgb(A.base), alt = rgb(A.alt);
  q.fillStyle = A.base; q.fillRect(0, 0, mapW, mapH);
  /* the portrait, shrunk to one pixel per tile */
  const c = document.createElement('canvas'); c.width = cols; c.height = rows; const x = c.getContext('2d', { willReadFrequently: true }), who = hub ? 'first' : p.side && FOES[p.side] && PICS[p.side] ? p.side : A.boss === 'migo' ? 'miko' : baseKind(A.boss) || PORTRAIT[lv] || 'duke', P = PICS[who];
  x.fillStyle = A.base; x.fillRect(0, 0, cols, rows); if (P?.im) { const h = rows * (hub ? .8 : .96), w = h * P.w / P.h; x.drawImage(P.im, P.ox, P.oy, P.w, P.h, (cols - w) / 2, (rows - h) / 2, w, h) } const D = x.getImageData(0, 0, cols, rows).data, C0 = TILES.colors, seen = {};
  if (TILE_IMG.complete && TILE_IMG.naturalWidth) for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
    const i = (r * cols + k) * 4, t = [D[i], D[i + 1], D[i + 2]], key = (t[0] >> 4) << 8 | (t[1] >> 4) << 4 | t[2] >> 4, near = seen[key] ??= C0.map((o, n) => [(o[0] - t[0]) ** 2 + (o[1] - t[1]) ** 2 + (o[2] - t[2]) ** 2, n]).sort((a, b) => a[0] - b[0]).slice(0, 14).map(o => o[1]), n = near[hash(k + p.idx * 7, r) * near.length | 0];
    q.drawImage(TILE_IMG, n % TILES.across * S0, (n / TILES.across | 0) * S0, S0, S0, k * Z0, r * Z0, Z0, Z0); q.fillStyle = `rgba(${t},.4)`; q.fillRect(k * Z0, r * Z0, Z0, Z0)
  }
  /* then the whole floor is pushed back towards one colour, so that anything dangerous stands out on it */
  q.globalAlpha = .55; q.fillStyle = A.base; q.fillRect(0, 0, mapW, mapH); q.globalAlpha = clamp((base[0] * .3 + base[1] * .59 + base[2] * .11 - 70) / 230, .04, .34); q.fillStyle = '#0b1030'; q.fillRect(0, 0, mapW, mapH); q.globalAlpha = 1;
  if (A.ground !== 'grass') { q.strokeStyle = `rgba(${alt.map(v => Math.min(255, v + 26))},.35)`; q.lineWidth = 2; for (let i = 0; i <= mapW; i += 125) { q.beginPath(); q.moveTo(i, 0); q.lineTo(i, mapH); q.stroke() } for (let i = 0; i <= mapH; i += 125) { q.beginPath(); q.moveTo(0, i); q.lineTo(mapW, i); q.stroke() } }
  /* a lit runway from the door to the gates */
  const run = new Path2D(`M0 ${mapH / 2} C${mapW * .3} ${mapH * (.24 + hash(p.idx, 3) * .24)} ${mapW * .65} ${mapH * (.54 + hash(p.idx, 5) * .24)} ${mapW} ${mapH / 2}`); q.lineCap = 'butt'; q.globalAlpha = .13; q.strokeStyle = '#fff'; q.lineWidth = 86; q.stroke(run); q.globalAlpha = .1; q.lineWidth = 74; q.stroke(run);
  const L = q.createRadialGradient(mapW / 2, mapH / 2, 80, mapW / 2, mapH / 2, Math.max(mapW, mapH) * .62); L.addColorStop(0, '#ffffff16'); L.addColorStop(.6, '#00000000'); L.addColorStop(1, '#00000055'); q.globalAlpha = 1; q.fillStyle = L; q.fillRect(0, 0, mapW, mapH);
}

/* ---------- the crowd ---------- */
const CROWDS = [['c_chat', 'c_team', 'c_theo'], ['c_team', 'c_mich', 'c_sora'], ['c_liz', 'c_chat', 'c_bibi'], ['c_yuki', 'c_35p', 'c_pebble'], ['c_yuki', 'c_saya', 'c_mich', 'c_theo'], ['c_pebble', 'c_yuki', 'c_tako'], ['c_bibi', 'c_liz', 'c_sora'], ['c_chat', 'c_bibi', 'c_pebble'], ['c_tako', 'c_tako', 'c_bibi'], ['c_otomo', 'c_reine', 'c_tako'], ['c_otomo', 'c_chat', 'c_theo'], ['c_saya', 'c_mich', 'c_liz'], ['c_35p', 'c_reine', 'c_yuki'], ['c_35p', 'c_miko', 'c_35p', 'c_miko']], GLOW = ['blueglow', 'greenglow', 'pinkglow', 'purpleglow', 'redglow', 'yellowglow'];
let hype = 0; const cheerFor = n => { hype = Math.min(1.6, hype + n) };
const fansOf = l => CROWDS[l] || ['c_tako', 'c_otomo', 'c_35p', 'c_pebble', 'c_chat', 'c_yuki'];
function fan(x, y, i, r, list, H = 56) { const k = list[hash(i, r) * list.length | 0], up = Math.abs(Math.sin(T * 3.6 + i * .7 + r)) * (5 + hype * 15); pic(k, H * (.92 + hash(r, i) * .16), y - up, { x, t: T + i * .37 }) }
function crowdArt(vis) {
  hype = Math.max(0, hype - .007); const list = fansOf(levOf(A)), x0 = Math.floor((cam.x - W / Z / 2 - 60) / 50), x1 = Math.ceil((cam.x + W / Z / 2 + 60) / 50);
  g.fillStyle = A.bush; g.fillRect(-300, -300, mapW + 600, 300); g.fillRect(-300, mapH, mapW + 600, 300); g.fillRect(-300, -10, 300, mapH + 20); g.fillRect(mapW, -10, 300, mapH + 20);
  g.save(); g.beginPath(); g.rect(-400, -400, mapW + 800, 392); g.rect(-400, mapH + 8, mapW + 800, 400); g.rect(-400, -8, 392, mapH + 16); g.rect(mapW + 8, -8, 392, mapH + 16); g.clip(); /* nobody in the crowd can be drawn on the stage */
  const glows = (x, y, i, r) => { if (hash(i, r + 40) < .5) { g.save(); g.translate(x + 24, y - 34); g.rotate(Math.sin(T * 3.4 + i * .5) * .42); g.globalAlpha = .95; pic(GLOW[hash(i, r + 9) * 6 | 0], 44, 8); g.restore() } };
  if (cam.y - H / Z / 2 < 30) for (let r = 0; r < 3; r++) for (let i = x0; i <= x1; i++) { const x = i * 50 + r % 2 * 25, y = -88 + r * 30; glows(x, y, i, r); fan(x, y, i, r, list) }
  if (cam.y + H / Z / 2 > mapH - 20) for (let r = 0; r < 3; r++) for (let i = x0; i <= x1; i++) fan(i * 50 + r % 2 * 25, mapH + 98 + r * 30, i, r + 5, list);
  for (const s of [-1, 1]) { const X = s < 0 ? 0 : mapW; if (Math.abs(X - cam.x) < W / Z / 2 + 160) for (let i = -1; i < mapH / 46 + 1; i++) { const y = i * 46 + 50; if (Math.abs(y - cam.y) < H / Z / 2 + 80) for (let r = 1; r >= 0; r--) fan(X + s * (62 + r * 48), y + r * 18, i, r + (s < 0 ? 11 : 17), list) } }
  g.restore(); g.globalAlpha = .4; g.fillStyle = '#0b1030'; g.fillRect(-300, -300, mapW + 600, 297); g.fillRect(-300, mapH + 3, mapW + 600, 300); g.fillRect(-300, -3, 297, mapH + 6); g.fillRect(mapW + 3, -3, 297, mapH + 6); g.globalAlpha = 1;
  nightWatch();
  /* the edge of the stage, with a strip of lights */
  g.strokeStyle = A.top; g.lineWidth = 7; g.strokeRect(-3, -3, mapW + 6, mapH + 6); g.fillStyle = '#fff6e4'; for (let i = 0; i < mapW; i += 52) for (const y of [-3, mapH + 3]) if (Math.abs(i - cam.x) < W / Z / 2 + 40) { g.globalAlpha = .4 + .6 * (Math.sin(T * 5 - i * .02) > 0); g.beginPath(); g.arc(i + 20, y, 3, 0, TAU); g.fill() } g.globalAlpha = 1;
  /* sweeping spotlights while a boss is on stage */
  if (boss && !calm) for (let i = 0; i < 4; i++) { const a = Math.sin(T * .7 + i * 1.7) * .5, x = mapW * (i + .5) / 4; g.globalAlpha = .07; g.fillStyle = ['#ff8fb8', '#8fd6ee', '#ffdc7e', '#cdbcf5'][i]; g.beginPath(); g.moveTo(x, -40); g.lineTo(x + Math.tan(a) * mapH - 110, mapH); g.lineTo(x + Math.tan(a) * mapH + 110, mapH); g.closePath(); g.fill() } g.globalAlpha = 1;
}

/* ---------- things standing on the stage ---------- */
bush = o => {
  shadow(o.x, o.y + o.r * .5, o.r * 1.1); const h = hash(o.x | 0, o.y | 0);
  if (o.k === 'lamp') { const c = GLOW[h * 6 | 0], q = g.createRadialGradient(o.x, o.y - 48, 4, o.x, o.y - 48, 92), l = { blueglow: '#7fdcff', greenglow: '#8dff9d', pinkglow: '#ff9de0', purpleglow: '#c79bff', redglow: '#ff8f85', yellowglow: '#fff39a' }[c]; q.addColorStop(0, l + '99'); q.addColorStop(1, l + '00'); g.fillStyle = q; g.fillRect(o.x - 92, o.y - 140, 184, 184); pic(c, 106, o.y + 14, { x: o.x }); return }
  const b = Math.sin(T * 2 + h * 9) * .02; at(o.x, o.y, () => { squash(1 + b, 1 - b, o.r * .6); if (h > .5) g.scale(-1, 1); pic('b' + (h * 997 % 19 | 0), o.r * 2.35, o.r * .72) })
};
eggArt = o => { if (o.mole) return moleArt(o); const h = hash(o.x | 0, o.y | 0); shadow(o.x, o.y + 13, 17); at(o.x, o.y + 14, () => { g.rotate(Math.sin(T * 3 + h * 20) * .07); pic('egg' + (h * 6 | 0), 40, 0) }); if ((o.card !== undefined && o.card) || (o.gold && dist(o, p) < 260)) { g.globalAlpha = .5 + Math.sin(T * 5) * .5; pic('p_star', 15, o.y - 20, { x: o.x + 13 }); g.globalAlpha = 1 } };
const moleArt = o => { const u = Math.min(1, o.age * 7, o.life * 7); g.save(); g.beginPath(); g.rect(o.x - 50, o.y - 90, 100, 104); g.clip(); if (o.mole === 2) { ell(o.x, o.y - 14, 36, 36, '#ff3b5c66'); pic('m_bad', 60, o.y + 14 + 60 * (1 - u), { x: o.x + Math.sin(T * 40) * 1.5 }) } else pic('c_tako', 58, o.y + 14 + 58 * (1 - u), { x: o.x, t: T }); g.restore() };
hive = o => { shadow(o.x, o.y + 14, 18); pic('egg1', 44, o.y + 16, { x: o.x + Math.sin(T * 9) }); for (let i = 0; i < 3; i++) { const a = T * 3 + i * 2.1; pic('bee', 20, o.y + Math.sin(a) * 14, { x: o.x + Math.cos(a) * 26 }) } };
toadstool = o => { shadow(o.x, o.y + 12, 26); const s = 1 + (o.b || 0) * .8; at(o.x, o.y, () => { squash(s, 2 - s, 16); pic('jelly', 56, 17) }) };
const sackArt = o => { const k = 'sack' + (hash(o.x | 0, o.y | 0) * 5 | 0); shadow(o.x, o.y + 16, 34); at(o.x, o.y, () => { if (o.open) g.globalAlpha = .6; else g.translate(0, -Math.abs(Math.sin(T * 3)) * 4); pic(k, 74, 22); g.globalAlpha = 1; if (!o.open) { g.globalAlpha = .5 + Math.sin(T * 4) * .5; pic('p_star', 18, -30, { x: 26 }); g.globalAlpha = 1 } else pic('p_pop', 26, 24, { x: 24 }) }) };
statue = () => { ell(0, 24, 40, 12, '#5c6674'); box('#7c8796', -34, 6, 68, 18, 4); pic('statue', 74, 10) };
fountain = t => { ell(0, 16, 52, 19, '#8c97a8'); ell(0, 12, 45, 14, '#5fb4cf'); pic('q_sprink', 60, 14); for (let i = 0; i < 8; i++) { const u = (t * .8 + i / 8) % 1, s = i % 2 ? 1 : -1; g.globalAlpha = 1 - u; pic('p_blue', 9, -18 - Math.sin(u * 3.1) * 24 + u * 40, { x: s * u * (20 + i * 3) }) } g.globalAlpha = 1 };
stall = () => { pic('table', 42, 34); pic('burger', 24, 0, { x: -30 }); pic('q_cosy', 24, 0, { x: 0 }); pic('q_onion', 24, 0, { x: 30 }) };
sprig = q => { const { x, y } = q, u = Math.min(1, q.on / SPRIG); g.globalAlpha = .16; ell(x, y + 6, 62, 50, '#c5e36b'); g.globalAlpha = .6; g.strokeStyle = '#c5e36b'; g.lineWidth = 2; g.setLineDash([9, 8]); g.beginPath(); g.ellipse(x, y + 6, 62, 50, 0, 0, TAU); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; if (u > 0) { g.lineCap = 'round'; g.strokeStyle = '#eaffb0'; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y + 6, 62, 50, 0, -Math.PI / 2, -Math.PI / 2 + TAU * u); g.stroke() } pic(u > .55 ? 'p_green' : 'sprout', 42 * (1 + u * .4), y + 18 + Math.sin(T * 3 + x) * 3, { x }) };
coin = (x, y, big) => pic('coin', big ? 21 : 15, y + (big ? 10 : 7), { x });
bee = (x, y, t, f) => at(x, y, () => { g.scale(f || 1, 1); pic('bee', 30, 14 + Math.sin(t * 9) * 3) });
leaf = (x, y, a) => at(x, y, () => { g.rotate(a); pic('leafy', 24, 11) });
crown = (x, y, c) => { const k = { '#8fd6ee': 2, '#d9b08a': 1, '#ff9db8': 4, '#ffc94d': 0, '#ffdc7e': 0 }[c] ?? 5; g.imageSmoothingEnabled = false; pic('hat' + k, 30, y + 8, { x }); g.imageSmoothingEnabled = true };

/* ---------- patches of floor that do something ---------- */
const patchThree = patchArt; patchArt = o => {
  const { x, y, r } = o, h = hash(x | 0, y | 0);
  if (o.k === 'honey' || o.k === 'jam') { g.globalAlpha = .75; ell(x, y, r, r * .72, o.k === 'honey' ? '#e39f2c' : '#8e1f48'); ell(x - 3, y - 4, r * .86, r * .58, o.k === 'honey' ? '#ffc94d' : '#d8447a'); g.globalAlpha = 1; pic('goo', r * .62, y + r * .22, { x }) }
  else if (o.k === 'ice') { g.globalAlpha = .6; ell(x, y, r * 1.2, r * .85, '#c9eef8'); g.globalAlpha = .9; pic('ice', r * .95, y + r * .42, { x }); g.globalAlpha = 1 }
  else if (o.k === 'vent') { if (o.warn || o.hot) patchThree(o); at(x, y, () => { g.scale(1, .68); g.rotate(T * (o.warn ? 5 : 1.2)); g.globalAlpha = .9; pic('portal', r * 1.3, r * .65) }) }
  else if (o.k === 'swirl') { at(x, y, () => { g.scale(1, .7); g.rotate(-T * 2.4); g.globalAlpha = .75; pic('portal', r * 2.7, r * 1.35) }) }
  else if (o.k === 'coffee') { g.globalAlpha = .85; ell(x, y, r, r * .7, '#2e1c17'); ell(x - 3, y - 3, r * .84, r * .55, '#5a3222'); g.globalAlpha = 1; at(x + Math.sin(T + h * 9) * r * .3, y, () => { g.rotate(Math.sin(T * 2 + h) * .15); pic('float', r * .8, r * .3) }) }
  else if (o.k === 'thorn') { g.globalAlpha = .5; ell(x, y, r * .95, r * .66, '#5c1530'); g.globalAlpha = 1; for (let i = 0; i < 7; i++) { const a = i * 2.4, q = r * .62 * Math.sqrt(i / 7); pic('shrimp', 25, y + Math.sin(a) * q * .7 + 10, { x: x + Math.cos(a) * q }) } }
  else if (o.k === 'stream' || o.k === 'belt') { patchThree(o); g.save(); g.translate(x, y); g.rotate(o.a); g.beginPath(); g.rect(-r * 1.65, -r * .55, r * 3.3, r * 1.1); g.clip(); for (let i = 0; i < 4; i++) { const u = ((T * .35 + i / 4) % 1) * 2 - 1; at(u * r * 1.7, 0, () => { g.rotate(-o.a + Math.sin(T * 6 + i) * .15); pic(o.k === 'belt' ? 's_knives' : 'well', r * .72, r * .34) }) } g.restore() }
  else patchThree(o)
};

/* ---------- gates are portals framed by penlights ---------- */
levelIcon = (l, night) => { if (night) return nightIcon(l); const k = LEVELS[l].boss || PORTRAIT[l] || 'duke'; g.save(); g.beginPath(); g.arc(0, 0, 14, 0, TAU); g.fillStyle = LEVELS[l].base; g.fill(); g.clip(); pic(k === 'migo' ? 'miko' : k, 31, 17); g.restore(); g.strokeStyle = LEVELS[l].top; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 14, 0, TAU); g.stroke() };
/* a level with a `road` is harder than the others next to it and gives you one more perk: its portal is on fire. A nightmare's portal is dark red with smoke around it. A place that's both has both */
const gateHard = q => q.lv !== undefined && !!LEVELS[q.lv].road;
function fireRing(R, k) {
  const t = calm ? 0 : T; for (const [c, m, w] of [['#c8431d', 1, .13], ['#ff8a2b', .72, .1], ['#ffdf6b', .4, .07]]) { g.fillStyle = c; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + t * .25, up = 13 + 11 * Math.abs(Math.sin(t * 3.1 + i * 2.4)) + 6 * Math.sin(t * 5.3 + i * 4.1), L = R + Math.max(6, up) * m * k, b = a + Math.sin(t * 2.2 + i) * .06; g.beginPath(); g.moveTo(Math.cos(a - w * 1.5) * (R - 6), Math.sin(a - w * 1.5) * (R - 6)); g.quadraticCurveTo(Math.cos(b - w) * (R + 5 * m), Math.sin(b - w) * (R + 5 * m), Math.cos(b) * L, Math.sin(b) * L); g.quadraticCurveTo(Math.cos(b + w) * (R + 5 * m), Math.sin(b + w) * (R + 5 * m), Math.cos(a + w * 1.5) * (R - 6), Math.sin(a + w * 1.5) * (R - 6)); g.fill() } }
  g.strokeStyle = '#ffb347'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, R - 3, 0, TAU); g.stroke(); for (let i = 0; i < 6; i++) { const u = (t * .55 + i / 6) % 1, x = Math.sin(i * 2.7 + t) * R * .9; g.globalAlpha = 1 - u; ell(x, -R * .4 - u * 62, 3.2 * (1 - u) + 1, 3.2 * (1 - u) + 1, i % 2 ? '#ffdf6b' : '#ff8a2b') } g.globalAlpha = 1
}
function smokeRing(front) { const t = calm ? 0 : T; for (let i = front ? 1 : 0; i < 12; i += 2) { const a = i / 12 * TAU + t * (front ? .35 : -.28), R = 56 + Math.sin(t * 1.4 + i * 2) * 7, x = Math.cos(a) * R, y = Math.sin(a) * R * .92, r = 27 + Math.sin(t * 1.9 + i) * 5, q = g.createRadialGradient(x, y, 2, x, y, r); q.addColorStop(0, front ? '#7d0f2ecc' : '#3a0718ee'); q.addColorStop(1, '#3a071800'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill() } }
function gateArt(q) {
  const near = q === nearGate, y = -20 + Math.sin(T * 3) * 3, hot = gateHard(q), nt = !!q.night; at(q.x, q.y, () => {
    const l = g.createRadialGradient(0, -20, 8, 0, -20, 130); l.addColorStop(0, nt ? '#ff3b5cbb' : near ? '#e7c7ffee' : '#c79bffaa'); l.addColorStop(1, nt ? '#ff3b5c00' : '#c79bff00'); g.fillStyle = l; g.fillRect(-130, -150, 260, 260);
    if (nt) at(0, -18, () => smokeRing(false)); if (hot) at(0, -18, () => fireRing(near ? 58 : 54, 1.15));
    if (!hot && !nt) for (let i = 0; i < 9; i++) { const a = -Math.PI * (.02 + i / 8 * .96); at(Math.cos(a) * 46, -18 + Math.sin(a) * 46, () => { g.rotate(a + Math.PI / 2 + Math.sin(T * 4 + i) * .1); pic(GLOW[i % 6], 52, 8) }) }
    at(0, -18, () => { g.rotate(T * .8); g.globalAlpha = near ? 1 : .85; pic('portal', near ? 100 : 90, near ? 50 : 45) }); g.globalAlpha = 1; if (nt) { const c = g.createRadialGradient(0, -18, 10, 0, -18, near ? 52 : 47); c.addColorStop(0, '#8a0f2fdd'); c.addColorStop(.75, '#a3123acc'); c.addColorStop(1, '#a3123a00'); g.fillStyle = c; g.beginPath(); g.arc(0, -18, 52, 0, TAU); g.fill(); at(0, -18, () => smokeRing(true)) }
    ell(0, y, 25, 25, '#12303aee'); g.translate(0, y); g.scale(1.45, 1.45); if (isSky(q.lv)) ICON.heaven(); else if (q.lv !== undefined) levelIcon(q.lv, q.night); else ICON[q.k]()
  })
}
Object.assign(ICON, { perk: () => pic('p_star', 27, 14), curio: () => pic('q_die', 28, 14), gear: () => pic('g_grape', 28, 14), coins: () => { pic('coin', 17, 6, { x: -7 }); pic('coin', 17, 8, { x: 7 }); pic('coin', 17, -2) }, tea: () => pic('g_tag', 28, 14), shop: () => pic('pip', 28, 14), rest: () => pic('g_tag', 28, 14), boss: () => pic('p_red', 26, 13), home: () => pic('house', 27, 14), loop: () => at(0, 0, () => { g.rotate(T); pic('portal2', 30, 15) }), heaven: () => pic('miko', 30, 15), vesper: () => pic('vesper', 26, 13), mirror: () => pic('gura', 27, 14), first: () => pic('first', 28, 14) });

/* ---------- particles ---------- */
const bucket = {}; function bitFor(c) { return bucket[c] ??= (() => { if (typeof c !== 'string' || c[0] !== '#' || c.length < 7) return ['p_white', 'p_pop']; const [r, q, b] = rgb(c), hi = Math.max(r, q, b), lo = Math.min(r, q, b), s = (hi - lo) / 255; if (s < .16) return hi > 200 ? ['p_white', 'p_pop', 'p_onion'] : ['p_purple']; let h = hi === r ? ((q - b) / (hi - lo) + 6) % 6 : hi === q ? (b - r) / (hi - lo) + 2 : (r - q) / (hi - lo) + 4; h *= 60; return h < 18 || h > 350 ? ['p_red', 'p_heart'] : h < 34 ? ['p_red', 'p_onion', 'p_pop'] : h < 66 ? ['p_star', 'p_gold'] : h < 165 ? ['p_green'] : h < 225 ? ['p_blue'] : h < 285 ? ['p_purple'] : ['p_heart', 'p_pink'] })() }
function bit(f) { const l = bitFor(f.c); f.n ??= l[Math.random() * l.length | 0]; f.q ??= Math.random() * 9; g.save(); g.translate(f.x, f.y); g.rotate(f.q + f.t * 7); const H = Math.max(9, f.r * 3.1); pic(f.n, H, H / 2); g.restore() }
function ringArt(f) { const a = g.globalAlpha, R = f.ring * (1 - f.t / f.m * .7), n = clamp(R / 11 | 0, 6, 16), k = bitFor(f.c)[0]; g.globalAlpha = a * .55; g.strokeStyle = f.c; g.lineWidth = boss ? 4 : 7; g.beginPath(); g.arc(f.x, f.y, R, 0, TAU); g.stroke(); g.globalAlpha = a; for (let i = 0; i < n; i++) { const q = i / n * TAU + f.x; at(f.x + Math.cos(q) * R, f.y + Math.sin(q) * R, () => { g.rotate(q + 1.57); pic(k, 17, 8) }) } g.globalAlpha = a }
/* your shots: everyone throws something of their own, and curios throw whatever matches their colour */
/* the boomerang: a big spinning grem with a swoosh and a few fading copies behind it */
function boomArt(s) {
  const a0 = g.globalAlpha, H = Math.max(50, s.r * 3), spin = T * 17, L = s.trail ??= []; if (!L.length || Math.hypot(L[0][0] - s.x, L[0][1] - s.y) > 15) { L.unshift([s.x, s.y, spin]); if (L.length > 4) L.pop() }
  for (let i = L.length - 1; i > 0; i--) at(L[i][0], L[i][1], () => { g.rotate(L[i][2]); g.globalAlpha = a0 * (.34 - i * .07); pic('boom', H * (1 - i * .07), H * (.5 - i * .035)) });
  g.save(); g.translate(s.x, s.y); g.rotate(spin); g.lineCap = 'round'; for (const [r, w, k] of [[.6, 5, .55], [.48, 3, .8]]) for (const q of [0, Math.PI]) { g.globalAlpha = a0 * k; g.strokeStyle = r > .5 ? '#ffdc7e' : '#fff'; g.lineWidth = w; g.beginPath(); g.arc(0, 0, H * r, q - 1.1, q); g.stroke() } g.globalAlpha = Math.min(1, a0 * 1.5); pic('boom', H, H / 2); g.restore(); g.globalAlpha = a0
}
function shotArt(s) { if (s.boom) return boomArt(s); if (s.look) return SHOT_LOOK[s.look](s);  const k = s.src === 'toss' || s.src === 'pop' ? (s.n ??= bitFor(s.dart)[0]) : 's_' + (tool().base || p.tool), H = Math.max(17, s.r * 2.7); g.save(); g.translate(s.x, s.y); g.rotate(k === 's_fork' ? Math.atan2(s.vy, s.vx) - .8 : k === 's_spoon' ? Math.atan2(s.vy, s.vx) + Math.PI : s.t * 11); pic(k, H, H / 2); g.restore() }
function waveArt() { stroke('#8fd6ee', 7, 'M-8 -26 Q18 0 -8 26'); for (const y of [-19, 0, 19]) at(5 - Math.abs(y) * .45, y, () => { g.rotate(1.57 + Math.sin(T * 14 + y) * .2); pic('shark', 25, 12) }) }

/* ---------- beaten foes go flying ---------- */
let flung = []; const kill0 = kill; kill = function (f, src) {
  const was = f.dead; kill0(f, src); if (was || !f.dead) return; const B = isBoss(f), a = Math.atan2(f.y - p.y, f.x - p.x); if (flung.length < 24) flung.push({ kind: f.kind, r: f.r, face: f.face, x: f.x, y: f.y, vx: Math.cos(a) * (B ? 60 : 260), vy: Math.sin(a) * 120 - (B ? 120 : 260), t: B ? 1.6 : .75, m: B ? 1.6 : .75, s: (Math.random() < .5 ? -1 : 1) * (B ? 5 : 14) });
  cheerFor(B ? 1.6 : f.elite ? .5 : .06); if (B) chat('bossdown', f); else if (f.elite) chat('elite'); else if (Math.random() < .05) chat('kill')
};
const drawCurios0 = drawCurios; drawCurios = function () {
  for (const q of flung) { const u = q.t / q.m; at(q.x, q.y, () => { g.rotate((1 - u) * q.s); const s = q.r / FOES[q.kind].r * (.55 + u * .45); g.scale(s * q.face, s); g.globalAlpha = Math.min(1, u * 1.6); SPRITE[q.kind]({ kind: q.kind, st: 'rest', ph: 0, t: 0, look: 0, r: q.r, x: 0, y: 0, z: 0 }) }) } g.globalAlpha = 1; drawCurios0()
};
const update0 = update; update = function (dt) { update0(dt); if (mode === 'play' || mode === 'hub') { for (const q of flung) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 620 * dt } flung = flung.filter(q => q.t > 0) } if (intro && (intro.t -= dt) <= 0) intro = null; chatTick(dt) };
const loadStage0 = loadStage; loadStage = function (i) { flung = []; loadStage0(i); chat('stage') };

/* ---------- a boss gets an entrance ---------- */
let intro = null; const summon0 = summonBoss; summonBoss = function (kind, delay = 1.6) { summon0(kind, delay); if (SET.posts && POSTS['b_' + baseKind(kind)]) as('b_' + baseKind(kind)).snd(150); intro = { kind, t: Math.max(1.5, delay), m: Math.max(1.5, delay) }; cheerFor(1.2); chat('boss', { kind }) };
function introArt() {
  if (!intro || mode !== 'play') return; const nt = FOES[intro.kind].night; const u = 1 - intro.t / intro.m, inn = Math.min(1, u * 5), out = Math.min(1, (1 - u) * 5), e = 1 - (1 - inn) ** 3, H1 = Math.min(230, H * .34), y = H * .5, k = isMiko(intro) ? 'miko' : baseKind(intro.kind), [n, t] = FOES[intro.kind].n.split(', '), a = Math.min(e, out); g.save(); g.globalAlpha = a;
  g.translate(0, y); g.transform(1, -.05, 0, 1, 0, 0); g.fillStyle = '#12182fe8'; g.fillRect(-20, -H1 / 2, W + 40, H1); g.fillStyle = A.top; g.fillRect(-20, -H1 / 2, W + 40, 6); g.fillRect(-20, H1 / 2 - 6, W + 40, 6); const s = H1 * .16; g.save(); g.beginPath(); g.rect(-20, -H1 / 2 + 6, W + 40, H1 - 12); g.clip();
  for (let r = 0; r < 4; r++) for (let i = -1; i < W / 90 + 2; i++) { g.globalAlpha = a * .13; pic(PICS[k] ? k : 'gura', 54, -H1 / 2 + 58 + r * 60, { x: i * 90 + (T * (r % 2 ? 60 : -60)) % 90 + r * 40, still: 0 }) } g.restore(); g.globalAlpha = a;
  if (nt) NITE = .7; if (PICS[k]) pic(k, H1 * 1.22, H1 * .52, { x: W * .76 + (1 - e) * W * .5, t: T }); else at(W * .76 + (1 - e) * W * .5, H1 * .2, () => { g.scale(H1 / 80, H1 / 80); SPRITE[intro.kind]({ kind: intro.kind, st: 'act', ph: T, r: 20 }) }); NITE = 0;
  g.textAlign = 'left'; g.lineJoin = 'round'; const X = W * .07 - (1 - e) * W * .4; g.font = `900 ${Math.min(64, W * .058)}px Grandstander,sans-serif`; g.lineWidth = 9; g.strokeStyle = '#12182f'; g.strokeText(n, X, 6); g.fillStyle = '#fff6e4'; g.fillText(n, X, 6); if (t) { g.font = `700 ${Math.min(28, W * .028)}px Grandstander,sans-serif`; g.fillStyle = '#ffdc7e'; g.fillText(t[0].toUpperCase() + t.slice(1), X, 14 + s) } g.restore()
}

/* ---------- live chat: it only watches, and nothing in it matters to the game ---------- */
const CHATTERS = 'takodachi_04 chumbud_jr bubba_fan deadbeat99 kfp_dishwasher sapling_uwu pebble_enjoyer kronie_late hoot_hoot otomo_main 35p_elite pekofan_ha3 watamate rock_sana ruffian_01 brat_smol jailbird7 novelite_x stargazer_sui shrimp_lover grem_actual chattino_ sorafriend nousagi_dev zomrade_o'.split(' '), HUES = ['#ffa2c0', '#8fd6ee', '#ffdc7e', '#a9e6cd', '#cdbcf5', '#ffb08a'];
const E = Object.fromEntries('happy1 happy2 happy3 pog laugh1 cheer1 cheer2 kia kusa1 cool star yes thumbs1 fauna hope oka fbk koro noel lamy wata nene polka botan towa kana ham rave shock1 cry1 cry2 cry3 cry4 cry5 cry6 ded1 ded2 ded3 cry7 ded4 thumbs2 thumbs3 thumbs4 thumbs5 bruh pogk listen shock2 ded5 huh1 huh2 cry8'.split(' ').map((n, i) => [n, 'chat' + i]));
const HAPPY = ['happy1', 'happy2', 'happy3', 'pog', 'laugh1', 'cheer1', 'cheer2', 'kia', 'kusa1', 'yes', 'fauna', 'oka', 'fbk', 'koro', 'noel', 'lamy', 'wata', 'nene', 'polka', 'botan', 'towa', 'rave', 'ham', 'thumbs1', 'thumbs2', 'thumbs3', 'thumbs4', 'thumbs5', 'kana', 'listen'], SAD = ['cry1', 'cry2', 'cry3', 'cry4', 'cry5', 'cry6', 'cry7', 'cry8', 'shock1', 'shock2', 'ded1', 'ded2', 'ded3', 'ded4', 'ded5'], WOW = ['pog', 'pogk', 'star', 'shock1', 'cool', 'cheer1', 'cheer2'];
const LINES = {
  idle: [HAPPY, ['I just got here, what did I miss?', 'This song is really good.', 'I’m watching this at work.', 'How long has she been live?', 'I could do this blindfolded.', 'My cat is watching too.', 'Is this the hard mode?', 'I made dinner for this.', 'Hello from Ohio!', 'Can we get a wave?']],
  stage: [HAPPY, ['A new room! Good luck!', 'This one always gets me.', 'I like the lights in here.', 'Let’s go!']], kill: [HAPPY, ['Nice one!', 'That one had a family.', 'Kusa.']], elite: [WOW, ['The one with the hat went down!', 'I wanted that hat.']],
  boss: [WOW, ['Oh no, it’s {b}!', '{b} looks really mad today.', 'I’m a fan of {b}, so I don’t know who to cheer for.', 'Everybody get your penlights out!']], bossdown: [WOW, ['We beat {b}!', 'I can’t believe that worked!', 'Somebody clip that!', 'I was never worried.']],
  hurt: [SAD, ['Ow!', 'That looked like it hurt.', 'Dodge it next time!', 'I felt that one.']], low: [SAD, ['Drink some boba!', 'I can’t watch this.', 'You’re almost out of health!']], dead: [SAD, ['Good run!', 'We’ll get them next time.', 'I’ll be here for the next one.']], item: [WOW, ['Is that a good one?', 'I’ve never seen that before.', 'That’s the one I would have picked.']], special: [WOW, ['Do that again!', 'So pretty!']]
};
let chatQ = [], chatIdle = 3, chatGap = 0, chatSeen = '', lowT = 0;
function chat(kind, f) { if (!SET.chat) return; if (kind === 'dead') { chatQ = []; chatGap = 0 } if (chatQ.length > 5) return; const n = { bossdown: 5, boss: 4, dead: 5, stage: 2, low: 2, item: 2 }[kind] || 1; for (let i = 0; i < n; i++) chatQ.push([kind, f?.kind && FOES[f.kind].n.split(',')[0]]) }
function chatSay([kind, b]) {
  const [em, list] = LINES[kind], words = Math.random() < .62, name = someone(), parts = []; if (words) { let s = deal('c ' + kind, list); if (s === chatSeen && list.length > 1) s = deal('c ' + kind, list); chatSeen = s; parts.push(...chatParts(s.replaceAll('{b}', b || 'the boss'))); if (Math.random() < .45) parts.push({ e: pickEmote(em) }) } else parts.push(...emoteRow(em).map(e => ({ e })));
  addChat({ name, c: HUES[name.length % 6], parts }); return parts.filter(q => typeof q === 'string').join('')
}
function chatTick(dt) {
  const el = $('chat'); el.style.visibility = intro ? 'hidden' : ''; if (!SET.chat || mode === 'hub' || mode === 'title') { if (el.firstChild) el.replaceChildren(); chatQ = []; return } if (mode === 'dying') { if ((chatGap -= dt) <= 0 && chatQ.length) { chatGap = .2; chatSay(chatQ.shift()) } return } if (mode !== 'play') return; if ((chatIdle -= dt) <= 0) { chatIdle = 2.5 + Math.random() * 4; chat('idle') } lowT -= dt; if (p.hp < S.hp * .25 && p.hp > 0 && lowT <= 0) { lowT = 9; chat('low') } if ((chatGap -= dt) <= 0 && chatQ.length) { chatGap = .28 + Math.random() * .3; chatSay(chatQ.shift()) }
}
const ouch0 = ouch; ouch = function (...a) { const h = p.hp; ouch0(...a); if (mode === 'dying') chat('dead'); else if (p.hp < h && Math.random() < .35) chat('hurt') };
const startRun0 = startRun; startRun = function (kind) { chatQ = []; chatIdle = 3; $('chat').replaceChildren(); startRun0(kind) };
const burst0 = burst; burst = function (free, scale) { const s = p.steam; burst0(free, scale); if (!free && p.steam < s) { cheerFor(.25); if (Math.random() < .14) chat('special') } };
const gain0 = gainCurio; gainCurio = function (id) { const r = gain0(id); chat('item'); return r };
const done0 = finishStage; finishStage = function () { done0(); cheerFor(1) };

/* ---------- title screen: a full house ---------- */
function titleArt() {
  const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#0c1030'); q.addColorStop(.6, '#33205c'); q.addColorStop(1, '#7a3b78'); g.fillStyle = q; g.fillRect(0, 0, W, H); const wide = W > 720, cx = wide ? W * .71 : W * .5, u = Math.min(W / 1200, H / 720) * (wide ? 1 : 1.25), sw = 560 * u, sh = 300 * u, sy = wide ? H * .1 : H * .05;
  /* the big screen, showing a mosaic and the dancers */
  box('#0b0d22', cx - sw / 2 - 12, sy - 12, sw + 24, sh + 24, 16); g.save(); g.beginPath(); g.rect(cx - sw / 2, sy, sw, sh); g.clip(); if (TILE_IMG.naturalWidth) for (let r = 0; r * 30 * u < sh; r++) for (let k = 0; k * 30 * u < sw; k++) { const n = hash(k, r + (T * .5 + hash(k, r) * 9 | 0)) * 240 | 0; g.drawImage(TILE_IMG, n % 20 * 30, (n / 20 | 0) * 30, 30, 30, cx - sw / 2 + k * 30 * u, sy + r * 30 * u, 30 * u + 1, 30 * u + 1) } g.globalAlpha = .55; g.fillStyle = '#2b1a5c'; g.fillRect(cx - sw / 2, sy, sw, sh); g.globalAlpha = 1; for (let i = 0; i < 5; i++) pic('d' + i, 118 * u, sy + sh - 34 * u - Math.abs(Math.sin(T * 4 + i)) * 10 * u, { x: cx + (i - 2) * 106 * u, t: T }); g.restore();
  for (let i = 0; i < 5; i++) { const a = Math.sin(T * .6 + i * 1.3) * .4; g.globalAlpha = .1; g.fillStyle = HUES[i]; const x = W * (.15 + i * .2); g.beginPath(); g.moveTo(x, -20); g.lineTo(x + Math.tan(a) * H - 90, H); g.lineTo(x + Math.tan(a) * H + 90, H); g.fill() } g.globalAlpha = 1;
  /* the stage and Myth */
  const gy = wide ? H * .8 : H * .56; ell(cx, gy + 26 * u, 400 * u, 74 * u, '#1b1440'); ell(cx, gy + 14 * u, 390 * u, 68 * u, '#5b3f94'); ell(cx, gy + 10 * u, 340 * u, 52 * u, '#7a5cc2'); titleCast(cx, gy, u);
  if (wide) { const l = g.createLinearGradient(0, 0, W * .5, 0); l.addColorStop(0, '#0c1030d8'); l.addColorStop(1, '#0c103000'); g.fillStyle = l; g.fillRect(0, 0, W * .5, H) }
  /* the front rows */
  const kinds = [...new Set(CROWDS.flat())], fh = Math.min(64, H * .09), gap = fh * .86; for (let r = 0; r < 2; r++) for (let i = -1; i < W / gap + 1; i++) { const x = i * gap + r * gap / 2, y = H + fh * .34 + (r - 1) * fh * .3; if (hash(i, r + 4) < .55) at(x + gap * .4, y - fh * .7, () => { g.rotate(Math.sin(T * 3 + i * .6) * .4); pic(GLOW[hash(i, r) * 6 | 0], fh * .85, 6) }); pic(kinds[hash(i, r + 2) * kinds.length | 0], fh, y - Math.abs(Math.sin(T * 3.4 + i)) * 8, { x, t: T + i }) }
}
function titleCast(cx, y, u) {
  const me = META.tool, rest = castWith(me), one = (id, x, dy, k, i) => { const up = Math.abs(Math.sin(T * 3 + i * .8)) * 5; g.save(); g.translate(cx + x * u, y + dy * u); g.scale(k * u, k * u); shadow(0, 18, 27); g.translate(0, -up); HERO_ART[id](T, false, false, META.cup); g.translate(...HAND[id]); g.rotate(-1.2 + Math.sin(T * 2 + i) * .05); g.scale(.85, .85); TOOL_ART[id]('#e4eef2'); g.restore() };
  rest.forEach((id, i) => one(id, [-215, -95, 95, 215][i], [-34, -52, -52, -34][i], 1.8, i + 1)); one(me, 0, -4, 2.3, 0);
}

/* ---------- the plaza ---------- */
const polaroid = (k, x, y, r, s = 1) => at(x, y, () => { g.rotate(r); g.scale(s, s); box('#fff', -13, -14, 26, 31, 2); box('#cfe3f5', -11, -12, 22, 21, 1); pic(k, 20, 9) });
Object.assign(PLACE, {
  house: t => { shadow(0, 88, 200); box('#2a2050', -190, 50, 380, 46, 10); box('#7a5cc2', -190, 44, 380, 14, 7); box('#141033', -176, -150, 352, 196, 14); box('#2b1a5c', -166, -140, 332, 176, 8); g.save(); g.beginPath(); g.rect(-166, -140, 332, 176); g.clip(); if (TILE_IMG.naturalWidth) for (let r = 0; r < 6; r++) for (let k = 0; k < 11; k++) { const n = hash(k, r + (t * .4 + hash(k, r) * 9 | 0)) * 240 | 0; g.drawImage(TILE_IMG, n % 20 * 30, (n / 20 | 0) * 30, 30, 30, -166 + k * 31, -140 + r * 31, 31, 31) } g.globalAlpha = .5; box('#2b1a5c', -166, -140, 332, 176, 0); g.globalAlpha = 1; g.restore(); for (let i = 0; i < 8; i++) pic('d' + i, 62, 46 - Math.abs(Math.sin(t * 4 + i)) * 6, { x: -147 + i * 42, t }); for (let i = 0; i < 12; i++) { g.globalAlpha = .5 + .5 * (Math.sin(t * 5 + i) > 0); ell(-176 + i * 32, 51, 4, 4, '#fff6e4') } g.globalAlpha = 1 },
  pantry: t => { pic('table', 62, 34); box('#c9724f', -56, -22, 112, 8, 3); pic('q_dough', 40, -14, { x: -34 }); pic('burger', 30, -14, { x: 4 }); pic('q_cosy', 30, -14, { x: 36 }) },
  wheel: t => { ell(0, 24, 36, 10, '#2a2050'); for (let i = 0; i < 6; i++) at((i - 2.5) * 11, 20, () => { g.rotate((i - 2.5) * .16 + Math.sin(t * 2 + i) * .03); pic(GLOW[i], 74, 0) }) },
  books: t => { box('#6b4a3a', -46, -48, 92, 80, 5); box('#4a3328', -41, -43, 82, 33, 2); box('#4a3328', -41, -7, 82, 33, 2); for (let i = 0; i < 4; i++) { pic('card' + (i * 5 + 2), 28, -11, { x: -30 + i * 20 }); pic('card' + (i * 4 + 23), 28, 25, { x: -30 + i * 20 }) } },
  board: t => { line('#6b4a3a', 7, -28, 32, -28, -30); line('#6b4a3a', 7, 28, 32, 28, -30); box('#c9945a', -46, -52, 92, 62, 5); polaroid('lemon', -27, -26, -.1); polaroid('bean', 1, -24, .06); polaroid('mochi', 28, -26, -.05) },
  forge: t => { pic('table', 62, 32); pic('g_grape', 40, -12, { x: -22 }); pic('g_carve', 34, -12, { x: 22 }) },
  beds: t => { box('#6b4a3a', -50, 2, 100, 26, 7); for (let i = 0; i < 5; i++) pic(i % 2 ? 'sprout' : 'p_green', 25, 12 - Math.abs(Math.sin(t * 2.4 + i)) * 5, { x: -38 + i * 19 }) },
  post: t => { line('#6b4a3a', 8, 0, 32, 0, 0); box('#e2483f', -20, -4, 40, 12, 4); pic('mail', 46, 0) },
  trap: t => { ell(0, 6, 46, 20, '#4a5160'); ell(0, 4, 38, 15, '#0f1320'); if (META.flags.cellar) { g.save(); g.beginPath(); g.rect(-50, -90, 100, 96); g.clip(); pic('arrive', 46, 14 + Math.max(0, Math.sin(t * 1.2)) * 24); g.restore() } else { ell(0, 0, 38, 15, '#7d8794'); for (const x of [-18, 0, 18]) ell(x, 0, 4, 3, '#4a5160') } },
  gate: t => { for (let i = 0; i < 13; i++) { const a = -Math.PI * (i / 12); at(Math.cos(a) * 66, -28 + Math.sin(a) * 70, () => { g.rotate(a + Math.PI / 2 + Math.sin(t * 4 + i) * .1); pic(GLOW[i % 6], 66, 10) }) } at(0, -28, () => { g.rotate(t * .7); pic('portal', 134, 67) }) },
  lamps: t => { stroke('#fff6e4', 2, 'M-150 -30 Q-75 20 0 -30 Q75 20 150 -30'); for (const x of [-150, 0, 150]) line('#6b4a3a', 6, x, 24, x, -34); [[-112, -12], [-75, -4], [-38, -12], [38, -12], [75, -4], [112, -12]].forEach(([x, y], i) => at(x, y, () => { g.rotate(Math.PI + Math.sin(t * 2 + i) * .15); pic(GLOW[i], 40, 0) })) },
  tulips: t => { ell(0, 10, 70, 22, '#5a3b2e'); for (let i = 0; i < 5; i++) pic('sun', 42, 14 + (i % 2) * 6 + Math.sin(t * 2 + i) * 2, { x: -50 + i * 25 }) },
  pond: t => { ell(0, 0, 88, 40, '#d9c6a8'); ell(0, 0, 78, 33, '#5fb4cf'); ell(-14, -7, 40, 12, '#8fd6ee'); pic('well', 44, 14 + Math.sin(t * 2) * 2, { x: -30 }); pic('shark', 34, 12 + Math.sin(t * 3) * 3, { x: 26 }) },
  bench: t => { g.save(); g.transform(1, 0, -.4, .6, 0, 0); box('#fff6e4', -55, -40, 110, 80, 4); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) box('#ff8fb8', -55 + i * 27.5, -40 + j * 26.6, 27.5, 26.6, 0); g.restore(); pic('card3', 60, 16, { x: -16 }); pic('burger', 28, 14, { x: 26 }) },
  arch: t => { for (let i = 0; i < 11; i++) { const a = -Math.PI * i / 10; at(Math.cos(a) * 46, -24 + Math.sin(a) * 46, () => { g.rotate(a + Math.PI / 2); pic(i % 2 ? 'p_heart' : 'pinkglow', i % 2 ? 26 : 44, 10) }) } },
  topiary: t => pic('q_seedl', 92, 38), swing: t => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; pic('mush', 38, Math.sin(a) * 26 + 14, { x: Math.cos(a) * 60 }) } }
});
