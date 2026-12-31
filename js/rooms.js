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
  clear: { n: 'Foes', big: 1, w: 2.4 }, taps: { n: 'Buffering streams', big: 1, w: 1.4 }, hunt: { n: 'Crowned foes', big: 1, w: 1.8 }, survive: { n: 'Hold out', mid: 1, w: 1.2 }, gather: { n: 'Lost saplings', mid: 1, w: 1.2 },
  spot: { n: 'Spotlight', w: 1, pay: 10 }, ticks: { n: 'Alarm clocks', mid: 1, w: 1.2, pay: 10 }, whack: { n: 'Whack-a-tako', w: 1.1, pay: 13 }, duel: { n: 'Guest star', w: 1.4, pay: 6 }, dodge: { n: 'Rehearsal', w: 1.3, pay: 14 }, eggs: { n: 'Egg hunt', big: 1, w: 1.5, pay: 7 },
  guard: { n: 'Merch stand', w: 1.1, pay: 8 }, rain: { n: 'Coin rain', w: 1, pay: 10 }, dance: { n: 'Dance practice', w: 1.4, pay: 14, size: [900, 720], fit: 1 }, fives: { n: 'High fives', mid: 1, w: 1, pay: 10 },
  shop: { n: 'Shop', calm: 1 }, rest: { n: 'Break room', calm: 1 }, boss: { n: 'Boss' }
};
Object.assign(GOALS, { spot: 'Stay inside the spotlight until the bar is full', ticks: 'Hit each alarm clock three times to switch it off before it rings. They roll away when you hit them', whack: 'Hit as many takos as you can before the time runs out. You get more XP and coins for a higher score, but every angry tako that you hit takes 5 points away', duel: 'Beat the guest star', dodge: 'Dodge everything until the rehearsal is over', eggs: 'Break the eggs to find the five golden ones', guard: 'Protect the merch stand. If a thief takes a box, catch them before they get out', rain: 'Catch as many coins as you can and stay out of the red circles', dance: 'Be on the green tile when the beat lands. The yellow tile is the one after it', fives: 'Give every fan a high five. Being quick makes you faster and earns you more coins', shop: 'Have a look around, and leave whenever you’re ready', rest: 'You can do one thing here before you move on' });
const REWARD = { perk: ['Perk', 'Perk next'], gear: ['Gear', 'Gear next'], curio: ['Curio', 'Curio next'], pearls: ['Coins', 'Coins next'], shop: ['Shop', 'Shop next'], rest: ['Break room', 'Break room next'], boss: ['Boss', 'Boss next'] };
const FIGHTS = Object.keys(ROOM).filter(k => ROOM[k].w);
const weighted = (list, w) => { let r = Math.random() * list.reduce((a, k) => a + w(k), 0); for (const k of list) if ((r -= w(k)) <= 0) return k; return list[list.length - 1] };
const shuffle = l => { for (let i = l.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[l[i], l[j]] = [l[j], l[i]] } return l };

/* ---------- the map ----------
   Room 1 and the boss are single rooms in the middle. Between them there are five lanes, from 0 at the top to 4 at the bottom.
   From any room you can go straight ahead, one lane up or one lane down, so the first step only reaches the middle three. */
