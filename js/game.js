/* Penlight Knights: rules, combat, stages. Drawing is in art.js and ui.js. */
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const store = { get(k) { try { return JSON.parse(localStorage.getItem('penlight3-' + k)) } catch { return null } }, set(k, v) { try { localStorage.setItem('penlight3-' + k, JSON.stringify(v)); if (saveBroken) { saveBroken = false; warnSave = 0 } return true } catch { if (!saveBroken) warnSave = 1; saveBroken = true; return false } } };
let saveBroken = false, warnSave = 0; /* set when the browser refuses to save, so that the player can be told once */

/* ---------- permanent save ---------- */
/* difficulty is named after the size of the show. The first secret boss needs a win at CELLAR_STEEP, and Miko needs that boss beaten at SKY_STEEP */
const SHOWS = ['Karaoke Stream', 'Debut Stream', '3D Showcase', 'Solo Live', 'Holo Fes', 'World Tour'], show = n => SHOWS[n] || SHOWS[0], CELLAR_STEEP = 2, SKY_STEEP = 4, /* nightmares start at the second show, and the places off the usual path start at the third */ NIGHT_STEEP = 1, SIDE_STEEP = 2, /* Sora. The way up to Kanata and Miko needs SKY_STEEP in every run, not just once */ FIRST_STEEP = 3;
const openDoors = m => { m.flags.cellar = !!(m.flags.steep2 || m.steepMax > CELLAR_STEEP || m.foes.dregs || m.foes.migo); m.flags.sky = !!(m.flags.sky || m.foes.migo) };
const freshMeta = () => ({ rev: 0, life: 0, coins: 0, pantry: {}, cards: {}, toys: {}, blends: {}, foes: {}, cups: { mint: 1 }, cup: 'mint', steamKills: 0, runs: 0, wins: 0, best: null, steepMax: 0, steep: 0, flags: {}, deep: 0, tool: 'spoon', tools: { spoon: 1 }, keep: 'button', plots: {}, bounty: [], bountyDone: 0, surv: 0, rush: 0, hero: {}, gear: {}, cur: {}, combos: {}, unl: {}, n: {}, beat: {}, v: 5 });
const coinText = n => `${n} coin${n === 1 ? '' : 's'}`;
/* coins were called pearls in saves until December 31. This moves them over, both in the saved progress and in a run that's waiting */
function coinsFrom(o) { if (o && o.pearls !== undefined) { o.coins = o.pearls; delete o.pearls } return o }
function runCoins(c) { const q = coinsFrom(c?.p); if (!q) return c; if (q.reward === 'pearls') q.reward = 'coins'; for (const col of q.map?.cols || []) for (const r of col) if (r?.k === 'pearls') r.k = 'coins'; return c }
let META = Object.assign(freshMeta(), coinsFrom(store.get('meta')) || {}), cp = runCoins(store.get('run2'));
function save() { META.rev++; store.set('meta', META); store.set('run2', cp) }
/* coins are scarcer now that there is more to buy: everything spent on the first set of upgrades comes back, and the total is halved to match */
function movePantry(m) { let n = 0; for (const k in OLD_PANTRY) for (let i = 0; i < (m.pantry[k] || 0); i++) n += OLD_PANTRY[k][i] || 0; m.moved = n > 0; m.coins = Math.round((m.coins + n) / 2); m.pantry = {}; m.v = 3 }
const canBuy = u => !u.need || u.need.some(pan);
const pan = id => META.pantry[id] || 0;
const depth = () => p.mode === 'endless' ? p.clock / 24 * (1 + p.clock / 900) : p.mode === 'rush' ? 2 + p.tour * 2.3  : p.loop ? 20 + (p.loop - 1) * 13 + (p.idx + 1) * 1.85 / STG : Math.max(0, (p.idx + 1) * 3 / STG - 1), kp = id => p.keep === id, tool = () => TOOLS.find(t => t.id === p.tool) || TOOLS[0], live = () => mode === 'play' || mode === 'hub';

/* ---------- state ---------- */
let mode = 'title', p, A = LEVELS[0], S = {}, mapW = 1500, mapH = 1050, foes = [], shots = [], fx = [], nums = [], drops = [], rocks = [], zones = [], clouds = [], patches = [], pots = [], gates = [], poi = null, chest = null, boss = null, stage = {}, later = [], sprigs = [], cam = { x: 0, y: 0 }, shake = 0, stop = 0, T = 0, W = 0, H = 0, Z = 1, aim = { x: 1, y: 0 }, toasts = [], toastT = 0;
const keys = {}, mouse = { x: 0, y: 0, down: false }, joy = { id: null, x: 0, y: 0, ox: 0, oy: 0 }; let touchAtk = false, newCups = [];
const after = (t, f) => later.push({ t, f });
const say = (s, t = 2) => { toasts.push([s, t]); if (toasts.length > 3) toasts.splice(1, toasts.length - 3) };

const newPlayer = () => ({ mode: 'main', v: 2, route: [0], nite: [0], map: null, side: null, cur: [], seenC: [], combos: {}, star: starred(META.tool), jaw: 0, spent: 0, grow: 0, stamps: 0, bakes: 0, die: null, twist: null, hives: 0, won: false, clock: 0, tour: 0, tool: META.tool, keep: META.keep, thumb: -1,  x: 0, y: 0, r: 17, face: 1, hp: 1, steam: 30, lv: 1, xp: 0, tea: 0, perks: {}, gear: { spoon: null, saucer: null, charm: null }, seen: [], cup: META.cup, steep: META.steep, idx: 0, reward: 'curio', coins: 0, earned: 0, frac: 0, rerolls: pan('reroll') + pan('reroll2') * 2 + (META.keep === 'button' ? 1 : 0), banish: pan('nope'), gone: [], glue: pan('glue'), pact: 0, picks: pan('head') + (META.cup === 'deepc' ? 1 : 0), kills: 0, time: 0, kc: 0, blends: {} });
const transient = () => ({ cd: 0, combo: 0, comboT: 0, sw: 0, swMax: .2, swA: 0, dash: 0, dashN: S.dashes, dashR: 0, inv: 1, vx: 0, vy: 0, mx: 0, my: 0, rush: 0, sure: false, warm: 0, zip: 0, rh: 0, rhT: 0, tp: 0, tpT: 0, daze: 0, sting: 0, lid: S.lid > 0 || S.lid === true || kp('ribbon'), bell: false, sp: 0, lidT: 0, cream: Math.max(S.hp * nodeSum('padStart') / 100, uniq('stand') ? S.hp * .15 : 0), rush2: 0, sewn: 0, boost: 0, shock: false, glow: 0, dust: 0, recoil: 0, rageN: 0, pals: [], lunge: null, leap: null, spin: 0, ram: 0, ramK: 0, shade: 0, shadeN: 0, tstop: 0, chg: 0, rollK: 1, form: p.form || 0, z: 0, bees: [], leafA: 0, focus: null, touched: false });
const pk = id => p.perks[id] || 0;

/* the balance between characters. The first three numbers are how hard she hits up to level 5, at level 13, and from level 22 on, compared with what her weapon says. It changes evenly in between.
   The fourth is how much her special gains when it hasn't been used for REST seconds (see rested). Measured with tests/balance.py: melee characters should do clearly more than ranged ones,
   because they can't always stand next to a boss */
const REST = 3, TUNE = {
  spoon: [1.2, 0.95, 0.95, 2], fork: [0.9, 0.82, 0.88, 1.6], pin: [1.35, 1.23, 0.95, 0.4], knives: [0.9, 1.04, 0.84, 0.3], straw: [1.15, 0.79, 0.58, 0.3], dino: [1.25, 1.19, 1.4, 1.4], witch: [1.05, 0.96, 0.74, 0.7], nurse: [1.15, 1.12, 0.98, 0.8], mad: [0.92, 0.92, 0.7, 0.5], vamp: [0.95, 1.02, 1.36, 2.2],
  kronii: [1.05, 1.18, 1.65, 2], fauna: [1.05, 1.4, 1.85, 2], mumei: [0.95, 0.89, 1.15, 1.6], bae: [1.2, 1.79, 1.75, 1.4], irys: [1, 0.83, 0.9, 1.4], sana: [1.05, 1.08, 1.55, 1.6], medusa: [0.95, 1.15, 1.55, 2.4], cat: [0.9, 0.77, 0.69, 0.9], hood: [0.95, 1.18, 1.7, 2], spider: [1.1, 0.97, 1.2, 1.6], nun: [1.05, 1.26, 1.3, 2.2]
}, tuneOf = lv => { const t = TUNE[p.tool]; return !t ? 1 : lv < 13 ? t[0] + (t[1] - t[0]) * Math.max(0, lv - 5) / 8 : t[1] + (t[2] - t[1]) * Math.min(1, (lv - 13) / 9) };
/* A special that has had time to rest hits much harder, and more so the further into a run it is. Using it again sooner is always allowed, and just gives a smaller part of the bonus.
   This is what makes a special worth building around before there's enough energy to use it several times a second */
const rested = () => { const gap = T - (Q.spAt ?? -99); return gap < 0 ? 1 : Math.min(1, gap / (uniq('cclock') ? 1 : REST)) }, restK = r => 1 + r * (TUNE[p.tool]?.[3] ?? 1) * (.5 + .05 * Math.min(30, p.lv));

function recalc() {
  readNodes();
  const G = k => { let v = 0; for (const s in p.gear) v += worn(s)?.fx?.[k] || 0; return v }, cup = c => p.cup === c;
  const s = S = {}, N = nodeSum, H = tool();
  let hp = H.hp + N('hp') + (p.lv - 1) * 4 + pk('hp') * 22 + pan('hp') * 8 + cardGive(0) + toyGive('h') + (cup('brush') ? 20 : 0) + (cup('ark') ? 35 : 0) - p.pact * 12;
  hp *= 1 + (G('hpp') + pan('kiln') * 4 + pan('proof') * 12) / 100; if (cup('glass')) hp *= .5; if (cup('firstc')) hp *= 1.15; const U = tool(), tw = p.twist;
  s.hp = Math.max(20, Math.round(hp));
  s.dmg = 14 + N('dmg') + (p.lv - 1) * 1.1 + pk('dmg') * 4 + pan('dmg') + pk('iron') * s.hp / 22 + N('hpDmg') * s.hp / 100;
  s.dmg *= 1 + G('dmgp') / 100; if (cup('glass')) s.dmg *= 1.45; if (cup('firstc')) s.dmg *= 1.15; if (tw === 'thin') s.dmg *= 1.5;
  s.dmg *= (1 + p.lv * .003 * pan('habit')) * (1 + pan('heir') * .15) * tuneOf(p.lv);
  s.guard = Math.min(65, H.guard + N('guard') + pk('guard') * 7 + G('guard') + pan('glaze') * 3 + (cup('wax') ? 10 : 0));
  s.cardD = (cardGive(1) + toyGive('d')) / 100; s.crit = 5 + cardGive(3) + toyGive('k') + N('crit') + pk('crit') * 10 + G('crit') + pan('eye') * 3 + (cup('night') ? 8 : 0) + (cup('ark') ? 3.5 : 0) + (U.crit || 0); s.critx = 2 + pk('critd') * .4 + (cup('royal') ? .4 : 0) + pan('edge') * .12 + N('critx');
  s.haste = toyGive('s') + N('haste') + pan('quick') * 4 + pk('haste') * 12 + G('haste') + (kp('roast') ? 20 : 0) + (cup('demi') ? 12 : 0); s.spd = toyGive('m') + H.spd + pan('step') * 3 + N('spd') + pk('spd') * 8 + G('spd') + (tw === 'sugar' ? 25 : 0); s.reach = 72 * U.reach * (1 + pk('reach') * .18 + (N('reach') + G('reachp')) / 100);
  s.steam = 6 + N('steam') + G('steam'); s.regen = 3 + N('regen') + G('regen') + pk('simmer') * 3 + pan('stove') * .7; s.cost = Math.max(8, H.cost - pk('cheap') * 6 - G('cost') - pan('valve') - N('cost'));
  s.boil = 2.2 * (1 + N('boil') / 100 + pk('big') * .25 + (G('boil') + pan('flame') * 6) / 100 + (cup('copper') ? .2 : 0)); s.size = 1 + pk('big') * .15 + N('size') / 100; s.burstR = ({ spoon: 125, fork: 190, pin: 150, knives: 80, straw: 260 }[H.id] || H.burst) * s.size;
  /* what makes followers hit harder is added up, never multiplied, and settled at the end of curioCalc */ s.friend = 1 + pk('jelly') * .25 + N('friendN') / 100 + pan('company') * .08; s.dmg0 = (14 + (p.lv - 1) * 1.1 + pan('dmg')) * tuneOf(p.lv); s.slide = 1; s.trail = pk('trail') + (uniq('wheel') ? 1 : 0) + N('trail'); s.chill = pk('frost') || pk('snap') || pk('sleet') || uniq('salt') || uniq('globe'); s.lid = pk('lid') || uniq('butter'); s.sip = pk('sip') * 2 + G('sip') + N('sip'); s.brew = .4 * (cup('berry') ? 1.25 : 1) * (kp('roast') ? .6 : 1) * (1 + (N('brew') + G('brew') + pan('leaves') * 8) / 100);
  s.tea = 2 + N('tea') + G('tea') + pk('tea') + pan('pot'); s.dashes = 1 + pk('slick'); s.dashCd = .85 * (1 - pk('glide') * .15) * (1 - pan('wax') * .07) * (cup('lily') ? .85 : 1) * (1 - N('dash') / 100) * (1 - G('dash') / 100); s.dashT = .19 * (1 + pk('glide') * .2);
  s.luck = pk('luck') + pan('keen') * .7; /* everything that gets you more coins is added up and never multiplied, and that includes the show and what a foe drops (see kill) */ s.coin = 1 + pk('luck') * .12 + pan('sieve') * .06 + G('coin') / 100 + (cardGive(2) + toyGive('c')) / 100 + (cup('damask') ? .25 : 0) + p.steep * .2 + (tw === 'gold' ? 1 : 0); s.magnet = 85 + pan('magnet') * 60 + G('magnet');
  s.bees = pk('bee') + (cup('comb') ? 1 : 0) + (uniq('beepin') ? 1 : 0) + (uniq('sbee') ? 3 : 0); s.leaves = pk('leaf') * 2 + (uniq('leafpin') ? 2 : 0); s.lidT = Math.min(uniq('butter') ? 15 : 99, pk('lid') ? 17 - pk('lid') * 3 : 99);
  curioCalc(s); perkCalc(s); gearCalc(s);
  if (p.more) { s.dmg *= 1 + more('pow') * .1; s.hp = Math.round(s.hp * (1 + more('vit') * .1)); s.haste += more('swi') * 8 }
  s.b = {}; const have = { ...p.perks }; if (s.bees) have.bee = 1; if (s.leaves) have.leaf = 1; if (s.trail) have.trail = 1; if (uniq('salt')) have.frost = 1;
  for (const b of BLENDS) if ((!b.hero || b.hero === p.tool) && b.need.every(n => have[n])) { s.b[b.id] = true; if (!p.blends[b.id]) { p.blends[b.id] = 1; const isNew = !META.blends[b.id]; META.blends[b.id] = 1; say(`${isNew ? 'New duet' : 'Duet'}: ${b.n}. ${tx(b.d)}`, 4.5); as('combo').tune(659, 784, 988, 1319); deed('blend', Object.keys(p.blends).length); if (isNew) checkCups() } }
  STYLE[p.tool]?.calc?.(s); p.hp = Math.min(p.hp, s.hp);
}
/* followers only get a part of the bonuses that you collect for your own attacks */
const followPower = () => { const P = power(); return P > S.dmg0 ? S.dmg0 + (P - S.dmg0) * .65 : P };
const power = () => S.dmg * (1 + (S.cardD || 0)) * (1 + p.rh * .03) * (p.warm > 0 ? 1 + pk('warm') * .35 : 1) * (p.cup === 'seam' && p.hp < S.hp / 3 ? 1.3 : 1) * (S.b.crust && p.cream > 0 ? 1.2 : 1) * (1 + Math.min(pk('purse') * .15, pk('purse') ? (p.coins + (X.spender ? p.spent : 0)) / 1000 : 0) + (uniq('gilded') ? Math.min(.4, (p.coins + (X.spender ? p.spent : 0)) / 500) : 0)) * (uniq('timer') && p.time - stage.t0 < 12 ? 1.45 : 1) * curioPower() * nodePower() * (p.glow > 0 ? 1 + .1 * pk('glow') : 1) * (1 + Math.min(.25 * pk('crowd'), .03 * pk('crowd') * (S.bees + S.leaves / 2 + S.pals.length)));
const need = () => (p.mode === 'main' ? 74 + p.lv * 64 : 38 + p.lv * 25) + (p.mode === 'endless' ? Math.max(0, p.lv - 22) ** 2 * 14 : 0) + (p.loop ? Math.max(0, p.lv - 28) ** 2 * 22 : 0);
function heal(n, show) { if (C.plaster) n *= 1.5; const room = S.hp - p.hp; p.hp = Math.min(S.hp, p.hp + n); if (n > room) perkOver(n - Math.max(0, room)); if (S.b.cream && n > room) p.cream = Math.min(Math.max(60, p.cream), p.cream + n - Math.max(0, room)); if (show) num(p.x, p.y, '+' + Math.round(n), '#a9e6cd', 1) }

