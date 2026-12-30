/* Penlight Knights: the map of each level, the different kinds of rooms, and the nightmare versions of levels. */

/* ---------- nightmare levels: the same place after something has gone wrong ---------- */
const mixc = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const NIGHT = {}, NO_NIGHT = [4, 7, 8, 12, 13], canNight = l => !NO_NIGHT.includes(l), plainName = n => n.replace(/^The /, '');
function levelAt(l, night) {
  const o = LEVELS[l]; if (!night || !canNight(l)) return o;
  return NIGHT[l] ??= { ...o, name: 'Nightmare ' + plainName(o.name), nite: 1, of: l, base: mixc(o.base, '#1c0716', .66), alt: mixc(o.alt, '#2a0a1e', .62), bush: mixc(o.bush, '#0b0208', .74), top: mixc(o.top, '#c4123a', .66), bloom: ['#ff3b5c', '#7a1030', '#2a0a18'], root: o.root * .8, dark: Math.max(o.dark || 0, .24), boss: 'x' + o.boss };
}
const levOf = a => a.of ?? LEVELS.indexOf(a), isSky = l => l === HEAVEN || l === ARK, baseKind = k => FOES[k]?.of || k;

/* ---------- kinds of rooms ---------- */
const ROOM = {
  clear: { n: 'Foes', big: 1, w: 2.6 }, taps: { n: 'Buffering streams', big: 1, w: 1.7 }, hunt: { n: 'Crowned foes', big: 1, w: 1.8 }, survive: { n: 'Hold out', mid: 1, w: 1.5 }, gather: { n: 'Lost saplings', mid: 1, w: 1.6 },
  spot: { n: 'Spotlight', w: 1.5, pay: 10 }, ticks: { n: 'Alarm clocks', mid: 1, w: 1.5, pay: 10 }, whack: { n: 'Whack-a-tako', w: 1.3, pay: 13 }, duel: { n: 'Guest star', w: 1.4, pay: 6 }, dodge: { n: 'Rehearsal', w: 1.3, pay: 14 }, eggs: { n: 'Egg hunt', big: 1, w: 1.5, pay: 7 },
  guard: { n: 'Merch stand', w: 1.4, pay: 8 }, rain: { n: 'Coin rain', w: 1.1, pay: 10 }, dance: { n: 'Dance practice', w: 1.4, pay: 14, size: [900, 720], fit: 1 }, fives: { n: 'High fives', mid: 1, w: 1.4, pay: 10 },
  shop: { n: 'Shop', calm: 1 }, rest: { n: 'Break room', calm: 1 }, boss: { n: 'Boss' }
};
Object.assign(GOALS, { spot: 'Stay inside the spotlight until the bar is full', ticks: 'Stand next to each alarm clock to switch it off before it rings', whack: 'Hit the takos when they pop up, but leave the angry ones alone', duel: 'Beat the guest star', dodge: 'Dodge everything until the rehearsal is over', eggs: 'Break the eggs to find the five golden ones', guard: 'Stop the thieves before they reach the merch stand', rain: 'Catch as many coins as you can and stay out of the red circles', dance: 'Be on the green tile when the beat lands. The yellow tile is the one after it', fives: 'Walk up to every fan to give them a high five', shop: 'Have a look around, and leave whenever you’re ready', rest: 'You can do one thing here before you move on' });
const REWARD = { perk: ['Perk', 'Perk next'], gear: ['Gear', 'Gear next'], curio: ['Curio', 'Curio next'], pearls: ['Coins', 'Coins next'], shop: ['Shop', 'Shop next'], rest: ['Break room', 'Break room next'], boss: ['Boss', 'Boss next'] };
const FIGHTS = Object.keys(ROOM).filter(k => ROOM[k].w);
const weighted = (list, w) => { let r = Math.random() * list.reduce((a, k) => a + w(k), 0); for (const k of list) if ((r -= w(k)) <= 0) return k; return list[list.length - 1] };
const shuffle = l => { for (let i = l.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[l[i], l[j]] = [l[j], l[i]] } return l };

/* ---------- the map ----------
   Room 1 and the boss are single rooms in the middle. Between them there are five lanes, from 0 at the top to 4 at the bottom.
   From any room you can go straight ahead, one lane up or one lane down, so the first step only reaches the middle three. */
