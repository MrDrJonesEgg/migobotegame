/* Penlight Knights: starter items. Every character has one. Once it's unlocked, she starts every run with it.
   EARN says how each one is unlocked. The ones for Myth, and what they do, are in here too. The others are next to the character they belong to (cast-two.js and cast-three.js).
   Only real runs count, and only with the character herself. bondOf(id).star is 1 once it's unlocked, and bondOf(id).best is the furthest you've got with the ones that count something. */
const hasStarter = id => !!p?.star && p.tool === id;

/* ---------- how they're unlocked ---------- */
/* n: how many. how: what to do. boss: which bosses count, from which show (s), and what else has to be true (ok) */
const at3D = 'at a 3D Showcase or higher', EARN = {
  spoon: { how: 'Beat the secret boss at the Moonlit Pond as Gura.', boss: ['mirror'] },
  fork: { how: `Beat Nightmare Kronii as Ame ${at3D}.`, boss: ['xclock'], s: 2 },
  pin: { how: 'Beat 100 foes with Grave Slam in a single run as Mori.', n: 100 },
  knives: { how: 'Beat 8 foes during a single Phoenix Whirl as Kiara.', n: 8 },
  straw: { how: `Beat Nightmare Shiori as Ina ${at3D}.`, boss: ['xshiori'], s: 2 },
  dino: { how: 'Beat 15 foes during a single Rampage as Dino Gura.', n: 15 },
  witch: { how: 'Beat 60 foes with the pumpkins you plant in a single run as Witch Ame.', n: 60 },
  nurse: { how: 'Heal 1000 health with Operation in a single run as Nurse Mori.', n: 1000 },
  mad: { how: 'Cause 100 reactions with your flasks in a single run as Scientist Ina.', n: 100 },
  vamp: { how: 'Beat a nightmare boss as Vampire Kiara without drinking any boba during the fight.', night: 1, ok: () => !stage.sipped },
  kronii: { how: 'Beat a nightmare boss in less than a minute as Kronii.', night: 1, ok: () => p.time - stage.t0 < 60 },
  fauna: { how: `Beat Nightmare Fauna as Fauna ${at3D}.`, boss: ['xcan'], s: 2 },
  mumei: { how: 'Beat 6 foes with a single Come Back as Mumei.', n: 6 },
  bae: { how: 'Hit foes with four sixes in a row as Bae.', n: 4 },
  irys: { how: `Beat Nightmare Towa as IRyS ${at3D}.`, boss: ['xbrew'], s: 2 },
  medusa: { how: 'Have 5 foes turned to stone at the same time as Medusa Kronii.', n: 5 },
  cat: { how: 'Beat 8 foes by pouncing on them in a single room as Kitty Fauna.', n: 8 },
  hood: { how: 'Let your wolf beat 50 foes in a single run as Red Hood Mumei.', n: 50 },
  spider: { how: 'Have 10 foes poisoned at the same time as Spider Bae.', n: 10 },
  nun: { how: 'Finish 10 rooms without getting hit in a single run as Sister IRyS.', n: 10 },
  sana: { how: 'Beat Nightmare Moona as Sana at a Solo Live or higher.', boss: ['xswan'], s: 3 }
};
const canEarn = id => p?.tool === id && p.mode === 'main' && !inPractice() && !bondOf(id).star;
function starterFound(id) { bondOf(id).star = 1; say(`${hero(id).who} found her starter item, the ${STARTERS[id].n}! You’ll have it from the start of your next run.`, 4.5); as('unlock').tune(523, 659, 784, 1047, 1319); save() }
/* you've got this far (n) */
function earnTo(id, n) { if (!canEarn(id)) return; const b = bondOf(id), need = EARN[id].n; n = Math.min(need, Math.floor(n)); if (n > (b.best || 0)) b.best = n; if (n >= need) starterFound(id) }
/* counts up. It starts again on every run, unless something else sets p.earn back to 0 sooner */
function earn(id, n) { if (p?.tool !== id) return; p.earn = (p.earn || 0) + n; earnTo(id, p.earn) }
function earnBoss(f) { const id = p.tool, E = EARN[id]; if (!canEarn(id) || E.n) return; if ((E.night ? FOES[f.kind].night || f.kind === 'xvesper' : E.boss.includes(f.kind)) && p.steep >= (E.s || 0) && (!E.ok || E.ok())) starterFound(id) }
const starterHow = id => { const E = EARN[id], b = Math.min(E.n || 0, bondOf(id).best || 0); return `<small class="how">${E.how}</small>${E.n ? `<div class="meter"><i style="width:${b / E.n * 100}%"></i></div><small>${b ? `The most you’ve done so far is ${b} of ${E.n}.` : `0 of ${E.n}`}</small>` : ''}` };

