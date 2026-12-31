/* Penlight Knights: the second big batch of perks. perk-text.js has what every perk's card says, with its numbers.
   perkPower, perkHurt and the other functions here are called from game.js, trees.js and ui.js. Loaded near the end.
   `rare` perks have one rank, turn up less often and change how something works. `only` is a list of characters, and `ok` says if a perk can turn up right now. */
const SHOOTERS = ['straw', 'witch', 'mad', 'mumei', 'irys', 'nun'], mySrc = src => src === 'spoon' || src === 'steam', hasDuo = () => !!partnerOf(p.tool);
const addPerk = (id, w, n, max, o = {}) => PERKS.push({ id, w, n, d: '', max, ...o }), rarePerk = (id, w, n, o = {}) => addPerk(id, w, n, 1, { rare: 1, ...o }), heroPerk = (hero, id, n, max) => max ? addPerk(id, 'b', n, max, { hero }) : rarePerk(id, 'b', n, { hero });

/* ---------- for everybody ---------- */
addPerk('xleech', 's', 'Love bite', 2); addPerk('xthird', 's', 'Big ending', 3); addPerk('xopen', 's', 'First impression', 3); addPerk('xhead', 's', 'Headliner hunter', 3); addPerk('xduel', 's', 'One on one', 2); addPerk('xgrudge', 's', 'Grudge', 2); addPerk('xstatic', 's', 'Static cling', 3); addPerk('xmail', 's', 'Fan mail', 3);
addPerk('xmove', 'd', 'Keep dancing', 3); addPerk('xsurf', 'd', 'Crowd surfing', 2); addPerk('xhunter', 'd', 'Shot chaser', 2);
addPerk('xsun', 's', 'Sunburn', 3, { ok: () => pk('hot') || p.gear.spoon && uniq('grape') || S.b.jack || pk('xhotwing') }); addPerk('xkindle', 's', 'Kindling', 2, { ok: () => pk('hot') || pk('xhotwing') });
addPerk('xfrosta', 'ip', 'Snow jacket', 2, { req: ['chill'] }); addPerk('xpad', 'p', 'Padded costume', 3); addPerk('xadren', 'ps', 'Adrenaline', 3); addPerk('xelbow', 'p', 'Elbow room', 2); addPerk('xover', 'pb', 'Full of energy', 2);
addPerk('xpearl', 't', 'Tapioca spill', 3); addPerk('xsugar', 't', 'Sugar rush', 2); addPerk('xroom', 't', 'Room service', 2);
addPerk('xcheer', 'fb', 'Cheering section', 2, { req: ['pals'] }); addPerk('xspree', 'g', 'Shopping spree', 2); addPerk('xcurio', '', 'Curio cabinet', 2); addPerk('xlearn', '', 'Quick learner', 2); addPerk('xbloom', '', 'Late bloomer', 2); addPerk('xreroll', '', 'Change of heart', 3);
addPerk('xgroup', 'f', 'Group chat', 2, { ok: hasDuo }); addPerk('xfar', 's', 'Nosebleed seats', 2, { only: SHOOTERS }); addPerk('xnear', 's', 'Front row seats', 2, { only: SHOOTERS });
rarePerk('xglass', 's', 'All or nothing'); rarePerk('xslow', 's', 'Slow and heavy', { ok: () => !pk('xfast') }); rarePerk('xfast', 's', 'Double time', { ok: () => !pk('xslow') }); rarePerk('xlotto', 's', 'Lottery ticket'); rarePerk('xsteady', 's', 'No surprises'); rarePerk('xthrow', 's', 'Penlight throw'); rarePerk('xhug', 's', 'Come closer'); rarePerk('xpose', 's', 'Strike a pose'); rarePerk('xearly', 's', 'Strong opening');
rarePerk('xghost', 'd', 'Afterimage'); rarePerk('xlong', 'd', 'Grand slide', { ok: () => !pk('xquick') }); rarePerk('xquick', 'd', 'Quickstep', { ok: () => !pk('xlong') });
rarePerk('xblood', 'b', 'Over the limit'); rarePerk('xfire', 'b', 'Fireworks'); rarePerk('xice', 'i', 'Snowball effect', { req: ['chill'] });
rarePerk('xwind', 'p', 'Second wind'); rarePerk('xauto', 't', 'Emergency boba'); rarePerk('xbribe', 'g', 'Bribe'); rarePerk('xrush', 'g', 'Money talks');
rarePerk('xsolo', 's', 'Solo act', { no: ['hood'], ok: () => !perkPals() }); rarePerk('xlead', 'f', 'Follow the leader', { req: ['pals'] });
rarePerk('xdebut', 'f', 'Unit debut', { ok: hasDuo }); rarePerk('xfans', 'f', 'Fan service', { ok: hasDuo });
rarePerk('xjack', '', 'Jack of all trades'); rarePerk('xmaster', '', 'Perfectionist'); rarePerk('xlight', '', 'Packing light', { ok: () => p.cur.length < 15 }); rarePerk('xwide', '', 'So many choices'); rarePerk('xdouble', '', 'Double major'); rarePerk('xtweet', 's', 'Shared post', { only: SHOOTERS });