const LANES = 5, MID = 2, ALL_LANES = [0, 1, 2, 3, 4], nextLanes = (lane, any) => ALL_LANES.filter(l => Math.abs(l - lane) <= (any ? 2 : 1));
const goesTo = (M, c, l, any) => c >= STG - 2 ? [MID] : nextLanes(l, any).filter(j => M.cols[c + 1][j]);
function makeMap(lv = p.route[p.idx / STG | 0]) {
  const spots = []; for (let c = 1; c < STG - 1; c++) for (const l of c === 1 ? nextLanes(MID) : ALL_LANES) spots.push([c, l]); let best = null, score = -1e9; const at = (d, c, l) => { const i = spots.findIndex(q => q[0] === c && q[1] === l); return i < 0 ? null : d[i] };
  const deck0 = ['perk', 'perk', 'perk', Math.random() < .5 ? 'perk' : 'gear', 'shop', 'shop', 'shop', 'rest', 'rest', 'rest', Math.random() < .68 ? 'curio' : 'pearls', 'gear', 'gear', 'gear', 'gear', 'gear']; while (deck0.length < spots.length) deck0.push('pearls');
  for (let k = 0; k < 60; k++) {
    const d = shuffle([...deck0]); let s = 0; for (let c = 1; c < STG - 1; c++) { const q = ALL_LANES.map(l => at(d, c, l)).filter(Boolean); s -= Math.max(0, q.filter(o => o === 'perk').length - 1) * 3 + Math.max(0, q.filter(o => ROOM[o]?.calm).length - 2) * 6 + (c === 1 && q.includes('rest') ? 5 : 0) }
    spots.forEach(([c, l], i) => { if (c < 2) return; for (const j of nextLanes(l)) { const o = at(d, c - 1, j); if (ROOM[d[i]]?.calm && ROOM[o]?.calm) s -= 4; if (d[i] === 'perk' && o === 'perk') s -= 1 } }); if (s > score) { score = s; best = d }
  }
  const cols = Array.from({ length: STG }, () => ALL_LANES.map(() => null)), used = {}; cols[0][MID] = { t: weighted(['clear', 'taps', 'gather', 'eggs', 'fives'], k => ({ clear: 3, taps: 1.3 })[k] || 1), k: p.reward, tw: null }; cols[STG - 1][MID] = { t: 'boss', k: 'boss', tw: null };
  spots.forEach(([c, l], i) => {
    const k = best[i]; if (ROOM[k]?.calm) { cols[c][l] = { t: k, k, tw: null }; return } const near = new Set([...cols[c].map(q => q?.t), ...nextLanes(l).map(j => cols[c - 1][j]?.t)]), t = weighted(FIGHTS, o => ROOM[o].w * (near.has(o) ? .01 : 1) / (1 + (used[o] || 0) * 2.5) * (o === 'rain' && k !== 'pearls' ? .5 : 1)); used[t] = (used[t] || 0) + 1;
    cols[c][l] = { t, k, tw: ['clear', 'taps', 'hunt', 'survive', 'gather', 'eggs', 'ticks', 'fives', 'guard', 'duel'].includes(t) && (kp('ticket') || Math.random() < .3) ? pick(Object.keys(TWISTS)) : null }
  });
  /* this level's own rooms: at most one in each column, so there is always a way around them */
  const own = THEMED[lv] || []; if (own.length) shuffle([1, 2, 3, 4, 5]).slice(0, own.length > 1 ? 3 : 2).forEach((c, i) => { const l = pick(ALL_LANES.filter(l => cols[c][l] && !ROOM[cols[c][l].t].calm)); if (l !== undefined) cols[c][l] = { t: own[i % own.length], k: cols[c][l].k, tw: null } });
  return { cols, lane: MID };
}
const farSight = () => p.star && p.tool === 'spoon';
/* draws the rooms you can see: this one and the next two, or the whole level for whoever has the tip */
const ROOM_ICON = { shop: () => pic('pip', 27, 14), rest: () => pic('g_tag', 26, 13) };
function mapArt(w, h, full, fade = 1) {
  const M = p.map, st = p.idx % STG, all = full || farSight(), c0 = farSight() || full ? 0 : st, c1 = farSight() ? STG - 1 : Math.min(STG - 1, st + 2), n = c1 - c0 + 1, cw = w / Math.max(3, n), rh = h / LANES, X = c => (c - c0 + .5) * cw, Y = l => (l + .5) * rh, any = farSight(), open = stage.done ? goesTo(M, st, M.lane, any) : [], reach = {}; { let now = [M.lane]; for (let c = st; c < c1; c++) { now = [...new Set(now.flatMap(l => goesTo(M, c, l, any)))]; for (const l of now) reach[(c + 1) + ',' + l] = 1 } }
  g.globalAlpha = fade; g.lineCap = 'round'; for (let c = c0; c < c1; c++) for (const l of ALL_LANES) if (M.cols[c][l]) for (const j of goesTo(M, c, l, any && c >= st)) { const on = c === st && l === M.lane, past = c < st || (c === st ? !on : !reach[c + ',' + l]); if (any && !on && c >= st) continue; line(on ? '#ffdc7e' : past ? '#ffffff22' : '#ffffff55', on ? 4 : 2.5, X(c) + cw * .3, Y(l), X(c + 1) - cw * .3, Y(j)) }
  for (let c = c0; c <= c1; c++) for (const l of ALL_LANES) {
    const q = M.cols[c][l]; if (!q) continue; const here = c === st && l === M.lane, can = c === st + 1 && open.includes(l), hot = nearGate && nearGate.lane === l && c === st + 1, bw = Math.min(cw * .88, 158), bh = Math.min(rh * .86, 58), x = X(c), y = Y(l), dim = !here && !reach[c + ',' + l]; g.globalAlpha = (dim ? .32 : 1) * fade;
    box(here ? '#ffdc7e' : hot ? '#fff6e4' : can ? '#8fd6ee' : '#4c6c78', x - bw / 2 - 2.5, y - bh / 2 - 2.5, bw + 5, bh + 5, 13); box(here ? '#3d3560' : '#12303a', x - bw / 2, y - bh / 2, bw, bh, 11);
    g.save(); g.translate(x - bw / 2 + bh * .42, y); g.scale(bh / 52, bh / 52); (ROOM_ICON[q.k] || ICON[q.k] || ICON.pearls)(); g.restore(); g.textAlign = 'left'; const tx0 = x - bw / 2 + bh * .8, fs = Math.min(15, bw * .1), wide = bw - bh * .8 - 5;
    g.fillStyle = '#fff6e4'; g.font = `900 ${fs}px Grandstander,sans-serif`; g.fillText(here ? 'You’re here' : REWARD[q.k]?.[0] || 'Coins', tx0, y - (ROOM[q.t].calm || q.t === 'boss' ? -fs * .35 : fs * .28), wide); if (!ROOM[q.t].calm && q.t !== 'boss') { g.fillStyle = ROOM[q.t].lv !== undefined ? '#ffdc7e' : '#cfe5e0'; g.font = `700 ${fs * .84}px Grandstander,sans-serif`; g.fillText(ROOM[q.t].n, tx0, y + fs * .82, wide); if (q.tw) { ell(x + bw / 2 - 5, y - bh / 2 + 5, 6, 6, '#ff8263'); ell(x + bw / 2 - 5, y - bh / 2 + 5, 2.6, 2.6, '#fff6e4') } }
    g.globalAlpha = 1
  }
}
/* shown at the top of the screen between rooms */
let mapUp = false, mapFade = 1;
function mapHud() {
  const on = mode === 'play' && p.mode === 'main' && stage.done && gates.length > 0 && !!p.map && !p.side && stage.st < STG - 1; if (on !== mapUp) { mapUp = on; $('hud').classList.toggle('mapped', on) } if (!on) return;
  const n = farSight() ? STG : 3, tight = W < 760, w = tight ? W * .94 : Math.min(W - 510, n > 3 ? 940 : 560), h = tight ? Math.min(H * .24, 190) : Math.min(H * .34, 268), x = tight ? W * .03 : Math.max(306, W / 2 - w / 2), y = tight ? 160 : 20;
  const X = (p.x - cam.x) * Z + W / 2, Y = (p.y - cam.y) * Z + H / 2, under = X > x - 40 && X < x + w + 40 && Y < y + h + 50 && Y > y - 20; mapFade += ((under ? .3 : 1) - mapFade) * .12; /* on small screens there isn't always room for both, so the map waits until you've read the description */ if (!$('peek').hidden) { const q = $('peek').getBoundingClientRect(); if (q.left < x + w + 10 && q.right > x - 10 && q.top < y + h + 8 && q.bottom > y - 8) return } g.save(); g.globalAlpha = .84 * mapFade; box('#0b1c26', x - 10, y - 8, w + 20, h + 16, 16); g.translate(x, y); mapArt(w, h, 0, mapFade); g.restore();
}