/* ---------- building a stage ---------- */
let ground;
function paintGround() { mosaicFloor() }
/* how many times faster foes arrive in survive stages: 1 in the first level, 3 by the seventh and in loops, 5 in the bonus levels */
const rush3 = () => p.side ? 1 : stage.lv >= 7 ? 5 : p.loop ? 3 : 1 + stage.lv / 3, crowdPay = f => f.called && stage.type === 'survive' ? (rush3() * comeK()) ** -.6 : f.called ? (comeK() * stageK()) ** -.6 : 1, TAKOS = ['bag', 'bubble', 'gust', 'halo'];
const LATE = () => p.mode === 'main' && !p.side ? p.loop ? 3 : Math.min(3, Math.max(0, (p.idx / STG | 0) - 3)) : 0; /* the last levels are busier and quicker */
const lateHp = d => 1 + Math.max(0, Math.min(d, 22) - 3) * .055; /* the further in you are, the more this adds */
const scaleHp = () => { const d = depth(); return lateHp(d) * (1 + d * .2 + d * d * .02) * (1 + Math.max(0, d - 4) * .05) * (d > 11.4 ? 1.12 + (Math.min(d, 26) - 11.4) * .015 : 1) * ofShow(SHOW_HP) * loopHp() * Math.sqrt(fever()) }, fever = () => p.mode === 'endless' ? (1 + Math.max(0, p.clock - 240) / 300) * 2 ** (Math.max(0, p.clock - 600) / 110) : 1, scaleDmg = () => { const d = p.loop ? 20 : depth(); return (1 + d * .142) * (1 + Math.max(0, d - 7) * .1) * (p.loop ? (1 + (depth() - 20) * .03) * loopDmg() : 1) * ofShow(SHOW_DMG) * fever() };
function foe(kind, x, y, camp, elite) {
  const f = FOES[kind], B = f.boss; let hp = kind === 'dummy' ? 1e9 : B ? along(BOSS_HP, Math.max(depth(), p.mode === 'main' ? f.at : 0)) * (1 + Math.max(0, Math.min(f.at, 26) - 3) * .034) * f.hard * /* the bosses that you go looking for. The Rematch doesn't use this */ (p.mode === 'main' && f.deep || 1) * ofShow(OWN_MIKO.has(kind) ? SHOW_MIKO : SHOW_BOSS) * loopHp() : f.hp * scaleHp() * (elite ? 6.2 : 1), dmg = B ? along(BOSS_DMG, Math.max(depth(), p.mode === 'main' ? f.at : 0)) * (f.secret ? 1.25 : 1) * (f.bite || 1) * (OWN_MIKO.has(kind) ? 1 + p.steep * .12 : ofShow(SHOW_DMG)) * loopDmg() * fever() : f.dmg * scaleDmg() * (elite ? 1.45 : 1);
  if (stage.nite && !B) hp *= 1.15; return { kind, x, y, r: f.r * (elite ? 1.4 : 1), hp, max: hp, dmg, spd: elite ? f.spd : walkFor(kind, f.spd), xp: f.xp * (1 + depth() * .11)  * (elite ? 3.75 : 1), camp, elite, mod: elite ? pick(Object.keys(MODS)) : null, st: 'idle', t: rnd(0, 1), kx: 0, ky: 0, hit: 0, face: -1, look: Math.PI, ph: rnd(0, 9), z: 0, sc: 0, scT: 0, ch: 0, chT: 0, ice: 0, slow: 0, stun: 0, tof: 0, leafCd: 0, fuse: 0 };
}
const isBoss = f => !!FOES[f.kind].boss, BIG = q => !['ant', 'puff', 'berry', 'bubble', 'shade'].includes(q);
const clear = (x, y, r) => rocks.every(o => Math.hypot(o.x - x, o.y - y) > o.r + r);
/* true when something tall would be drawn in front of this place */
const tucked = (x, y) => rocks.some(o => Math.abs(o.x - x) < o.r + 40 && o.y > y - 6 && o.y - y < 150);
function openSpot(r, from = 200) { for (let i = 0; i < 80; i++) { const x = rnd(90, mapW - 150), y = rnd(100, mapH - 80); if (Math.hypot(x - p.x, y - p.y) > from && clear(x, y, r) && (i > 55 || !tucked(x, y)) && (i > 70 || freeOf(x, y, r)) && (!chest || Math.hypot(chest.x - x, chest.y - y) > 110) && (!poi || Math.hypot(poi.x - x, poi.y - y) > 130)) return { x, y } } return { x: mapW / 2, y: 120 } }
function wipe() { foes = []; shots = []; fx = []; nums = []; drops = []; zones = []; clouds = []; rocks = []; patches = []; pots = []; gates = []; later = []; sprigs = []; sprouts = []; beams = []; wind = null; flood = null; bolts = []; toasts2 = []; traps = []; poi = chest = boss = null; stop = 0 }
function hedge(n, ok) { for (let k = 0, t = 0; k < n && t < 900; t++) { const x = rnd(60, mapW - 60), y = rnd(75, mapH - 50), r = rnd(24, 42); if (Math.hypot(x - p.x, y - p.y) < 180 || !ok(x, y) || !clear(x, y, r + 52)) continue; rocks.push({ x, y, r, k: Math.random() < (A.dark ? .5 : .3) ? 'lamp' : 'bush', s: rnd(0, 9) }); k++ } }
function sow() { if (!A.patch) return; const few = { toad: 9, stream: 6, swirl: 5 }[A.patch] || 7; for (let i = 0; i < few; i++) { const s = openSpot(50, 190); patches.push({ k: A.patch, ...s, r: A.patch === 'toad' ? 27 : rnd(46, 70), t: rnd(0, 4), a: rnd(0, TAU) }) } }
const swarm = () => { for (let i = 0; i < S.bees; i++) p.bees.push({ x: p.x, y: p.y - 30, cd: rnd(.3, 1), a: i }) };
function summonBoss(kind, delay = 1.6) { after(delay, () => { boss = foe(kind, mapW * .7, mapH / 2, 'b'); boss.st = 'rest'; boss.t = 1.4; foes.push(boss); say(FOES[kind].n, 2.4); as(SET.posts && POSTS['b_' + baseKind(kind)] ? 'none' : 'boss').snd(150, .8, 'sawtooth', .13, 420); bump(12) }) }

const SIDE = { mirror: { n: 'The Still Pool', lv: 5 }, vesper: { n: 'Watame’s Hive', lv: 1 }, first: { n: 'The First Stage', lv: 4 } };
/* the Endurance Stream and the Rematch share one round arena that keeps changing */
function loadArena() {
  A = LEVELS[p.mode === 'rush' ? tourLevel() : 0]; [mapW, mapH] = [1400, 1020]; wipe(); boss = null; stage = { type: p.mode, lv: 0, st: 0, done: false, t: 0, spawn: 2, bossAt: 100, turn: 60, chestAt: 40, fights: 0, t0: p.time };
  recalc(); Object.assign(p, transient(), { x: mapW / 2, y: mapH / 2 }); paintGround(); hedge(9, (x, y) => Math.hypot(x - mapW / 2, y - mapH / 2) > 260); sow(); swarm(); for (let i = 0; i < 8; i++) pots.push({ ...openSpot(24, 0) }); cam.x = p.x; cam.y = p.y; mode = 'play'; offerGear(p.x, p.y - 120, 3, p.mode === 'rush' ? 1 : 0); onStageStart(); if (p.mode === 'rush') offerCurio(p.x, p.y + 130, 3, 1); else offerCurio(p.x, p.y + 130, 3, 0); curioRow();
  if (p.mode === 'rush') { say(`You have ${tourList().length} bosses to beat, one after another.`, 2.6); stage.wait = 2.5 } else say('See how long you can survive in the Endurance Stream!', 3);
}
const tourNext = () => { const l = levOf(A) + 1; return l >= LEVELS.length || l === SUN ? 0 : isSky(l) && !META.foes.migo ? 14 : l }, tourList = () => TOUR.filter(k => META.foes[k]), tourLevel = () => Math.max(0, LEVELS.findIndex(l => l.boss === tourList()[p.tour]));
function turnPage(l) { stage.t0 = p.time; A = LEVELS[l]; paintGround(); patches = []; sow(); ring(p.x, p.y, 420, '#fff6e4'); say(`The stream moves to ${A.name}.`, 2) }
function arenaTick(dt) {
  p.clock += dt; stage.lv = depth() / 3;
  if (p.mode === 'rush') { if (!boss && (stage.wait -= dt) <= 0 && !p.picks) { const l = tourList(); if (p.tour >= l.length) { endRun(true); return } if (stage.fights++) turnPage(tourLevel()); stage.wait = 1e9; stage.t0 = p.time; summonBoss(l[p.tour], 1) } return }
  if ((stage.spawn -= dt) <= 0) { const cap = Math.min(24, 7 + depth() * 1.1) * roomK() * (boss ? .5 : 1); stage.spawn = Math.max(.9, 2.7 - depth() * .07) / comeK(); if (foes.length < cap) for (let i = 0; i < 2 + Math.min(3, depth() / 5 | 0); i++) callFoe(pick(A.kinds), edge(), Math.random() < .03 + depth() * .003) }
  if (p.clock > stage.turn && !boss) { stage.turn += 60; turnPage(tourNext()) }
  if (p.clock > stage.chestAt) { stage.chestAt += 45; chest = null; chest = { ...roomySpot(62, 104, 0), open: false, cur: Math.random() < .5 }; say('A chest has appeared.', 1.4) }
  if (p.clock > stage.bossAt && !boss) { stage.bossAt = p.clock + 80; summonBoss(TOUR[stage.fights++ % TOUR.length], .6) }
  if (p.clock > META.surv) META.surv = Math.floor(p.clock); if ((stage.tick = (stage.tick || 0) - dt) <= 0) { stage.tick = 5; deed('surv', p.clock); checkCups() }
}

function finishStage() {
  if (stage.done) return; stage.done = true; shots = shots.filter(s => s.mine); zones = []; sprigs = []; beams = []; wind = null; onStageClear();
  for (const f of foes) if (!f.dead) { f.dead = true; puff(f.x, f.y, '#fff6e4', 8) }
  for (const d of drops) d.pull = true;
  if (!p.touched) { META.flags.flawless = true; deed('flawless') } deed('stage'); bond(7); if (p.tool !== 'spoon') deed('friendstage'); if (p.twist) { deed('twist'); if (kp('ticket')) spill(p.x, p.y, 25) } checkCups();
  const B = stage.type === 'boss'; as('clear').tune(523, 659, 784, 1047); heal(S.hp * ((B ? .35 : .12) + pan('bandage') * .03)); B ? fillTea() : moreTea();
  const R = B ? 'boss' : p.reward; say('You cleared the room!', 1.4);
  if (R === 'perk') p.picks++;
  else if (R === 'gear') offerGear(byPortal(0), 0, 3, 0);
  else if (R === 'curio') offerCurio(byPortal(0), 0, 2, 0);
  else if (R === 'coins') spill(p.x, p.y, 20 + stage.lv * 4);
  else { const N = stage.nite ? 2 : 1; p.picks += ((p.side ? 2 : 1) + (uniq('candle') ? 1 : 0)) * N; for (let i = 0; i < N; i++) offerCurio(byPortal(-i), 0, 3 + pan('display'), p.side ? 2 : 1); if (p.side) offerGear(byPortal(1), 0, 3, 1); if (stage.nite) offerGear(byPortal(p.side ? 2 : 1), 0, 2, 1); if (pan('open') && !p.side && [2, 5].includes(stage.lv)) p.picks++; if (LEVELS[stage.level].road && !p.side) p.picks += N }
  if (p.loop && ![1, 3].includes(stage.st)) p.picks++; if (p.twist === 'crowd') drop(byPortal(1), 0, 1); if (uniq('picnic')) heal(S.hp * .12, 1); if (pk('save')) { const n = Math.round(Math.min(12 * pk('save'), p.coins * .1 | 0) * loopPay()); if (n) { p.coins += n; p.earned += n } }
  /* everything that this room paid goes straight to you, a few coins at a time so that you can hear them */ let c = 0; for (const d of drops) if (d.coin && d.t < .06) d.on = Math.min(.6, c++ * .04);
  roomPay(R); if (B && !p.side && stage.level === 4 && !p.won) crowned();
  gates = nextGates();
}
/* the first time Suisei falls in a run, the run counts as won, whatever happens after */
function roomPay(R) { const n = ROOM[stage.type]?.pay; const n2 = RULES[stage.type]?.pay?.(stage.R) ?? n; if (n && p.mode === 'main') gain(n2 * 13 * (1 + depth() * .11)) } /* rooms without many foes in them still teach you something */
function crowned() { p.won = true; META.wins++; bondOf(p.tool).wins++; if (p.steep >= CAP_STEEP && !bondOf(p.tool).crown) { bondOf(p.tool).crown = 1; say(`${tool().who} has unlocked their final skills! You can find them at the bottom of their tree.`, 4.5) } p.first = META.wins === 1; p.rec = !META.best || p.time < META.best; if (p.rec) META.best = Math.round(p.time); if (p.steep >= META.steepMax && META.steepMax < 5) META.steepMax = p.steep + 1; if (p.steep >= CELLAR_STEEP && !META.flags.cellar) { META.flags.cellar = true; p.opened = true; say('A trapdoor has opened under Comet Court. There’s a new gate leading down.', 4) } }
let nearGate = null;
/* the action button: items first, then gates */
function useThing() { if (mode !== 'play') return; if (nearItem) { nearItem.cur ? takeCurio(nearItem) : takeGear(nearItem) } else if (nearGate) throughGate(nearGate) }
/* gear can be sold on the spot. Better gear sells for more, but even the best is worth less than what a coin room gives you, and less than it costs at the stall */
const gearPrice = id => Math.max(1, Math.round(([5, 10, 16][GEAR_BY[id].r] + Math.min(8, stage.lv || 0) * 2) * loopPay()));
function sellGear() { const d = nearItem; if (mode !== 'play' || !d?.item || d.got) return; const n = gearPrice(d.item); d.got = true; if (d.set) for (const q of drops) if (q.set === d.set) q.got = true; p.coins += n; p.earned += n; deed('coin', n); as('coin').tune(784, 988, 1319); puff(d.x, d.y, '#ffdc7e', 16); nearItem = null; drops = drops.filter(q => !q.got) }