const LANES = 5, MID = 2, ALL_LANES = [0, 1, 2, 3, 4], nextLanes = (lane, any) => ALL_LANES.filter(l => Math.abs(l - lane) <= (any ? 2 : 1));
const goesTo = (M, c, l, any) => c >= STG - 2 ? [MID] : nextLanes(l, any).filter(j => M.cols[c + 1][j]);
/* rooms that always have a crowned foe in them. The first room of a level never does, and there's always a way to go without one */
const CROWNED = new Set(['clear', 'hunt', 'duel', 'survive', 'pass', 'guards', 'trio']);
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
    cols[c][l] = { t, k, tw: TWIST_OK().includes(t) && (kp('ticket') || Math.random() < .3) ? pick(Object.keys(TWISTS)) : null }
  });
  /* this level's own rooms: at most one in each column, so there is always a way around them */
  const own = THEMED[lv] || []; if (own.length) shuffle([1, 2, 3, 4, 5]).slice(0, own.length > 1 ? 3 : 2).forEach((c, i) => { const l = pick(ALL_LANES.filter(l => cols[c][l] && !ROOM[cols[c][l].t].calm)); if (l !== undefined) cols[c][l] = { t: own[i % own.length], k: cols[c][l].k, tw: null } });
  for (let c = 1; c < STG - 1; c++) for (const from of c === 1 ? [MID] : ALL_LANES) {
    if (c > 1 && !cols[c - 1][from]) continue; const l = nextLanes(from).filter(j => cols[c][j]); if (!l.length || l.some(j => !CROWNED.has(cols[c][j].t))) continue;
    const j = l.includes(from) && l.length > 2 ? from : pick(l), here = cols[c].map(q => q?.t); cols[c][j].t = weighted(FIGHTS.filter(o => !CROWNED.has(o)), o => ROOM[o].w * (here.includes(o) ? .01 : 1)); if (!TWIST_OK().includes(cols[c][j].t)) cols[c][j].tw = null
  }
  return { cols, lane: MID };
}
const TWIST_OK = () => ['clear', 'taps', 'hunt', 'survive', 'gather', 'eggs', 'ticks', 'fives', 'guard', 'duel', ...TWISTY];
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
    g.fillStyle = '#fff6e4'; g.font = `900 ${fs}px Grandstander,sans-serif`; g.fillText(here ? 'You’re here' : REWARD[q.k]?.[0] || 'Coins', tx0, y - (ROOM[q.t].calm || q.t === 'boss' ? -fs * .35 : fs * .28), wide); if (!ROOM[q.t].calm && q.t !== 'boss') { g.fillStyle = ROOM[q.t].lv !== undefined ? '#ffdc7e' : '#cfe5e0'; g.font = `700 ${fs * .84}px Grandstander,sans-serif`; g.fillText(ROOM[q.t].n, tx0, y + fs * .82, wide); if (c > 0 && CROWNED.has(q.t)) crown(x - bw / 2 + 7, y - bh / 2 + 6, '#ffdc7e'); if (q.tw) { ell(x + bw / 2 - 5, y - bh / 2 + 5, 6, 6, '#ff8263'); ell(x + bw / 2 - 5, y - bh / 2 + 5, 2.6, 2.6, '#fff6e4') } }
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
const sideName = (k, night) => (night ? 'Nightmare ' + plainName(SIDE[k].n) : SIDE[k].n);
const type0 = st => st === 0 || st === STG - 1;
function loadStage(idx) {
  p.idx = idx; const slot = idx / STG | 0, lv = p.route[slot] ?? 4, st = idx % STG, D = SIDE[p.side], nite = (!D || p.side === 'vesper') && !!p.nite?.[slot]; A = levelAt(D ? D.lv : lv, nite); if (st === 0 && !D && p.mapAt !== idx + loopN() * 1000) { p.mapAt = idx + loopN() * 1000; p.map = makeMap(lv) } if (p.map?.cols[1]?.length !== LANES) p.map = makeMap(lv); if (type0(st)) p.map.lane = MID;
  const cell = p.map.cols[st][p.map.lane] || p.map.cols[st].find(Boolean), type = D ? 'boss' : cell.t, deepness = slot, Q = ROOM[type]; if (!D && st > 0 && st < STG - 1) { p.twist = cell.tw; p.reward = cell.k }
  [mapW, mapH] = type === 'boss' ? [1300, 950] : Q.size ? Q.size : Q.big ? [1550 + Math.min(5, deepness) * 36, 1060 + Math.min(5, deepness) * 18] : Q.mid ? [1300, 960] : Q.calm ? [1000, 780] : [1180, 900]; if (type !== 'boss' && !Q.size && !Q.calm && SETS[lv]?.size) { mapW = Math.round(mapW * SETS[lv].size[0]); mapH = Math.round(mapH * SETS[lv].size[1]) } wipe(); boss = null; if (type === 'boss') p.twist = null;
  stage = { t0: p.time, type, lv: deepness, level: lv, st, done: false, t: type === 'survive' ? 38 : 0, spawn: 2, side: p.side, nite, R: {} };
  const y0 = type === 'boss' ? .5 : [.2, .35, .5, .65, .8][p.map.lane]; recalc(); Object.assign(p, transient(), { x: 130, y: mapH * y0 }); paintGround(); const K0 = A.kinds, spots = [];
  /* own is how many foes a group has at its normal value. The rest are there because of the level or the difficulty, and they're worth as much as any other reinforcement */
  const grow = crowdK() * (nite ? 1.2 : 1) * (p.twist === 'crowd' ? 1.4 : 1), groups = (l0, own, max, key) => { const all = Math.min(max, Math.round(l0 * 4 * (key && key !== 'hunt' ? .75 : 1) * grow)), m = Math.max(l0 + (!key && deepness > 4 ? 1 : 0), Math.min(key ? 5 : 8, Math.ceil(all / 11))), x0 = key ? .36 : .32, w = key ? .48 : m > 4 ? .58 : .54; for (let k = 0; k < m; k++) spots.push({ x: mapW * (x0 + k * w / (m - 1)), y: mapH * (.5 + (k % 2 ? 1 : -1) * rnd(.13, .28)), n: Math.max(2, (all / m | 0) + (k < all % m ? 1 : 0)), own: k < l0 + 1 ? own : 1, key }) };
  if (type === 'clear') groups(4, 4 + LATE(), 150); if (type === 'taps' || type === 'hunt' || type === 'eggs') groups(3, (type === 'hunt' ? 4 : 3) + LATE(), 90, type);
  hedge(Q.bare ? 0 : type === 'boss' ? 7 : Q.big ? 20 : Q.mid ? 10 : Q.calm ? 5 : ['dance', 'whack', 'guard'].includes(type) ? 0 : 5, (x, y) => (x < mapW - 260 || type === 'boss') && !spots.some(c => Math.hypot(c.x - x, c.y - y) < 125) && !(['boss', 'dodge', 'duel', 'shop', 'rest'].includes(type) && Math.abs(x - mapW / 2) < mapW * .33 && Math.abs(y - mapH / 2) < mapH * .3));
  spots.forEach((c, k) => { if (c.key === 'taps') { const f = foe('tap', c.x, c.y, k); f.t = 3 + k; foes.push(f) } for (let j = 0; j < c.n; j++) { const [gx, gy] = inGroup(j, c.n), big = (c.key === 'hunt' && j === 0) || (type === 'clear' && st > 0 && (k === 3 || (k === 1 && LATE() > 1) || (k === 2 && nite) || k > 4 || k < loopN()) && j === 0); const f = foe(pick(big ? K0.filter(BIG) : K0), clamp(c.x + gx, 60, mapW - 50), clamp(c.y + gy, 80, mapH - 50), k, big); if (j >= c.own && !big) f.called = true; foes.push(f) } });
  const hiveKey = idx + loopN() * 1000, card = nextCard(lv, nite), want = card !== undefined && Math.random() < CARD_RATE + pan('binder') * .08;
  if (type !== 'boss' && !Q.calm) {
    if (Q.big || Q.mid) { if (Math.random() < .46) chest = { ...openSpot(40, 420), open: false }; if (idx > 0 && Math.random() < .46) poi = { k: pick(['fountain', 'statue']), ...openSpot(60, 300) } }
    if (!Q.bare && !['dance', 'whack', 'rain', 'dodge'].includes(type)) for (let i = 0; i < (type === 'eggs' ? 24 : Q.big || Q.mid ? 9 : 5); i++) pots.push({ ...openSpot(24, 130) }); const far = [...pots].sort((a, b) => Math.abs(b.y - mapH / 2) - Math.abs(a.y - mapH / 2));
    if (want && far[0]) { far[0].card = true; far[0].cid = card } if (lv === 9 && p.steep >= SIDE_STEEP && far[1] && (p.hiveAt === hiveKey || (p.hiveN || 0) < 3)) { /* the run is saved after this, so a room that you come back to has to get its hive again without counting it twice */ if (p.hiveAt !== hiveKey) { p.hiveAt = hiveKey; p.hiveN = (p.hiveN || 0) + 1 } far[1].hive = true }
  }
  RULES[type]?.init?.(stage.R); if (Q.fit) stage.fit = type === 'dance' ? { x: mapW / 2 - 330, y: mapH / 2 - 270, w: 660, h: 540 } : { x: 0, y: 0, w: mapW, h: mapH };
  if (type !== 'boss' && !Q.calm && !Q.bare && !['dance', 'whack', 'dodge', 'rain'].includes(type) || ['stream', 'swirl'].includes(A.patch) && type === 'boss' && !D) sow(); swarm(); if (st === 0 && !D && p.lvSeen !== idx + loopN() * 100) { p.lvSeen = idx + loopN() * 100; newLevel(); recalc() } onStageStart(); curioRow();
  cp = { idx, p: JSON.parse(JSON.stringify(p, (k, v) => k === 'focus' || k === 'bees' || k === 'pals' ? undefined : v)) }; META.deep = Math.max(META.deep, idx + 1); META.far = Math.max(META.far || 0, farOf(loopN(), idx)); save();
  cam.x = p.x; cam.y = p.y; toasts = toasts.filter(t => t[1] > 4); if (idx) toastT = Math.min(toastT, .1); say(D ? `You’ve found ${sideName(p.side, nite).replace(/^The /, 'the ')}. This is going to be a hard fight, so good luck!` : type === 'boss' ? `There’s a boss waiting for you in ${A.name.replace(/^The /, 'the ')}.` : `${st === 0 ? A.name + '. ' : ''}${ROOM[type].n}: ${GOALS[type]}.${p.twist ? ` ${TWISTS[p.twist].n}: ${TWISTS[p.twist].d}` : ''}`, p.twist ? 4.6 : 3.4);
  if (type === 'boss') summonBoss(p.side ? (nite ? 'x' : '') + p.side : A.boss); mode = 'play'; if (Q.calm) { stage.done = true; gates = nextGates() }
}