/* ---------- building a stage ---------- */
const type0 = st => st === 0 || st === STG - 1;
function loadStage(idx) {
  p.idx = idx; const slot = idx / STG | 0, lv = p.route[slot] ?? 4, st = idx % STG, D = SIDE[p.side], nite = !D && !!p.nite?.[slot]; A = D ? LEVELS[D.lv] : levelAt(lv, nite); if (st === 0 && !D && p.mapAt !== idx + loopN() * 1000) { p.mapAt = idx + loopN() * 1000; p.map = makeMap(lv) } if (p.map?.cols[1]?.length !== LANES) p.map = makeMap(lv); if (type0(st)) p.map.lane = MID;
  const cell = p.map.cols[st][p.map.lane] || p.map.cols[st].find(Boolean), type = D ? 'boss' : cell.t, deepness = slot, Q = ROOM[type]; if (!D && st > 0 && st < STG - 1) { p.twist = cell.tw; p.reward = cell.k }
  [mapW, mapH] = type === 'boss' ? [1300, 950] : Q.size ? Q.size : Q.big ? [1550 + Math.min(5, deepness) * 36, 1060 + Math.min(5, deepness) * 18] : Q.mid ? [1300, 960] : Q.calm ? [1000, 780] : [1180, 900]; if (type !== 'boss' && !Q.size && !Q.calm && SETS[lv]?.size) { mapW = Math.round(mapW * SETS[lv].size[0]); mapH = Math.round(mapH * SETS[lv].size[1]) } wipe(); boss = null; if (type === 'boss') p.twist = null;
  stage = { t0: p.time, type, lv: deepness, level: lv, st, done: false, t: type === 'survive' ? 42 : 0, spawn: 2, side: p.side, nite, R: {} };
  const y0 = type === 'boss' ? .5 : [.2, .35, .5, .65, .8][p.map.lane]; recalc(); Object.assign(p, transient(), { x: 130, y: mapH * y0 }); paintGround(); const K0 = A.kinds, spots = [];
  if (type === 'clear') for (let k = 0, m = 4 + (deepness > 4); k < m; k++) spots.push({ x: mapW * (.32 + k * (m > 4 ? .145 : .18)), y: mapH * (.5 + (k % 2 ? 1 : -1) * rnd(.12, .28)), n: 4 + (k + deepness > 3 ? 1 : 0) + LATE() + Math.min(3, loopN()) });
  if (type === 'taps' || type === 'hunt' || type === 'eggs') for (let k = 0; k < 3; k++) spots.push({ x: mapW * (.36 + k * .24), y: mapH * (.5 + (k % 2 ? 1 : -1) * rnd(.14, .27)), n: (type === 'hunt' ? 4 : 3) + LATE(), key: type });
  if (p.twist === 'crowd') for (const c of spots) c.n += 2; if (nite) for (const c of spots) c.n += 1; const plus = groupN(); for (const c of spots) c.n += plus;
  hedge(Q.bare ? 0 : type === 'boss' ? 7 : Q.big ? 20 : Q.mid ? 10 : Q.calm ? 5 : ['dance', 'whack', 'guard'].includes(type) ? 0 : 5, (x, y) => (x < mapW - 260 || type === 'boss') && !spots.some(c => Math.hypot(c.x - x, c.y - y) < 125) && !(['boss', 'dodge', 'duel', 'shop', 'rest'].includes(type) && Math.abs(x - mapW / 2) < mapW * .33 && Math.abs(y - mapH / 2) < mapH * .3));
  spots.forEach((c, k) => { if (c.key === 'taps') { const f = foe('tap', c.x, c.y, k); f.t = 3 + k; foes.push(f) } for (let j = 0; j < c.n; j++) { const a = j / c.n * TAU, big = (c.key === 'hunt' && j === 0) || (type === 'clear' && (k === 3 || (k === 1 && LATE() > 1) || (k === 2 && nite) || k < loopN()) && j === 0); const f = foe(pick(big ? K0.filter(BIG) : K0), c.x + Math.cos(a) * 72, c.y + Math.sin(a) * 56, k, big); /* the extra ones at bigger shows are worth as much as any other reinforcement */ if (j >= c.n - plus && !big) f.called = true; foes.push(f) } });
  const card = [0, 1, 2].map(k => lv * 3 + k).filter(k => !META.cards[k])[0], want = card !== undefined && Math.random() < .32;
  if (type !== 'boss' && !Q.calm) {
    if (Q.big || Q.mid) { if (Math.random() < .46) chest = { ...openSpot(40, 420), open: false }; if (idx > 0 && Math.random() < .46) poi = { k: pick(['fountain', 'statue']), ...openSpot(60, 300) } }
    if (!Q.bare && !['dance', 'whack', 'rain', 'dodge'].includes(type)) for (let i = 0; i < (type === 'eggs' ? 24 : Q.big || Q.mid ? 9 : 5); i++) pots.push({ ...openSpot(24, 130) }); const far = [...pots].sort((a, b) => Math.abs(b.y - mapH / 2) - Math.abs(a.y - mapH / 2));
    if (want && far[0]) { far[0].card = true; far[0].cid = card } if (lv === 9 && !nite && p.hiveAt !== idx && far[1] && (p.hiveN || 0) < 3) { p.hiveAt = idx; p.hiveN = (p.hiveN || 0) + 1; far[1].hive = true }
    if (type === 'gather') for (let i = 0; i < 5; i++) { let q; for (let k = 0; k < 20; k++) { q = openSpot(46, 260); if (sprigs.every(o => Math.hypot(o.x - q.x, o.y - q.y) > 190)) break } sprigs.push({ ...q, on: 0 }) }
  }
  RULES[type]?.init?.(stage.R); if (Q.fit) stage.fit = type === 'dance' ? { x: mapW / 2 - 330, y: mapH / 2 - 270, w: 660, h: 540 } : { x: 0, y: 0, w: mapW, h: mapH };
  if (type !== 'boss' && !Q.calm && !Q.bare && !['dance', 'whack', 'dodge', 'rain'].includes(type) || ['stream', 'swirl'].includes(A.patch) && type === 'boss' && !D) sow(); swarm(); if (st === 0 && !D && p.lvSeen !== idx + loopN() * 100) { p.lvSeen = idx + loopN() * 100; newLevel(); recalc() } onStageStart(); curioRow();
  cp = { idx, p: JSON.parse(JSON.stringify(p, (k, v) => k === 'focus' || k === 'bees' || k === 'pals' ? undefined : v)) }; META.deep = Math.max(META.deep, idx + 1); META.far = Math.max(META.far || 0, farOf(loopN(), idx)); save();
  cam.x = p.x; cam.y = p.y; toasts = toasts.filter(t => t[1] > 4); if (idx) toastT = Math.min(toastT, .1); say(D ? `You’ve found ${D.n[0].toLowerCase() + D.n.slice(1)}. This is going to be a hard fight, so good luck!` : type === 'boss' ? `There’s a boss waiting for you in ${A.name.replace(/^The /, 'the ')}.` : `${st === 0 ? A.name + '. ' : ''}${ROOM[type].n}: ${GOALS[type]}.${p.twist ? ` ${TWISTS[p.twist].n}: ${TWISTS[p.twist].d}` : ''}`, p.twist ? 4.6 : 3.4);
  if (type === 'boss') summonBoss(p.side || A.boss); mode = 'play'; if (Q.calm) { stage.done = true; gates = nextGates() }
}