/* ---------- effects ---------- */
const bump = n => { shake = Math.max(shake, n * SET.shake) };
function puff(x, y, c, n = 8, s = 130, r = 5) { if (fx.length > 260) return; for (let i = 0; i < n; i++) { const a = rnd(0, TAU), v = rnd(.3, 1) * s; fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, c, r: rnd(.5, 1) * r, t: rnd(.3, .7), m: .7 }) } }
function ring(x, y, R, c = '#e6fbff') { fx.push({ ring: R, x, y, t: .4, m: .4, c }) }
function num(x, y, s, c, big) { if (typeof s === 'number' && c !== '#ff9d84' && (SET.nums === 'off' || (SET.nums === 'crit' && !big))) return;
  /* quick hits on the same foe add up into one number instead of making a pile */ if (typeof s === 'number' && !big) { const o = nums.find(q => q.y0 !== undefined && q.c === c && T - q.at < .4 && Math.abs(q.x0 - x) < 22 && Math.abs(q.y0 - y) < 22); if (o) { o.s += s; o.t = Math.max(o.t, .6); return } }
  if (nums.length < (boss ? (big ? 34 : 18) : 60)) nums.push({ x: x + rnd(-8, 8), y: y - 26, x0: x, y0: typeof s === 'number' ? y : undefined, at: T, s, c, t: .8, big }) }
function spill(x, y, n, whole) { if (loopN() && !whole) { n *= loopPay(); n = (n | 0) + (Math.random() < n % 1 ? 1 : 0) } while (n > 0) { const v = n >= 10 ? 5 : 1; n -= v; const a = rnd(0, TAU), s = rnd(40, 150); drops.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, coin: v, t: 0 }) } }
function gain(n) { n *= 1 + .1 * pk('xlearn'); if (p.mode === 'main') n *= .74; p.xp += n / (1 + LATE() * .16) * (p.twist === 'mist' ? 1.35 : 1); while (p.xp >= need()) { p.xp -= need(); p.lv++; deed('lv', p.lv); p.picks++; recalc(); heal(S.hp * .1) } }

/* ---------- clearing away enemy shots ----------
   Everything that deletes or returns enemy shots goes through here, so that nothing can keep you safe all the time.
   Each kind has its own rest: specials share one, slides share one, and so do swings. */
let clearAt = {}; /* the short moment of safety after some moves has a rest too */
const grace = t => { if ((clearAt.grace || 0) > T) return; clearAt.grace = T + 1.2; p.inv = Math.max(p.inv, t) };
 const CLEAR_REST = { special: 1.2, slide: 1.2, swing: 1.2 };
const canClear = k => !((clearAt[k] || 0) > T);
function clearShots(k, hits, each) { if (!canClear(k)) return 0; let n = 0; for (const s of shots) if (!s.mine && hits(s)) { n++; if (each) each(s, n); else s.t = 0 } if (n) clearAt[k] = T + CLEAR_REST[k]; shots = shots.filter(s => s.mine || s.t > 0); return n }

/* ---------- hurting foes ---------- */
function hurt(f, m, o = {}) {
  if (f.dead || f.ghost > 0) return 0; if (f.safe || f.shield > 0) { if (!(f.safeT > T)) { f.safeT = T + .7; num(f.x + rnd(-40, 40), f.y - f.r, 'Protected', '#ffdc7e', 1); as('clank').snd(1300, .08, 'sine', .04, 900) } return 0 } const src = o.src || 'spoon', ang = o.ang ?? Math.atan2(f.y - p.y, f.x - p.x);
  const beat = C.metro && (src === 'spoon' || src === 'steam') && (p.mt = (p.mt || 0) + 1) % (X.intime ? 2 : 4) === 0, rage = p.rageN > 0 && src === 'spoon' && !o.echo; if (rage) p.rageN--;
  const cc = S.crit + (uniq('atako') ? p.clue || 0 : 0) + (o.plus || 0) + (f.rival ? 20 : 0), can = NS.kCrit || src === 'spoon' || src === 'slide' || o.plus > 0 || (o.bee && S.b.court); let cn = o.sure || beat || rage ? 1 : 0; if (can) cn = Math.max(cn, NS.kCrit ? Math.min(5, (cc / 100 | 0) + (Math.random() * 100 < cc % 100 ? 1 : 0)) : Math.random() * 100 < cc ? 1 : 0); const weak = ['toss', 'pop', 'zap', 'friend', 'cold'].includes(src); if (cn > 1 && weak) cn = 1; const crit = cn > 0;
  let d = ((src === 'friend' ? followPower() : power()) * m + (o.flat || 0)) * rnd(.92, 1.08) * (1 + (S.critx - 1) * cn * (weak && NS.kCrit ? .5 : 1)) * nodeHurt(f, src, o);
  if (f.ice > 0) d *= (isBoss(f) ? 1.35 : 1.1) + .3 * pk('shatter'); else if (f.ch > 0 && pk('shatter')) d *= 1 + .1 * pk('shatter'); if ((f.ice > 0 || f.ch > 0) && pk('frost')) d *= 1 + .08 * pk('frost'); if (uniq('oyster') && src === 'spoon' && f.hp >= f.max) d *= 1.6; if (uniq('tongs') && (f.ice > 0 || f.slow > 0 || f.ch > 0)) d *= 1.4;
  if (src === 'toss' || src === 'pop' || src === 'zap') d *= curK();
  /* close fighting is the riskiest way to play, so it grows the most over a run */ if (src === 'spoon' && !o.far && !tool().shot) d *= 1 + (p.lv - 1) * .02;
  d *= curioHit(f, src) * farSoft(f); if (isBoss(f) && pan('giant')) d *= 1 + pan('giant') * .06; if (C.dustpan && f.hp < f.max * (X.clean ? .3 : .15)) d = isBoss(f) || f.kind === 'dummy' ? d * 1.35 : Math.max(d, f.hp);
  if (X.thread2 && src === 'steam') d *= 1.4; if (pk('finish') && f.hp < f.max * .25) d *= 1 + .2 * pk('finish'); if (S.b.spotless && crit && !isBoss(f) && !f.elite && f.kind !== 'dummy' && f.hp < f.max * .25) d = Math.max(d, f.hp);
  if (f.mod === 'crusty') d *= .62; if (f.kind === 'whisk' && f.st === 'rest') d *= 1.3; if (f.tof > 0) d *= 1.4; if (f.elite && kp('crown')) d *= 1.3; if (f.tough > 0 && !o.quiet) f.tough--;
  if (f.kind === 'tin' && !['steam', 'scald', 'tea'].includes(src) && f.st !== 'rest' && f.st !== 'go' && !(f.stun > 0) && Math.cos(ang + Math.PI - f.look) > .25) { d *= .15; if (src === 'spoon') { num(f.x, f.y - 20, 'Clank', '#cfe3f5'); as('clank').snd(900, .06, 'square', .05, 700) } }
  if (isBoss(f)) { /* a boss braces against a flood of damage, so strong builds win faster but never in seconds */ const cap = f.max / (f.kind === 'migo2' ? 66 : f.kind === 'migo' ? 42 : 14); f.heat = (f.heat || 0) * Math.exp((f.heatT || 0) - T) ** .33; f.heatT = T; if (f.heat > cap) d *= (cap / f.heat) ** 1.3; f.heat += d }
  d = Math.max(1, Math.round(d)); if (f.floor && f.hp - d <= f.floor) { d = Math.max(1, Math.round(f.hp - f.floor)); f.safe = 1; f.hp = f.floor } else f.hp -= d; f.hit = .1; wake(f); if (isBoss(f) && src === 'spoon') refill(.7);
  if (!o.quiet || crit) num(f.x, f.y - f.r, d, crit ? '#ffdc7e' : { steam: '#c9f2ff', scald: '#ffb08a', friend: '#d6f5b9', sting: '#ffe08a', cold: '#c9f2ff', slide: '#ffd9a0', pop: '#ffe9a8', zap: '#fff3a0', toss: '#ffe1ea', tea: '#ffcf9d', thorn: '#ffc4d6' }[src] || '#fff', crit);
  else if (src !== 'spoon' && d >= 1) num(f.x, f.y - f.r, d, { scald: '#ffb08a', friend: '#d6f5b9', pop: '#ffe9a8', zap: '#fff3a0' }[src] || '#fff');
  const kb = (o.kb || 0) * (isBoss(f) || f.kind === 'tap' || f.kind === 'dummy' ? 0 : f.elite ? .5 : 1); f.kx += Math.cos(ang) * kb; f.ky += Math.sin(ang) * kb;
  if (o.scald) addScald(f, o.scald); if (src === 'spoon' && !o.echo) { const c = pk('frost') + (uniq('salt') ? 1 : 0); if (c) addChill(f, c * (o.m || 1)); if (uniq('dipper')) f.slow = Math.max(f.slow, 1.6); if (crit && uniq('grape')) addScald(f, .7) } if (crit && f.ice > 0 && S.b.brittle && !o.shard) for (let i = 0; i < 4; i++) myShot({ x: f.x, y: f.y, kid: 1, vx: Math.cos(i * 1.571 + .8) * 460, vy: Math.sin(i * 1.571 + .8) * 460, r: 8, t: .5, mine: true, m: .7, src: 'cold', shard: 1, dart: '#c9f2ff', hit: new Set([f]) }); if (o.slow) f.slow = Math.max(f.slow, 1.6);
  if (crit && src === 'spoon' && S.b.court) p.focus = f;
  if (src === 'spoon') { as((crit ? 'crit' : 'hit')).snd(crit ? 520 : 330, .09, 'square', .055); puff(f.x, f.y, crit ? '#ffdc7e' : '#fff', crit ? 8 : 4); if (uniq('fork') && !o.echo && Math.random() < .25) hurt(f, m * .7, { ...o, echo: 1, kb: 0, sure: false }) }
  if (f.kind === 'dummy') { f.hp = f.max; f.tot = (f.totT > T ? f.tot : 0) + d; if (!(f.totT > T)) f.t0 = T; f.totT = T + 2; return d }
  if (crit && kp('sting') && src !== 'sting') { const q = foes.filter(e => !e.dead && dist(e, p) < 420).sort((a, b) => dist(a, p) - dist(b, p))[0]; if (q) { const b = Math.atan2(q.y - p.y, q.x - p.x); myShot({ x: p.x, y: p.y, vx: Math.cos(b) * 620, vy: Math.sin(b) * 620, r: 9, t: .8, mine: true, m: .5, src: 'sting', dart: '#ffc94d', hit: new Set() }) } }
  if (f.stitch && !o.sewn) { if (f.stitch.t < T) f.stitch = null; else for (const q of f.stitch.all) if (q !== f && !q.dead) hurt(q, 0, { src: 'friend', flat: d * (X.tangle ? .45 : .3), quiet: 1, sewn: 1 }) }
  if (crit && pk('spark') && Math.random() < .15 * pk('spark')) { p.steam = Math.min(100, p.steam + 8); p.dashR -= S.dashCd * .35 }
  if (!o.sewn) { nodeHit(f, d, src, crit, o); if (src === 'spoon' || src === 'steam') onHit(f, d, crit, o) } if (f.dead) return d; if (f.hp <= 0) kill(f, src); return d;
}
const spread = (f, k) => { if (!C.thread || spread.on) return; const q = foes.filter(e => !e.dead && e !== f && dist(e, f) < 190).sort((a, b) => dist(a, f) - dist(b, f))[0]; if (q) { spread.on = 1; k(q); spread.on = 0 } };
function addScald(f, m) { if (f.dead) return; spread(f, q => addScald(q, m)); f.sc = Math.min(f.sc + power() * m, power() * 5 * (1 + nodeSum('scCap') / 100) * (NS.kFog ? 3 : 1)); if (S.b.toffee && f.slow > 0 && f.tof <= -4) { f.tof = 2.5; stun(f, 1.2); num(f.x, f.y - 30, 'Overheated', '#ffc46b', 1) } }
function stun(f, t) { if (f.kind === 'tap' || f.kind === 'dummy') return; if (isBoss(f)) { if (f.stunCd > T) return; f.stunCd = T + 6; t = .35 } f.stun = Math.max(f.stun, t) }
function refill(n) { if (!pk('refill') || (p.kc += n) < 30 - pk('refill') * 6) return; p.kc = 0; if (p.tea < S.tea) { p.tea++; num(p.x, p.y, '+1 boba', '#ffcf9d', 1) } }
function wake(f) { for (const o of foes) if (o.camp === f.camp && o.st === 'idle') { o.st = 'chase'; o.t = rnd(.2, .9) } }
function kill(f, src) {
  if (f.dead) return; f.dead = true; p.kills++; META.foes[f.kind] = (META.foes[f.kind] || 0) + 1; /* there's only one Watame, so beating her nightmare counts for everything that she unlocks */ if (f.kind === 'xvesper') META.foes.vesper = (META.foes.vesper || 0) + 1; deed(f.elite ? 'elite' : 'none'); if (isBoss(f)) { deed('boss'); killBond(40); if (p.tool !== 'spoon') deed('friendboss') } else { deed('kill'); killBond(f.called ? .35 * crowdPay(f) : .7) } if (src === 'steam') { META.steamKills++; deed('steam') } if (f.kind === 'bubble') for (let i = 0, n = extraFire(3) ? 10 : 6; i < n; i++) shoot(f, i / n * TAU, 150, 8, f.dmg * .7, { t: 1.6 }); splitMochi(f);
  const B = isBoss(f), D = FOES[f.kind]; if (S.sip) heal(S.sip); if (uniq('hum') && p.dashN < S.dashes) p.dashN++;
  refill(1);
  onKill(f); nodeKill(f, src); if (f.rival && !isBoss(f)) beatRival(f); puff(f.x, f.y, B ? '#ffdc7e' : f.kind === 'berry' ? '#c43d6d' : '#fff1d0', B ? 70 : 14, B ? 380 : 190, 8); as((TAKOS.includes(f.kind) ? 'takokill' : 'kill')).snd(200, .2, 'triangle', .13, 70);
  const more1 = (uniq('moth') ? 1 : 0) + (f.elite && kp('crown') ? 1 : 0) + (f.elite && C.agent ? 1 : 0) + (B || f.elite ? .5 * pk('tax') : 0); let v = D.coin * (f.elite ? 6.25 : 1) * (1 + more1 / Math.max(.2, S.coin)); /* S.coin comes in when you pick the coins up, so this adds to it */ if (f.called && !B) v *= .4 * crowdPay(f); if (p.mode === 'main') v *= p.loop ? .2 : .5; /* spill() takes more off in loops */ v = (v | 0) + (Math.random() < v % 1 ? 1 : 0); if (v) spill(f.x, f.y, v);
  if (f.camp === 'duel') { if (!foes.some(q => !q.dead && q.camp === 'duel')) offerGear(poi ? under(poi) : f.x, f.y, 2, 2) } else if (Math.random() < ((uniq('cookie') ? .16 : .07) + (C.kit ? .07 : 0)) * (f.called ? (comeK() * stageK()) ** -.6 : 1) + (f.elite ? .4 : 0)) drops.push({ x: f.x, y: f.y, heal: 1, t: 0 });
  if (f.mod === 'fizzy') for (let i = 0; i < 10; i++) shoot(f, i / 10 * TAU, 170, 8, f.dmg * .7);
  gain(f.xp * (f.called ? .4 * crowdPay(f) : 1));
  if (B) {
    boss = null; bump(20); shots = shots.filter(q => q.mine); zones = []; if (p.hp < S.hp * .25) META.flags.brink = true; if (f.kind === 'scald' && p.steep >= 2) META.flags.steep2 = true; if (f.kind === 'dregs' && p.mode === 'main' && p.steep >= SKY_STEEP && !META.flags.sky) { META.flags.sky = true; p.sky = true; say('A staircase has appeared in the clouds. You can take it after you beat Suisei at Holo Fes or bigger.', 4.5) } as('bossdown').tune(392, 494, 587, 784, 988); checkCups();
    if (p.mode === 'main') finishStage(); else { p.picks += p.mode === 'rush' ? 3 : 1; offerCurio(inArena, 0, 3, 1); heal(S.hp * .35, 1); fillTea(); for (const d of drops) if (d.coin) d.pull = true; if (p.mode === 'rush') { p.tour++; META.rush = Math.max(META.rush, p.tour); stage.wait = 3.5; for (const e of foes) e.dead = true } else poi = { k: 'stall', x: mapW / 2, y: mapH / 2 - 10, stock: null, near: true } }
    return;
  }
  if (stage.done) return;
  if (stage.type === 'clear' && !foes.some(o => !o.dead)) finishStage();
  if (stage.type === 'taps' && !foes.some(o => !o.dead && o.kind === 'tap')) finishStage();
  if (stage.type === 'hunt' && !foes.some(o => !o.dead && o.elite)) finishStage();
}