/* ---------- for one character ---------- */
for (const [hero, a, an, am, b, bn, bm, c, cn] of [
  ['spoon', 'xpull', 'Riptide', 3, 'xbait', 'Shark bait', 2, 'xfin', 'Fin on the surface'], ['fork', 'xclue', 'Marked as evidence', 3, 'xfollow', 'Follow-up questions', 2, 'xtime', 'Time traveler'],
  ['pin', 'xreap', 'Harvest', 3, 'xscythe', 'Heavy scythe', 2, 'xdead', 'Dead Beats'], ['knives', 'xhotwing', 'Hot wings', 3, 'xfloor', 'Dance floor', 2, 'xreborn', 'Rebirth'],
  ['straw', 'xtako', 'Strong takos', 3, 'xchoir', 'Tako choir', 2, 'xpact', 'Ancient pact'], ['dino', 'xclaw', 'Sharp claws', 3, 'xhide', 'Thick hide', 2, 'xroar', 'Roaring swings'],
  ['witch', 'xpump', 'Prize pumpkins', 3, 'xcaul', 'Pumpkin soup', 2, 'xtreat', 'Nothing goes to waste'], ['nurse', 'xcheck', 'Second opinion', 3, 'xcare', 'Bedside manner', 2, 'xtrans', 'Transfusion'],
  ['mad', 'xwire', 'Conductive', 3, 'xcharge', 'Good results', 2, 'xcoil', 'Tesla coil'], ['vamp', 'xfangs', 'Sharp fangs', 3, 'xstroll', 'Evening stroll', 2, 'xcourt', 'Night court'],
  ['kronii', 'xover2', 'Overtime', 3, 'xagain', 'Déjà vu', 2, 'xperfect', 'Perfect timing'], ['fauna', 'xroots', 'Deep roots', 3, 'xsunny', 'Sunny day', 2, 'xwalk', 'Walking garden'],
  ['mumei', 'xgust', 'Strong wind', 3, 'xnesty', 'Cozy nest', 2, 'xforget', 'Where did I put those?'], ['bae', 'xsame', 'Doubles', 3, 'xside', 'Side bet', 2, 'xd2', 'Go big or go home'],
  ['irys', 'xmood', 'Lasting mood', 3, 'xaura', 'Protective aura', 2, 'xauto2', 'Mood swings'], ['medusa', 'xchisel', 'Chisel', 3, 'xshed', 'Shed skin', 2, 'xcrumb', 'Crumble'],
  ['cat', 'xscr', 'Fresh scratch', 3, 'xnap', 'Cat nap', 2, 'xlaser', 'Chasing the laser'], ['hood', 'xprey', 'Hunting together', 3, 'xwalkies', 'Walkies', 2, 'xpackh', 'Good hunt'],
  ['spider', 'xvenom', 'Slow poison', 3, 'xspin', 'Big webs', 2, 'xtrap', 'Trapdoor'], ['nun', 'xpray', 'Quick prayer', 3, 'xbright', 'Warm light', 2, 'xback', 'Light on both sides'],
  ['sana', 'xhorizon', 'Event horizon', 3, 'xbelt', 'Asteroid belt', 2, 'xstar', 'Shooting stars']
]) { heroPerk(hero, a, an, am); heroPerk(hero, b, bn, bm); heroPerk(hero, c, cn) }

/* ---------- duets with the new ones ---------- */
BLENDS.push(
  { id: 'slush', need: ['xpearl', 'frost'], n: 'Slushie', d: 'Drinking boba also chills everybody near you.', h: 'Boba is even better with a lot of ice.' },
  { id: 'airmail', need: ['xmail', 'bee'], n: 'Airmail', d: 'Your fan mail hits twice as hard.', h: 'The bees would make good mail carriers.' },
  { id: 'carpetz', need: ['xstatic', 'spd'], n: 'Thick Carpet', d: 'You build up static twice as fast.', h: 'Run across a carpet and then touch something.' },
  { id: 'bonf', need: ['xkindle', 'big'], n: 'Bonfire', d: 'The explosions from burning foes are 60% bigger.', h: 'Every small fire could be a bigger one.' },
  { id: 'layers', need: ['xpad', 'iron'], n: 'Many Layers', d: 'The barrier that you start every room with is twice as big.', h: 'Wear something thick over something thicker.' },
  { id: 'moonl', need: ['xleech', 'rhythm'], n: 'Blood Moon', d: 'You can steal twice as much health each second.', h: 'Bite to the beat.' },
  { id: 'trio3', need: ['xgroup', 'jelly'], n: 'Three-Way Call', d: 'Everyone who follows you hits 30% harder for 10 seconds after your collab partner arrives.', h: 'Introduce your friends to your other friend.' },
  { id: 'gossip', need: ['xgrudge', 'thorn'], n: 'Petty', d: 'A foe that you have a grudge against also deals 25% less damage to you.', h: 'Never forgive, and wear something sharp.' }
);