/* alarm clocks: an arrow next to you always points at the one that goes off first, and that clock has a marker over it */
const firstAlarm = () => stage.R.all?.filter(q => !q.off).sort((a, b) => a.t - b.t)[0];
function alarmArrow() {
  const q = firstAlarm(); if (!q) return; const px = (p.x - cam.x) * Z + W / 2, py = (p.y - cam.y) * Z + H / 2, x = (q.x - cam.x) * Z + W / 2, y = (q.y - cam.y) * Z + H / 2, soon = q.t < 4, c = soon ? '#ff5a6e' : '#ffdc7e', b = calm ? 0 : Math.sin(T * (soon ? 14 : 6)) * 4;
  const head = 'M-14 -15 L18 0 L-14 15 L-7 0Z', art = s => { g.scale(s, s); g.lineJoin = 'round'; stroke('#12182f', 7, head); poly(c, head) };
  g.save(); g.translate(x, y - 74 * Z + b); g.rotate(Math.PI / 2); art(.85); g.restore();
  if (Math.hypot(x - px, y - py) < 130 * Z) return; const a = Math.atan2(y - py, x - px), R = 82 * Z + b; g.save(); g.translate(px + Math.cos(a) * R, py + Math.sin(a) * R); g.rotate(a); art(1.1); g.restore();
  if (x < 20 || x > W - 20 || y < 20 || y > H - 20) label(Math.ceil(q.t) + 's', px + Math.cos(a) * (R + 44), py + Math.sin(a) * (R + 44) + 6, soon ? '#ff8f9f' : '#fff6e4')
}