/* ---------- hurting the player ---------- */
function ouch(d, ang, by, how) {
  if (mode !== 'play' || (stage.done && !foes.some(f => !f.dead))) return; if (p.twist === 'thin') d *= 1.5; if (uniq('carve')) d *= 1.15; if (by && pk('numb') && (by.ch > 0 || by.ice > 0)) d *= 1 - .15 * pk('numb');
  if (p.dash > 0 || (p.lunge && NS.kSlide)) { if (pk('close') && !p.dodged) { p.dodged = true; p.steam = Math.min(100, p.steam + 20); p.zip = 2; if (S.b.pour) p.sure = true; num(p.x, p.y, 'Close call', '#c9f2ff', 1); as('dodge').snd(880, .12, 'sine', .1, 1200) } return }
  if (STYLE[p.tool]?.block?.(d, ang, by, how)) return; if (p.inv > 0 || p.lunge || p.leap) return; if (p.spin > 0) d *= .7; d *= nodeGuard(by); if (uniq('prayer') && Math.random() < .125) { p.inv = .5; num(p.x, p.y - 20, 'Missed!', '#c9f2ff', 1); return } p.touched = true; if (how === 'shot' && uniq('knighta')) d *= .75;
  if (uniq('globe')) for (const f of foes) if (!f.dead && dist(f, p) < 170) addChill(f, 99);
  if (uniq('chip') && by && !by.dead) hurt(by, 1.5, { src: 'thorn', kb: 260 }); if (pk('thorn') && by && !by.dead) hurt(by, 1.7 * pk('thorn') * (S.b.crust && p.cream > 0 ? 2 : 1), { src: 'thorn', flat: S.guard * .6, kb: 260 });
  if (by && C.onion && dist(by, p) < 150 + by.r) d *= .7; if (C.quilt && (X.immov || p.still > .35)) d *= .65; if (uniq('spiderc') && by && dist(by, p) < 190 + (by.r || 0)) d *= .85; if (p.dust > 0) d *= 1 - .15 * pk('dust'); if (pk('huddle') && foes.filter(f => !f.dead && dist(f, p) < 190).length > 2) d *= 1 - .12 * pk('huddle');
  if (p.lid) { p.lid = false; p.lidT = S.lidT; p.inv = .7; ring(p.x, p.y, 50, '#fff3d6'); puff(p.x, p.y, '#fff3d6', 14); as('block').snd(700, .2, 'triangle', .12, 300); jolt(ang, .5); if (S.b.gold) burst(true, 1); return }
  d = Math.max(1, Math.round(d * (1 - Math.min(78, S.guard + (uniq('gravy') && p.hp < S.hp * .35 ? 35 : 0) + (S.b.vault ? Math.min(15, p.coins / 15) : 0) + (C.rind && p.hp < S.hp * .35 ? 25 : 0) + (uniq('redhood') && p.hp < S.hp * .5 ? 15 : 0) + gearGuard()) / 100))); if (p.cream > 0) { const c = Math.min(p.cream, d); p.cream -= c; d -= c }
  d = perkTake(d); p.hp -= d; noteHurt(d, by, how); rumble(Math.min(1, .35 + d / S.hp * 2)); p.inv = .75; p.rh = 0; num(p.x, p.y - 20, d, '#ff9d84', 1); puff(p.x, p.y, '#a9e6cd', 8); bump(9); as('hurt').snd(170, .2, 'sawtooth', .1); as('hurt').snd(75, .16, 'sine', .22, 38); jolt(ang, 1);
  if (pk('recoil')) p.recoil = 1; if (S.b.rage) p.rageN = 3; onHurt(d); nodeHurtBy(by);
  if (p.hp <= 0 && (STYLE[p.tool]?.save?.() || lastChance())) return; if (p.hp <= 0 && uniq('cloche') && !p.bell) { p.bell = true; p.hp = 1; p.inv = 1.6; say('The Rare Tako Halo saved you!', 1.6); as('saved').tune(1047, 784) }
  if (p.hp <= 0) {
    const print = kp('thumb') && p.thumb !== (p.idx / STG | 0) && p.mode === 'main' || kp('thumb') && p.thumb < 0; if (print || p.glue > 0) { if (print) p.thumb = p.idx / STG | 0; else p.glue--; p.hp = Math.round(S.hp * .45); p.inv = 2.2; say(print ? 'Sora’s Photo got you back on your feet!' : 'Your friends helped you back up!', 2.4); burst(true, 1.5); as('saved').tune(392, 523, 659); return }
    p.hp = 0; if (p.fell) p.fell.final = 1; mode = 'dying'; puff(p.x, p.y, '#a9e6cd', 40, 260, 7); as('die').snd(300, .8, 'triangle', .15, 60); after(1.3, () => endRun(false));
  }
}

/* a hit lands: a beat of stillness, a small shove, and a moment where steering is weak so the shove reads */
function jolt(ang, k) { p.vx = Math.cos(ang) * 190 * k; p.vy = Math.sin(ang) * 190 * k; p.daze = .13 * k; p.sting = .32 * k; stop = Math.max(stop, .06 * k) }