/* alarm clocks: an arrow next to you always points at the one that goes off first, and that clock has a marker over it */
const firstAlarm = () => stage.R.all?.filter(q => !q.off).sort((a, b) => a.t - b.t)[0];
function alarmArrow() {
  const q = firstAlarm(); if (!q) return; const px = (p.x - cam.x) * Z + W / 2, py = (p.y - cam.y) * Z + H / 2, x = (q.x - cam.x) * Z + W / 2, y = (q.y - cam.y) * Z + H / 2, soon = q.t < 4, c = soon ? '#ff5a6e' : '#ffdc7e', b = calm ? 0 : Math.sin(T * (soon ? 14 : 6)) * 4;
  const head = 'M-14 -15 L18 0 L-14 15 L-7 0Z', art = s => { g.scale(s, s); g.lineJoin = 'round'; stroke('#12182f', 7, head); poly(c, head) };
  g.save(); g.translate(x, y - 84 * Z + b); g.rotate(Math.PI / 2); art(1.15); g.restore();
  if (Math.hypot(x - px, y - py) < 95 * Z) return; const a = Math.atan2(y - py, x - px), R = 82 * Z + b; g.save(); g.translate(px + Math.cos(a) * R, py + Math.sin(a) * R); g.rotate(a); art(1.55); g.restore();
  label(Math.ceil(q.t) + 's', px + Math.cos(a) * (R + 50), py + Math.sin(a) * (R + 46) + 6, soon ? '#ff8f9f' : '#fff6e4')
}

/* ---------- what happens in each kind of room ---------- */
const roomDmg = () => 11 * scaleDmg(), /* new foes that keep coming while you do something else. When they would come faster than twice a second, more of them come together instead */
  /* where foes are only in the way of something else that you have to do well, their number grows more slowly */
  sideShow = () => ROOM[stage.type]?.lv !== undefined || ['spot', 'ticks', 'gather', 'fives'].includes(stage.type), crewPow = () => sideShow() ? .55 : 1,
  crewMax = cap => sideShow() ? Math.max(cap + stage.lv, cap * (stageK() * roomK()) ** .55) : Math.min(70, Math.max(cap + stage.lv, cap * stageK()) * roomK()),
  crew = (dt, every, n, cap) => { stage.spawn -= dt; if (stage.spawn <= 0 && foes.length < crewMax(cap)) { const w = every / (comeK() * stageK()) ** crewPow(); stage.spawn = Math.max(.5, w); n = Math.round(n * Math.max(1, .5 / w)); for (let i = 0; i < n + (p.twist === 'crowd' ? 1 : 0) + (stage.nite ? 1 : 0); i++) callFoe(pick(A.kinds), edge()) } };