/* ---------- what happens in each kind of room ---------- */
const roomDmg = () => 11 * scaleDmg(), crew = (dt, every, n, cap) => { stage.spawn -= dt; if (stage.spawn <= 0 && foes.length < (cap + stage.lv) * roomK()) { stage.spawn = every / comeK(); for (let i = 0; i < n + (p.twist === 'crowd' ? 1 : 0) + (stage.nite ? 1 : 0); i++) callFoe(pick(A.kinds), edge()) } };
const inBox = (m = 130) => ({ x: rnd(m, mapW - m), y: rnd(m, mapH - m) }), meterArt = (x, y, R, u, c) => { g.lineCap = 'round'; g.strokeStyle = '#0b222acc'; g.lineWidth = 9; g.beginPath(); g.arc(x, y, R, 0, TAU); g.stroke(); g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.arc(x, y, R, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(u, 0, 1)); g.stroke() };
const RULES = {
  spot: {
    init(R) { Object.assign(R, { x: mapW * .4, y: mapH / 2, r: 138, on: 0, need: 12.5, to: inBox(210) }) },
    tick(R, dt) { const d = Math.hypot(R.to.x - R.x, R.to.y - R.y), v = 82 + stage.lv * 5; if (d < 20) R.to = inBox(170); else { R.x += (R.to.x - R.x) / d * v * dt; R.y += (R.to.y - R.y) / d * v * dt } R.in = Math.hypot(p.x - R.x, p.y - R.y) < R.r; if (R.in) R.on += dt; crew(dt, 2.3, 2, 8); if (R.on >= R.need) finishStage() },
    floor(R) { const q = g.createRadialGradient(R.x, R.y, 10, R.x, R.y, R.r); q.addColorStop(0, '#fff6c8bb'); q.addColorStop(1, '#ffe27a44'); g.fillStyle = q; g.beginPath(); g.arc(R.x, R.y, R.r, 0, TAU); g.fill(); g.strokeStyle = R.in ? '#fff' : '#ffdc7e'; g.lineWidth = 4; g.stroke(); meterArt(R.x, R.y, R.r + 11, R.on / R.need, '#ffdc7e') },
    goal: R => `${Math.min(100, R.on / R.need * 100) | 0}% of the way there`, points: R => [R]
  },
  ticks: {
    init(R) { R.all = []; const n = 5; for (let i = 0; i < n; i++) { let q; for (let k = 0; k < 30; k++) { q = openSpot(50, 200); if (R.all.every(o => Math.hypot(o.x - q.x, o.y - q.y) > 230)) break } R.all.push({ ...q, t: 9.5 + i * 5.2, on: 0 }) } R.saved = 0 },
    tick(R, dt) { crew(dt, 2.6, 2, 7); for (const q of R.all) if (!q.off) { q.t -= dt; if (dist(q, p) < 62) { q.on += dt; if (q.on > .8) { q.off = 1; R.saved++; as('sapgot').tune(659, 880); ring(q.x, q.y, 60, '#a9e6cd'); spill(q.x, q.y, 2) } } else q.on = Math.max(0, q.on - dt); if (!q.off && q.t <= 0) { q.off = 2; bump(10); ring(q.x, q.y, 130, '#ff8263'); as('alarm').tune(784, 622); const f = { ...q, r: 20, dmg: roomDmg(), kind: 'speaker', dead: true }; for (let i = 0; i < 20; i++) shoot(f, i / 20 * TAU, 190, 9); for (let i = 0; i < 3; i++) callFoe(pick(A.kinds), { x: q.x + rnd(-60, 60), y: q.y + rnd(-60, 60) }) } } if (R.all.every(q => q.off)) { say(R.saved === R.all.length ? 'You switched off every alarm in time!' : `You switched off ${R.saved} of the ${R.all.length} alarms in time.`, 2); finishStage() } },
    floor(R) { for (const q of R.all) if (!q.off) { g.globalAlpha = .2; ell(q.x, q.y, 62, 52, '#8fd6ee'); g.globalAlpha = 1; meterArt(q.x, q.y - 4, 34, q.t / 12, q.t < 4 ? '#ff3b5c' : '#ffdc7e'); if (q.on > 0) meterArt(q.x, q.y - 4, 44, q.on / .8, '#a9e6cd') } },
    draw: R => R.all.filter(q => q.off !== 2).map(q => [q.y, () => { g.globalAlpha = q.off ? .4 : 1; at(q.x, q.y, () => { if (!q.off && q.t < 4) g.rotate(Math.sin(T * 40) * .16); pic('q_cuckoo', 48, 20) }); g.globalAlpha = 1; if (!q.off) label(Math.ceil(q.t), q.x, q.y - 36, q.t < 4 ? '#ff8f9f' : '#fff6e4') }]),
    goal: R => `${R.all.filter(q => !q.off).length} alarm${R.all.filter(q => !q.off).length === 1 ? '' : 's'} still set`, points: R => R.all.filter(q => !q.off).sort((a, b) => a.t - b.t)
  },
  whack: {
    init(R) { R.holes = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) R.holes.push({ x: mapW * (.24 + c * .18), y: mapH * (.27 + r * .24), up: 0 }); R.t = 24; R.got = 0; R.need = 14; R.next = .8 },
    tick(R, dt) { R.t -= dt; if ((R.next -= dt) <= 0) { R.next = Math.max(.42, .85 - stage.lv * .05); const h = pick(R.holes.filter(h => !pots.some(o => o.hole === h))); if (h) { const bad = Math.random() < .22; pots.push({ x: h.x, y: h.y - 6, hole: h, mole: bad ? 2 : 1, life: bad ? 2 : Math.max(1.15, 1.9 - stage.lv * .1), age: 0 }) } } for (const o of pots) if (o.mole) { o.age += dt; if ((o.life -= dt) <= 0) o.gone = true } if (R.got >= R.need || R.t <= 0) { say(R.got >= R.need ? 'You got enough of them!' : `Time’s up! You hit ${R.got} of them.`, 2); if (R.got >= R.need) spill(p.x, p.y, 8); finishStage() } },
    floor(R) { for (const h of R.holes) { ell(h.x, h.y + 14, 42, 20, '#00000066'); ell(h.x, h.y + 11, 36, 15, '#120a1c') } },
    goal: R => `${R.got} of ${R.need} hit, ${Math.max(0, Math.ceil(R.t))} seconds left`, points: () => []
  },
  duel: {
    init(R) { const f = foe(pick(A.kinds.filter(BIG)), mapW * .68, mapH / 2, 'star', true); f.r *= 1.45; f.hp = f.max = f.max * 2.7; f.xp *= 2; f.st = 'chase'; f.t = 1.4; f.star = 1; foes.push(f); R.f = f; R.n = 0; R.t = 2.6 },
    tick(R, dt) { const f = R.f; if (!f.dead && (R.t -= dt) <= 0) { R.t = (2.9 - Math.min(1, stage.lv * .16)) / (1 + showN() * .05); R.n++; const n = 9 + stage.lv; if (R.n % 3 === 0) for (let i = 0; i < 2 + (stage.lv > 2); i++) callFoe(pick(A.kinds), { x: clamp(f.x + rnd(-120, 120), 50, mapW - 50), y: clamp(f.y + rnd(-120, 120), 70, mapH - 50) }); else for (let i = 0; i < n; i++) shoot(f, i / n * TAU + R.n * .2, 175, 9, f.dmg * .6); as('eshot').snd(240, .15, 'square', .045) } if (f.dead) finishStage() },
    goal: R => FOES[R.f.kind].n + ' is the guest star', points: R => [R.f]
  },
  dodge: {
    init(R) { R.t = 20; R.f = { kind: 'speaker', x: mapW * .56, y: mapH * .5, r: 34, dmg: roomDmg() * 1.05, n: 0, t: 1.5, dead: true, ph: 0 } },
    tick(R, dt) {
      /* h is how far in you are: more shots, faster shots, shorter breaks and new patterns, plus aimed shots on the side from the third level on */
      const f = R.f, h = Math.min(9, stage.lv + (stage.nite ? 1 : 0) + loopN() * 2), a = Math.atan2(p.y - f.y, p.x - f.x), v = q => q * (1 + h * .04), g0 = q => q * (1 - Math.min(6, h) * .045); R.t -= dt; f.t -= dt;
      const L = [['ring', { n: 12 + h, k: 4, g: g0(.52), v: v(175) }], ['spiral', { m: h > 5 ? 5 : h > 2 ? 4 : 3, k: 34, v: v(175) }], ['fan', { n: 7 + (h >> 1), k: 4, g: g0(.44), v: v(240) }], ['flower', { n: 10 + h, k: 5, g: g0(.44), v: v(170) }], ['curtain', { k: 3 + (h > 3), v: v(205), gap: 84 - h * 2, g: g0(1.15) }], ['falls', { k: 3 + (h > 3), v: v(195), gap: 88 - h * 2, g: g0(1.15) }], ['stars', { n: 8 + h, k: 2 + (h > 4), v: v(300) }], ['rain', { n: 1 + (h > 4), k: 34, g: .085, v: v(220) }],
        ...(h > 1 ? [['cage', { k: 2 + (h > 4), v: v(86) }], ['pulse', { k: 2 + (h > 4), gaps: 4 - (h > 4), v: v(145) }], ['whip', { k: 44, two: 1, v: v(240) }]] : []), ...(h > 3 ? [['waves', { n: 5, k: 13, v: v(200) }], ['staff', { k: 26, lines: 6, v: v(205) }], ['juggle', { n: 3 + (h > 5), k: 2, v: v(200), b: 2, t: 5 }], ['walls', { k: 24, n: 2, v: v(195) }]] : [])];
      if (h > 1 && (R.aim = (R.aim ?? 2.5) - dt) <= 0) { R.aim = 2.6 - h * .17; const n = h > 4 ? 3 : 1; for (let i = 0; i < n; i++) shoot(f, a + (i - (n - 1) / 2) * .22, v(210), 9) }
      if (f.t <= 0) { if (!f.mv) { do f.mv = pick(L); while (f.mv[0] === f.last); f.last = f.mv[0]; f.n = 0; MOVES[f.mv[0]].start?.(f, f.mv[1], a) } const w = MOVES[f.mv[0]].go(f, f.mv[1], a, dist(f, p)); f.n++; if (w < 0) { f.mv = null; f.t = .6 - Math.min(6, h) * .055 } else f.t = w } if (R.t <= 0) finishStage()
    },
    draw: R => [[R.f.y, () => at(R.f.x, R.f.y, () => { shadow(0, 34, 46); const k = 1 + Math.sin(T * 12) * .03; g.scale(k, k); for (const s of [-1, 1]) { box('#2a2438', s * 26 - 22, -44, 44, 78, 6); ell(s * 26, 10, 16, 16, '#5a4a78'); ell(s * 26, 10, 7, 7, '#ff5c86'); ell(s * 26, -22, 10, 10, '#5a4a78'); ell(s * 26, -22, 4, 4, '#ffdc7e') } })]],
    goal: R => `${Math.max(0, Math.ceil(R.t))} seconds left`, points: () => []
  },
  eggs: {
    init(R) { const l = shuffle([...pots].filter(o => !o.card && !o.hive)); R.need = Math.min(5, l.length); for (let i = 0; i < R.need; i++) l[i].gold = 1; R.got = 0; for (const f of foes) f.st = 'idle' },
    tick(R, dt) { crew(dt, 5, 2, 5); if (R.got >= R.need) finishStage() },
    goal: R => `${R.got} of ${R.need} golden eggs found`, points: () => pots.filter(o => o.gold && dist(o, p) < 460)
  },
  guard: {
    init(R) { R.t = 25; R.box = 8; R.x = mapW / 2; R.y = mapH / 2; R.next = 1; p.x = R.x - 110; p.y = R.y },
    tick(R, dt) { R.t -= dt; if ((R.next -= dt) <= 0) { R.next = Math.max(.75, 1.7 - stage.lv * .13); const f = callFoe('thief', edge()); f.goal = R; if (Math.random() < .3 && foes.length < 12 + stage.lv) callFoe(pick(A.kinds), edge()) } for (const f of foes) if (!f.dead && f.goal === R && Math.hypot(f.x - R.x, f.y - R.y) < 50) { f.dead = true; R.box--; puff(f.x, f.y, '#ff8263', 14); num(R.x, R.y - 40, 'Stolen!', '#ff9d84', 1); as('no').snd(200, .2, 'square', .06, 120) } if (R.t <= 0 || R.box <= 0) { if (R.box > 0) spill(R.x, R.y + 40, R.box); say(R.box > 0 ? `You saved ${R.box} of the 8 boxes.` : 'The thieves got away with everything.', 2.2); finishStage() } },
    draw: R => [[R.y, () => at(R.x, R.y, () => { shadow(0, 26, 62); for (let i = 0; i < 8; i++) { g.globalAlpha = i < R.box ? 1 : .15; box(['#ff8fb8', '#8fd6ee', '#ffdc7e', '#a9e6cd'][i % 4], -48 + i % 4 * 25, i < 4 ? -10 : -34, 22, 21, 3); box('#ffffff88', -39 + i % 4 * 25, i < 4 ? -10 : -34, 4, 21, 0) } g.globalAlpha = 1; box('#7a5cc2', -58, 10, 116, 20, 4); label('Merch', 0, 25) })]],
    goal: R => `${R.box} boxes safe, ${Math.max(0, Math.ceil(R.t))} seconds left`, points: R => [R]
  },
  rain: {
    init(R) { R.t = 14; R.c = .6; R.b = 1.6 },
    tick(R, dt) { R.t -= dt; if ((R.c -= dt) <= 0) { R.c = .36; const q = inBox(80); drops.push({ ...q, pearl: Math.random() < .12 ? 5 : 1, t: 0, fell: 1, vx: 0 }); puff(q.x, q.y, '#ffdc7e', 3) } if ((R.b -= dt) <= 0) { R.b = Math.max(.45, 1 - stage.lv * .07); zone(p.x + p.mx * rnd(0, 160), p.y + p.my * rnd(0, 160), rnd(56, 78), 1, roomDmg(), { hold: .35 }); if (Math.random() < .6) { const q = inBox(80); zone(q.x, q.y, rnd(60, 90), 1.1, roomDmg(), { hold: .35 }) } } drops = drops.filter(d => !(d.fell && d.t > 4.2)); if (R.t <= 0) { drops = drops.filter(d => !d.fell); finishStage() } },
    goal: R => `${Math.max(0, Math.ceil(R.t))} seconds left`, points: () => []
  },
  /* a small floor and a quick beat. The green tile is where you have to be when the beat lands, and the outlined one is where to go after that.
     A beat is never shorter than the walk to the next tile from wherever you are, so standing near the right edge is what makes it easy. */
  dance: {
    init(R) { const s = 118; Object.assign(R, { c: 5, r: 4, s, n: 0, all: 20, miss: 0, now: [2, 2] }); R.x = mapW / 2 - R.c * s / 2; R.y = mapH / 2 - R.r * s / 2 + 10; stage.shape = { rects: [[R.x, R.y, R.c * s, R.r * s]] }; p.x = R.x + 2.5 * s; p.y = R.y + 2.5 * s; R.next = this.roll(R, R.now); R.t = R.m = 1.5 },
    roll(R, a) { const L = [], far = stage.lv > 2 && Math.random() < .16; for (let x = 0; x < R.c; x++) for (let y = 0; y < R.r; y++) { const dx = Math.abs(x - a[0]), dy = Math.abs(y - a[1]); if (R.back && R.back[0] === x && R.back[1] === y && Math.random() < .7) continue; if (far ? dx + dy === 2 && dx !== dy : dx + dy === 1 || (stage.lv > 0 && dx === 1 && dy === 1)) L.push([x, y]) } return pick(L.length ? L : [[clamp(a[0] + 1, 0, R.c - 1) === a[0] ? a[0] - 1 : a[0] + 1, a[1]]]) },
    walk(R, [x, y]) { const s = R.s, e = 13; return Math.hypot(Math.max(R.x + x * s + e - p.x, 0, p.x - R.x - (x + 1) * s + e), Math.max(R.y + y * s + e - p.y, 0, p.y - R.y - (y + 1) * s + e)) / (205 * (1 + S.spd / 100)) },
    tick(R, dt) {
      R.t -= dt; R.boom = Math.max(0, (R.boom || 0) - dt); if (R.t > 0) return; const x = Math.floor((p.x - R.x) / R.s), y = Math.floor((p.y - R.y) / R.s), ok = x === R.now[0] && y === R.now[1]; R.boom = .2; R.old = R.now; as('coin').tune([523, 587, 659, 784, 880, 988][R.n % 6]); bump(ok ? 1 : 7);
      if (!ok) { R.miss++; R.run = 0; ouch(roomDmg() * 1.1, Math.PI / 2, null, 'dance'); if (mode !== 'play') return } else { R.run = (R.run || 0) + 1; if (R.run % 5 === 0) { num(p.x, p.y - 30, `${R.run} in a row!`, '#ffdc7e', 1); cheerFor(.3) } }
      if (++R.n >= R.all) { if (!R.miss) { say('You didn’t miss a single step!', 1.8); spill(p.x, p.y, 12) } return finishStage() }
      R.back = R.now; R.now = R.next; R.next = this.roll(R, R.now); const h = Math.min(8, stage.lv + (stage.nite ? 1.5 : 0) + loopN()); R.t = R.m = Math.max(.98 - h * .04 - R.n * .009, this.walk(R, R.now) * 1.04 + .11)
    },
    floor(R) {
      const u = 1 - R.t / R.m, s = R.s, is = (q, x, y) => q && q[0] === x && q[1] === y; for (let x = 0; x < R.c; x++) for (let y = 0; y < R.r; y++) { const X = R.x + x * s, Y = R.y + y * s, ok = is(R.now, x, y), nx = is(R.next, x, y) && R.n < R.all - 1; g.globalAlpha = .55; g.fillStyle = '#140f26'; g.fillRect(X + 3, Y + 3, s - 6, s - 6); g.globalAlpha = ok ? .85 : nx ? .5 : .16 + u * u * .4; g.fillStyle = ok ? '#35d98a' : nx ? '#ffcf3c' : DANGER; g.fillRect(X + 3, Y + 3, s - 6, s - 6); if (R.boom > 0 && !is(R.old, x, y)) { g.globalAlpha = R.boom * 3; g.fillStyle = '#fff'; g.fillRect(X + 3, Y + 3, s - 6, s - 6) } g.globalAlpha = 1; g.strokeStyle = ok ? '#fff' : nx ? '#ffe98a' : '#6a3a52'; g.lineWidth = ok ? 6 : nx ? 5 : 2; if (nx) { g.setLineDash([14, 9]); g.lineDashOffset = -T * 60 } g.strokeRect(X + 6, Y + 6, s - 12, s - 12); g.setLineDash([]) }
      const cx = q => R.x + (q[0] + .5) * s, cy = q => R.y + (q[1] + .5) * s; meterArt(cx(R.now), cy(R.now), 40, 1 - u, '#fff'); if (R.n < R.all - 1) { const a = Math.atan2(cy(R.next) - cy(R.now), cx(R.next) - cx(R.now)); at((cx(R.now) + cx(R.next)) / 2, (cy(R.now) + cy(R.next)) / 2, () => { g.rotate(a); poly('#12182f', 'M-17 -16 L21 0 L-17 16 L-9 0Z'); poly('#ffe98a', 'M-12 -11 L15 0 L-12 11 L-6 0Z') }) }
    },
    goal: R => `${R.all - R.n} step${R.all - R.n === 1 ? '' : 's'} left`, points: () => []
  },
  fives: {
    init(R) { R.all = []; const n = 7; for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(-.2, .2), x = clamp(mapW / 2 + Math.cos(a) * mapW * .6, 60, mapW - 60), y = clamp(mapH / 2 + Math.sin(a) * mapH * .6, 76, mapH - 56); R.all.push({ x, y, i, k: pick(fansOf(levOf(A))) }) } for (const o of rocks) if (R.all.some(q => Math.hypot(q.x - o.x, q.y - o.y) < o.r + 50)) o.gone = 1; rocks = rocks.filter(o => !o.gone) },
    tick(R, dt) { crew(dt, 2.2, 2, 8); for (const q of R.all) if (!q.got && dist(q, p) < 52) { q.got = 1; q.at = T; as('yes').tune(784, 988); ring(q.x, q.y, 56, '#ffdc7e'); num(q.x, q.y - 20, 'High five!', '#ffdc7e', 1); heal(S.hp * .02); cheerFor(.3) } if (R.all.every(q => q.got)) finishStage() },
    floor(R) { for (const q of R.all) if (!q.got) { g.globalAlpha = .25 + Math.sin(T * 4 + q.i) * .08; ell(q.x, q.y + 10, 52, 40, '#ffdc7e'); g.globalAlpha = 1 } },
    draw: R => R.all.map(q => [q.y, () => { shadow(q.x, q.y + 20, 22); g.globalAlpha = q.got ? .6 : 1; pic(q.k, 58, q.y + 22 - (q.got ? 0 : Math.abs(Math.sin(T * 6 + q.i)) * 14), { x: q.x, t: T + q.i }); g.globalAlpha = 1 }]),
    goal: R => `${R.all.filter(q => !q.got).length} fan${R.all.filter(q => !q.got).length === 1 ? '' : 's'} left`, points: R => R.all.filter(q => !q.got)
  },
  shop: { init() { poi = { k: 'stall', x: mapW * .5, y: mapH * .42, stock: null } } },
  rest: { init() { poi = { k: 'sofa', x: mapW * .5, y: mapH * .42 } } }
};
/* takos and golden eggs are both things you break */
const smash0 = smash; smash = function (o) {
  if (o.gone || !o.mole && !o.gold) return smash0(o); const R = stage.R; o.gone = true;
  if (o.gold) { R.got++; puff(o.x, o.y, '#ffdc7e', 24, 220); ring(o.x, o.y, 60, '#ffdc7e'); as('chest').tune(659, 880, 1109); spill(o.x, o.y, 3); return }
  if (o.mole === 1) { R.got++; puff(o.x, o.y, '#cdbcf5', 12); as('takokill').snd(420, .12, 'square', .06, 220); if (Math.random() < .35) spill(o.x, o.y, 1) } else { const f = { x: o.x, y: o.y, r: 12, kind: 'speaker', dmg: roomDmg(), dead: true }; puff(o.x, o.y, '#ff3b5c', 16); as('eboom').snd(120, .3, 'sawtooth', .09, 40); for (let i = 0; i < 12; i++) shoot(f, i / 12 * TAU, 185, 9) }
};
function roomTick(dt) { acting = null; if (!stage.done && !p.side) RULES[stage.type]?.tick?.(stage.R, dt) }
function roomFloor() { if (!stage.done && stage.R) RULES[stage.type]?.floor?.(stage.R) }
let roomBodies = () => stage.R && !p.side ? RULES[stage.type]?.draw?.(stage.R) || [] : [];