/* ---------- the player's moves ---------- */
const near = (R, from = p) => { let b = null, m = R; for (const f of foes) { const d = dist(f, from) - f.r; if (!f.dead && !f.grd && d < m) { m = d; b = f } } return b };
/* where a swing would go right now. When there is something to knock around within reach, that comes first and not the closest foe. A controller’s stick decides which way it goes. On a keyboard or a touch screen it goes away from you */
function aimWay(useMouse) { let aim = aimLast; if (useMouse) { const w = toWorld(mouse); aim = { x: w.x - p.x, y: w.y - p.y } } else if (via === 'pad' && Math.hypot(pad.rx, pad.ry) > .25) aim = { x: pad.rx, y: pad.ry }; else { const b = ballNear(), m = moveDir(); if (b) aim = via === 'pad' && (m[0] || m[1]) ? { x: m[0], y: m[1] } : { x: b.x - p.x, y: b.y - p.y }; else { const n = near(tool().shot ? 430 : 220) || pots.find(o => dist(o, p) < 90); const q = thingNear(n ? dist(n, p) - n.r : 1e9); if (q) aim = { x: q.x - p.x, y: q.y - p.y }; else if (n) aim = { x: n.x - p.x, y: n.y - p.y }; else if (p.mx || p.my) aim = { x: p.mx, y: p.my } } } const l = Math.hypot(aim.x, aim.y) || 1; return { x: aim.x / l, y: aim.y / l } }
let aimLast = { x: 1, y: 0 }; const ballNear = () => { let b = null, m = S.reach + 34; for (const o of pots) if (o.ball && !o.gone) { const d = dist(o, p); if (d < m) { m = d; b = o } } return b };
function aimNow(useMouse) { aim = aimLast = aimWay(useMouse) }
/* anything else that reacts to being hit, if it’s in reach and closer than the closest foe */
const thingNear = max => { let b = null, m = Math.min(max, S.reach + 20); for (const o of pots) if (o.on && !o.gone) { const d = dist(o, p) - (o.r || 0); if (d < m) { m = d; b = o } } return b };
/* the size of a swing: how far it reaches, and how far it goes to each side */
const swingSize = heavy => { const U = tool(), full = uniq('ladle') || (heavy && U.full3); return { R: S.reach * (heavy ? 1.15 : 1), half: full ? Math.PI : Math.min(Math.PI, (heavy ? 1.7 : 1.15) * U.arc), full } }, nextHeavy = () => !!NS.kThird || (p.comboT > 0 && (p.combo + 1) % 3 === 2);
function swing(useMouse) {
  if (p.cd > 0 || p.dash > 0 || p.lunge || p.leap || p.shade > 0 || (p.spin > 0 && !NS.kSpin)) return; if (tool().hold && !chargeUp(useMouse)) return; aimMouse = !!useMouse; aimNow(useMouse); const U = tool();
  p.combo = NS.kThird ? 2 : p.comboT > 0 ? (p.combo + 1) % 3 : 0; const heavy = p.combo === 2, full = uniq('ladle') || (heavy && U.full3); p.cd = (heavy ? .46 : .33) / (1 + (S.haste + (p.rush2 || 0) * 12 + (C.lump && p.hp > S.hp * .8 ? 25 : 0) + gearHaste() + nodeHaste()) / 100) * (uniq('ladle') ? 1.15 : 1) * U.cd; p.comboT = .8 + (U.cd > 1 ? .3 : 0); p.sw = p.swMax = Math.min(p.cd * .7, heavy ? .24 : .17); const a = p.swA = Math.atan2(aim.y, aim.x);
  if (Math.abs(aim.x) > .15) p.face = Math.sign(aim.x); const push = U.id === 'fork' && heavy ? 520 : U.shot ? -40 : 110; p.vx += aim.x * push; p.vy += aim.y * push; as('swing').snd(heavy ? 420 : 560, .1, 'sine', .08, 240);
  STYLE[p.tool]?.pre?.(heavy); const mul = U.mul * (NS.kThird ? .72 : 1) * (heavy ? U.heavy * (uniq('cake') ? 1.45 : 1) * (C.gong ? 1.5 : 1) * (1 + pan('follow') * .1) * (1 + pk('xthird') * .2) * (1 + nodeSum('thirdx') / 100) : 1) * (p.nHit ? 1 + nodeSum('slideHit') / 100 : 1) * (p.rush > 0 ? 1 + pk('rush') : 1) * (p.recoil ? 1 + .6 * pk('recoil') : 1), sure = p.sure || p.sureN > 0; if (p.sureN > 0) p.sureN--; p.nHit = 0; p.rush = 0; p.recoil = 0; p.sure = false; onSwing(a, heavy);
  if (U.shot) for (const o of pots) if (dist(o, p) < 36) smash(o); /* a shot starts too far out to hit what's at your feet */
  if (U.fire && U.shot) { U.fire(a, mul, heavy, sure); if (kp('shard') && Math.random() < .25) U.fire(a, mul * .8, false, sure) } else if (U.shot) { const sv = 1 + nodeSum('shotV') / 100, pea = (b, m, q = p) => myShot({ x: q.x + Math.cos(b) * 22, y: q.y + Math.sin(b) * 22, vx: Math.cos(b) * 640 * sv, vy: Math.sin(b) * 640 * sv, r: 8 * sv, t: (.62 + pk('reach') * .12) * (1 + nodeSum('shotT') / 100), mine: true, m, src: 'spoon', sure, pea: 1, hv: heavy, dart: '#b9e6a9', hit: new Set(), thru: nodeSum('peaThru'), ...(NS.kPierce ? { pierce: 1, bounce: 2 + (C.rubber ? 2 : 0), up: .35, t: 1.5 } : {}) }); if (NS.kFlow) for (const o of sprouts) { const f = near(460, o); if (f) { const b = Math.atan2(f.y - o.y, f.x - o.x); for (const k of heavy ? [-.2, 0, .2] : [0]) pea(b + k, mul * .35, { x: o.x, y: o.y - 12 }); o.kick = .12 } } for (const o of heavy ? [-.2, 0, .2] : [0]) pea(a + o, mul); if (kp('shard') && Math.random() < .25) pea(a + Math.PI, mul) }
  const hits = U.shot ? 0 : arc(a, heavy, mul, sure, full); if (kp('shard') && !U.shot && Math.random() < .25) after(.12, () => { if (live()) { fx.push({ ring: S.reach, x: p.x, y: p.y, t: .25, m: .25, c: '#c3d2e6' }); arc(a, heavy, mul * .8, false, true) } }); if (hits) { p.steam = Math.min(100, p.steam + S.steam * Math.min(hits, 3)); stop = heavy ? .05 : .022; if (heavy) bump(4); if (pk('rhythm')) { p.rh = Math.min(10 * pk('rhythm'), p.rh + 1); p.rhT = 4 } }
  if (p.spin > 0 && hits && NS.kSpin && (p.spinX || 0) < 2) { p.spin += .15; p.spinX = (p.spinX || 0) + .15 }
  if (p.tool === 'knives') { if (NS.kKnife) for (const o of [-.09, .09]) throwKnife(a + o, mul * .55, { src: 'spoon', pea: 1, hv: heavy, sure }); if (Math.random() * 100 < nodeSum('knife')) throwKnife(a, mul * .8) }
  STYLE[p.tool]?.swing?.(a, heavy, mul, hits); if (heavy) {
    if (NS.kBoil) { burst(true, .6); onSpecial(); if (NS.afterSp) p.nSp = 4 } if (NS.kSchool && !((clearAt.school || 0) > T)) { clearAt.school = T + 2; for (const b of p.bees) b.cd = 0; for (const q of p.pals) q.cd = 0 }
    if (pk('toss')) myShot({ x: p.x, y: p.y, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, r: 9, t: .9, mine: true, m: .75 * pk('toss'), src: 'toss', dart: '#ffe1ea', seek: S.b.fall ? 6 : 0, pierce: S.b.fall, hit: new Set() });
    if (pk('wave')) for (const o of S.b.tidal ? [-.5, 0, .5] : [0]) shots.push({ x: p.x, y: p.y, vx: Math.cos(a + o) * 430, vy: Math.sin(a + o) * 430, r: 26, t: .7, mine: true, hit: new Set() });
    if (pk('flurry')) after(.13, () => { if (live() && U.fire && U.shot) U.fire(a, mul * .7, true, false); else if (live() && U.shot) myShot({ x: p.x, y: p.y, vx: Math.cos(a) * 640, vy: Math.sin(a) * 640, r: 11, t: .7, mine: true, m: mul * 1.4, src: 'spoon', pea: 1, dart: '#b9e6a9', hit: new Set() }); else if (live()) { p.sw = p.swMax = .15; p.combo = 1; arc(a, true, mul * .6, false, full); p.combo = 2; p.comboT = .8 } });
    if (S.b.cresc && p.rh >= 10 * pk('rhythm')) burst(true, .55);
  }
}
function arc(a, heavy, mul, sure, full) {
  const R = S.reach * (heavy ? 1.15 : 1); let n = 0; const inArc = (o, r) => { const d = dist(o, p), b = Math.atan2(o.y - p.y, o.x - p.x), da = Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))); return d < R + r && (full || da < (heavy ? 1.7 : 1.15) * tool().arc || d < r + p.r) };
  const got = foes.filter(f => !f.dead && inArc(f, f.r)); if (got.length > 1) mul *= 1 + (.08 * pk('cleave') + nodeSum('cleaveN') / 100) * (got.length - 1); if (heavy && got.length && NS.thirdHeal) heal(NS.thirdHeal);
  for (const f of got) if (!f.dead) { hurt(f, mul, { flat: S.guard * .8 * pk('thorn') * mul, kb: (heavy ? 380 : 210) * (tool().kb || 1), sure, scald: pk('hot') * .3 }); n++; if (heavy && !f.dead) { onHeavy(f, n === 1); if (NS.thirdStun) stun(f, NS.thirdStun) } }
  for (const o of pots) if (inArc(o, 14) || (o.ball && dist(o, p) < R + 14)) { kickWay = a; smash(o); kickWay = null } return n;
}
function smash(o) { if (o.gone) return; o.gone = true; deed('crock'); if (o.hive) { p.hives++; puff(o.x, o.y, '#ffc94d', 20, 200); say(['You hear a faint buzzing. You’ve broken 1 of 3 hives.', 'The buzzing is getting louder. You’ve broken 2 of 3 hives.', 'Something out there is very angry. You’ve broken all 3 hives.'][Math.min(2, p.hives - 1)], 2.4) } puff(o.x, o.y, '#cf8462', 12); as('egg').snd(420, .12, 'square', .06, 120); if (o.card) { drops.push({ x: o.x, y: o.y, card: o.cid ?? 0, t: 0 }) } else if (Math.random() < .12) drops.push({ x: o.x, y: o.y, heal: 1, t: 0 }); else if (Math.random() < .75) spill(o.x, o.y, Math.random() < .2 ? 3 : 1) }
function dash() {
  if (p.dashN < 1 || p.dash > 0 || p.lunge || p.leap || !live()) return; let [x, y] = moveDir(); if (!x && !y) { x = p.face; y = 0 } p.dashN--; if (p.dashR <= 0) p.dashR = S.dashCd; p.dash = S.dashT; p.dx = x; p.dy = y; slideStart(); as('slide').snd(300, .18, 'sine', .1, 700);
}
/* everything that starts, continues and ends a slide, kept apart so that other moves can count as one */
function slideStart() {
  p.dhit = new Set(); p.dodged = false; STYLE[p.tool]?.slide?.(); if (pk('rush')) p.rush = 1; p.linked = pk('chain') && T - (p.lastDash || -9) < 1.15 ? 1 + .25 * pk('chain') : 1; p.lastDash = T; onSlide(); p.nHit = 1; if (NS.slideHaste) p.nSlide = 2; if (NS.slideSt) p.steam = Math.min(100, p.steam + NS.slideSt);
  if (S.b.loco) { p.steam = Math.min(100, p.steam + 6); for (let i = 0; i < 3; i++) after(i * .07, () => clouds.push({ x: p.x, y: p.y, r: 46, t: 2, m: 2, tick: 0, k: .7 })) }
}
/* Red Hood Mumei can start a level with more boba than she can normally carry, so nothing that gives you boba may ever lower the amount */
const fillTea = () => { p.tea = Math.max(p.tea, S.tea) }, moreTea = (over = 0) => { p.tea = Math.max(p.tea, Math.min(S.tea + over, p.tea + 1)) };
function sip() {
  if (mode !== 'play') return; if (!p.tea) { say('You don’t have any boba left.', 1.2); return } if (p.hp >= S.hp && !(NS.kTea || NS.teaDmg || pk('splash') || pk('warm') || S.b.cream || C.cosy || C.thermos)) return;
  if (Math.random() >= .2 * pk('second') + pan('again') * .1) p.tea--; if (C.cosy) { p.inv = Math.max(p.inv, 2); p.boost = X.keepw ? 14 : 8 } if (C.thermos) p.steam = 100; deed('sip'); perkSip(); heal(S.hp * S.brew * (1 + .15 * pk('strong')) * (X.keepw ? 1.5 : 1), 1); if (pk('strong')) p.steam = Math.min(100, p.steam + 20 * pk('strong')); if (S.b.bottom2) p.lid = true; puff(p.x, p.y, '#a9e6cd', 14, 110); as('drink').tune(523, 659); if (pk('warm')) p.warm = 10;
  if (pk('splash')) { ring(p.x, p.y, 165, '#e59a5c'); for (const f of foes) if (!f.dead && dist(f, p) < 165 + f.r) hurt(f, 6 * pk('splash'), { src: 'tea', kb: 300, scald: .6 }); as('pop').snd(240, .3, 'sawtooth', .07, 90) }
  if (S.b.high) p.steam = 100; if (NS.teaDmg) p.nTea = 10; if (NS.kTea) { p.inv = Math.max(p.inv, 3); burst(true, 2) }
}
function moveDir() { let x = holding('right') - holding('left'), y = holding('down') - holding('up'); if (joy.id !== null) { x = joy.x; y = joy.y } else if (!x && !y && via === 'pad') { x = pad.x; y = pad.y } const l = Math.hypot(x, y); return l > 1 ? [x / l, y / l] : [x, y] }
function settle(o, r) { for (const k of rocks) { const d = Math.hypot(o.x - k.x, o.y - k.y), m = k.r * .8 + r; if (d < m) { const a = d ? Math.atan2(o.y - k.y, o.x - k.x) : 0; o.x = k.x + Math.cos(a) * m; o.y = k.y + Math.sin(a) * m } } o.x = clamp(o.x, r + 8, mapW - r - 8); o.y = clamp(o.y, r + 30, mapH - r - 8) }

/* ---------- each frame ---------- */
function tickPlayer(dt) {
  if (p.tp && (p.tpT -= dt) <= 0) p.tp = 0; for (const k of ['cd', 'comboT', 'sw', 'inv', 'warm', 'zip', 'daze', 'sting', 'glow', 'dust']) p[k] = Math.max(0, p[k] - dt);
  p.steam = Math.min(100, p.steam + dt * S.regen); if (p.rh && (p.rhT -= dt) <= 0) p.rh = 0; if (S.lid && !p.lid && (p.lidT -= dt) <= 0) { p.lid = true; as('block').snd(900, .1, 'sine', .06, 1100) }
  nodeTick(dt); if (p.tool === 'pin' && !NS.kPad && p.cream > S.hp * .12) p.cream = Math.max(S.hp * .12, p.cream - S.hp * .035 * (1 - nodeSum('padSlow') / 100) * dt);
  if (p.dashN < S.dashes && (p.dashR -= dt) <= 0) { p.dashN++; p.dashR = p.dashN < S.dashes ? S.dashCd : 0 }
  if (mode !== 'play' || !foes.length) return; if (pk('mend') && (p.mendT = (p.mendT || 3) - dt) <= 0) { p.mendT = 3; heal(S.hp * .01 * pk('mend')) } if (kp('whistle') && (p.wh = (p.wh ?? 9) - dt) <= 0 && near(170)) { p.wh = 9; burst(true, .7) } if (kp('ember') && p.hp < S.hp * .4 && (p.em = (p.em || 0) - dt) <= 0) { p.em = .5; for (const f of foes) if (!f.dead && dist(f, p) < 150 + f.r) addScald(f, .35) }
}
function update(dt) {
  T += dt; shake = Math.max(0, shake - dt * 32);
  for (const f of fx) { f.t -= dt; if (!f.ring) { f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= .94; f.vy *= .94 } } fx = fx.filter(f => f.t > 0);
  for (const n of nums) { n.t -= dt; n.y -= 45 * dt } nums = nums.filter(n => n.t > 0);
  if (mode === 'hub') { hubTick(dt); return } if (mode === 'encore') { encoreTick(dt); return }
  if (mode !== 'play' && mode !== 'dying') return;
  if (ready > 0 && mode === 'play') { ready -= dt; return } if (stop > 0) { stop -= dt; return }
  const due = later; later = []; for (const l of due) { l.t -= dt; if (l.t <= 0) l.f(); else later.push(l) } if (mode !== 'play') { foes = foes.filter(f => !f.dead); return }
  if (p.picks > 0 && !(stage.done && drops.some(d => d.pull && d.coin && d.t < .6))) { p.picks--; levelUp(); return }

  p.time += dt; tickPlayer(dt); movePlayer(dt); if (mouse.down) swing(true); else if (touchAtk || pad.atk || holding('attack')) swing(false);

  lastDt = dt; for (const f of foes) if (!f.dead) { const k = foeTime(f), x0 = f.x, y0 = f.y; if (k > 0) think(f, dt * k); else { f.hit = Math.max(0, f.hit - dt); if (f.stun > 0) f.stun = Math.max(0, f.stun - dt) } if (f.root > T) { const q = isBoss(f) ? .55 : 0; f.x = x0 + (f.x - x0) * q; f.y = y0 + (f.y - y0) * q } if (mode !== 'play') return }
  for (let i = 0; i < foes.length; i++) for (let j = i + 1; j < foes.length; j++) { const a = foes[i], b = foes[j], d = dist(a, b), m = (a.r + b.r) * .9; if (d < m && d > 0 && !(a.run && b.run)) { const u = (m - d) / 2 / d, x = (a.x - b.x) * u, y = (a.y - b.y) * u; if (a !== boss && a.kind !== 'tap') { a.x += x; a.y += y } if (b !== boss && b.kind !== 'tap') { b.x -= x; b.y -= y } } }
  if (A.wind && mode === 'play' && !['boss', 'dance'].includes(stage.type) && !ROOM[stage.type]?.bare && !stage.done) { stage.gale = (stage.gale ?? 5) - dt; if (stage.gale <= 0) { stage.gale = 7.5; wind = { a: rnd(0, TAU), t: 2.4, v: 105 } } } if (wind) { wind.t -= dt; if (p.dash <= 0) { p.x += Math.cos(wind.a) * wind.v * dt; p.y += Math.sin(wind.a) * wind.v * dt } if (Math.random() < .5) fx.push({ x: cam.x + rnd(-500, 500), y: cam.y + rnd(-300, 300), vx: Math.cos(wind.a) * 620, vy: Math.sin(wind.a) * 620, c: '#ffffff99', r: 3, t: .5, m: .5 }); if (wind.t <= 0) wind = null }
  curioTick(dt); friends(dt); hazards(dt); floodTick(dt); pickups(dt); foes = foes.filter(f => !f.dead); pots = pots.filter(o => !o.gone);

  if (p.mode !== 'main') { arenaTick(dt); if (mode !== 'play') return }
  if (boss?.pull) { const d = dist(boss, p) || 1; p.x += (boss.x - p.x) / d * 85 * dt; p.y += (boss.y - p.y) / d * 85 * dt }
  roomTick(dt); bossExtras(dt); if (mode !== 'play') return;
  if (stage.type === 'survive' && !stage.done) { stage.t -= dt; stage.spawn -= dt; if (stage.t <= 0) finishStage(); else if (stage.spawn <= 0 && foes.length < Math.min(140, (12 + stage.lv * 2) * (.5 + rush3() / 2) * roomK())) { stage.spawn = 2.6 / rush3() / comeK(); const n = (p.twist === 'crowd' ? 3 : 2) + (Math.random() * 1.6 | 0); for (let i = 0; i < n; i++) callFoe(pick(A.kinds), edge()) } }
  nearGate = null; for (const q of gates) if (Math.hypot(p.x - q.x, p.y - q.y) < 82) nearGate = q;
  if (poi && !poi.used) { const d = dist(poi, p); if (d < 58 && !poi.near && !(near(260))) { poi.near = true; visit(poi) } else if (d > 85) poi.near = false }
}
const SPRIG = 2.8;
const edge = () => { const s = Math.random() * 4 | 0; return s === 0 ? { x: 40, y: rnd(60, mapH - 60) } : s === 1 ? { x: mapW - 40, y: rnd(60, mapH - 60) } : s === 2 ? { x: rnd(60, mapW - 60), y: 60 } : { x: rnd(60, mapW - 60), y: mapH - 40 } };
function callFoe(kind, at, elite) { const f = foe(kind, at.x, at.y, 'called', elite); f.st = 'chase'; f.t = rnd(.5, 1.2); f.called = !elite; foes.push(f); puff(at.x, at.y, '#cdbcf5', 8); return f }