/* ---------- what they do ---------- */
const perkPals = () => S.bees + S.leaves + (S.pals?.length || 0), inRoom = () => mode === 'play' && foes.some(f => !f.dead && f.kind !== 'dummy');
function perkCalc(s) {
  if (pk('xglass')) s.hp = Math.round(s.hp * .65); if (pk('xslow')) s.haste -= 30; if (pk('xfast')) s.haste += 45; if (pk('xsteady')) { s.steady = s.crit * .012; s.crit = 0 }
  if (pk('xspree')) s.dmg += Math.min(8 * pk('xspree'), p.spent / 30 * pk('xspree')); if (pk('xcheer')) s.regen += .5 * pk('xcheer') * Math.min(2 + 2 * pk('xcheer'), s.bees + s.leaves / 2 + s.pals.length); if (pk('xlong')) { s.dashT *= 1.8; s.dashCd *= 1.4 } if (pk('xquick')) { s.dashT *= .6; s.dashCd *= .5 }
}
const perkPower = () => {
  let k = pk('xglass') ? 1.45 : 1; if (S.steady) k *= 1 + S.steady; if (pk('xpose') && p.still > .5) k *= 1.4; if (pk('xmove') && p.walk) k *= 1 + .07 * pk('xmove'); if (pk('xearly') && p.time - stage.t0 < 12) k *= 1.35; if (pk('xbloom')) k *= 1 + .03 * pk('xbloom') * (stage.st || 0);
  if (pk('xcurio')) k *= 1 + .01 * pk('xcurio') * p.cur.length; if (pk('xlight')) k *= 1 + .03 * Math.max(0, 15 - p.cur.length); if (pk('xjack')) k *= 1 + .015 * Object.keys(p.perks).length; if (pk('xmaster')) k *= 1 + .04 * perkDone(); if (pk('xsolo') && !perkPals()) k *= 1.25; if (p.fansT > 0) k *= 1.3; if (p.gildT > 0) k *= 1 + .03 * (p.gild || 0); return k
};
const perkDone = () => PERKS.reduce((n, k) => n + (k.max > 1 && p.perks[k.id] >= k.max ? 1 : 0), 0);
const perkHaste = () => (pk('xadren') && p.hp < S.hp / 2 ? 12 * pk('xadren') : 0) + (p.sugarT > 0 ? 20 * pk('xsugar') : 0);
const perkSpeed = () => stage.done || !foes.length && stage.type !== 'hub' ? pan('jog') * .15 : 0;
const perkGuard = by => (pk('xadren') && p.hp < S.hp / 2 ? 1 - .06 * pk('xadren') : 1) * (S.b.gossip && by && by === p.grudge ? .75 : 1);
function perkHurt(f, src, o) {
  let k = 1; const mine = mySrc(src); if (src === 'friend' && S.b.trio3 && p.trioT > 0) k *= 1.3; if (pk('xsun') && f.sc > 0 && src !== 'scald') k *= 1 + .08 * pk('xsun'); if (pk('xhead') && (isBoss(f) || f.elite)) k *= 1 + .1 * pk('xhead'); if (pk('xgrudge') && f === p.grudge) k *= 1 + .25 * pk('xgrudge'); if (!mine) return k;
  if (src === 'spoon') k *= pk('xslow') ? 1.6 : pk('xfast') ? .78 : 1; if (pk('xopen') && f.hp >= f.max && f.kind !== 'dummy') k *= 1 + .35 * pk('xopen'); if (pk('xduel') && foes.reduce((n, q) => n + (!q.dead && dist(q, p) < 260 ? 1 : 0), 0) === 1) k *= 1 + .14 * pk('xduel');
  if (pk('xfar') && dist(f, p) > 250) k *= 1 + .12 * pk('xfar'); if (pk('xnear') && dist(f, p) < 125) k *= 1 + .2 * pk('xnear'); if (pk('xlotto') && Math.random() < .02) { k *= 7; num(f.x, f.y - f.r - 26, 'Jackpot!', '#ffdc7e', 1) } return k
}
/* a pool that fills up over time, so that nothing can heal you by more than `most` a second */
const pool1 = (k, n, most) => { const q = (Q.pool ??= {})[k] ??= { t: T, n: most }; q.n = Math.min(most, q.n + Math.max(0, T - q.t) * most); q.t = T; const v = Math.min(n, q.n); q.n -= v; return v };
function perkHit(f, d, src, crit, o) {
  /* only the health that a foe really had counts, and a foe that can't be hurt never gets this far */
  if (src === 'bleed' && pk('xtrans')) { const h = pool1('bleed', Math.min(d, Math.max(0, f.hp + d)) * .1, S.hp * .02); if (h > 0) heal(h) }
  if (!mySrc(src)) return; if (pk('xleech') && !o.sewn) { const h = pool1('leech', Math.min(d, Math.max(0, f.hp + d)) * .03 * pk('xleech'), S.hp * .01 * pk('xleech') * (S.b.moonl ? 2 : 1)); if (h > 0) heal(h) }
  if (o.echo) return; if (pk('xmail') && (p.mailN = (p.mailN || 0) + 1) >= 13 - 3 * pk('xmail')) { p.mailN = 0; shotAt(p.x, p.y - 10, Math.atan2(f.y - p.y, f.x - p.x) + rnd(-.8, .8), 430, { m: 1.2 * (S.b.airmail ? 2 : 1), r: 10, t: 1.5, seek: 7, dart: '#fff6e4', kid: 1, fresh: 1, hit: new Set() }) }
  if (pk('xtweet') && src === 'spoon' && Math.random() < .3) { const q = foes.filter(e => !e.dead && e !== f && dist(e, f) < 240).sort((a, b) => dist(a, f) - dist(b, f))[0]; if (q) shotAt(f.x, f.y, Math.atan2(q.y - f.y, q.x - f.x), 540, { m: .6, r: 7, t: .5, seek: 4, dart: '#8fd6ee', kid: 1, hit: new Set([f]) }) }
  if (crit && pk('xlead') && !((clearAt.lead || 0) > T)) { clearAt.lead = T + 1; for (const b of p.bees) b.cd = 0; for (const q of p.pals) q.cd = 0 }
}
function perkKill(f, src) {
  if (pk('xfire') && src === 'steam') pop(f.x, f.y, 90, 1.3); if (pk('xkindle') && f.sc > 0) pop(f.x, f.y, 85 * (S.b.bonf ? 1.6 : 1), .9 * pk('xkindle')); if (pk('xice') && f.ice > 0) { ring(f.x, f.y, 130, '#c9f2ff'); for (const q of around(f.x, f.y, 130)) if (q !== f) addChill(q, 99) }
}
/* the damage that you're about to take */
function perkTake(d) { if (pk('xbribe') && p.pearls >= 8 && d > 1) { p.pearls -= 8; num(p.x, p.y - 44, '-8 coins', '#ffdc7e', 1); return Math.max(1, Math.round(d / 2)) } return d }
function bloodPay() { if (!pk('xblood') || p.hp <= S.hp * .12 + 1) return false; const c = S.hp * .12; p.hp -= c; num(p.x, p.y - 26, '-' + Math.round(c), '#ff9db0'); p.steam = S.cost; return true }
/* healing that didn't fit. It can't come from more than one place in a way that loops, because energy never heals */
function perkOver(n) { if (pk('xover') && n > 0) p.steam = Math.min(100, p.steam + n / S.hp * 50 * pk('xover')) }
function perkSip() { if (pk('xpearl')) { const n = 6 * pk('xpearl'), a = rnd(0, TAU); for (let i = 0; i < n; i++) shotAt(p.x, p.y, a + i / n * TAU, 430, { m: .9, r: 9, t: .8, dart: '#5a3a4a', kid: 1, fresh: 1 }) } if (S.b.slush) { ring(p.x, p.y, 200, '#c9f2ff'); for (const f of around(p.x, p.y, 200)) addChill(f, 3) } if (pk('xsugar')) { p.sugarT = 6; p.dashN = Math.max(p.dashN, S.dashes) } }
function perkTook(id) { if (id === 'xreroll') p.rerolls += 2; if (id === 'xdouble') { p.picks += 2; p.pact++; recalc() } }
{ const h = curioTick; curioTick = function (dt) {
  h(dt); if (mode !== 'play') return; for (const k of ['sugarT', 'fansT', 'trioT', 'gildT', 'elbT', 'fuT']) if (p[k] > 0) p[k] -= dt; if (!(p.gildT > 0)) p.gild = 0;
  if (pk('xrush')) { if (p.earned > (p.lastE ?? p.earned)) { p.gild = Math.min(10, (p.gild || 0) + p.earned - p.lastE); p.gildT = 4 } p.lastE = p.earned }
  if (pk('xstatic') && p.walk && !p.statOn && (p.statT = (p.statT || 0) + dt * (S.b.carpetz ? 2 : 1)) > 2) { p.statT = 0; p.statOn = 1; as('zap').snd(1700, .05, 'sawtooth', .02, 900) }
  if (pk('xelbow') && !(p.elbT > 0) && inRoom() && around(p.x, p.y, 120).length > 2) { p.elbT = 10 - 3 * pk('xelbow'); ring(p.x, p.y, 150, '#ffdc7e'); bump(4); for (const f of around(p.x, p.y, 150)) hurt(f, 1.2, { src: 'pop', kb: 560, ang: Math.atan2(f.y - p.y, f.x - p.x) }) }
} }
{ const h = onSwing; onSwing = function (a, heavy) {
  h(a, heavy); if (p.statOn) { p.statOn = 0; zap(p.x, p.y, .8, 1 + pk('xstatic')) } if (!heavy) return;
  if (pk('xhug')) for (const f of around(p.x, p.y, 280)) if (!isBoss(f) && f.kind !== 'tap' && f.kind !== 'dummy') { const d = dist(f, p) || 1; if (d > 70) { f.kx -= (f.x - p.x) / d * 420; f.ky -= (f.y - p.y) / d * 420 } }
  if (pk('xthrow')) shotAt(p.x, p.y, a, 540, { m: 1.5, r: 19, t: .6, pierce: 1, back: 1, dart: '#ffdc7e' })
} }
{ const h = onSlide; onSlide = function () { h(); Q.surf = new Set(); if (pk('xghost')) { const x = p.x, y = p.y; vfxAdd({ t: .9, floor(u) { g.globalAlpha = .5 * soft(); ell(x, y, 18, 24, '#cdbcf5'); g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, 100 * u, 88 * u, 0, 0, TAU); g.stroke(); g.globalAlpha = 1 } }); after(.9, () => { if (live()) pop(x, y, 100, 2) }) } } }
{ const h = slideTouch; slideTouch = function (dt) {
  h(dt); if (pk('xsurf')) for (const f of foes) if (!f.dead && f.kind !== 'dummy' && !Q.surf?.has(f) && dist(f, p) < f.r + 32) { (Q.surf ??= new Set()).add(f); p.steam = Math.min(100, p.steam + 5 * pk('xsurf')) }
  if (pk('xhunter')) for (const s of shots) if (!s.mine && !s.ag && dist(s, p) < s.r + 40) { s.ag = 1; p.steam = Math.min(100, p.steam + 3 * pk('xhunter')); puff(s.x, s.y, '#ffdc7e', 3) }
} }
{ const h = addChill; addChill = function (f, n) { const was = f.ice > 0; h(f, n); if (!was && f.ice > 0 && pk('xfrosta')) cushion(S.hp * .03 * pk('xfrosta')) } }
{ const h = nodeHurtBy; nodeHurtBy = function (by) { h(by); if (by?.kind && !by.dead) p.grudge = by } }
{ const h = onHurt; onHurt = function (d) { h(d); if (!(p.hp > 0)) return; if (pk('xwind') && p.hp < S.hp * .25 && p.windR !== p.idx + loopN() * 1000 + (p.tour || 0) * 1e5) { p.windR = p.idx + loopN() * 1000 + (p.tour || 0) * 1e5; heal(S.hp * .3, 1); ring(p.x, p.y, 90, '#a9e6cd'); as('saved').tune(784, 1047) } else if (pk('xauto') && p.hp < S.hp * .3 && p.tea > 0) after(.05, () => { if (live() && p.hp > 0 && p.tea > 0) sip() }) } }
{ const h = onStageStart; onStageStart = function () { h(); p.grudge = null; if (pk('xpad') && !ROOM[stage.type]?.calm) cushion(S.hp * .06 * pk('xpad') * (S.b.layers ? 2 : 1)) } }
{ const h = onStageClear; onStageClear = function () { h(); if (pk('xroom') && (p.rs = (p.rs || 0) + 1) >= 4 - pk('xroom')) { p.rs = 0; moreTea(1); num(p.x, p.y - 20, '+1 boba', '#ffcf9d', 1) } if (stage.type === 'boss' && pan('fresh')) p.rerolls++ } }
{ const h = feedCollab; feedCollab = function () { const n = p.duo || 0; h(); if (pk('xgroup')) p.duo += (p.duo - n) * .35 * pk('xgroup') } }
{ const h = startCollab; startCollab = function (id) { h(id); if (!collab) return; if (pk('xdebut')) p.duo = COLLAB_FULL * .5; if (pk('xfans')) p.fansT = 8; if (S.b.trio3) p.trioT = 10 } }