/* ---------- where to go next ---------- */
const WAYS = [[1, 5, 14], [2, 15], [3, 6, 16], [9, 17], [11, 10, 18], [4], null, [8], null];
/* every choice of levels has exactly one nightmare in it, and everything else is ordinary */
function dealNight(list) { const can = list.map((l, i) => canNight(l) ? i : -1).filter(i => i >= 0), n = list.length > 1 && can.length ? pick(can) : -1; return list.map((l, i) => i === n ? 1 : 0) }
function nextGates() {
  const st = p.idx % STG, slot = p.idx / STG | 0, L = stage.level, x = mapW - 60, out = [], add = o => out.push(o), laneY = (l, L0) => mapH * (.5 + (l - L0) * (farSight() ? .185 : .26));
  if (st < STG - 1) {
    const C1 = p.map.cols[st + 1], L0 = st === STG - 2 ? MID : p.map.lane; for (const l of goesTo(p.map, st, p.map.lane, farSight())) { const c = C1[l]; add({ k: c.k, lane: l, s: REWARD[c.k]?.[1] || 'Coins next', more: ROOM[c.t].calm || c.t === 'boss' ? '' : ROOM[c.t].n, tw: c.tw, x, y: laneY(l, L0) }) }
    if (L === 5 && !p.touched && !p.side && !p.sawMirror && !ROOM[stage.type].calm) { add({ k: 'mirror', side: 'mirror', s: 'A strange pool', x: mapW * .66, y: 130 }); /* nothing should be standing in the pool */ rocks = rocks.filter(o => Math.hypot(o.x - mapW * .66, o.y - 130) > o.r * .8 + 60); tidyRocks() }
    return out;
  }
  if (p.side === 'first') add({ k: 'home', s: 'Go home' });
  else {
    const to = (l, night) => add({ k: 'gear', lv: l, night, s: levelAt(l, night).name, tw: null, warn: night ? 'Much harder, double boss rewards' : '' });
    if (slot === 6) { add({ k: 'home', s: 'Go home' }); if (!p.first) { add({ k: 'loop', loop: 1, s: 'Loop back to the start', more: 'Everything gets much harder' }); add({ k: 'loop', loop: 1, night: 1, s: 'Loop back to a nightmare', more: 'Even harder, double boss rewards' }) } if (META.flags.cellar) { to(7); if (META.flags.sky) add({ k: 'gear', lv: HEAVEN, s: LEVELS[HEAVEN].name, tw: null }) } } else if (L === HEAVEN) to(ARK); else if (slot >= 8) { add({ k: 'home', s: 'Go home' }); if (L === 8 && META.foes.mirror && META.foes.vesper && META.foes.dregs) add({ k: 'first', side: 'first', s: 'The sealed door' }) } else { const W0 = shuffle([...WAYS[slot]]), nt = dealNight(W0); W0.forEach((l, i) => to(l, nt[i])) }
    if (L === 9 && p.hives >= 3 && p.side !== 'vesper') add({ k: 'vesper', side: 'vesper', s: 'Loud buzzing' });
  }
  const n = out.length; out.forEach((q, i) => { q.x = x; q.y = mapH * (n === 1 ? .5 : n === 2 ? .36 + i * .34 : n === 3 ? .27 + i * .235 : n === 4 ? .2 + i * .215 : .15 + i * .185) }); return out;
}
function throughGate(q) {
  sellLeft(); nearGate = null; if (q.k === 'home') { endRun(true); return } if (q.loop) { nextLoop(q.night); return }
  if (q.side) { p.reward = q.k; p.twist = null; p.side = q.side; if (q.side === 'mirror') p.sawMirror = true; if (q.side === 'vesper') p.hives = 0; loadStage(p.idx); return }
  p.side = null; if (q.lane !== undefined) { p.map.lane = q.lane; loadStage(p.idx + 1); return }
  p.reward = q.k; p.twist = null; const slot = (p.idx / STG | 0) + 1; p.route = p.route.slice(0, slot); p.route.push(q.lv); p.nite = (p.nite || []).slice(0, slot); p.nite[slot] = q.night ? 1 : 0; if (LEVELS[q.lv].road) deed('road'); if (p.won) say(LEVELS[q.lv].wind || q.lv === ARK ? 'You keep going, further up.' : 'You keep going, further down.', 1.2); loadStage(p.idx + 1);
}