function movePlayer(dt) {
  if (specialMove(dt)) return;
  const [mx, my] = moveDir(); p.walk = mx || my; let slow = stage.wade || 1, ice = false;
  for (const o of patches) { const d = dist(o, p); if (o.k === 'coffee' && d < o.r) slow = 1.3; if (kp('feather')) continue; if ((o.k === 'honey' || o.k === 'jam') && d < o.r) slow = .55; if (o.k === 'ice' && d < o.r * 1.1) ice = true; if (p.dash > 0) continue; if (['stream', 'belt'].includes(o.k) && d < o.r * 1.3) { p.x += Math.cos(o.a) * 95 * dt; p.y += Math.sin(o.a) * 95 * dt } if (o.k === 'swirl' && d < o.r * 1.5 && d > 6) { p.x += (o.x - p.x) / d * 80 * dt; p.y += (o.y - p.y) / d * 80 * dt } }
  if (p.dash > 0) {
    p.dash -= dt; if (p.dash <= 0) { slideStop(); p.inv = Math.max(p.inv, .1) } p.x += p.dx * 640 * dt; p.y += p.dy * 640 * dt; fx.push({ x: p.x + rnd(-6, 6), y: p.y + 12, vx: 0, vy: 0, c: S.trail ? '#ff9d6b' : '#cdeee4', r: 7, t: .4, m: .4 }); slideTouch(dt);
    for (const o of pots) if (dist(o, p) < 34) smash(o); p.mx = p.dx; p.my = p.dy;
  } else {
    const k = 1 - Math.exp(-dt * (ice ? 2.2 : 20)); p.mx += (mx - p.mx) * k; p.my += (my - p.my) * k; const s = 205 * (1 + S.spd / 100 + (STYLE[p.tool]?.speed?.() || 0) + perkSpeed() + (S.b.icerink && foes.some(f => (f.ch > 0 || f.ice > 0) && dist(f, p) < 260) ? .25 : 0) + (p.zip > 0 ? .3 : 0) + (uniq('redhood') && p.hp < S.hp * .5 ? .2 : 0) + (p.warm > 0 ? .15 : 0)) * (p.sw > 0 ? .6 : 1) * (p.spin > 0 ? 1.15 : 1) * (p.daze > 0 ? .15 : 1) * slow;
    p.x += (p.mx * s + p.vx) * dt; p.y += (p.my * s + p.vy) * dt; if (mx && p.sw <= 0) p.face = Math.sign(mx);
  }
  const f = Math.pow(ice ? .1 : .0015, dt); p.vx *= f; p.vy *= f; settle(p, p.r);
}
function slideStop() { onSlideEnd(); if (pk('dust')) p.dust = 1.5; if (pk('wake')) splashdown() }
function slideTouch(dt) {
  if (S.b.cushion && (p.pinGap = (p.pinGap || 0) - dt) <= 0) { p.pinGap = .07; pins(p.x, p.y) } if ((C.duster || uniq('platter')) && (clearAt.sweep > T || canClear('slide'))) { /* the first shot that a slide touches starts it, and it lasts until that slide is over */ let n = 0; for (const s of shots) if (!s.mine && dist(s, p) < 58) { n++; if (uniq('platter')) Object.assign(s, { mine: true, look: 0, m: 1.1, src: 'toss', dart: '#dfe8f2', hit: new Set(), vx: -s.vx * 1.6, vy: -s.vy * 1.6, home: 0, t: 1.5 }); else { s.t = 0; puff(s.x, s.y, '#cdbcf5', 3) } } if (n && !(clearAt.sweep > T)) { clearAt.sweep = T + S.dashT; clearAt.slide = T + CLEAR_REST.slide } }
  if (pk('sleet') && (p.iceGap = (p.iceGap || 0) - dt) <= 0) { p.iceGap = .06; clouds.push({ x: p.x, y: p.y, r: 30, t: 1.6 + pk('sleet') * .6, m: 2, tick: 0, k: 0, look: 'frost' }) }
  if (C.jig) for (const f of foes) if (dist(f, p) < f.r + 32) slidMark(f); if (S.trail || S.b.black) for (const f of foes) if (!f.dead && !p.dhit.has(f) && dist(f, p) < f.r + 32) { p.dhit.add(f); if (S.b.china) stun(f, .8); if (p.dhit.size === 1) { stop = Math.max(stop, .025); if (pk('tempo')) { p.tp = Math.min(10, p.tp + 1); p.tpT = 5 } if (pk('skid')) { p.dashR -= S.dashCd * .22 * pk('skid') } } if (!S.trail && !(f.ice > 0)) continue; hurt(f, (S.trail ? .7 + S.trail * .85 : 0) * slideMul() + (S.b.black && f.ice > 0 ? 3 : 0), { src: 'slide', slow: !!C.marma, ang: Math.atan2(p.dy, p.dx), kb: S.b.china ? 520 : 140, flat: S.b.china ? S.hp * .15 : 0 }) }
}
const slidMark = f => { if (C.jig) f.mark = T + 4 }, slideMul = () => (p.linked || 1) * S.slide * (1 + p.tp * .08 * pk('tempo'));
function splashdown() { const full = S.b.comet && p.tp >= 10, R = full ? 135 : 92; ring(p.x, p.y, R, full ? '#ffb08a' : '#cdeee4'); puff(p.x, p.y + 8, full ? '#ffb08a' : '#cdeee4', 10, 210, 7); as('slide').snd(210, .14, 'sine', .07, 90); if (full) bump(4); for (const f of foes) if (!f.dead && dist(f, p) < R + f.r) hurt(f, .65 * pk('wake') * slideMul() * (full ? 1.25 : 1), { src: 'slide', kb: 180, scald: full ? .4 : 0 }); for (const o of pots) if (dist(o, p) < R) smash(o) }
function dartHit(s) {
  if (s.homing) { const d = dist(s, p); if (d < 26) { s.t = 0; if (s.back > 1) { s.back--; const f = near(500), a = f ? Math.atan2(f.y - p.y, f.x - p.x) : rnd(0, TAU); s.homing = 0; s.hit.clear(); s.t = .7; s.vx = Math.cos(a) * 560; s.vy = Math.sin(a) * 560 } return } const v = Math.max(420, Math.hypot(s.vx, s.vy)); s.vx = (p.x - s.x) / d * v; s.vy = (p.y - s.y) / d * v; s.t = Math.max(s.t, .1) }
  for (const f of foes) if (!f.dead && !s.hit.has(f) && dist(s, f) < s.r + f.r) {
    /* a shot that comes back, bounces or splits hits the same foe for half as much each time */ const met = s.same ??= new Map(), n = met.get(f) || 0, k = Math.max(.04, .4 ** n); met.set(f, n + 1); s.m *= k;
    s.hit.add(f); const a = Math.atan2(s.vy, s.vx); if (s.wet) f.slow = Math.max(f.slow, s.wet); if (s.use) specialHit(f, s.m, s.use, { ang: a, kb: 70, sure: s.sure, scald: s.scald || 0, knife: s.knife, plus: s.plus }); else hurt(f, s.m, { src: s.src, far: 1, knife: s.knife, plus: s.plus, shard: s.shard, ang: a, kb: s.pea ? 120 : 50, sure: s.sure, quiet: s.pea ? 0 : 1, scald: (s.pea ? pk('hot') * .3 : 0) + (s.hotS ? .5 : 0), flat: s.pea ? S.guard * .8 * pk('thorn') * s.m : 0 }); if (s.pep && X.season) addChill(f, 1); if (s.hv) { if (C.gong) stun(f, .55); if (NS.thirdStun) stun(f, NS.thirdStun) }
    if (s.pea) { p.steam = Math.min(100, p.steam + S.steam * .8); if (pk('rhythm')) { p.rh = Math.min(10 * pk('rhythm'), p.rh + 1); p.rhT = 4 } }
    const on = shotLands(s, f); s.m /= k; if (!on) { if (s.back && !s.homing) { s.homing = 1; s.hit.clear(); s.hit.add(f) } else s.t = 0 } return }
  for (const o of pots) if (dist(o, s) < (o.big || 22)) { smash(o); if (!s.pierce && !s.back) s.t = 0 } if (rocks.some(k => Math.hypot(k.x - s.x, k.y - s.y) < k.r * .7)) { if (s.bounce > 0) { s.bounce--; s.vx *= -1; s.vy *= -1; s.x += s.vx * .03; s.y += s.vy * .03; s.hit.clear() } else if (!s.homing && !s.bub) s.t = 0 } shotWalls(s);
  if (s.t <= 0 && s.back && !s.homing) { s.homing = 1; s.t = .1; s.hit.clear() } if (s.t <= 0 && s.bub) pop(s.x, s.y, 44, .4);
}
/* things that circle you only break ordinary eggs. Anything that a room or a boss put down is for you to hit yourself */
const plainPot = o => !o.on && !o.ball && !o.mole;
function friends(dt) {
  specialTick(dt);
  if (p.focus?.dead) p.focus = null;
  p.bees.forEach((b, i) => { b.cd -= dt; const tgt = (S.b.court && p.focus) || near(300), wait = b.cd > 0 || !tgt, a = T * 1.6 + i * TAU / p.bees.length, tx = wait ? p.x + Math.cos(a) * 48 : tgt.x, ty = wait ? p.y - 22 + Math.sin(a) * 26 : tgt.y, d = Math.hypot(tx - b.x, ty - b.y) || 1, v = Math.min(d, (wait ? 260 : 460) * dt); b.f = tx > b.x ? 1 : -1; b.x += (tx - b.x) / d * v; b.y += (ty - b.y) / d * v; if (!wait && d < tgt.r + 8) { hurt(tgt, .55 * S.friend, { src: 'friend', bee: 1, quiet: 1, slow: pk('honey'), scald: 0 }); as('friend').snd(700, .05, 'square', .025, 900); b.cd = (tgt === p.focus && S.b.court ? .45 : 1) / S.rate } });
  if (S.leaves) { const g2 = S.b.autumn && p.comboT > 0; p.leafR = (p.leafR || 64) + ((g2 ? 118 : 64) - (p.leafR || 64)) * Math.min(1, dt * 5); p.leafA += dt * (g2 ? 3.6 + S.haste * .05 : 3); for (let i = 0; i < S.leaves; i++) { const a = p.leafA + i * TAU / S.leaves, l = { x: p.x + Math.cos(a) * p.leafR, y: p.y + Math.sin(a) * p.leafR }; for (const f of foes) if (!f.dead && f.leafCd <= 0 && dist(f, l) < f.r + 13) { f.leafCd = g2 ? .24 : .38; hurt(f, .36 * S.friend, { src: 'friend', quiet: 1, kb: 40, slow: pk('honey') }) } for (const o of pots) if (dist(o, l) < 22 && plainPot(o)) smash(o) } }
}
function hazards(dt) {
  const warp = (p.slowmo > 0 ? .45 : 1) * (p.tstop > 0 ? .06 : 1), fresh = [];
  faceAt(); liftShots(); for (const s of [...shots]) { const h = s.mine ? dt : dt * warp * shotDrag(s); s.t -= h; if (!s.mine && (s.frz > 0 || s.orb || s.acc || s.wav || s.bnc || s.rip) && !(s.calm > 0)) shotExtra(s, h, fresh); if (s.calm > 0) s.calm -= h; else if (s.wait > 0) { if ((s.wait -= h) <= 0) { const b = aimFace(s); s.vx = Math.cos(b) * s.v; s.vy = Math.sin(b) * s.v } } else { if (s.curve) { const c = Math.cos(s.curve * h), n = Math.sin(s.curve * h), vx = s.vx * c - s.vy * n; s.vy = s.vx * n + s.vy * c; s.vx = vx } if (wind && !s.mine) { s.x += Math.cos(wind.a) * wind.v * .35 * h; s.y += Math.sin(wind.a) * wind.v * .35 * h } s.x += s.vx * h; s.y += s.vy * h } if (s.pop && !s.mine && s.t <= 0) for (let i = 0; i < s.pop.n; i++) fresh.push({ x: s.x, y: s.y, vx: Math.cos(i / s.pop.n * TAU) * s.pop.v, vy: Math.sin(i / s.pop.n * TAU) * s.pop.v, r: 8, t: 4, d: s.d * .7, k: s.k, by: s.by }); if (s.home && !s.mine) { const b = aimFace(s), c = Math.atan2(s.vy, s.vx), q = c + clamp(Math.atan2(Math.sin(b - c), Math.cos(b - c)), -s.home * dt, s.home * dt), v = Math.hypot(s.vx, s.vy); s.vx = Math.cos(q) * v; s.vy = Math.sin(q) * v } if (s.seek) { const q = foes.filter(f => !f.dead && dist(f, s) < 260).sort((a, b) => dist(a, s) - dist(b, s))[0]; if (q) { const b = Math.atan2(q.y - s.y, q.x - s.x), c = Math.atan2(s.vy, s.vx), k = c + clamp(Math.atan2(Math.sin(b - c), Math.cos(b - c)), -s.seek * dt, s.seek * dt); const v = Math.max(120, Math.hypot(s.vx, s.vy)); s.vx = Math.cos(k) * v; s.vy = Math.sin(k) * v } } if (s.m) dartHit(s); else if (s.mine) { for (const f of foes) if (!f.dead && !s.hit.has(f) && dist(s, f) < s.r + f.r) { s.hit.add(f); hurt(f, .9 * pk('wave'), { ang: Math.atan2(s.vy, s.vx), kb: 160, slow: pk('honey'), scald: pk('hot') * .3, echo: 1 }) } for (const o of pots) if (dist(o, s) < 34) smash(o) } else { if (C.umbrella && !(p.umb > 0) && toFace(s) < s.r + 40) { p.umb = 3.5; s.t = 0; ring(s.x, s.y, 30, '#ffa2c0'); as('block').snd(900, .08, 'sine', .06, 500); if (X.rainy) heal(S.hp * .02, 1); continue } if (toFace(s) < s.r + FACE_R) { const dashing = p.dash > 0; ouch(s.d, Math.atan2(s.vy, s.vx), s.by, 'shot'); if (!dashing) s.t = 0 } if (rocks.some(k => Math.hypot(k.x - s.x, k.y - s.y + (s.lift || 0)) < k.r * .75)) s.t = 0 } } for (const s of shots) if (s.boomR && s.t <= 0 && !s.done) { s.done = 1; bombLands(s) } else if (s.land && s.t <= 0 && !s.kid) featherLands(s); shots = shots.filter(s => s.t > 0); for (const s of fresh) s.lift = p.hy; shots.push(...fresh.slice(0, Math.max(0, 640 - shots.length))); beamTick(dt * (p.tstop > 0 ? .1 : 1)); liftShots();
  for (const z of zones) { z.t -= dt * (p.tstop > 0 ? .1 : 1); if (!z.on && z.t <= 0) { z.on = true; z.t = z.hold || .5; puff(z.x, z.y, z.jam ? '#c43d6d' : '#dff6fb', 9, 170, 8); as('eslam').snd(130, .2, 'sawtooth', .04, 300); if (z.burst) { const e = { x: z.x, y: z.y, r: 12, kind: z.by?.kind || 'speaker', dead: true, dmg: z.d }; for (let i = 0; i < z.burst; i++) shoot(e, i / z.burst * TAU + z.x, 175, 8, z.d * .65) } if (z.jam || z.coffee) patches.push({ k: z.jam ? 'jam' : 'coffee', x: z.x, y: z.y, r: z.r, life: 7 }) } if (z.on && dist(z, p) < z.r + 4) ouch(z.d, Math.atan2(p.y - z.y, p.x - z.x), z.src, 'zone') } zones = zones.filter(z => z.t > 0);
  for (const c of clouds) { c.t -= dt; c.tick -= dt; if (c.tick <= 0) { c.tick = .4; for (const f of foes) if (!f.dead && dist(f, c) < c.r + f.r) if (c.look === 'pins' && X.pin && Math.random() < .35) { const a = rnd(0, TAU); shotAt(c.x, c.y, a, 620, { m: .5, r: 6, t: .5, dart: '#dfe8f2', kid: 1 }) } else if (c.look === 'frost') addChill(f, 1); else { hurt(f, .22 * c.k, { src: 'steam', quiet: 1 }); if (c.slow) f.slow = Math.max(f.slow, .7); if (!c.look) addScald(f, .12 * c.k) } } } clouds = clouds.filter(c => c.t > 0);
  for (const o of patches) {
    if (o.life && (o.life -= dt) <= 0) o.gone = true; if (o.b) o.b = Math.max(0, o.b - dt * 2);
    if (o.k === 'toad') for (const e of [p, ...foes]) if (!isBossAny(e) && e.kind !== 'tap' && dist(e, o) < o.r + e.r - 4 && !(e === p && p.dash > 0)) { const a = Math.atan2(e.y - o.y, e.x - o.x); if (e === p) { p.vx = Math.cos(a) * 560; p.vy = Math.sin(a) * 560 } else { e.kx = Math.cos(a) * 520; e.ky = Math.sin(a) * 520; if (e.st !== 'idle') hurt(e, .5, { src: 'garden', ang: a }) } if (!o.b) as('slide').snd(260, .16, 'sine', .08, 620); o.b = .35 }
    if (o.k === 'thorn') { if (dist(p, o) < o.r * .8 && p.dash <= 0) ouch(5 * scaleDmg(), Math.atan2(p.y - o.y, p.x - o.x), null, 'thorn'); for (const f of foes) if (!f.dead && !isBoss(f) && f.st !== 'idle' && dist(f, o) < o.r * .75 && !((f.thT || 0) > T)) { f.thT = T + .8; hurt(f, .6, { src: 'garden', quiet: 1 }) } }
    if (o.k === 'vent') { o.t = (o.t + dt) % 5; o.warn = o.t > 3 && o.t < 4.2; const hot = o.t >= 4.2; if (hot && !o.hot) for (const f of foes) if (!f.dead && !isBoss(f) && dist(f, o) < o.r + f.r) hurt(f, 1.5, { src: 'garden', ang: Math.atan2(f.y - o.y, f.x - o.x), kb: 200 }); o.hot = hot; if (hot && dist(p, o) < o.r + 4) ouch(12 * scaleDmg(), Math.atan2(p.y - o.y, p.x - o.x), null, 'vent') }
  } patches = patches.filter(o => !o.gone);
}
const isBossAny = e => e !== p && isBoss(e);
function pickups(dt) {
  nearItem = null; let best = 64;
  for (const d of drops) {
    d.t += dt; if (d.on !== undefined) { d.on -= dt; d.x = p.x; d.y = p.y; d.vx = d.vy = 0; if (d.on > 0) continue; d.t = 1 } if (d.vx) { d.x = clamp(d.x + d.vx * dt, 30, mapW - 30); d.y = clamp(d.y + d.vy * dt, 40, mapH - 30); d.vx *= .9; d.vy *= .9 } const q = dist(d, p);
    if (d.coin && d.t > .35 && (d.pull || q < S.magnet)) { const v = Math.min(q, 520 * dt); d.x += (p.x - d.x) / (q || 1) * v; d.y += (p.y - d.y) / (q || 1) * v }
    if (d.sweet && q < 40 && d.t > .3) { d.got = true; p.steam = Math.min(100, p.steam + 15); num(p.x, p.y, '+15', '#ffa2c0'); continue }
    if (d.cur) { if (d.t > .3 && q < best) { best = q; nearItem = d } continue }
    if (d.item) { if (d.t > .3 && q < best) { best = q; nearItem = d } continue }
    if (d.t > .35 && q < (d.coin ? 26 : 44)) { d.got = true; if (d.coin) { p.frac += d.coin * S.coin; const n = p.frac | 0; p.frac -= n; p.coins += n; p.earned += n; if (n) deed('coin', n); if (pk('shine')) { p.hp = Math.min(S.hp, p.hp + pk('shine')); p.steam = Math.min(100, p.steam + 2 * pk('shine')) } as('coin').snd(1200 + rnd(0, 300), .05, 'sine', .04, 1700) } else if (d.heal) { p.ate = (p.ate || 0) + 1; const h = S.hp * (uniq('cookie') ? .3 : .1), over = p.hp + h - S.hp; countUp('burgers'); heal(h, 1); if (C.kit && over > 0) cushion(over); as('eat').snd(700, .1, 'sine', .1, 900) } else if (d.card !== undefined) foundCard(d.card) }
  } drops = drops.filter(d => !d.got);
  if (chest && !chest.open && dist(chest, p) < 50) { chest.open = true; deed('chest'); if (chest.cur || (p.mode === 'main' && Math.random() < .12)) dropCurio(under(chest), 0, 0); else drop(under(chest), 0, 0); spill(chest.x, chest.y, 5 + stage.lv); puff(chest.x, chest.y, '#ffdc7e', 20); as('chest').tune(440, 554, 659) }
}