/* ---------- where things get counted ---------- */
const killSt = kill; kill = function (f, src) {
  const was = f.dead; killSt(f, src); if (was || !f.dead) return; if (isBoss(f)) earnBoss(f); const id = p.tool;
  if (id === 'pin' && src === 'steam') earn(id, 1); else if (id === 'witch' && src === 'steam') earn(id, 1); else if (id === 'knives' && p.spin > 0) earn(id, 1); else if (id === 'dino' && p.ram > 0) earn(id, 1); else if (id === 'mumei' && src === 'steam' && Q.home > T) earn(id, 1); else if (id === 'hood' && src === 'friend' && Q.biting) earn(id, 1)
};
const sipSt = sip; sip = function () { const n = p.tea; sipSt(); if (p.tea < n) stage.sipped = 1 };
const clearSt = onStageClear; onStageClear = function () { clearSt(); if (p.tool === 'nun' && !p.touched && !ROOM[stage.type]?.calm) earn('nun', 1) };
const loadSt = loadStage; loadStage = function (i) { loadSt(i); if (p.tool === 'cat') p.earn = 0 };
{
  /* f gets what the old one gave back, and then everything it was called with */
  const wrap = (id, k, f) => { const was = (STYLE[id] ??= {})[k]; STYLE[id][k] = function (...a) { return f(was ? was.apply(this, a) : undefined, ...a) } }, special = (id, f) => { const was = SPECIAL[id]; SPECIAL[id] = (...a) => { f(...a); was(...a) } };
  wrap('dino', 'tick', () => { if (!(p.ram > 0)) p.earn = 0 }); wrap('knives', 'tick', () => { if (!(p.spin > 0)) p.earn = 0 });
  special('mumei', free => { if (!free) { p.earn = 0; Q.home = T + 2.5 } });
  wrap('bae', 'swing', (_, a, heavy, mul, hits) => { if (!hits) return; if (p.roll === 6) earn('bae', 1); else p.earn = 0 });

  /* ---------- what the ones for Myth do ---------- */
  Object.assign(STARTERS, {
    spoon: { id: 'tooth', n: 'Shark Tooth Necklace', d: 'You deal 20% more damage to foes who have less than half of their health left.', a: () => { stroke(INK, 6, 'M-15 -15 Q-10 2 0 1 Q10 2 15 -15'); stroke('#b98a4e', 3, 'M-15 -15 Q-10 2 0 1 Q10 2 15 -15'); ol('#fff', 'M-9 -2 Q0 -6 9 -2 Q7 9 1 18 Q-6 9 -9 -2Z', 1.8); poly('#c9d6e8', 'M3 -3 L9 -2 Q7 9 1 18 Q5 7 3 -3Z'); for (const x of [-12, 12]) oe(x, -7, 3, 3, '#5fb8e8', 1.2) } },
    fork: { id: 'glass', n: 'Magnifying Glass', d: 'One foe in every room is your suspect, and bosses always are. Your critical chance against them is 20% higher, and you get a small reward when you beat a suspect who isn’t a boss.', a: () => { g.save(); g.rotate(-.75); line(INK, 10, 0, 8, 0, 19); line('#8a5a3c', 6, 0, 8, 0, 18); g.restore(); oe(-3, -4, 12.5, 12.5, '#ffd257', 2); ell(-3, -4, 9, 9, '#cfeaff'); line('#fff', 2.6, -8, -6, -4, -10) } },
    pin: { id: 'soul', n: 'Soul Lantern', d: 'You collect a soul for every foe you beat, and for every third hit on a boss. Once you have 8, they fly out and attack, and you heal 4% of your max health.', a: () => { stroke(INK, 5, 'M-6 -12 Q0 -23 6 -12'); stroke('#c9a94a', 2.4, 'M-6 -12 Q0 -23 6 -12'); ob('#4a4270', -10, -13, 20, 5, 2); ob('#2b2548', -8, -8, 16, 20, 3); ob('#4a4270', -10, 11, 20, 5, 2); glowAt(0, 3, 17, '#8fd6ff', .9); poly('#c9f2ff', 'M0 -6 Q6 1 4 6 Q0 11 -4 6 Q-6 1 0 -6Z') } },
    knives: { id: 'ash', n: 'Phoenix Feather', d: 'Phoenix Whirl sets foes on fire. Once per run, you also rise from the ashes with half of your health instead of losing.', a: () => { g.save(); g.rotate(.5); glowAt(0, 0, 24, '#ff9d3c', .7); ol('#ff7a3c', 'M0 -19 Q12 -8 7 6 Q4 13 0 15 Q-4 13 -7 6 Q-12 -8 0 -19Z', 1.8); poly('#ffcf5c', 'M0 -12 Q6 -4 4 5 L0 11 L-4 5 Q-6 -4 0 -12Z'); line('#fff6e4', 2, 0, -9, 0, 19); g.restore() } },
    straw: { id: 'tome', n: 'Ancient Book', d: 'A tako is already waiting for you at the start of every room, and your takos last 25% longer.', a: () => { ob('#3b2a5a', -14, -15, 28, 30, 3); box('#fff1d8', -10, 11, 22, 3, 1); box('#5a4186', -14, -15, 6, 30, 2); oe(3, -2, 7, 7, '#ffd257', 1.4); ell(3, -2, 5, 3.4, '#fff'); ell(3, -2, 2, 3, '#3b2a5a'); for (const y of [-11, 9]) line('#ffd257', 1.6, -4, y, 10, y) } }
  });
  wrap('spoon', 'versus', (k, f) => (k || 1) * (hasStarter('spoon') && f.hp < f.max / 2 ? 1.2 : 1));
  /* the suspect. The mark over their head is drawn with everything else that floats above a foe, and the critical chance is in hurt() */
  wrap('fork', 'room', () => { p.suspect = 0 }); wrap('fork', 'tick', () => { if (!hasStarter('fork') || mode !== 'play') return; if (boss && !boss.dead) { boss.rival = true; if (boss.duo) boss.duo.rival = true } else if (!p.suspect && stage.type !== 'boss') { const f = foes.filter(q => !q.dead && !isBoss(q) && q.kind !== 'tap' && q.kind !== 'dummy').sort((a, b) => b.hp - a.hp)[0]; if (f) { f.rival = true; p.suspect = 1 } } });
  const soul = n => { if ((p.souls = (p.souls || 0) + n) < 8) return; p.souls = 0; heal(S.hp * .04, 1); ring(p.x, p.y, 80, '#8fd6ff'); as('sapgot').tune(392, 523, 659); for (let i = 0; i < 8; i++) shotAt(p.x, p.y - 8, i / 8 * TAU, 300, { m: .8, r: 10, t: 1.8, seek: 7, dart: '#8fd6ff', soul: 1 }) };
  wrap('pin', 'kill', (_, f) => { if (hasStarter('pin') && f.kind !== 'tap') soul(1) }); wrap('pin', 'hit', (_, f, d, src, crit, o) => { if (hasStarter('pin') && isBoss(f) && (src === 'spoon' || src === 'steam') && !o.echo && (p.soulN = (p.soulN || 0) + 1) % 3 === 0) soul(1) }); wrap('pin', 'chip', () => hasStarter('pin') ? `Souls ${p.souls || 0} of 8` : '');
  wrap('knives', 'save', () => { if (!hasStarter('knives') || p.ash) return false; p.ash = 1; p.hp = Math.round(S.hp * .5); p.inv = 2.2; bump(12); ring(p.x, p.y, 230, '#ff9d3c'); puff(p.x, p.y, '#ffcf5c', 46, 380, 9); for (const f of around(p.x, p.y, 230)) { hurt(f, 3, { src: 'pop', kb: 420 }); addScald(f, 2) } say('Kiara rose from the ashes!', 2.2); as('saved').tune(392, 523, 659, 1047); return true });
  wrap('straw', 'room', () => { if (hasStarter('straw') && stage.type !== 'hub' && !ROOM[stage.type]?.calm) plant(p.x + 70, p.y - 10, 1) });
}
const specialSt = nodeSpecial; nodeSpecial = function (f) { specialSt(f); if (hasStarter('knives')) addScald(f, .8) };
const petrifySt = petrify; petrify = function (f, t) { const r = petrifySt(f, t); if (r !== false && p.tool === 'medusa') earnTo('medusa', foes.filter(q => !q.dead && q.stone > T).length); return r };
const operateSt = operate; operate = function (...a) { const h = p.hp; operateSt(...a); if (p.hp > h) earn('nurse', p.hp - h) };
STYLE.spider.count = STYLE.spider.tick; STYLE.spider.tick = function (dt) { this.count(dt); if (!((p.vnC = (p.vnC || 0) - dt) > 0)) { p.vnC = .25; earnTo('spider', foes.filter(f => !f.dead && f.vnT > T && f.vn > 0).length) } };