/* ---------- what the characters' own ones do ---------- */
{ const wrap = (id, k, f) => { const was = (STYLE[id] ??= {})[k]; STYLE[id][k] = function (...a) { return f(was ? was.apply(this, a) : undefined, ...a) } }, sp = (id, f) => { const h = SPECIAL[id]; SPECIAL[id] = (free, scale, use) => f(h, free, scale, use) }, up = (id, k, n, when) => wrap(id, 'versus', (v, f, src) => (v ?? 1) * (pk(k) && when(f, src) ? 1 + n * pk(k) : 1));
  /* Gura */ sp('spoon', (h, free, scale, use) => { if (pk('xpull') && !free) for (const f of around(p.x, p.y, S.burstR * (1 + .3 * pk('xpull')))) if (!isBoss(f) && f.kind !== 'tap' && f.kind !== 'dummy') { const d = dist(f, p) || 1, to = Math.min(d, S.burstR * .8); f.x = p.x + (f.x - p.x) / d * to; f.y = p.y + (f.y - p.y) / d * to } h(free, scale, use); if (pk('xbait')) for (const f of around(p.x, p.y, S.burstR)) if (!f.dead) mark(f, 12 * pk('xbait')) });
  wrap('spoon', 'swing', (_, a, heavy, mul, hits) => { if (!pk('xfin') || !heavy || !hits) return; const x = p.x + Math.cos(a) * 62, y = p.y + Math.sin(a) * 62; geyserFx(x, y, 80, .5, 0, 0); for (const f of around(x, y, 80)) hurt(f, S.boil * .35, { src: 'steam', echo: 1, kb: 60, ang: Math.atan2(f.y - y, f.x - x) }) });
  /* Ame */ { const h = specialHit; specialHit = function (f, m, use, o) { h(f, m, use, o); if (p.tool === 'fork') f.clue = T + 4 } } up('fork', 'xclue', .12, (f, src) => src === 'spoon' && f.clue > T); wrap('fork', 'tick', () => { if (p.lunge && pk('xfollow')) p.fuT = 3 }); wrap('fork', 'haste', v => (v || 0) + (p.fuT > 0 ? 15 * pk('xfollow') : 0));
  sp('fork', (h, free, scale, use) => { h(free, scale, use); if (!free && pk('xtime') && (p.ttN = (p.ttN || 0) + 1) % 3 === 0) { ring(p.x, p.y, 420, '#ffe9a8'); as('zap').snd(900, .3, 'triangle', .08, 200); for (const f of around(p.x, p.y, 420)) stun(f, 1) } });
  /* Mori */ up('pin', 'xscythe', .25, (f, src) => src === 'spoon' && p.combo === 2); wrap('pin', 'hit', (_, f, d, src, crit, o) => { if (pk('xscythe') && src === 'spoon' && p.combo === 2 && !o.echo && canHold(f, 'stun', .2)) stun(f, .2 * pk('xscythe')) }); wrap('pin', 'kill', (_, f, src) => { if (src === 'steam' && pk('xreap')) heal(S.hp * .01 * pk('xreap')); if (src === 'spoon' && pk('xdead') && Math.random() < .35) shotAt(f.x, f.y, rnd(0, TAU), 300, { m: 1.6, r: 12, t: 1.8, seek: 7, dart: '#e8e4f4', kid: 1, fresh: 1 }) });
  /* Kiara */ wrap('knives', 'hit', (_, f, d, src) => { if (src === 'steam' && p.spin > 0 && pk('xhotwing')) addScald(f, .15 * pk('xhotwing')) }); wrap('knives', 'speed', v => (v || 0) + (p.spin > 0 ? .15 * pk('xfloor') : 0)); wrap('knives', 'save', v => { if (v) return v; if (!pk('xreborn') || p.reborn) return false; p.reborn = 1; p.hp = Math.round(S.hp * .4); p.inv = 2.2; pop(p.x, p.y, 230, 4, { scald: 2 }); ring(p.x, p.y, 230, '#ff9d3c'); say('Kiara rises from the ashes!', 1.8); as('saved').tune(523, 784, 1047); return true });
  /* Ina */ { const h = plant; plant = function (x, y, scale = 1, life = 1) { h(x, y, scale * (1 + .18 * pk('xtako')), life); if (pk('xpact')) while (sprouts.length > 2) wilt(sprouts.shift()) } } wrap('straw', 'power', v => (v ?? 1) * (1 + .05 * pk('xchoir') * Math.min(2 + 2 * pk('xchoir'), sprouts.length))); wrap('straw', 'tick', () => { if (pk('xpact')) for (const o of sprouts) o.t = Math.max(o.t, 5) });
  /* Dino Gura */ wrap('dino', 'haste', v => (v || 0) + (p.ram > 0 ? 10 * pk('xclaw') : 0)); sp('dino', (h, free, scale, use) => { h(free, scale, use); if (!free && pk('xhide')) cushion(S.hp * .08 * pk('xhide')) }); wrap('dino', 'swing', (_, a) => { if (pk('xroar') && p.ram > 0) shotAt(p.x, p.y, a, 560, { m: .8, r: 22, t: .5, pierce: 1, dart: '#a9e6a0', kid: 1 }) });
  /* Witch Ame */ { const h = setMine; setMine = function (x, y, k = 1) { return h(x, y, k * (1 + .18 * pk('xpump'))) }; const b = blowMine; blowMine = function (o, n) { const hit = !o.gone && pk('xcaul') && around(o.x, o.y, 80 * S.size).length; b(o, n); if (hit) heal(S.hp * .006 * pk('xcaul')) }; const l = bombLands; bombLands = function (s, not) { const miss = pk('xtreat') && !not && !s.kid && !around(s.x, s.y, s.boomR).length; l(s, not); if (miss && inRoom()) setMine(s.x, s.y, .6) } }
  /* Nurse Mori */ up('nurse', 'xcheck', .08, (f, src) => f.blT > T && src !== 'bleed'); wrap('nurse', 'guard', v => (v ?? 1) * (p.payT > 0 ? 1 - .12 * pk('xcare') : 1));
  /* Scientist Ina */ up('mad', 'xwire', .1, (f, src) => src === 'spoon' && f.elT > T); { const h = flaskBreaks; flaskBreaks = function (x, y, el, scale, free) { h(x, y, el, scale, free); if (pk('xcoil') && !free) for (let i = 1; i < 7; i++) after(i * .6, () => { if (live()) { glowFx(x, y); zap(x, y, .8, 2) } }) } }
  /* Vampire Kiara */ wrap('vamp', 'speed', v => (v || 0) + (p.shade > 0 ? .25 * pk('xstroll') : 0)); { const h = STYLE.vamp.block; STYLE.vamp.block = function (...a) { const n = p.shadeN || 0, r = h.apply(this, a); if (pk('xcourt') && (p.shadeN || 0) > n) bats(1, .7); return r } }
  /* Kronii */ sp('kronii', (h, free, scale, use) => { const n = p.tsN; h(free, scale, use); if (!free && p.tsN !== n && pk('xover2')) { const t = .3 * pk('xover2'); p.tstop += t; p.tsM += t; Q.stop += t } }); wrap('kronii', 'hit', (_, f, d, src, crit, o) => { if (pk('xagain') && src === 'spoon' && !o.echo && d > 0 && Math.random() < .2 * pk('xagain')) after(1.2, () => { if (!f.dead && live()) rawHit(f, d * .3, 'tick') }) }); wrap('kronii', 'kill', (_, f, src) => { if (pk('xperfect') && !(p.tstop > 0) && !((Q.pt || 0) > T)) { Q.pt = T + 6; p.tsN = (p.tsN || 0) + 1; p.tstop = p.tsM = .7 } });
  /* Fauna */ sp('fauna', (h, free, scale, use) => { h(free, scale, use); if (!free && pk('xroots')) heal(S.hp * .015 * pk('xroots'), 1) }); wrap('fauna', 'tick', (_, dt) => { if (pk('xsunny')) for (const o of blooms) o.g += dt * .3 * pk('xsunny'); if (pk('xwalk')) for (const o of blooms) { const d = Math.hypot(o.x - p.x, o.y - p.y); if (d > 85) { o.x += (p.x - o.x) / d * 95 * dt; o.y += (p.y - o.y) / d * 95 * dt } } });
  /* Mumei */ sp('mumei', (h, free, scale, use) => h(free, scale * (1 + .15 * pk('xgust')), use)); wrap('mumei', 'guard', v => (v ?? 1) * (pk('xnesty') ? 1 - Math.min(.12, feathers.length * .005) * pk('xnesty') : 1)); wrap('mumei', 'swing', () => { if (pk('xforget') && feathers.length > 3 && Math.random() < .1) burst(true, .5) });
  /* Bae */ wrap('bae', 'pre', () => { if (pk('xd2')) { p.roll = Math.random() < .45 ? 6 : 1; p.rollK = ROLLS[p.roll - 1]; p.ones = p.roll === 1 } p.same = p.roll === p.lastR; p.lastR = p.roll }); wrap('bae', 'power', v => (v ?? 1) * (p.same && p.rollK !== 1 ? 1 + .3 * pk('xsame') : 1)); wrap('bae', 'swing', (_, a, heavy, mul, hits) => { if (pk('xside') && hits && p.roll > 4) p.steam = Math.min(100, p.steam + 4 * pk('xside')); p.same = false });
  /* IRyS */ sp('irys', (h, free, scale, use) => { h(free, scale, use); if (free) return; p.sameT = 8; if (pk('xmood')) p.swT += pk('xmood'); if (pk('xaura')) cushion(S.hp * .04 * pk('xaura')) }); wrap('irys', 'tick', (_, dt) => { if (pk('xauto2') && inRoom() && (p.sameT = (p.sameT ?? 8) - dt) <= 0) SPECIAL.irys(false, .6, { seen: new Set() }) });
  /* Medusa Kronii */ up('medusa', 'xchisel', .1, f => f.stone > T); { const h = petrify; petrify = function (f, t) { const r = h(f, t); if (!r) return r; if (pk('xshed')) heal(pool1('shed', S.hp * .01 * pk('xshed'), S.hp * .02 * pk('xshed'))); if (pk('xcrumb') && !isBoss(f) && !f.elite && f.hp < f.max * .3) after(.12, () => { if (!f.dead && live()) hurt(f, 0, { src: 'steam', flat: f.hp * 9, echo: 1, kb: 0 }) }); return r } }
  /* Kitty Fauna */ up('cat', 'xscr', .25, (f, src) => mySrc(src) && !(f.scr > T)); sp('cat', (h, free, scale, use) => { h(free, scale, use); if (free) return; if (pk('xlaser') && T - (Q.lp ?? -9) < 2) { p.steam = Math.min(100, p.steam + S.cost * .5); num(p.x, p.y - 40, 'Again!', '#d8c0ff', 1) } Q.lp = T });
  /* Red Hood Mumei */ up('hood', 'xprey', .08, (f, src) => f === Q.prey && src !== 'friend'); wrap('hood', 'speed', v => (v || 0) + (p.wild > 0 ? .12 * pk('xwalkies') : 0)); wrap('hood', 'kill', (_, f, src) => { if (pk('xpackh') && src === 'friend') p.wild = Math.max(p.wild || 0, 2) });
  /* Spider Bae */ { const h = layWeb; layWeb = function (x, y, k = 1) { h(x, y, k * (1 + .15 * pk('xspin'))) } } wrap('spider', 'versus', (v, f, src) => (v ?? 1) * (src === 'venom' ? 1 + .15 * pk('xvenom') : 1)); wrap('spider', 'slide', () => { if (pk('xtrap') && webs.length && inWeb(p)) p.dashN = Math.min(S.dashes, p.dashN + 1) });
  /* Sister IRyS */ wrap('nun', 'haste', v => (v || 0) + 10 * pk('xpray')); wrap('nun', 'hit', (_, f, d, src, crit, o) => { if (pk('xbright') && src === 'spoon' && !o.echo && (Q.lvl || 0) >= 1) heal(pool1('bright', pk('xbright'), 4 * pk('xbright'))) }); { const t = TOOLS.find(t => t.id === 'nun'), h = t.fire; t.fire = (a, mul, heavy, sure) => { h(a, mul, heavy, sure); if (pk('xback') && (Q.lvl || 1) >= 1) beamLine(p.x, p.y - 8, a + Math.PI, 470, 20, mul * 1.6, { quiet: 0, echo: 1 }) } }
  /* Sana */ wrap('sana', 'tick', (_, dt) => { if (!pk('xstar') || !inRoom() || (p.starT = (p.starT || 0) - dt) > 0) return; p.starT = 1.4; const f = near(420); if (!f) return; for (let i = 0; i < Math.min(3, planetN()); i++) { const q = planetAt(i); shotAt(q.x, q.y, Math.atan2(f.y - q.y, f.x - q.x), 480, { m: .45, r: 8, t: .9, seek: 3, dart: '#ffe27a', kid: 1 }) } })
}
const glowFx = (x, y) => vfxAdd({ t: .3, floor(u) { g.globalAlpha = (1 - u) * soft(); ell(x, y, 16, 14, '#fff3a0'); ell(x, y, 9, 8, '#6fc4ff'); g.globalAlpha = 1 } });