/* ---------- foe behaviour ---------- */
function shoot(f, a, v, r = 8, d = f.dmg, o = {}) { v = shotV(f, v) * (1 + Math.min(.4, loopN() * .06)); if (shots.length < 620) shots.push({ x: f.x + Math.cos(a) * f.r * .8, y: f.y + Math.sin(a) * f.r * .8, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r, t: 4.5, d, k: f.kind, by: f, ...o }) }
const zone = (x, y, r, t, d, o = {}) => zones.push({ x: clamp(x, 40, mapW - 40), y: clamp(y, 55, mapH - 40), r, t, m: t, d, src: acting, ...o });
function think(f, dt) {
  acting = f;
  f.hit = Math.max(0, f.hit - dt); f.leafCd -= dt; f.tof -= dt; f.ph += dt; f.slow = Math.max(0, f.slow - dt);
  if (f.sc > 0 && (f.scT -= dt) <= 0) { f.scT = .5; const d = Math.max(2, f.sc * .25); f.sc -= d; hurt(f, 0, { src: 'scald', flat: d * (C.bellows ? 1.75 : 1), quiet: 1 }); if (f.sc < 2) f.sc = 0; if (f.dead) return }
  f.x += f.kx * dt; f.y += f.ky * dt; const kf = Math.pow(.002, dt); f.kx *= kf; f.ky *= kf;
  if (f.ice > 0) f.ice -= dt; if (f.ch > 0 && (f.chT -= dt) <= 0) f.ch = 0;
  if (f.stun > 0) { f.stun -= dt; f.z = 0; settle(f, f.r); return }
  let k = (f.slow > 0 ? .55 : 1) * (1 - Math.min(.3, (f.ch || 0) * .05)) * (f.ice > 0 && isBoss(f) ? .75 : 1) * (p.slowmo > 0 ? .45 : 1) * (isBoss(f) ? 1 : 1 + [0, .04, .16, .26][Math.min(3, LATE())] + Math.min(.3, loopN() * .05)); if (f.mod === 'brisk') k *= 1.35; if (p.twist === 'gold') k *= 1.18; if (p.twist === 'sugar') k *= 1.22; if (!isBoss(f)) for (const o of patches) if ((o.k === 'honey' || o.k === 'jam') && dist(o, f) < o.r) k *= .7; dt *= k; f.t -= dt * (1 + hurry(f));
  const d = dist(f, p), a = Math.atan2(p.y - f.y, p.x - f.x), go = (s, b = a) => { f.x += Math.cos(b) * s * dt; f.y += Math.sin(b) * s * dt }; if (f.st !== 'go' && f.st !== 'idle') f.face = p.x < f.x ? -1 : 1;
  const to = (s, t) => { f.st = s; f.t = t };
  if (isBoss(f)) BOSS[f.kind](f, d, a, go, dt, to); else if (f.st === 'idle') { if (f.kind === 'dummy') { } else if (f.kind === 'tap') { if (d < 520) to('chase', 2) } else if (d < 290) wake(f) } else AI[f.kind](f, d, a, go, dt, to);
  if (!f.dead && f.kind !== 'tap' && f.kind !== 'dummy') settle(f, f.r);
}
const bonk = (f, a, m = 1) => ouch(f.dmg * m, a, f);
const AI = {
  cube(f, d, a, go, dt, to) {
    if (f.st === 'chase') { go(f.spd); if (d < 135 && f.t <= 0) { to('wind', .5); f.tx = p.x; f.ty = p.y } }
    else if (f.st === 'wind') { if (f.t <= 0) { to('go', .34); f.sx = f.x; f.sy = f.y } }
    else if (f.st === 'go') { const u = clamp(1 - f.t / .34, 0, 1); f.x = f.sx + (f.tx - f.sx) * u; f.y = f.sy + (f.ty - f.sy) * u; f.z = Math.sin(u * Math.PI) * 42; if (f.t <= 0) { f.z = 0; to('rest', .7); puff(f.x, f.y + 8, '#fff6e4', 7); if (dist(f, p) < f.r + 28) bonk(f, a); if (extraFire(5)) for (let i = 0; i < 5; i++) shoot(f, i / 5 * TAU + f.ph, 160, 8, f.dmg * .6, { t: 1.8 }); if (knows(3) && !f.again) { f.again = 1; to('wind', .42); f.tx = p.x; f.ty = p.y } else f.again = 0 } }
    else if (f.t <= 0) to('chase', rnd(.1, .6))
  },
  ant(f, d, a, go, dt, to) { if (f.st === 'chase') { go(f.spd, a + Math.sin(f.ph * 5) * .8); if (d < f.r + p.r + 8) to('wind', .22) } else if (f.st === 'wind') { if (f.t <= 0) { if (d < f.r + p.r + 16) bonk(f, a); to('rest', .75) } } else { go(-f.spd * .7); if (f.t <= 0) to('chase', 0) } },
  lemon(f, d, a, go, dt, to) { if (f.st === 'chase') { if (d < 180) go(-f.spd); else if (d > 290) go(f.spd); else go(f.spd * .5, a + Math.PI / 2 * (f.ph % 6 < 3 ? 1 : -1)); if (f.t <= 0 && d < 420) to('wind', .45) } else if (f.t <= 0) { for (const o of f.elite || extraFire(2) ? [-.4, -.2, 0, .2, .4] : [-.2, 0, .2]) shoot(f, a + o, 235); as('eshot').snd(480, .08, 'square', .035); if (extraFire(5) && !f.again) { f.again = 1; to('wind', .4) } else { f.again = 0; to('chase', rnd(1.6, 2.5)) } } },
  bag(f, d, a, go, dt, to) { if (f.st === 'chase') { go(f.spd, a + Math.sin(f.ph * 2) * .7); if (d < 215 && f.t <= 0) { to('wind', .6); f.a = a } } else if (f.st === 'wind') { if (f.t <= 0) to('go', .45) } else if (f.st === 'go') { go(520, f.a); if (d < f.r + p.r) bonk(f, f.a); if (f.t <= 0) { if (knows(3) && !f.again) { f.again = 1; to('wind', .45); f.a = a } else { f.again = 0; to('rest', .8) } } } else if (f.t <= 0) to('chase', rnd(.3, 1)) },
  pepper(f, d, a, go, dt, to) { if (f.st === 'chase') { if (d < 200) go(-f.spd); else if (d > 380) go(f.spd); if (f.t <= 0 && d < 520) to('wind', .5) } else if (f.t <= 0) { const n = (f.elite ? 4 : 2) + knows(2) + knows(4); for (let i = 0; i < n; i++) zone(p.x + (i ? rnd(-95, 95) : p.mx * 50), p.y + (i ? rnd(-85, 85) : p.my * 50), 46, .95 + i * .15, f.dmg, { hold: .25, pep: 1, burst: i === 0 && extraFire(6) ? 5 : 0, by: f }); as('eshot').snd(200, .12, 'triangle', .06, 400); to('chase', rnd(2.2, 3.2)) } },
  berry(f, d, a, go, dt, to) { if (f.st === 'chase') { go(f.spd * 1.1); if (d < 68) to('wind', .7) } else if (f.t <= 0) { ring(f.x, f.y, 90, '#ff9db8'); puff(f.x, f.y, '#c43d6d', 24, 280, 8); bump(6); if (extraFire(2)) { const n = knows(5) ? 10 : 6; for (let i = 0; i < n; i++) shoot(f, i / n * TAU, 170, 8, f.dmg * .4, { t: 2 }) } as('eboom').snd(120, .3, 'sawtooth', .09, 40); if (d < 88) bonk(f, a); for (const o of foes) if (o !== f && !o.dead && dist(o, f) < 92 + o.r) hurt(o, 0, { src: 'garden', flat: f.dmg * 2, ang: Math.atan2(o.y - f.y, o.x - f.x), kb: 260 }); kill(f, 'self') } },
  puff(f, d, a, go, dt, to) { if (d < 210) go(-f.spd); else if (d > 330) go(f.spd * .8); if (f.t <= 0) { f.t = 3.2; let n = 0; for (const o of foes) if (!o.dead && o !== f && o.hp < o.max && dist(o, f) < 230) { const v = Math.min(o.max * .18, 60 + depth() * 6); o.hp = Math.min(o.max, o.hp + v); num(o.x, o.y - o.r, '+' + Math.round(v), '#b9e6a9'); n++ } if (n) { ring(f.x, f.y, 230, '#fff1b8'); as('eheal').snd(620, .2, 'sine', .05, 900) } } },
  tin(f, d, a, go, dt, to) { const df = Math.atan2(Math.sin(a - f.look), Math.cos(a - f.look)); if (f.st === 'chase') { f.look += clamp(df, -2 * dt, 2 * dt); go(f.spd, f.look); if (d < 105 && f.t <= 0 && Math.abs(df) < .5) to('wind', .55) } else if (f.st === 'wind') { if (f.t <= 0) to('go', .28) } else if (f.st === 'go') { go(440, f.look); if (d < f.r + p.r + 4) bonk(f, f.look); if (f.t <= 0) { if (knows(4) && !f.again) { f.again = 1; to('wind', .5); f.look = a } else { f.again = 0; to('rest', 1.4) } } } else if (f.t <= 0) to('chase', .8) },
  whisk(f, d, a, go, dt, to) { if (f.st === 'chase') { go(f.spd); if (d < 240 && f.t <= 0) { to('wind', .55); f.a = a } } else if (f.st === 'wind') { if (f.t <= 0) to('go', 2.1) } else if (f.st === 'go') { const df = Math.atan2(Math.sin(a - f.a), Math.cos(a - f.a)); f.a += clamp(df, -2.2 * dt, 2.2 * dt); go(235, f.a); if (extraFire(3) && (f.fire = (f.fire || .3) - dt) <= 0) { f.fire = knows(6) ? .24 : .36; shoot(f, f.ph * 5, 185, 8, f.dmg * .6, { t: 2.5 }) } if (d < f.r + p.r + 4) bonk(f, f.a); if (f.t <= 0) to('rest', 1.7) } else if (f.t <= 0) to('chase', .5) },
  tap(f, d, a, go, dt) { if (f.t <= 0) { f.t = 6.5 / comeK(); if (foes.length < Math.min(90, Math.max(15 + stage.lv, 15 * stageK()) * roomK())) { callFoe(pick(A.kinds), { x: f.x + rnd(-50, 50), y: f.y + 48 }); as('espawn').snd(180, .2, 'sine', .05, 90) } } }
};
const next = (f, list, wind) => { let s; do s = pick(list); while (s === f.last && list.length > 1); f.last = f.st = s; f.n = 0; f.t = wind[s] ?? .5 };
const madden = (f, at, line) => { if (!f.mad && f.hp < f.max * at) { f.mad = true; say(line, 2); bump(12); as('mad').snd(200, .7, 'sawtooth', .12, 600); return true } };
const wallHit = f => f.x < f.r + 14 || f.x > mapW - f.r - 14 || f.y < f.r + 36 || f.y > mapH - f.r - 14;
const BOSS = {
  duke(f, d, a, go, dt, to) {
    if (madden(f, .5, 'Haachama is flexing even harder!')) for (let i = 0; i < 5; i++) callFoe('ant', { x: f.x + rnd(-90, 90), y: f.y + rnd(-90, 90) });
    if (f.st === 'rest') { if (d > 100) go(f.spd * (f.mad ? 1.4 : 1)); if (f.t <= 0) { next(f, ['wind', 'crumbs', 'aim'], { wind: .6, crumbs: .45, aim: .85 }); if (showN() >= 2 && f.st === 'crumbs' && Math.random() < .5) f.spray = 1; else f.spray = 0; f.tx = p.x; f.ty = p.y; f.a = a } }
    else if (f.st === 'wind') { if (f.t <= 0) { to('go', .5); f.sx = f.x; f.sy = f.y } }
    else if (f.st === 'go') { const u = clamp(1 - f.t / .5, 0, 1); f.x = f.sx + (f.tx - f.sx) * u; f.y = f.sy + (f.ty - f.sy) * u; f.z = Math.sin(u * Math.PI) * 110; if (f.t <= 0) { f.z = 0; bump(10); ring(f.x, f.y, 105, '#f3cd93'); puff(f.x, f.y + 30, '#f3cd93', 18, 260); as('eslam').snd(90, .3, 'sawtooth', .12, 40); if (dist(f, p) < 100) bonk(f, a, 1.2); const n = f.mad ? 12 : 8; for (let i = 0; i < n; i++) shoot(f, i / n * TAU + f.n, 170, 8, f.dmg * .7); if (++f.n < (f.mad ? 4 : 3)) { to('wind', f.mad ? .4 : .5); f.tx = p.x; f.ty = p.y } else to('rest', 1.5) } }
    else if (f.st === 'crumbs') { if (f.t <= 0) { if (f.spray) for (let i = 0, n = showN() >= 4 ? 18 : 14; i < n; i++) shoot(f, i / n * TAU + f.n * .16, 185, 8, f.dmg * .7, { curve: f.n % 2 ? .7 : -.7 }); else for (let i = -2; i <= 2; i++) shoot(f, a + i * .22 + (f.n % 2) * .11, 230, 8, f.dmg * .7); as('eshot').snd(300, .1, 'square', .05); f.t = .38; if (++f.n >= (f.mad ? 6 : 4)) to('rest', 1.2) } }
    else if (f.st === 'aim') { if (f.t <= 0) { to('roll', f.mad ? 3 : 2.2); f.vx = Math.cos(f.a); f.vy = Math.sin(f.a) } }
    else { const v = f.mad ? 470 : 390; f.x += f.vx * v * dt; f.y += f.vy * v * dt; if (f.x < f.r + 14 || f.x > mapW - f.r - 14) { f.vx = f.x < mapW / 2 ? Math.abs(f.vx) : -Math.abs(f.vx); bump(6) } if (f.y < f.r + 36 || f.y > mapH - f.r - 14) { f.vy = f.y < mapH / 2 ? Math.abs(f.vy) : -Math.abs(f.vy); bump(6) } if (d < f.r + p.r) bonk(f, Math.atan2(f.vy, f.vx), 1.1); if (f.t <= 0) to('rest', 1.9) }
  },
  jar(f, d, a, go, dt, to) {
    madden(f, .5, 'Bae is rolling the dice!');
    if (f.st === 'rest') { if (d < 170) go(-f.spd * 1.3); else if (d > 300) go(f.spd); if (f.t <= 0) next(f, foes.length < 5 ? ['lob', 'spiral', 'fan', 'call'] : ['lob', 'spiral', 'fan'], { lob: .45, spiral: .6, fan: .5, call: .6 }) }
    else if (f.st === 'lob') { if (f.t <= 0) { for (let i = 0; i < (f.mad ? 5 : 3); i++) zone(p.x + (i ? rnd(-190, 190) : p.mx * 60), p.y + (i ? rnd(-160, 160) : p.my * 60), rnd(50, 64), 1 + i * .08, f.dmg, { jam: 1, hold: .3 }); f.t = .8; if (++f.n >= 3) to('rest', 1.2) } }
    else if (f.st === 'spiral') { if (f.t <= 0) { f.t = .085; const m = f.mad ? 3 : 2; for (let i = 0; i < m; i++) shoot(f, f.n * .23 * (f.dir || 1) + i * TAU / m, 180, 9, f.dmg * .75); if (f.n % 4 === 0) as('eshot').snd(330, .06, 'square', .03); if (++f.n > (f.mad ? 42 : 34)) { f.dir = -(f.dir || 1); to('rest', 1.5) } } }
    else if (f.st === 'fan') { if (f.t <= 0) { const n = f.mad ? 9 : 7; for (let i = 0; i < n; i++) shoot(f, a + (i - (n - 1) / 2) * .17, 250 - Math.abs(i - (n - 1) / 2) * 14, 10, f.dmg * .8); as('eshot').snd(260, .12, 'square', .05); f.t = .6; if (++f.n >= 3) to('rest', 1.1) } }
    else if (f.t <= 0) { for (let i = 0; i < (f.mad ? 4 : 3); i++) callFoe('berry', { x: clamp(f.x + rnd(-120, 120), 50, mapW - 50), y: clamp(f.y + rnd(-120, 120), 60, mapH - 50) }); if (f.mad) callFoe('puff', { x: f.x, y: f.y + 60 }); to('rest', 1.6) }
  },
  scald(f, d, a, go, dt, to) {
    madden(f, .6, 'Suisei is revving her chainsaw!'); if (!f.fury && f.hp < f.max * .28) { f.fury = true; say('She’s really mad now!', 2); bump(14); as('mad').tune(988, 1319) }
    const q = f.fury ? .65 : f.mad ? .85 : 1;
    if (f.st === 'rest') { if (d > 110) go(f.spd * (f.mad ? 1.5 : 1)); if (f.t <= 0) { const o = ['ring', 'charge', 'pools', 'rows']; if (foes.length < 4) o.push('call'); if (f.fury) o.push('spiral'); next(f, o, { charge: .85, rows: .5 }); f.a = a } }
    else if (f.st === 'ring') { if (f.t <= 0) { const n = f.mad ? 18 : 14; for (let i = 0; i < n; i++) shoot(f, i / n * TAU + f.n * .17, f.mad ? 215 : 185, 10, f.dmg * .8); as('eshot').snd(240, .15, 'square', .05); f.t = .5; if (++f.n >= (f.mad ? 4 : 3)) to('rest', 1.3 * q) } }
    else if (f.st === 'charge') { if (f.t <= 0) { to('go', .75); as('mad').snd(120, .6, 'sawtooth', .1, 300) } }
    else if (f.st === 'go') { go(f.mad ? 760 : 620, f.a); if (d < f.r + p.r) bonk(f, f.a, 1.25); const w = wallHit(f); if (f.t <= 0 || w) { if (w) { bump(12); puff(f.x, f.y, '#cdbcf5', 20, 240) } if (f.fury && f.n++ < 1) { to('charge', .6); f.a = a } else to('rest', w ? 1.8 : 1) } }
    else if (f.st === 'pools') { if (f.t <= 0) { for (let i = 0; i < (f.mad ? 4 : 3); i++) zone(p.x + (i ? rnd(-170, 170) : 0), p.y + (i ? rnd(-140, 140) : 0), rnd(48, 64), .95, f.dmg, { hold: .8 }); f.t = .65; if (++f.n >= 3) to('rest', 1.2 * q) } }
    else if (f.st === 'rows') { if (f.t <= 0) { const gap = rnd(130, mapH - 130), x = f.n % 2 ? mapW - 120 - f.n * 130 : 120 + f.n * 130; for (let y = 80; y < mapH; y += 92) if (Math.abs(y - gap) > 85) zone(x, y, 50, 1.1, f.dmg, { hold: .4 }); f.t = .5 * q; if (++f.n >= 8) to('rest', 1.4 * q) } }
    else if (f.st === 'spiral') { if (f.t <= 0) { f.t = .08; for (let i = 0; i < 4; i++) shoot(f, f.n * .19 + i * TAU / 4, 190, 9, f.dmg * .75); if (++f.n > 36) to('rest', 1.4) } }
    else if (f.t <= 0) { for (let i = 0; i < (f.mad ? 4 : 3); i++) callFoe(pick(['cube', 'bag', 'whisk']), { x: clamp(f.x + rnd(-130, 130), 50, mapW - 50), y: clamp(f.y + rnd(-130, 130), 60, mapH - 50) }); to('rest', 1.6) }
  }
};