const inBox = (m = 130) => ({ x: rnd(m, mapW - m), y: rnd(m, mapH - m) }), meterArt = (x, y, R, u, c) => { g.lineCap = 'round'; g.strokeStyle = '#0b222acc'; g.lineWidth = 9; g.beginPath(); g.arc(x, y, R, 0, TAU); g.stroke(); g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.arc(x, y, R, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(u, 0, 1)); g.stroke() };
const RULES = {
  spot: {
    init(R) { Object.assign(R, { x: mapW * .4, y: mapH / 2, r: 138, on: 0, need: 12.5, to: inBox(210) }) },
    tick(R, dt) { const d = Math.hypot(R.to.x - R.x, R.to.y - R.y), v = Math.min(walkS() * .8, (82 + stage.lv * 5) * ease(1, 1.5)); R.r = ease(138, 112); if (d < 20) R.to = inBox(170); else { R.x += (R.to.x - R.x) / d * v * dt; R.y += (R.to.y - R.y) / d * v * dt } R.in = Math.hypot(p.x - R.x, p.y - R.y) < R.r; if (R.in) R.on += dt; else /* the bar drains at the higher difficulties */ R.on = Math.max(0, R.on - dt * tight() * .5); crew(dt, 2.3, 2, 8); if (R.on >= R.need) finishStage() },
    floor(R) { const q = g.createRadialGradient(R.x, R.y, 10, R.x, R.y, R.r); q.addColorStop(0, '#fff6c8bb'); q.addColorStop(1, '#ffe27a44'); g.fillStyle = q; g.beginPath(); g.arc(R.x, R.y, R.r, 0, TAU); g.fill(); g.strokeStyle = R.in ? '#fff' : '#ffdc7e'; g.lineWidth = 4; g.stroke(); meterArt(R.x, R.y, R.r + 11, R.on / R.need, '#ffdc7e') },
    goal: R => `${Math.min(100, R.on / R.need * 100) | 0}% of the way there`, points: R => [R]
  },
  /* the clocks roll away when you hit them, and it takes three hits to switch one off */
  ticks: {
    init(R) { R.all = []; const n = 5; for (let i = 0; i < n; i++) { let q; for (let k = 0; k < 30; k++) { q = openSpot(50, 200); if (R.all.every(o => Math.hypot(o.x - q.x, o.y - q.y) > 230)) break } const o = prop({ ...q, r: 26, ball: 1, drag: .06, hits: 3, t: Math.min(10 + i * 4.6, ease(10 + i * 4.6, 4 + (i + 1) * 1.15 * (380 / walkS() + 3 * swingS() + 1.1))), on: o => this.tap(R, o), look: o => this.art(o) }); R.all.push(o) } R.saved = 0 },
    tap(R, o) { if (o.off) return; o.hits--; as('clank').tune(o.hits ? 700 + o.hits * 90 : 880); if (o.hits > 0) { kick(o, 430); return } o.off = 1; o.vx = o.vy = 0; o.gone = 1; R.saved++; as('sapgot').tune(659, 880); ring(o.x, o.y, 60, '#a9e6cd'); num(o.x, o.y - 30, 'Off!', '#a9e6cd', 1); spill(o.x, o.y, 2); for (const f of around(o.x, o.y, 150)) stun(f, 1) },
    art(o) { shadow(o.x, o.y + 20, 24); g.globalAlpha = .7; g.strokeStyle = '#ffdc7e'; g.lineWidth = 3; g.beginPath(); g.ellipse(o.x, o.y + 18, 32, 15, 0, 0, TAU); g.stroke(); g.globalAlpha = 1; meterArt(o.x, o.y - 4, 36, o.t / 12, o.t < 4 ? '#ff3b5c' : '#ffdc7e'); at(o.x, o.y, () => { g.rotate(o.t < 4 ? Math.sin(T * 40) * .16 : clamp((o.vx || 0) * .001, -.4, .4)); pic('q_cuckoo', 50, 21) }); for (let i = 0; i < 3; i++) ell(o.x - 12 + i * 12, o.y + 34, 4.5, 4.5, i < o.hits ? '#ff8263' : '#4c6c78'); label(Math.ceil(o.t), o.x, o.y - 38, o.t < 4 ? '#ff8f9f' : '#fff6e4') },
    tick(R, dt) { crew(dt, 2.6, 2, 6); for (const q of R.all) if (!q.off) offRocks(q, 20); for (const q of R.all) if (!q.off && (q.t -= dt) <= 0) { q.off = 2; q.gone = 1; bump(10); ring(q.x, q.y, 130, '#ff8263'); as('alarm').tune(784, 622); const f = { x: q.x, y: q.y, r: 20, dmg: roomDmg(), kind: 'speaker', dead: true }; for (let i = 0; i < 20; i++) shoot(f, i / 20 * TAU, 190, 9); for (let i = 0; i < 3; i++) callFoe(pick(A.kinds), { x: q.x + rnd(-60, 60), y: q.y + rnd(-60, 60) }) } if (R.all.every(q => q.off)) { say(R.saved === R.all.length ? 'You switched off every alarm in time!' : `You switched off ${R.saved} of the ${R.all.length} alarms in time.`, 2); if (R.saved === R.all.length) spill(p.x, p.y, 6); finishStage() } },
    goal: R => `${R.all.filter(q => !q.off).length} alarm${R.all.filter(q => !q.off).length === 1 ? '' : 's'} still set`, points: R => R.all.filter(q => !q.off).sort((a, b) => a.t - b.t)
  },
  /* four across and three down, close enough that you hardly have to walk. An angry tako never pops up next to one that you want to hit */
  whack: {
    init(R) { R.holes = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) R.holes.push({ x: mapW / 2 + (c - 1.5) * 132, y: mapH / 2 + (r - 1) * 122 + 16, c, r }); R.t = 25; R.got = 0; R.next = .7; p.x = mapW / 2; p.y = mapH / 2 + 76 },
    tick(R, dt) { R.t -= dt; if ((R.next -= dt) <= 0) { const rush = R.t < 8; R.next = Math.max(.3, .5 - stage.lv * .025) * (rush ? .75 : 1); const up = pots.filter(o => o.mole), by = (h, m) => up.some(o => o.mole === m && Math.abs(o.hole.c - h.c) <= 1 && Math.abs(o.hole.r - h.r) <= 1), free = R.holes.filter(h => !up.some(o => o.hole === h)), quiet = free.filter(h => !by(h, 1)), bad = quiet.length && up.filter(o => o.mole === 2).length < easeN(1, 2) && Math.random() < ease(.26, .36), h = pick(bad ? quiet : free.filter(h => !by(h, 2))); if (h) pots.push({ x: h.x, y: h.y - 6, hole: h, mole: bad ? 2 : 1, life: bad ? 1.6 : Math.max(.95, (1.5 - stage.lv * .07) * ease(1, .8)), age: 0 }) } for (const o of pots) if (o.mole) { o.age += dt; if ((o.life -= dt) <= 0) o.gone = true } if (R.t <= 0) { const n = Math.round(R.got * .55); say(R.got ? `Time’s up! You scored ${R.got} point${R.got === 1 ? '' : 's'}.` : 'Time’s up! You didn’t score any points this time.', 2.4); if (n) spill(p.x, p.y, n); if (R.got >= 30) cheerFor(1); for (const o of pots) if (o.mole) o.gone = true; finishStage() } },
    floor(R) { g.globalAlpha = .35; box('#120a1c', mapW / 2 - 290, mapH / 2 - 190, 580, 412, 40); g.globalAlpha = 1; for (const h of R.holes) { ell(h.x, h.y + 14, 42, 20, '#00000066'); ell(h.x, h.y + 11, 36, 15, '#120a1c') } },
    /* about the same as the other rooms at a score of 30 */
    pay: R => Math.min(28, R.got * ease(.45, .4)), goal: R => `Score ${R.got}, ${Math.max(0, Math.ceil(R.t))} seconds left`, points: () => []
  },
  duel: {
    init(R) { const f = foe(pick(A.kinds.filter(BIG)), mapW * .68, mapH / 2, 'star', true); f.r *= 1.45; f.hp = f.max = f.max * 2.4; f.dmg *= 1.15; f.xp *= 2; f.st = 'chase'; f.t = 1.4; f.star = 1; foes.push(f); R.f = f; R.n = 0; R.t = 2.6 },
    tick(R, dt) { const f = R.f; if (!f.dead && (R.t -= dt) <= 0) { R.t = (2.9 - Math.min(1, stage.lv * .16)) / (1 + showN() * .05); R.n++; const n = 9 + stage.lv; if (R.n % 3 === 0) for (let i = 0, m = foes.length > 45 ? 0 : Math.max(2 + (stage.lv > 2), Math.round(1.4 * crowdK())); i < m; i++) callFoe(pick(A.kinds), { x: clamp(f.x + rnd(-120, 120), 50, mapW - 50), y: clamp(f.y + rnd(-120, 120), 70, mapH - 50) }); else for (let i = 0; i < n; i++) shoot(f, i / n * TAU + R.n * .2, 175, 9, f.dmg * .6); as('eshot').snd(240, .15, 'square', .045) } if (f.dead) finishStage() },
    goal: R => FOES[R.f.kind].n + ' is the guest star', points: R => [R.f]
  },
  dodge: {
    init(R) { R.t = easeN(20, 26); R.f = { kind: 'speaker', x: mapW * .56, y: mapH * .5, r: 34, dmg: roomDmg() * 1.05, n: 0, t: 1.5, dead: true, ph: 0 } },
    tick(R, dt) {
      /* h is how far in you are: more shots, faster shots, shorter breaks and new patterns, plus aimed shots on the side from the third level on */
      const f = R.f, h = Math.min(10, stage.lv + (stage.nite ? 1 : 0) + loopN() * 2 + easeN(0, 4)), a = Math.atan2(p.y - f.y, p.x - f.x), v = q => q * (1 + h * .04), g0 = q => q * (1 - Math.min(6, h) * .045); R.t -= dt; f.t -= dt;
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
  /* a thief who reaches the stand runs back out with a box, so you can still get it back */
  guard: {
    init(R) { R.t = 26; R.box = 8; R.lost = 0; R.x = mapW / 2; R.y = mapH / 2; R.next = 1; p.x = R.x - 110; p.y = R.y },
    out: q => { const l = [{ x: 24, y: q.y }, { x: mapW - 24, y: q.y }, { x: q.x, y: 44 }, { x: q.x, y: mapH - 24 }]; return l.sort((a, b) => dist(b, p) - dist(a, p))[Math.random() < .7 ? 0 : 1] },
    tick(R, dt) {
      R.t -= dt; if ((R.next -= dt) <= 0) { R.next = Math.max(.7, 1.45 - stage.lv * .11); const f = callFoe('thief', edge()); f.goal = R; if (Math.random() < .3 && foes.length < 12 + stage.lv) callFoe(pick(A.kinds), edge()) }
      for (const f of foes) if (!f.dead && f.goal === R && Math.hypot(f.x - R.x, f.y - R.y) < 56) { if (R.box > 0) { R.box--; f.box = 1; f.spd *= 1.12; num(R.x, R.y - 40, 'Stop, thief!', '#ff9d84', 1); as('no').snd(200, .2, 'square', .06, 120) } f.goal = this.out(R); f.out = 1 } else if (!f.dead && f.out && (f.x < 46 || f.x > mapW - 46 || f.y < 66 || f.y > mapH - 46)) { f.dead = true; puff(f.x, f.y, '#ff8263', 14); if (f.box) { R.lost++; num(clamp(f.x, 60, mapW - 60), f.y, 'It got away', '#ff9d84', 1) } }
      const held = foes.filter(f => f.box && !f.dead).length; if (R.t <= 0 || R.box + held <= 0) { R.box += held; if (R.box > 0) spill(R.x, R.y + 40, R.box); say(R.box > 0 ? `You saved ${R.box} of the 8 boxes.` : 'The thieves got away with everything.', 2.2); finishStage() }
    },
    fell(R, f) { if (!f.box) return; f.box = 0; R.box++; num(f.x, f.y - 26, 'You got it back!', '#a9e6cd', 1); as('yes').tune(659, 880); puff(R.x, R.y, '#ffdc7e', 10) },
    draw: R => [[R.y, () => at(R.x, R.y, () => { shadow(0, 26, 62); for (let i = 0; i < 8; i++) { g.globalAlpha = i < R.box ? 1 : .15; box(['#ff8fb8', '#8fd6ee', '#ffdc7e', '#a9e6cd'][i % 4], -48 + i % 4 * 25, i < 4 ? -10 : -34, 22, 21, 3); box('#ffffff88', -39 + i % 4 * 25, i < 4 ? -10 : -34, 4, 21, 0) } g.globalAlpha = 1; box('#7a5cc2', -58, 10, 116, 20, 4); label('Merch', 0, 25) })], ...foes.filter(f => f.box && !f.dead).map(f => [f.y + 1, () => { box('#12182f', f.x - 15, f.y - f.r - 30, 30, 28, 4); box('#ff8fb8', f.x - 12, f.y - f.r - 27, 24, 22, 3); box('#ffffff88', f.x - 2, f.y - f.r - 27, 4, 22, 0) }])],
    floor() { for (const f of foes) if (f.box && !f.dead) glowAt(f.x, f.y, 70, '#ff8263', .8) },
    goal: R => `${R.box} box${R.box === 1 ? '' : 'es'} safe, ${Math.max(0, Math.ceil(R.t))} seconds left`, points: R => { const l = foes.filter(f => f.box && !f.dead); return l.length ? l : [R] }
  },
  rain: {
    init(R) { R.t = 14; R.c = .6; R.b = 1.6 },
    tick(R, dt) { R.t -= dt; if ((R.c -= dt) <= 0) { R.c = .36; const q = inBox(80); drops.push({ ...q, pearl: Math.random() < .12 ? 5 : 1, t: 0, fell: 1, vx: 0 }); puff(q.x, q.y, '#ffdc7e', 3) } if ((R.b -= dt) <= 0) { R.b = Math.max(.45, 1 - stage.lv * .07) * ease(1, .75); zone(p.x + p.mx * rnd(0, 160), p.y + p.my * rnd(0, 160), rnd(56, 78), ease(1, .88), roomDmg(), { hold: .35 }); for (let i = 0, m = Math.random() < ease(.6, 1) ? easeN(1, 2) : 0; i < m; i++) { const q = inBox(80); zone(q.x, q.y, rnd(60, 90), 1.1, roomDmg(), { hold: .35 }) } } drops = drops.filter(d => !(d.fell && d.t > 4.2)); if (R.t <= 0) { drops = drops.filter(d => !d.fell); finishStage() } },
    goal: R => `${Math.max(0, Math.ceil(R.t))} seconds left`, points: () => []
  },
  /* a small floor and a quick beat. The green tile is where you have to be when the beat lands, and the outlined one is where to go after that.
     A beat is never shorter than the walk to the next tile from wherever you are, so standing near the right edge is what makes it easy. */
  dance: {
    init(R) { const s = 118; Object.assign(R, { c: 5, r: 4, s, n: 0, all: easeN(20, 26), miss: 0, now: [2, 2] }); R.x = mapW / 2 - R.c * s / 2; R.y = mapH / 2 - R.r * s / 2 + 10; stage.shape = { rects: [[R.x, R.y, R.c * s, R.r * s]] }; p.x = R.x + 2.5 * s; p.y = R.y + 2.5 * s; R.next = this.roll(R, R.now); R.t = R.m = 1.5 },
    roll(R, a) { const L = [], far = stage.lv > 2 && Math.random() < .16; for (let x = 0; x < R.c; x++) for (let y = 0; y < R.r; y++) { const dx = Math.abs(x - a[0]), dy = Math.abs(y - a[1]); if (R.back && R.back[0] === x && R.back[1] === y && Math.random() < .7) continue; if (far ? dx + dy === 2 && dx !== dy : dx + dy === 1 || (stage.lv > 0 && dx === 1 && dy === 1)) L.push([x, y]) } return pick(L.length ? L : [[clamp(a[0] + 1, 0, R.c - 1) === a[0] ? a[0] - 1 : a[0] + 1, a[1]]]) },
    walk(R, [x, y]) { const s = R.s, e = 13; return Math.hypot(Math.max(R.x + x * s + e - p.x, 0, p.x - R.x - (x + 1) * s + e), Math.max(R.y + y * s + e - p.y, 0, p.y - R.y - (y + 1) * s + e)) / (205 * (1 + S.spd / 100)) },
    tick(R, dt) {
      R.t -= dt; R.boom = Math.max(0, (R.boom || 0) - dt); if (R.t > 0) return; const x = Math.floor((p.x - R.x) / R.s), y = Math.floor((p.y - R.y) / R.s), ok = x === R.now[0] && y === R.now[1]; R.boom = .2; R.old = R.now; as('coin').tune([523, 587, 659, 784, 880, 988][R.n % 6]); bump(ok ? 1 : 7);
      if (!ok) { R.miss++; R.run = 0; ouch(roomDmg() * 1.1, Math.PI / 2, null, 'dance'); if (mode !== 'play') return } else { R.run = (R.run || 0) + 1; if (R.run % 5 === 0) { num(p.x, p.y - 30, `${R.run} in a row!`, '#ffdc7e', 1); cheerFor(.3) } }
      if (++R.n >= R.all) { if (!R.miss) { say('You didn’t miss a single step!', 1.8); spill(p.x, p.y, 12) } return finishStage() }
      R.back = R.now; R.now = R.next; R.next = this.roll(R, R.now); const h = Math.min(8, stage.lv + (stage.nite ? 1.5 : 0) + loopN()); R.t = R.m = Math.max((.98 - h * .04 - R.n * .009 * 20 / R.all) * ease(1, .82), this.walk(R, R.now) * 1.04 + ease(.11, .1))
    },
    floor(R) {
      const u = 1 - R.t / R.m, s = R.s, is = (q, x, y) => q && q[0] === x && q[1] === y; for (let x = 0; x < R.c; x++) for (let y = 0; y < R.r; y++) { const X = R.x + x * s, Y = R.y + y * s, ok = is(R.now, x, y), nx = is(R.next, x, y) && R.n < R.all - 1; g.globalAlpha = .55; g.fillStyle = '#140f26'; g.fillRect(X + 3, Y + 3, s - 6, s - 6); g.globalAlpha = ok ? .85 : nx ? .5 : .16 + u * u * .4; g.fillStyle = ok ? '#35d98a' : nx ? '#ffcf3c' : DANGER; g.fillRect(X + 3, Y + 3, s - 6, s - 6); if (R.boom > 0 && !is(R.old, x, y)) { g.globalAlpha = R.boom * 3; g.fillStyle = '#fff'; g.fillRect(X + 3, Y + 3, s - 6, s - 6) } g.globalAlpha = 1; g.strokeStyle = ok ? '#fff' : nx ? '#ffe98a' : '#6a3a52'; g.lineWidth = ok ? 6 : nx ? 5 : 2; if (nx) { g.setLineDash([14, 9]); g.lineDashOffset = -T * 60 } g.strokeRect(X + 6, Y + 6, s - 12, s - 12); g.setLineDash([]) }
      const cx = q => R.x + (q[0] + .5) * s, cy = q => R.y + (q[1] + .5) * s; meterArt(cx(R.now), cy(R.now), 40, 1 - u, '#fff'); if (R.n < R.all - 1) { const a = Math.atan2(cy(R.next) - cy(R.now), cx(R.next) - cx(R.now)); at((cx(R.now) + cx(R.next)) / 2, (cy(R.now) + cy(R.next)) / 2, () => { g.rotate(a); poly('#12182f', 'M-17 -16 L21 0 L-17 16 L-9 0Z'); poly('#ffe98a', 'M-12 -11 L15 0 L-12 11 L-6 0Z') }) }
    },
    goal: R => `${R.all - R.n} step${R.all - R.n === 1 ? '' : 's'} left`, points: () => []
  },
  /* they follow you in a line, like ducklings. Getting hit makes the last one run off */
  gather: {
    init(R) { R.home = { x: mapW / 2, y: mapH / 2 }; R.done = 0; R.tr = []; R.tT = 0; R.hp = p.hp; R.l = []; for (let i = 0; i < 6; i++) { let q; for (let k = 0; k < 60; k++) { q = openSpot(46, 240); if (!tucked(q.x, q.y) && Math.hypot(q.x - R.home.x, q.y - R.home.y) > 260 && R.l.every(o => Math.hypot(o.x - q.x, o.y - q.y) > 180)) break } R.l.push({ ...q, i }) } for (const o of rocks) if (Math.hypot(o.x - R.home.x, o.y - R.home.y) < o.r + 110) o.gone = 1; rocks = rocks.filter(o => !o.gone) },
    tick(R, dt) {
      crew(dt, 2.8, 2, 5); if ((R.tT -= dt) <= 0) { R.tT = .04; const q = R.tr[0]; if (!q || Math.hypot(q.x - p.x, q.y - p.y) > 5) { R.tr.unshift({ x: p.x, y: p.y }); R.tr.length = Math.min(R.tr.length, 90) } }
      const line = R.l.filter(q => q.on).sort((a, b) => a.on - b.on); if (p.hp < R.hp - 1 && line.length && !(R.sT > T)) { R.sT = T + 3; for (let i = 0, m = easeN(1, 3); i < m && line.length; i++) { const q = line.pop(), a = rnd(0, TAU); q.on = 0; q.no = 1; q.x = clamp(q.x + Math.cos(a) * 130, 70, mapW - 70); q.y = clamp(q.y + Math.sin(a) * 130, 90, mapH - 70); offRocks(q, 20); num(q.x, q.y - 26, 'It got scared!', '#ff9d84', 1); as('no').snd(500, .2, 'sine', .06, 250) } } R.hp = p.hp;
      for (const q of R.l) { q.no = Math.max(0, (q.no || 0) - dt); if (!q.on && !q.no && dist(q, p) < 54) { q.on = T; as('sapling').tune(659, 784); puff(q.x, q.y, '#c5e36b', 10) } } line.forEach((q, k) => { const t = R.tr[Math.min(R.tr.length - 1, (k + 1) * 6)]; if (t) { q.x += (t.x - q.x) * Math.min(1, dt * 11); q.y += (t.y - q.y) * Math.min(1, dt * 11) } });
      if (line.length && touches(R.home, 96)) { for (const q of line) q.off = 1; R.l = R.l.filter(q => !q.off); R.done += line.length; as('sapgot').tune(659, 880, 1109); ring(R.home.x, R.home.y, 100, '#c5e36b'); puff(R.home.x, R.home.y, '#c5e36b', 20, 240); spill(R.home.x, R.home.y + 60, line.length * (line.length > 2 ? 2 : 1)); heal(S.hp * .015 * line.length); if (line.length > 2) num(R.home.x, R.home.y - 50, `${line.length} at once!`, '#ffdc7e', 1) } if (!R.l.length) finishStage()
    },
    floor(R) { const q = R.home, on = R.l.some(o => o.on); if (on) glowAt(q.x, q.y, 170, '#c5e36b', .6); ell(q.x, q.y + 4, 100, 74, '#3c2a1c'); ell(q.x, q.y, 92, 67, '#6b4a2e'); for (const y of [-34, 0, 34]) line('#59391f', 7, q.x - 62, q.y + y, q.x + 62, q.y + y); g.strokeStyle = on ? '#ffdc7e' : '#8fbf5a'; g.lineWidth = on ? 6 : 4; g.setLineDash([12, 8]); g.lineDashOffset = -T * 30; g.beginPath(); g.ellipse(q.x, q.y, 104, 78, 0, 0, TAU); g.stroke(); g.setLineDash([]) },
    draw: R => [...R.l.map(q => [q.on ? q.y : q.y + 400 /* a lost one is always drawn in front of the furniture */, () => { shadow(q.x, q.y + 16, 16); if (!q.on) { glowAt(q.x, q.y, 60, '#c5e36b', .7); if (Math.sin(T * 3 + q.i) > .2) label('?', q.x + 16, q.y - 26, '#fff6e4') } pic('sprout', 44, q.y + 20 - Math.abs(Math.sin(T * (q.on ? 9 : 3) + q.i)) * 7, { x: q.x }) }]), ...Array.from({ length: R.done }, (_, i) => { const x = R.home.x - 48 + i % 3 * 48, y = R.home.y - 16 + (i / 3 | 0) * 36; return [y, () => pic('p_green', 46, y + 14, { x })] })],
    goal: R => { const n = R.l.filter(q => q.on).length; return n ? `Take them to the garden. ${n} ${n === 1 ? 'is' : 'are'} following you` : `${R.l.length} lost sapling${R.l.length === 1 ? '' : 's'} left` }, points: R => { const l = R.l.filter(q => !q.on); return l.length ? l : [R.home] }
  },
  fives: {
    init(R) { R.all = []; const n = 9; for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(-.2, .2), x = clamp(mapW / 2 + Math.cos(a) * mapW * .6, 60, mapW - 60), y = clamp(mapH / 2 + Math.sin(a) * mapH * .6, 76, mapH - 56); R.all.push({ x, y, i, k: pick(fansOf(levOf(A))) }) } for (const o of rocks) if (R.all.some(q => Math.hypot(q.x - o.x, q.y - o.y) < o.r + 50)) o.gone = 1; rocks = rocks.filter(o => !o.gone) },
    tick(R, dt) { crew(dt, 2.2, 2, 8); if ((R.cT = (R.cT || 0) - dt) <= 0) R.c = 0; for (const q of R.all) if (!q.got && dist(q, p) < 58) { q.got = 1; q.at = T; R.c = (R.c || 0) + 1; R.cT = 3.4; p.zip = Math.max(p.zip, 2); as('yes').tune(700 + R.c * 80, 900 + R.c * 90); ring(q.x, q.y, 56, '#ffdc7e'); num(q.x, q.y - 20, R.c > 1 ? `${R.c} in a row!` : 'High five!', '#ffdc7e', 1); if (R.c > 1) spill(q.x, q.y, Math.min(5, R.c)); for (const f of around(q.x, q.y, 110)) hurt(f, 1.5, { src: 'pop', kb: 380, ang: Math.atan2(f.y - q.y, f.x - q.x) }); heal(S.hp * .02); cheerFor(.3) } if (R.all.every(q => q.got)) finishStage() },
    floor(R) { if (R.c > 0) meterArt(p.x, p.y - 2, 40, R.cT / 3.4, '#ffdc7e'); for (const q of R.all) if (!q.got) { g.globalAlpha = .25 + Math.sin(T * 4 + q.i) * .08; ell(q.x, q.y + 10, 52, 40, '#ffdc7e'); g.globalAlpha = 1 } },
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
  if (o.mole === 1) { R.got++; puff(o.x, o.y, '#cdbcf5', 12); num(o.x, o.y - 40, '+1', '#ffdc7e'); as('takokill').snd(420, .12, 'square', .06, 220) } else { const lost = Math.min(5, R.got); R.got -= lost; num(o.x, o.y - 40, lost ? `-${lost} points` : 'Not that one!', '#ff9d84', 1); as('no').snd(140, .4, 'sawtooth', .07, 90); const f = { x: o.x, y: o.y, r: 12, kind: 'speaker', dmg: roomDmg(), dead: true }; puff(o.x, o.y, '#ff3b5c', 16); as('eboom').snd(120, .3, 'sawtooth', .09, 40); for (let i = 0; i < 12; i++) shoot(f, i / 12 * TAU, 185, 9) }
};
function roomTick(dt) { acting = null; if (stage.done) return tidyRoom(); if (!p.side) RULES[stage.type]?.tick?.(stage.R, dt) }
function roomFloor() { if (!stage.done && stage.R) RULES[stage.type]?.floor?.(stage.R) }
let roomBodies = () => !stage.R || p.side ? [] : stage.done ? leftovers() : RULES[stage.type]?.draw?.(stage.R) || [];
/* once a room is over, nothing in it moves anymore, so everything that belonged to it fades out in FADE seconds. That goes for every room, so a room never has to clean up after itself.
   Shots and warnings that were still on their way when it ended go too */
const FADE = .4; let fadeBuf = null;
function tidyRoom() { if (foes.some(f => !f.dead)) return; if (shots.some(s => !s.mine)) shots = shots.filter(s => s.mine); if (zones.length) zones = []; for (const o of pots) if (o.mole || o.look) o.gone = true }
function leftovers() {
  /* this goes by real time, so that it also fades while you're choosing a perk */ stage.over ??= performance.now(); const k = 1 - (performance.now() - stage.over) / 1000 / FADE, Q = RULES[stage.type]; if (k <= 0 || !Q?.draw && !Q?.floor) return [];
  return [[-1e9, () => {
    const was = g, c = fadeBuf ??= document.createElement('canvas'); if (c.width !== was.canvas.width || c.height !== was.canvas.height) { c.width = was.canvas.width; c.height = was.canvas.height }
    g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, c.width, c.height); g.setTransform(was.getTransform()); try { g.save(); Q.floor?.(stage.R); g.restore(); for (const [, f] of (Q.draw?.(stage.R) || []).sort((a, b) => a[0] - b[0])) { g.save(); f(); g.restore() } } catch { } finally { g = was }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = k; g.drawImage(c, 0, 0); g.restore()
  }]]
}