/* ---------- more upgrades at Korone's ---------- */
SHELVES.push(['Fan club', '#ff9fd0']);
PANTRY.push(
  { id: 'nope', s: 5, at: [1, 0], n: 'No, thank you', d: 'Each rank lets you banish one perk on every run. A banished perk won’t show up again on that run.', cost: [90, 200, 360] },
  { id: 'reroll2', s: 5, at: [2, 0], need: ['nope'], n: 'Third thoughts', d: 'Each rank gives you two more rerolls per run when you choose a perk.', cost: [140, 280] },
  { id: 'fresh', s: 5, at: [3, 0], need: ['reroll2'], n: 'Fresh start', d: 'You get a reroll every time you beat a boss.', cost: [320] },
  { id: 'rarep', s: 5, at: [4, 0], need: ['fresh'], n: 'Backstage pass', d: 'Each rank makes rare perks show up 25% more often.', cost: [120, 200, 320] },
  { id: 'skip', s: 5, at: [5, 0], need: ['rarep'], n: 'Maybe later', d: 'You can skip a perk. When you do, you heal 15% of your health and get a reroll.', cost: [240] },
  { id: 'jog', s: 5, at: [1, 1], n: 'Between songs', d: 'Each rank makes you move 15% faster when there aren’t any foes left in a room.', cost: [40, 80] },
  { id: 'jobs', s: 5, at: [2, 1], need: ['jog'], n: 'Bigger notice board', d: 'Each rank puts one more job on Cecilia’s notice board.', cost: [90, 180] },
  { id: 'fans', s: 5, at: [3, 1], need: ['jobs'], n: 'Meet and greet', d: 'Each rank makes your characters gain 10% more experience towards their own levels.', cost: [80, 140, 220] },
  { id: 'binder', s: 5, at: [4, 1], need: ['fans'], n: 'Card collector', d: 'Each rank gives a room an 8% better chance to have a trading card in it.', cost: [60, 110, 170] },
  { id: 'sofa', s: 5, at: [5, 1], need: ['binder'], n: 'Longer break', d: 'You have time to do two things in every break room.', cost: [260] },
  { id: 'stock', s: 5, at: [6, .5], need: ['skip', 'sofa'], n: 'Ask in the back', d: 'Once on every visit, you can ask Cecilia to put out different things at her stall.', cost: [300] }
);