/* ---------- bounties and unlocks ---------- */
function deed(k, n = 1) { for (const b of META.bounty) { const B = BOUNTIES.find(x => x.id === b.id); if (!B || b.done || B.k !== k) continue; b.have = B.max ? Math.max(b.have, n) : b.have + n; if (b.have >= B.goal) { b.done = true; say(`You finished a bounty! Cecilia has ${payOf(B)} coins for you.`, 3) } } }
const payOf = B => Math.round(B.pay * (1 + pan('repute') * .15));
function fillBoard() { META.bounty = META.bounty.filter(b => BOUNTIES.some(x => x.id === b.id)); while (META.bounty.length < 3 + pan('jobs')) { const o = pick(BOUNTIES.filter(x => !META.bounty.some(b => b.id === x.id) && x.id !== META.lastBounty)); META.bounty.push({ id: o.id, have: 0, done: false }) } }
let newHeroes = [], lastDt = .016;
function checkCups() {
  for (const c of CUPS) if (!META.cups[c.id] && c.ok(META)) { META.cups[c.id] = 1; say(`You unlocked a new penlight, the ${c.n}!`, 3.4); as('unlock').tune(523, 659, 784, 1047, 1319); newCups.push(c.id) }
  for (const t of TOOLS) if (!META.tools[t.id] && t.ok(META)) { META.tools[t.id] = 1; newHeroes.push(t.id); say(t.hello || t.base || t.joins ? t.hello || `You’ve unlocked ${t.who}! You can play as her from the plaza.` : `${t.who} ${t.kind} wants to help! You can play as her from the plaza.`, 3.6); as('unlock').tune(523, 784, 1047) }
}

/* ---------- runs ---------- */
function startRun(kind = 'main') {
  wakeAudio(); ready = 0; toasts = []; newCups = []; newUnl = []; p = newPlayer(); p.mode = kind; sprouts = []; stage = { type: '' }; if (kind !== 'main') p.steep = 0;
  if (kind === 'main' && pan('purse2')) p.coins = p.gift = pan('purse2') * 15; if (pan('first') && kind === 'main') { const o = pick(CURIOS.filter(q => q.r === 0 && q.id !== 'seedl' && openCur(q.id))); p.cur.push(o.id); p.seenC.push(o.id); META.cur[o.id] = 1 }
  if (pan('lunch')) { const r = pan('lunch') - 1; p.gear.spoon = pick(GEAR.filter(o => o.slot === 'spoon' && o.r === r && !o.no?.includes(p.tool))).id; p.seen.push(p.gear.spoon) }
  if (kind !== 'main') newLevel(); if (p.cup === 'silver') p.perks.close = 1; if (kp('leafk')) for (const n of pick(BLENDS.filter(b => !b.hero || b.hero === p.tool)).need) p.perks[n] = Math.max(1, pk(n)); if (kind === 'rush') { p.picks += 12; p.lv = 14 } if (kind === 'endless') p.picks += 3;
  recalc(); p.hp = S.hp; p.tea = S.tea; p.steam = 30 + pan('stove') * 20; beginUi(); if (kind === 'main' && META.dawn && p.steep >= NIGHT_STEEP && NIGHT_OF.some(k => META.foes['x' + k])) p.nite = [1]; if (kind === 'main') loadStage(0); else loadArena();
}
function resumeRun() { if (!cp?.p?.map) return startRun(); wakeAudio(); toasts = []; newCups = []; newUnl = []; const old = JSON.parse(JSON.stringify(cp.p)); p = Object.assign(newPlayer(), old); beginUi(); const hp = p.hp, steam = p.steam; loadStage(cp.idx); p.hp = Math.min(S.hp, hp); p.steam = steam }
/* pocket money can't be taken home, but it is always the first money to be spent */
const giftLeft = q => Math.max(0, (+q.gift || 0) - (+q.spent || 0)), ownCoins = q => Math.max(0, (+q.coins || 0) - giftLeft(q));
function endRun(won) {
  mode = 'menu'; ready = 0; won = won || p.won; checkUnlocks(1); const left = Math.round(drops.reduce((n, d) => n + (d.pull || won ? d.coin || 0 : 0), 0) * S.coin); p.coins = Math.max(0, p.coins + left - giftLeft(p)); const bank = p.coins; META.coins += bank; META.life += bank; if (p.mode === 'main') { META.runs++; cp = null }
  checkCups(); save(); keepRun(won, bank); endScreen(won, bank, p.rec);
}