/* ---------- where to go next ---------- */
const WAYS = [[1, 5, 14], [2, 15], [3, 6, 16], [9, 17], [11, 10, 18], [4], null, [8], null];
/* every choice of levels has exactly one nightmare in it, and everything else is ordinary. The smallest show doesn't have any */
function dealNight(list) { const can = list.map((l, i) => canNight(l) ? i : -1).filter(i => i >= 0), n = p.steep >= NIGHT_STEEP && list.length > 1 && can.length ? pick(can) : -1; return list.map((l, i) => i === n ? 1 : 0) }
function nextGates() {
  const st = p.idx % STG, slot = p.idx / STG | 0, L = stage.level, x = mapW - 60, out = [], add = o => out.push(o), laneY = (l, L0) => mapH * (.5 + (l - L0) * (farSight() ? .185 : .26));
  if (st < STG - 1) {
    const C1 = p.map.cols[st + 1], L0 = st === STG - 2 ? MID : p.map.lane; for (const l of goesTo(p.map, st, p.map.lane, farSight())) { const c = C1[l]; add({ k: c.k, lane: l, s: REWARD[c.k]?.[1] || 'Coins next', more: ROOM[c.t].calm || c.t === 'boss' ? '' : ROOM[c.t].n + (c.t === 'duel' ? ', who has a crown' : CROWNED.has(c.t) && c.t !== 'hunt' ? ', with crowned foes' : ''), tw: c.tw, x, y: laneY(l, L0) }) }
    if (L === 5 && p.steep >= SIDE_STEEP && !p.touched && !p.side && !p.sawMirror && !ROOM[stage.type].calm) { add({ k: 'mirror', side: 'mirror', s: 'A strange pool', x: mapW * .66, y: 130 }); /* nothing should be standing in the pool */ rocks = rocks.filter(o => Math.hypot(o.x - mapW * .66, o.y - 130) > o.r * .8 + 60); tidyRocks() }
    return out;
  }
  if (p.side === 'first') add({ k: 'home', s: 'Go home' });
  else {
    const to = (l, night) => add({ k: 'gear', lv: l, night, s: levelAt(l, night).name, tw: null, warn: night ? 'Much harder, double boss rewards' : '' });
    if (slot === 6) { add({ k: 'home', s: 'Go home' }); if (!p.first) { add({ k: 'loop', loop: 1, s: 'Loop back to the start', more: 'Everything gets much harder, and there are far fewer coins' }); if (p.steep >= NIGHT_STEEP) add({ k: 'loop', loop: 1, night: 1, s: 'Loop back to a nightmare', more: 'Even harder, double boss rewards' }) } if (META.flags.cellar && p.steep >= SIDE_STEEP) { to(7); if (META.flags.sky && p.steep >= SKY_STEEP) add({ k: 'gear', lv: HEAVEN, s: LEVELS[HEAVEN].name, tw: null }) } } else if (L === HEAVEN) to(ARK); else if (slot >= 8) { add({ k: 'home', s: 'Go home' }); if (L === 8 && p.steep >= FIRST_STEEP && META.foes.mirror && META.foes.vesper && META.foes.dregs) add({ k: 'first', side: 'first', s: 'The sealed door' }) } else { const W0 = shuffle([...WAYS[slot]]), nt = dealNight(W0); W0.forEach((l, i) => to(l, nt[i])) }
    if (L === 9 && p.steep >= SIDE_STEEP && p.hives >= 3 && p.side !== 'vesper') add({ k: 'vesper', side: 'vesper', s: 'Loud buzzing', warn: stage.nite ? 'Much harder, double boss rewards' : '' });
  }
  const n = out.length; out.forEach((q, i) => { q.x = x; q.y = mapH * (n === 1 ? .5 : n === 2 ? .36 + i * .34 : n === 3 ? .27 + i * .235 : n === 4 ? .2 + i * .215 : .15 + i * .185) }); return out;
}
function throughGate(q) {
  sellLeft(); nearGate = null; if (q.k === 'home') { endRun(true); return } if (q.loop) { nextLoop(q.night); return }
  if (q.side) { p.reward = q.k; p.twist = null; p.side = q.side; if (q.side === 'mirror') p.sawMirror = true; if (q.side === 'vesper') p.hives = 0; loadStage(p.idx); return }
  p.side = null; if (q.lane !== undefined) { p.map.lane = q.lane; loadStage(p.idx + 1); return }
  p.reward = q.k; p.twist = null; const slot = (p.idx / STG | 0) + 1; p.route = p.route.slice(0, slot); p.route.push(q.lv); p.nite = (p.nite || []).slice(0, slot); p.nite[slot] = q.night ? 1 : 0; if (LEVELS[q.lv].road) deed('road'); if (p.won) say(LEVELS[q.lv].wind || q.lv === ARK ? 'You keep going, further up.' : 'You keep going, further down.', 1.2); loadStage(p.idx + 1);
}
