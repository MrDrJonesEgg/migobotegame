/* Penlight Knights: the Halloween characters. Each one is unlocked by getting the character she's based on (`base`) to level 8.
   Everything about how they fight is in here: weapons, specials, perks, duets, starter items and drawings. Their skill trees are in trees-two.js.
   STYLE (trees.js) holds the parts of a character that the rest of the game asks about while you play. */

/* short timers that belong to a character. They're measured with the game's clock, which starts over when the page reloads, so they must never be saved with the run */
const Q = {};
/* ---------- who they are ---------- */
const levelUnlock = (base, name) => ({ base, how: `Get ${name} to level ${UNLOCK_LV}.`, ok: m => (m.hero[base]?.xp || 0) >= BOND[UNLOCK_LV - 1], at: m => [BOND.filter(n => (m.hero[base]?.xp || 0) >= n).length, UNLOCK_LV] });
TOOLS.push(
  { id: 'dino', who: 'Dino Gura', kind: 'in her dinosaur costume', tool: 'Dino Claws', d: 'The claws have a short reach and hit hard. Every third swing is a sweep of the tail that hits everything around you.', cd: .92, mul: .96, heavy: 1.8, arc: 1, reach: .92, kb: 1.3, full3: 1, hp: 122, spd: -3, guard: 4, burst: 150, cost: 55, special: 'Rampage', short: 'Rampage', sd: 'You grow huge for 5 seconds and start with a stomp that clears away nearby shots. While you’re huge you hit 22% harder, reach 25% further and take 20% less damage, but you gain energy half as quickly. Anything that makes your special stronger makes that bonus bigger too.', bio: 'Dino Gura is best when she’s huge, so save up your energy for the moments that matter.', ...levelUnlock('spoon', 'Gura') },
  { id: 'witch', who: 'Witch Ame', kind: 'in her witch costume', tool: 'Pumpkin Bombs', d: 'You throw pumpkins that explode where they land. They’re slow, but they hit everyone nearby. Every third one is bigger and scatters seeds.', cd: 1.5, mul: 1.3, heavy: 1.35, arc: 0, reach: 1, shot: 1, swingN: 'Bombs', hp: 88, spd: 4, guard: 0, burst: 190, cost: 38, special: 'Pumpkin Patch', short: 'Patch', sd: 'You plant 4 pumpkins around you. They explode when a foe touches them, and one explosion can set off the others. You can have 12 of them at once.', bio: 'Witch Ame plans ahead. She fights best when foes come to her.', ...levelUnlock('fork', 'Ame') },
  { id: 'nurse', who: 'Nurse Mori', kind: 'in her nurse costume', tool: 'Bone Saw', d: 'The saw is quick, and every hit makes a foe bleed for 5 seconds. Bleeding adds up to 10 times on the same foe.', cd: .7, mul: .74, heavy: 1.6, arc: .85, reach: .95, hp: 96, spd: 4, guard: 0, burst: 170, cost: 34, special: 'Operation', short: 'Operate', sd: 'You give up 6% of the health you have left, and all of the bleeding on nearby foes hurts them at once. You heal for every foe you hit, and for how much each one was bleeding.', bio: 'Nurse Mori trades her own health for damage, and gets it back if she times it well.', ...levelUnlock('pin', 'Mori') },
  { id: 'mad', who: 'Scientist Ina', kind: 'in her lab coat', tool: 'Tesla Rod', d: 'The rod shoots lightning that never misses, and it jumps to 2 more foes. Every third shot jumps to 3 more on top of that.', cd: 1.02, mul: .92, heavy: 1.5, arc: 0, reach: 1, shot: 1, swingN: 'Tesla Rod', hp: 84, spd: 2, guard: 0, burst: 240, cost: 36, special: 'Unstable Flask', short: 'Flask', sd: 'You throw a flask that explodes. The first one burns foes, the next one chills them, and the one after that leaves a cloud of gas. If a foe is hit by a different kind than last time, it causes a reaction and takes extra damage.', bio: 'Scientist Ina fights from the middle of the room, and she’s at her best against big groups.', ...levelUnlock('straw', 'Ina') },
  { id: 'vamp', who: 'Vampire Kiara', kind: 'in her vampire costume', tool: 'Parasol', d: 'The parasol is long and thin. Every third swing opens it, which hits a wide area and pushes foes back.', cd: 1, mul: 1.42, heavy: 1.8, arc: .86, reach: 1.24, kb: 1.4, hp: 98, spd: 3, guard: 0, burst: 190, cost: 38, special: 'Parasol Guard', short: 'Guard', sd: 'You hide behind your parasol for 1.2 seconds, and nothing can hurt you. Everything you block turns into a bat that flies at your foes, and you get 3 bats even if you don’t block anything. The parasol can’t block again until 2 seconds later.', bio: 'Vampire Kiara wants to be attacked. Learn when foes strike, and use it against them.', ...levelUnlock('knives', 'Kiara') }
);
for (const t of TOOLS) { t.n = t.who; t.res = 'Energy' }
/* what kind of character this is, in a few words */
const PLAYS = { spoon: 'Good at everything', fork: 'Quick critical hits', pin: 'Slow, strong and hard to beat', knives: 'Fast hits up close', straw: 'Long range with helpers', dino: 'Grows huge', witch: 'Bombs and traps', nurse: 'Bleeding and risky healing', mad: 'Chain lightning and potions', vamp: 'Blocking and striking back' };
/* the character menu shows these groups in this order. A group stays hidden until it has somebody in it */
const SQUADS = [['Myth', ['spoon', 'fork', 'pin', 'knives', 'straw']], ['Halloween Myth', ['dino', 'witch', 'nurse', 'vamp', 'mad']], ['Council', ['kronii', 'fauna', 'mumei', 'bae', 'sana']], ['Halloween Council', ['kronii2', 'fauna2', 'mumei2', 'bae2']], ['IRyS', ['irys', 'irys2']]];
const squadOf = id => SQUADS.find(q => q[1].includes(id))?.[1] || SQUADS[0][1];
/* the four who stand behind you on the title screen: your own group first, then whoever else has joined */
const castWith = me => { const has = id => META.tools[id], l = [...squadOf(me).filter(has), ...SQUADS[0][1], ...TOOLS.map(t => t.id).filter(has)]; return [...new Set(l)].filter(id => id !== me).slice(0, 4) };

/* ---------- how they look ---------- */
const TALL = { dino: 65.7, witch: 83.4, nurse: 70.3, mad: 66.6, vamp: 68.5 };
Object.assign(EYE, { dino: [6.6, -14.5, .69], witch: [8.3, -23.5, .69], nurse: [11, -24.9, .69], mad: [10.3, -23.7, .69], vamp: [8.9, -23.7, .69] });
for (const id in TALL) {
  HAND[id] = [18, 6]; HERO_ART[id] = (t, walk, blink, cup, pal) => {
    const b = walk ? 0 : Math.sin(t * 2.6) * .02; g.save(); squash(1 - b, 1 + b, 19); g.save(); g.translate(-3, 5); g.rotate(-2.15); penlight(cup, 50); g.restore();
    const was = g.filter; if (pal) g.filter = 'grayscale(1) brightness(1.35)'; pic('h_' + id, TALL[id], 20, walk ? { t, pace: .035 } : { still: 0 }); g.filter = was; g.restore()
  }
}
const pumpkin = (s, lit) => { g.save(); g.scale(s, s); oe(0, 0, 15, 12.5, '#f08a2c'); ell(-8, 0, 6, 11, '#e0742c'); ell(8, 0, 6, 11, '#e0742c'); ell(0, 0, 6, 12, '#ff9d3c'); ol('#5f8a3c', 'M-2 -11 Q-3 -18 4 -19 L6 -15 Q2 -15 2 -11Z', 1.3); const c = lit ? '#fff3a0' : '#4a2410'; poly(c, 'M-9 -1 L-5 -7 L-1 -1Z M2 -1 L6 -7 L10 -1Z M-9 3 Q0 11 10 3 L6 5 L3 4 L0 6 L-3 4 L-6 5Z'); g.restore() };
const batPic = (s, f) => { const w = Math.sin(f * 22) * .5; g.save(); g.scale(s, s); for (const q of [-1, 1]) { g.save(); g.scale(q, 1); g.rotate(w); ol('#3a2440', 'M2 -2 Q12 -14 24 -8 Q19 -4 20 3 Q15 0 13 5 Q9 1 6 6 L2 4Z', 1.4); g.restore() } oe(0, 0, 6, 6.5, '#5a3a64', 1.4); poly('#5a3a64', 'M-5 -4 L-5 -11 L-1 -6Z M5 -4 L5 -11 L1 -6Z'); for (const q of [-2.3, 2.3]) ell(q, -1, 1.3, 1.6, '#ff5c6c'); g.restore() };
const parasolOpen = R => { g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, R + 3, R * .72 + 3, 0, Math.PI, TAU); g.fill(); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#2e2636' : '#c9304a'; g.beginPath(); g.moveTo(0, -R * .72); const a = -R + i * R / 3, b = a + R / 3; g.quadraticCurveTo(a * .9, -R * .62, a, 0); g.quadraticCurveTo((a + b) / 2, R * .1, b, 0); g.quadraticCurveTo(b * .9, -R * .62, 0, -R * .72); g.fill() } line(INK, 5, 0, -R * .72, 0, -R * .86); stroke('#ffb8c4', 2, `M${-R} 0 Q${-R * .85} -${R * .6} 0 -${R * .72}`) };
Object.assign(TOOL_ART, {
  dino: c => { g.scale(.74, .74); ol('#5a9a78', 'M0 -8 Q10 -13 24 -11 Q34 0 24 11 Q10 13 0 8Z', 1.8); ell(20, 0, 7, 7, '#e8d27a'); for (const y of [-9, 0, 9]) ol(c, `M24 ${y - 4} Q42 ${y - 5} 52 ${y + 5} Q38 ${y + 5} 24 ${y + 4}Z`, 1.4) },
  witch: c => { shaft('#8a5a3c', 34, 5); ob('#c9304a', 28, -6, 7, 12, 2); ol('#e8b84a', 'M34 -7 Q48 -16 66 -13 L60 -6 L68 -2 L60 3 L67 9 L58 10 Q46 14 34 7Z', 1.6); for (const y of [-5, 0, 5]) line('#c08a2c', 1.8, 38, y * .7, 58, y * 1.5); ell(-6, 0, 3, 3, c) },
  nurse: c => { ob('#f2a0b8', -10, -7, 20, 14, 4); ob('#fff', -5, -3, 9, 6, 1); ol(c, 'M10 -9 H58 Q64 -4 62 5 H10Z', 1.6); for (let i = 0; i < 9; i++) poly(INK, `M${12 + i * 5.4} 5 l2.7 7 l2.7 -7Z`); line('#ffffffcc', 2.4, 16, -4, 52, -4); ell(24, 1, 3.4, 2.6, '#d8354a'); ell(40, 2, 2.4, 2, '#d8354a') },
  mad: c => { shaft('#5a5570', 30, 6); for (const x of [16, 22, 28]) ob('#e8a24a', x, -8, 4, 16, 2); oe(43, 0, 11, 11, '#8fd6ff'); ell(40, -4, 4, 3, '#fff'); glowAt(43, 0, 28, '#8fd6ff', .7); if (Math.random() < .6) stroke(c, 2, `M43 0 l${rnd(-9, 9)} ${rnd(-9, 9)} l${rnd(-8, 8)} ${rnd(-8, 8)}`) },
  vamp: c => { line(INK, 8, -10, 0, 20, 0); line('#8a5a3c', 4.6, -10, 0, 20, 0); stroke(INK, 7, 'M-10 0 Q-20 0 -18 9'); stroke('#8a5a3c', 4, 'M-10 0 Q-20 0 -18 9'); ol('#c9304a', 'M12 0 Q18 -11 30 -9 Q50 -5 66 0 Q50 5 30 9 Q18 11 12 0Z', 1.7); poly('#2e2636', 'M14 -1 Q34 -5 66 0 Q34 3 14 1Z'); line(c, 2.6, 62, 0, 74, 0) }
});
const SHOT_LOOK = {
  pump: s => { const u = clamp(1 - s.t / (s.t0 || s.t), 0, 1), h = Math.sin(u * Math.PI) * (s.homing || s.bounced ? 0 : 34); g.save(); const a = g.globalAlpha; g.globalAlpha = a * .5; ell(s.x, s.y + 8, 12, 5, '#1c1626'); g.globalAlpha = Math.min(1, a * 1.5); g.translate(s.x, s.y - h); g.rotate(s.t * 9); pumpkin(clamp(s.r / 11, .8, 1.9), 1); g.restore() },
  seed: s => { g.save(); g.translate(s.x, s.y); g.rotate(Math.atan2(s.vy, s.vx)); oe(0, 0, 6, 3.6, '#fff1c4', 1.2); g.restore() },
  bat: s => { g.save(); g.globalAlpha = Math.min(1, g.globalAlpha * 1.4); g.translate(s.x, s.y); if (s.vx < 0) g.scale(-1, 1); batPic(.95, s.t); g.restore() }
};

/* ---------- starter items ---------- */
Object.assign(STARTERS, {
  dino: { id: 'fossil', n: 'Baby Dino Egg', d: 'You gain 10 max health every time you start a new level.', a: () => { g.save(); g.rotate(-.12); oe(0, 1, 11, 14.5, '#f4ecd0'); for (const [x, y, r] of [[-4, -4, 3], [4, 2, 3.6], [-3, 8, 2.4], [3, -8, 2]]) ell(x, y, r, r, '#6fae7c'); g.restore() } },
  witch: { id: 'treats', n: 'Trick-or-Treat Bag', d: 'You get a treat after every second room. It might be coins, some health or a cup of boba.', a: () => { stroke(INK, 5, 'M-9 -7 Q0 -24 9 -7'); stroke('#5f8a3c', 2.6, 'M-9 -7 Q0 -24 9 -7'); g.translate(0, 4); pumpkin(.95) } },
  nurse: { id: 'aidkit', n: 'First Aid Kit', d: 'Once per level, you heal 30% of your health when you drop below 30%.', a: () => { ob('#fff', -15, -8, 30, 22, 4); ob('#e8e0e8', -6, -14, 12, 6, 2); box('#d8354a', -3, -4, 6, 14, 1); box('#d8354a', -7, 0, 14, 6, 1) } },
  mad: { id: 'labnote', n: 'Lab Notes', d: 'You get one extra reroll at the start of every level.', a: () => { ob('#4a6ab0', -13, -15, 26, 30, 3); box('#fff', -8, -10, 17, 9, 1); line('#4a6ab0', 1.6, -5, -7, 6, -7); line('#4a6ab0', 1.6, -5, -4, 3, -4); poly('#8affb0', 'M-2 3 h5 v3 l5 7 h-15 l5 -7Z') } },
  vamp: { id: 'coffin', n: 'Travel Coffin', d: 'You heal 30% of your health at the start of every level, and you get a barrier worth 15% of it.', a: () => { ol('#5a3a4a', 'M-7 -16 H7 L13 -6 L8 16 H-8 L-13 -6Z', 1.8); ol('#7a4a5a', 'M-5 -12 H5 L9 -5 L6 12 H-6 L-9 -5Z', 1); line('#ffd257', 2.4, 0, -7, 0, 6); line('#ffd257', 2.4, -4, -3, 4, -3) } }
});
function levelGift() { if (!p.star) return; if (p.tool === 'dino') { p.fossil = (p.fossil || 0) + 10; recalc(); p.hp += 10 } if (p.tool === 'nurse') p.aid = 1; if (p.tool === 'mad') p.rerolls++; if (p.tool === 'vamp') { heal(S.hp * .3, 1); p.coffin = 1 } }
function trickOrTreat() { if (!p.star || p.tool !== 'witch' || ++p.bakes % 2) return; const r = pick(['heal', 'tea', 'coins']); if (r === 'heal') { heal(S.hp * .2, 1); say('You got some candy from your bag, and it healed you.', 1.8) } else if (r === 'tea') { moreTea(1); say('There was a cup of boba in your bag.', 1.8) } else { spill(p.x, p.y, 12); say('Someone put coins in your bag.', 1.8) } }

/* ---------- Dino Gura: Rampage ---------- */
const stomp = (k, use = { seen: new Set() }, R = 125 * S.size * STYLE.dino.big()) => { ring(p.x, p.y, R, '#a9e6a0'); puff(p.x, p.y + 12, '#c9b88a', 12, 300, 8); bump(k > .6 ? 10 : 4); as('slam').snd(75, .35, 'sawtooth', .11, 34); for (const f of around(p.x, p.y, R)) specialHit(f, S.boil * 1.15 * k, use, { stun: k > .6 ? pk('roar') * .5 : 0, kb: 420, quiet: k < .6 }); crocksIn(p.x, p.y, R); dinoFx(p.x, p.y, R) };
STYLE.dino = {
  room: () => { p.eaten = 0 },
  big: () => (p.ram > 0 ? 1 + (.34 + .1 * ((p.ramK || 1) - 1)) * Math.min(1, p.ram * 3, (p.ramA || 0) * 5) : 1) * (NS.kEat ? 1 + Math.min(.25, (p.eaten || 0) * .01) : 1),
  power: () => (p.ram > 0 ? 1 + (.22 * Math.max(1, S.boil / 2.2) + nodeSum('ramD') / 100) * (1 + ((p.ramK || 1) - 1) * .5) : 1) * (NS.kEat ? 1 + Math.min(.5, (p.eaten || 0) * .02) : 1),
  calc: s => { if (p.fossil) s.hp += p.fossil; if (p.ram > 0) s.reach *= 1.25 + ((p.ramK || 1) - 1) * .12 }, guard: () => p.ram > 0 ? .8 - nodeSum('ramG') / 100 : 1, speed: () => p.ram > 0 ? nodeSum('ramS') / 100 : 0,
  tick(dt) {
    if (p.ram > 0) { p.ram -= dt; p.ramA = (p.ramA || 0) + dt; if (p.steam > (p.ramE ?? p.steam)) p.steam = p.ramE + (p.steam - p.ramE) / 2; if (pk('stompy') && p.walk && (p.stT = (p.stT || 0) - dt) <= 0) { p.stT = .55; stomp(.16 * pk('stompy') * (S.b.extinct ? 1.5 : 1)); if (S.b.extinct) for (const f of around(p.x, p.y, 300).slice(0, 3)) meteor(f) } if (p.ram <= 0) { if (NS.ramEnd) stomp(NS.ramEnd / 100); p.ram = p.ramK = p.ramA = 0; recalc() } } p.ramE = p.steam;
    if (NS.kEat && boss && !boss.dead) p.eaten = Math.max(p.eaten || 0, Math.min(25, Math.floor((1 - boss.hp / boss.max) * 40)))
  },
  hit(f, d, src, crit, o) { if (NS.eatN && src === 'spoon' && !f.dead && !isBoss(f) && f.kind !== 'tap' && f.kind !== 'dummy' && f.hp > 0 && f.hp < f.max * NS.eatN / 100 * (f.elite ? .5 : 1)) { f.hp = 0; num(f.x, f.y - f.r - 14, 'Gulp!', '#a9e6a0', 1); heal(S.hp * .01) } },
  kill(f) { p.eaten = Math.min(25, (p.eaten || 0) + 1); if (NS.eatH) heal(S.hp * NS.eatH / 100); if (p.ram > 0) p.ram = Math.min(9, p.ram + pk('feast') * .35 + nodeSum('ramK')); if (S.b.buffet && p.ram > 0) p.steam = Math.min(100, p.steam + 8) },
  swing(a, heavy, mul) { if (!heavy) return; if (NS.tailW) { const R = S.reach * 1.85; ring(p.x, p.y, R, '#dff0c8'); for (const f of around(p.x, p.y, R)) if (dist(f, p) - f.r > S.reach * 1.15) hurt(f, mul * NS.tailW / 100, { src: 'spoon', echo: 1, kb: 260, quiet: 1 }) } if (NS.kTail) for (const t of [.13, .26]) after(t, () => { if (live() && p.hp > 0) { p.sw = p.swMax = .15; arc(a, true, mul * .5, false, true) } }) },
  chip: () => p.ram > 0 ? `Rampage ${Math.ceil(p.ram)}s` : NS.kEat && p.eaten ? `Eaten ${p.eaten}` : ''
};
SPECIAL.dino = (free, scale, use) => { const on = p.ram > 0, t = 5 + nodeSum('ramT'); p.ramA = on ? 9 : 0; if (free) { p.ram = on ? Math.min(9, p.ram + .6) : 1.2; p.ramK ||= 1 } else { p.ramK = NS.kRam && on ? Math.min(3, (p.ramK || 1) + 1) : on ? p.ramK || 1 : 1; p.ram = Math.min(9, on ? p.ram + t * .7 : t) } p.ramE = p.steam; recalc(); stomp(scale * (free ? .55 : 1), use); clearShots('special', s => dist(s, p) < 150 * S.size); if (!free) as('roar').snd(120, .5, 'sawtooth', .1, 60) };
function meteor(f) { const x = f.x, y = f.y; vfxAdd({ t: .35, top(u) { g.globalAlpha = soft(); at(x + (1 - u) * 90, y - (1 - u) * 230, () => { glowAt(0, 0, 26, '#ff8a2c', .8); oe(0, 0, 10, 10, '#8a5a4a') }); g.globalAlpha = 1 } }); after(.35, () => { if (live()) { pop(x, y, 62, .7) } }) }
function dinoFx(x, y, R) { vfxAdd({ t: .5, floor(u) { const e = easeO(u); g.save(); g.translate(x, y + 12); g.globalAlpha = (1 - u) * .3 * soft(); ell(0, 0, R * e, R * .9 * e, '#5a9a5c'); g.globalAlpha = (1 - u) * soft(); g.strokeStyle = '#eaffd8'; g.lineWidth = 6 * (1 - u) + 1; g.beginPath(); g.ellipse(0, 0, R * e, R * .9 * e, 0, 0, TAU); g.stroke(); for (let i = 0; i < 6; i++) { g.save(); g.rotate(i / 6 * TAU); g.translate(R * .72 * e, 0); g.rotate(Math.PI / 2); for (const q of [-1, 0, 1]) { g.rotate(q * .5); poly('#c9b88a', 'M-4 0 L0 -17 L4 0Z'); g.rotate(-q * .5) } g.restore() } g.restore(); g.globalAlpha = 1 } }) }

/* ---------- Witch Ame: bombs that fly, and pumpkins that wait ---------- */
let mines = []; const wipeM = wipe; wipe = function () { mines = []; wipeM() };
const BOMB_R = 66, bombSize = () => BOMB_R * S.size * (1 + pk('reach') * .1 + nodeSum('bombR') / 100);
const throwBomb = (a, m, big, sure, k = 1) => { const f = near(330), s = { x: p.x + Math.cos(a) * 14, y: p.y + Math.sin(a) * 14, vx: Math.cos(a) * 430, vy: Math.sin(a) * 430, r: (big ? 15 : 11) * k, t: (.66 + pk('reach') * .07) * (1 + nodeSum('shotT') / 100), m, src: 'spoon', pea: 1, sure, hv: big, look: 'pump', dart: '#ff9d3c', boomR: bombSize() * (big ? 1.3 : 1) * k, seeds: big ? 4 + nodeSum('seedN') : 0 }; if (f && !big) s.seek = 1.2; myShot(s); s.t0 = s.t; return s };
TOOLS.find(t => t.id === 'witch').fire = (a, mul, heavy, sure) => { as('toss').snd(300, .14, 'sine', .07, 520); if (NS.kBomb) for (const o of [-.26, 0, .26]) throwBomb(a + o, mul * .52, heavy, sure, .86); else { throwBomb(a, mul, heavy, sure); if (Math.random() * 100 < nodeSum('twoB')) after(.12, () => { if (live()) throwBomb(a + rnd(-.2, .2), mul * .8, false, false) }) } };
/* where a thrown bomb ends up. The foe it touched has already been hit by the bomb itself */
function bombLands(s, not) {
  const R = s.boomR * (s.kid ? .75 : 1), L = around(s.x, s.y, R).filter(f => f !== not); blastFx(s.x, s.y, R); const n = L.length + (not ? 1 : 0); let m = s.m * (1 + (.08 * pk('cleave') + nodeSum('cleaveN') / 100) * Math.max(0, n - 1)); if (not && NS.bombD && !not.dead) hurt(not, s.m * NS.bombD / 100, { src: 'spoon', echo: 1, quiet: 1 });
  for (const f of L) { hurt(f, m, { src: 'spoon', far: 1, ang: Math.atan2(f.y - s.y, f.x - s.x), kb: 150, sure: s.sure, echo: s.kid }); if (NS.hex && !f.dead) mark(f, NS.hex) } if (not && NS.hex && !not.dead) mark(not, NS.hex); if (L.length && !s.kid) { p.steam = Math.min(100, p.steam + S.steam * .45 * Math.min(3, L.length)); if (s.hv && NS.thirdHeal) heal(NS.thirdHeal) }
  if (s.seeds && !s.kid) seedsAt(s.x, s.y, s.seeds); crocksIn(s.x, s.y, R); setOff(s.x, s.y, R, 0)
}
const seedsAt = (x, y, n) => { const a = rnd(0, TAU); for (let i = 0; i < n; i++) shotAt(x, y, a + i / n * TAU, 420, { m: .32, r: 6, t: .42, look: 'seed', dart: '#fff1c4', kid: 1, fresh: 1 }) };
const mineMax = () => 12 + nodeSum('mineMax');
function setMine(x, y, k = 1) { while (mines.length >= mineMax()) blowMine(mines[0], 0); const o = { x: clamp(x, 40, mapW - 40), y: clamp(y, 60, mapH - 40), t: 14, age: 0, k, tick: 0 }; settle(o, 14); mines.push(o); return o }
function blowMine(o, n) {
  if (o.gone) return; o.gone = 1; mines = mines.filter(q => q !== o); const ch = NS.kPatch ? Math.min(6, n) : 0, R = 80 * S.size * (1 + nodeSum('mineR') / 100) * (1 + ch * .07), use = { seen: new Set() }; blastFx(o.x, o.y, R); as('pop').snd(150, .25, 'sawtooth', .07, 50);
  for (const f of around(o.x, o.y, R)) { specialHit(f, S.boil * .74 * o.k * (1 + Math.min(5, o.age) * nodeSum('ripe') / 100) * (1 + ch * .25), use, { ang: Math.atan2(f.y - o.y, f.x - o.x), kb: 240, scald: S.b.jack ? .8 : 0 }); if (NS.hex && !f.dead) mark(f, NS.hex); if (NS.mineS) f.slow = Math.max(f.slow, NS.mineS) }
  if (pk('seedy')) seedsAt(o.x, o.y, pk('seedy') * 2 + (S.b.harvest ? 2 : 0)); crocksIn(o.x, o.y, R); setOff(o.x, o.y, R, n + 1)
}
function setOff(x, y, R, n) { for (const q of mines) if (!q.gone && !q.lit && Math.hypot(q.x - x, q.y - y) < R + 16) { q.lit = 1; after(.09, () => { if (live()) blowMine(q, n) }) } }
function mineTick(dt) {
  for (const o of [...mines]) { if (o.gone) continue; o.t -= dt; o.age += dt; if (o.t <= 0) { blowMine(o, 0); continue } if (o.lit || o.age < .3) continue; if (pk('candle') && (o.tick -= dt) <= 0) { o.tick = .5; for (const f of around(o.x, o.y, 95)) addScald(f, .13 * pk('candle')) } if (foes.some(f => !f.dead && f.kind !== 'tap' && Math.hypot(f.x - o.x, f.y - o.y) < f.r + 20)) blowMine(o, 0) }
}
SPECIAL.witch = (free, scale) => { const n = (free ? 2 : 4 + pk('patch') + nodeSum('mineN')), a = Math.atan2(aim.y, aim.x); as('tako').snd(300, .2, 'triangle', .09, 600); for (let i = 0; i < n; i++) { const b = a + (i - (n - 1) / 2) * Math.min(.62, TAU / n); setMine(p.x + Math.cos(b) * (i % 2 ? 118 : 88), p.y + Math.sin(b) * (i % 2 ? 118 : 88), scale) } if (!free) clearShots('special', s => dist(s, p) < 130 * S.size) };
STYLE.witch = {
  slide() { if (NS.slideB) { const k = NS.slideB / 100; setMine(p.x, p.y, k) } if (NS.kBroom) p.fly = 2.5 },
  speed: () => p.fly > 0 ? .45 : 0, tick(dt) { if (p.fly > 0) { p.fly -= dt; if ((p.flyT = (p.flyT || 0) - dt) <= 0 && p.walk) { p.flyT = .28; const s = throwBomb(rnd(0, TAU), .7, false, false, .9); s.vx *= .12; s.vy *= .12; s.t = s.t0 = .4; s.seek = 0 } } },
  kill(f) { if (NS.hexPop && f.mk > T && !((clearAt.hexp || 0) > T)) { clearAt.hexp = T + .05; blastFx(f.x, f.y, 80); for (const q of around(f.x, f.y, 80)) if (q !== f) hurt(q, NS.hexPop / 100, { src: 'pop', quiet: 1 }) } },
  draw(top) { if (!top) { for (const o of mines) { const w = Math.sin(T * 6 + o.x) * .06, up = Math.min(1, o.age * 5); shadow(o.x, o.y + 9, 15); g.save(); g.translate(o.x, o.y - 2); g.rotate(w); pumpkin((.95 + Math.min(5, o.age) * (NS.ripe ? .05 : 0)) * up, o.lit || Math.sin(T * 7 + o.x) > -.2); g.restore() } if (p.fly > 0) { g.save(); g.translate(p.x, p.y + 20); g.scale(p.face, 1); g.translate(-22, 0); g.scale(1.1, 1.1); TOOL_ART.witch('#ffdc7e'); g.restore() } } },
  chip: () => mines.length ? `Pumpkins ${mines.length}` : ''
};
function blastFx(x, y, R) { vfxAdd({ t: .38, floor(u) { const e = easeO(Math.min(1, u * 1.8)), f = (1 - u) * soft(); g.globalAlpha = f * .34; ell(x, y + 4, R * e, R * .92 * e, '#ff8a2c'); g.globalAlpha = f * .3; ell(x, y + 4, R * .62 * e, R * .57 * e, '#fff3a0'); g.globalAlpha = f; g.strokeStyle = '#ffdc7e'; g.lineWidth = 6 * (1 - u) + 1; g.beginPath(); g.ellipse(x, y + 4, R * e, R * .92 * e, 0, 0, TAU); g.stroke(); g.globalAlpha = f * .8; for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + x; ell(x + Math.cos(a) * R * .8 * e, y + Math.sin(a) * R * .72 * e - Math.sin(u * 3.1) * 16, 6 * (1 - u) + 1, 5 * (1 - u) + 1, i % 2 ? '#f08a2c' : '#5f8a3c') } g.globalAlpha = 1 } }) }

/* ---------- Nurse Mori: bleeding, and what an Operation does with it ---------- */
const bleedMax = () => NS.kBleed ? 60 : 10 + pk('deepc') * 3 + nodeSum('blCap'), addBleed = (f, n) => { if (f.dead || f.kind === 'tap') return; f.bl = Math.min(bleedMax(), (f.blT > T ? f.bl || 0 : 0) + n); f.blT = T + 5 };
STYLE.nurse = {
  hit(f, d, src, crit, o) { if (src === 'spoon' && !o.echo) addBleed(f, 1 + (p.combo === 2 ? nodeSum('blThird') : 0) + (S.b.artery && crit ? 1 : 0)) },
  swing(a, heavy, mul, hits) { if (hits && NS.sawHeal && heavy) heal(NS.sawHeal) },
  versus: (f, src) => (NS.vbl && f.blT > T && src !== 'bleed' ? 1 + NS.vbl / 100 : 1),
  power: () => (NS.lowD && p.hp < S.hp / 2 ? 1 + NS.lowD / 100 : 1) * (NS.kLow ? 1 + .8 * clamp(1 - p.hp / S.hp, 0, 1) : 1), haste: () => (NS.lowH && p.hp < S.hp / 2 ? NS.lowH : 0) + (p.payT > 0 ? nodeSum('payH') : 0),
  guard: by => NS.blWeak && by?.blT > T ? 1 - NS.blWeak / 100 : 1,
  kill(f) { if (NS.killHeal) heal(S.hp * NS.killHeal / 100); const k = pk('spreads') * .35 + nodeSum('blSpread') / 100; if (k && f.blT > T) for (const q of around(f.x, f.y, 150)) if (q !== f) addBleed(q, Math.max(1, Math.round(f.bl * k))) },
  save() { if (!NS.kLow || p.dodgedEnd === p.idx) return false; p.dodgedEnd = p.idx; p.hp = 1; p.inv = 2; num(p.x, p.y - 30, 'Not yet!', '#ffb8c8', 1); ring(p.x, p.y, 90, '#ff8fb0'); as('saved').tune(1047, 784); return true },
  tick(dt) { if (p.payT > 0) p.payT -= dt; if ((p.blN = (p.blN || 0) - dt) <= 0) { p.blN = .5; for (const f of foes) if (!f.dead && f.blT > T) hurt(f, .06 * f.bl * (1 + nodeSum('blD') / 100), { src: 'bleed', quiet: 1, echo: 1, ang: 0 }) } if (p.aid && p.hp > 0 && p.hp < S.hp * .3) { p.aid = 0; heal(S.hp * .3, 1); say('Your First Aid Kit healed you!', 1.6) } },
  draw(top) { if (top) for (const f of foes) if (!f.dead && f.blT > T && f.bl > 0) { const n = Math.min(5, Math.ceil(f.bl / 2)); for (let i = 0; i < n; i++) { const x = f.x + (i - (n - 1) / 2) * 9, y = f.y - f.r - 15; poly(INK, `M${x} ${y - 7.6} Q${x + 6.4} ${y + 1} ${x} ${y + 5.6} Q${x - 6.4} ${y + 1} ${x} ${y - 7.6}Z`); poly('#ff4f6c', `M${x} ${y - 5} Q${x + 4.4} ${y + 1} ${x} ${y + 3.8} Q${x - 4.4} ${y + 1} ${x} ${y - 5}Z`) } } },
  chip: () => ''
};
function operate(free, scale, use, k = 1) {
  const R = 170 * S.size; let back = 0, n = 0; as('slam').snd(520, .22, 'triangle', .1, 180); clearShots('special', s => dist(s, p) < R * .75); crocksIn(p.x, p.y, R); opFx(p.x, p.y, R);
  for (const f of around(p.x, p.y, R)) { const b = f.blT > T ? f.bl || 0 : 0; specialHit(f, S.boil * .85 * scale * k + b * .34 * scale * k, use, { kb: 140 }); if (!f.dead && b) { if (NS.kOp) f.blT = T + 5; else f.bl = Math.round(b * nodeSum('opKeep') / 100) } if (f.kind !== 'dummy') { n++; back += (n < 5 ? 1.1 : .4) + b * (.3 + nodeSum('opHeal') / 100) } }
  const h = S.hp * Math.min(12, back) / 100 * (free ? .4 : k), room = S.hp - p.hp; if (h > 0) { heal(h, 1); if (pk('gauze') && h > room) cushion((h - Math.max(0, room)) * .5 * pk('gauze')) } if (S.b.donor && !free) for (const f of around(p.x, p.y, R).slice(0, 8)) addBleed(f, 3)
}
SPECIAL.nurse = (free, scale, use) => { if (!free) { const pay = Math.min(p.hp - 1, p.hp * Math.max(.01, .06 - nodeSum('opPay') / 100)); if (pay > 0) { p.hp -= pay; num(p.x, p.y - 26, '-' + Math.round(pay), '#ff9db0') } p.payT = 4 } operate(free, scale, use); if (NS.kOp && !free) after(.4, () => { if (live() && p.hp > 0) operate(false, scale, { seen: new Set() }, .6) }) };
function opFx(x, y, R) { vfxAdd({ t: .5, floor(u) { const e = easeO(u), f = (1 - u) * soft(); g.globalAlpha = f * .24; ell(x, y + 8, R * e, R * .92 * e, '#ff6b8c'); g.globalAlpha = f; g.strokeStyle = '#ffd0da'; g.lineWidth = 6 * (1 - u) + 1; g.beginPath(); g.ellipse(x, y + 8, R * e, R * .92 * e, 0, 0, TAU); g.stroke(); g.globalAlpha = f * .75; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + u * 1.4, X = x + Math.cos(a) * R * .74 * e, Y = y + Math.sin(a) * R * .68 * e; box('#ffffff', X - 4, Y - 12, 8, 24, 2); box('#ffffff', X - 12, Y - 4, 24, 8, 2); box('#ff5c7c', X - 2.5, Y - 10, 5, 20, 1); box('#ff5c7c', X - 10, Y - 2.5, 20, 5, 1) } g.globalAlpha = 1 } }) }

/* ---------- Scientist Ina: lightning that jumps, and three flasks ---------- */
const FLASKS = [['Fire', '#ff8a3c', '#ffdc7e'], ['Ice', '#8fd6ff', '#ffffff'], ['Gas', '#8adf6a', '#d8ffb0']];
const rodReach = () => 250 * (1 + pk('reach') * .13 + nodeSum('shotT') / 100);
TOOLS.find(t => t.id === 'mad').fire = (a, mul, heavy, sure, from = p) => {
  const R = rodReach(), x0 = from.x + Math.cos(a) * 20, y0 = from.y - 6 + Math.sin(a) * 14; let b = null, bd = 1e9; for (const f of foes) if (!f.dead) { const d = dist(f, from) - f.r, q = Math.atan2(f.y - from.y, f.x - from.x), da = Math.abs(Math.atan2(Math.sin(q - a), Math.cos(q - a))); if (d < R && (da < .8 || d < 30) && d + da * 130 < bd) { bd = d + da * 130; b = f } } as('zap').snd(heavy ? 900 : 1300, .09, 'sawtooth', .04, 260);
  const end = b ? dist(b, from) : R * .7; for (const o of [...pots]) { const dx = o.x - from.x, dy = o.y - from.y, u = clamp(dx * Math.cos(a) + dy * Math.sin(a), 0, end); if (Math.hypot(dx - Math.cos(a) * u, dy - Math.sin(a) * u) < 24) smash(o) }
  if (!b) { bolts.push({ x: x0, y: y0, x2: from.x + Math.cos(a) * R * .7, y2: from.y + Math.sin(a) * R * .7, t: .12, rod: 1 }); return 0 }
  let jumps = 2 + pk('volt') + nodeSum('voltN') + (heavy ? 3 : 0), k = 1, cx = x0, cy = y0, f = b, n = 0; const met = new Map(), drop = .56 + nodeSum('voltD') / 100;
  while (f) { bolts.push({ x: cx, y: cy, x2: f.x, y2: f.y, t: .16, big: heavy && !n, rod: 1 }); cx = f.x; cy = f.y; met.set(f, (met.get(f) || 0) + 1); hurt(f, mul * k, { src: 'spoon', far: 1, sure: sure && !n, kb: n ? 20 : 90, scald: n ? 0 : pk('hot') * .3, flat: n ? 0 : S.guard * .8 * pk('thorn') * mul, quiet: n > 2 }); shotStatus(f, n ? .4 : 1); if (!n && !f.dead) { p.steam = Math.min(100, p.steam + S.steam * .9); if (pk('rhythm')) { p.rh = Math.min(10 * pk('rhythm'), p.rh + 1); p.rhT = 4 } if (heavy) { onHeavy(f, true); if (NS.thirdStun) stun(f, NS.thirdStun); if (NS.thirdHeal) heal(NS.thirdHeal) } } if (NS.voltStun && Math.random() * 100 < NS.voltStun) stun(f, .5); if (S.b.super && (f.ch > 0 || f.ice > 0)) jumps += met.get(f) < 2 ? 1 : 0;
    n++; if (n > jumps || n > 14) break; k *= drop; const last = f; f = null; let m = 190; for (const q of foes) if (!q.dead && !met.has(q)) { const d = Math.hypot(q.x - cx, q.y - cy) - q.r; if (d < m) { m = d; f = q } } if (!f && NS.kVolt) { const l = [...met].filter(([q, c]) => !q.dead && c < 3).sort((u, v) => u[1] - v[1])[0]; if (l) { f = l[0]; if (f === last) { cx += rnd(-46, 46); cy -= rnd(30, 60) } } } } return n
};
const flaskEl = () => p.elem || 0;
function throwFlask(x, y, el, scale, free) { const x0 = p.x, y0 = p.y, c = FLASKS[el]; vfxAdd({ t: .34, top(u) { g.globalAlpha = 1; at(x0 + (x - x0) * u, y0 + (y - y0) * u - Math.sin(u * Math.PI) * 58, () => { g.rotate(u * 12); ob('#e8f4ff', -4, -15, 8, 9, 1); ol(c[1], 'M-4 -6 H4 L11 8 Q11 12 7 12 H-7 Q-11 12 -11 8Z', 1.8); ell(-3, 5, 2.4, 2.4, c[2]) }) } }); after(.34, () => { if (live()) flaskBreaks(x, y, el, scale, free) }) }
function flaskBreaks(x, y, el, scale, free) {
  const R = 128 * S.size * (free ? .8 : 1), all = NS.kMix ? [0, 1, 2] : [el], use = { seen: new Set() }, fx1 = 1 + nodeSum('flaskFx') / 100; flaskFx(x, y, R, el); bump(6); as('pop').snd(el === 1 ? 900 : 200, .3, 'sawtooth', .08, 70);
  for (const f of around(x, y, R)) { const other = NS.kMix || f.elT > T && f.el !== el; specialHit(f, S.boil * 1.12 * scale, use, { ang: Math.atan2(f.y - y, f.x - x), kb: 200 }); if (f.dead) continue; if (all.includes(0)) addScald(f, 1.5 * scale * fx1); if (all.includes(1)) addChill(f, 4 * fx1); if (all.includes(2)) f.slow = Math.max(f.slow, 1.5 * fx1); if (other && !f.dead) { hurt(f, S.boil * .75 * scale * (1 + pk('catal') * .3 + nodeSum('react') / 100), { src: 'steam', echo: 1, kb: 0 }); num(f.x, f.y - f.r - 22, 'Reaction', '#c9ffb0', 1); earn('mad', 1); if (pk('xcharge')) p.steam = Math.min(100, p.steam + 5 * pk('xcharge')); if (S.b.fusion) zap(f.x, f.y, .8, 3, f) } f.el = el; f.elT = T + 8 }
  if (all.includes(2)) clouds.push({ x, y, r: R * .8, t: 3.5 * fx1, m: 3.5 * fx1, tick: 0, k: 1.5 * scale, slow: 1, look: 'gas' }); if (pk('spill')) clouds.push({ x, y, r: R * .6, t: 3, m: 3, tick: 0, k: pk('spill') * .9, look: 'puddle', slow: 1 }); clearShots('special', s => Math.hypot(s.x - x, s.y - y) < R); crocksIn(x, y, R)
}
SPECIAL.mad = (free, scale) => { const a = Math.atan2(aim.y, aim.x), f = near(320), w = f && Math.abs(Math.atan2(Math.sin(Math.atan2(f.y - p.y, f.x - p.x) - a), Math.cos(Math.atan2(f.y - p.y, f.x - p.x) - a))) < .5 ? f : null, d = w ? dist(w, p) : 170, go1 = (b, k) => { const el = flaskEl(); p.elem = (el + 1) % 3; throwFlask(clamp(p.x + Math.cos(b) * d, 30, mapW - 30), clamp(p.y + Math.sin(b) * d, 50, mapH - 30), el, k, free) }; as('needle').snd(420, .16, 'sine', .08, 700); go1(a, scale * (free ? .8 : 1)); if (!free && Math.random() * 100 < nodeSum('twoF')) after(.18, () => { if (live()) go1(a + .1, scale * .8) }) };
STYLE.mad = {
  power: () => NS.fullE && p.steam >= 60 ? 1 + NS.fullE / 100 : 1, guard: () => NS.enG && p.steam >= 60 ? 1 - NS.enG / 100 : 1, versus: f => NS.vel && f.elT > T ? 1 + NS.vel / 100 : 1,
  tick(dt) { if (NS.kOver && mode === 'play' && foes.length && (p.ovT = (p.ovT || 0) - dt) <= 0) { p.ovT = .42; const f = near(rodReach()); if (f) TOOLS.find(t => t.id === 'mad').fire(Math.atan2(f.y - p.y, f.x - p.x), .28 + .5 * p.steam / 100, false, false) } },
  chip: () => NS.kMix ? '' : `Next flask: ${FLASKS[flaskEl()][0]}`
};
function flaskFx(x, y, R, el) { const c = FLASKS[el], sh = Array.from({ length: 9 }, () => [rnd(0, TAU), rnd(.4, 1), rnd(4, 9)]); vfxAdd({ t: .5, floor(u) { const e = easeO(Math.min(1, u * 1.6)), f = (1 - u) * soft(); g.globalAlpha = f * .32; ell(x, y + 6, R * e, R * .92 * e, c[1]); g.globalAlpha = f; g.strokeStyle = c[2]; g.lineWidth = 6 * (1 - u) + 1; g.beginPath(); g.ellipse(x, y + 6, R * e, R * .92 * e, 0, 0, TAU); g.stroke(); g.globalAlpha = f * .85; for (const [a, d, r] of sh) { const X = x + Math.cos(a) * R * d * e, Y = y + Math.sin(a) * R * d * .9 * e - Math.sin(u * 3.1) * 22; if (el === 1) poly('#eaf8ff', `M${X} ${Y - r} L${X + r * .7} ${Y} L${X} ${Y + r} L${X - r * .7} ${Y}Z`); else ell(X, Y, r * (1 - u * .5), r * (1 - u * .5), c[(r | 0) % 2 + 1]) } g.globalAlpha = 1 } }) }

/* ---------- Vampire Kiara: the parasol, and the bats that come out of it ---------- */
const batBite = () => { const h = pk('thirst') * .4 + nodeSum('batHeal'); if (h) heal(S.hp * h / 100) };
function bats(n, k = 1, x = p.x, y = p.y) { const use = { seen: new Set() }, a0 = rnd(0, TAU); for (let i = 0; i < Math.min(n, 16); i++) dart(x, y - 6, a0 + i / n * TAU, 330, { m: S.boil * .52 * k * (1 + nodeSum('batD') / 100 + pk('xfangs') * .2), r: 10, t: 1.7, seek: 8, look: 'bat', dart: '#5a3a64', bat: 1, use, scald: 0, wet: S.b.nightf ? 1 : 0, thru: S.b.nightf ? 1 : 0 }); if (n) as('friend').snd(820, .1, 'square', .03, 1300) }
const batCount = () => 3 + pk('colony') + nodeSum('batN');
const closeShade = () => { const n = batCount() + Math.min(12, p.shadeN || 0); p.shade = 0; Q.shadeRest = T + 2; bats(n, p.shadeK || 1); if (p.shadeN) { p.rip = pk('riposte'); if (S.b.waltz) p.sureN = 3 } p.shadeN = 0 };
STYLE.vamp = {
  block(d, ang, by, how) {
    if (!(p.shade > 0)) { if (!NS.kShade || (Q.autoB || 0) > T || p.inv > 0 || p.dash > 0) return false; Q.autoB = T + 6; p.inv = Math.max(p.inv, .5); ring(p.x, p.y, 52, '#ffb8c4'); num(p.x, p.y - 26, 'Blocked', '#ffb8c4', 1); as('block').snd(760, .14, 'triangle', .1, 380); bats(6); return true }
    if ((Q.shadeC || 0) > T) return true; Q.shadeC = T + .12; p.shadeN = (p.shadeN || 0) + 1; if (p.shadeN % 3 === 1) num(p.x, p.y - 34, 'Blocked', '#ffb8c4'); as('block').snd(700, .1, 'triangle', .08, 420); if (NS.perfect && p.shadeA < .35) { p.steam = Math.min(100, p.steam + NS.perfect) } if (NS.shadeHeal) heal(NS.shadeHeal); if (by && !by.dead && how !== 'shot' && dist(by, p) < 130 + (by.r || 0)) { hurt(by, S.boil * .6, { src: 'steam', kb: 520, echo: 1 }); stun(by, .5) } return true
  },
  speed: () => p.shade > 0 ? -.25 : 0, haste: () => 0, power: () => p.rip ? 1 + .3 * p.rip : 1,
  versus: (f, src) => NS.tip && src === 'spoon' && dist(f, p) - f.r > S.reach * .5 ? 1 + NS.tip / 100 : 1,
  hit(f, d, src, crit, o) { if (src === 'spoon' && !o.echo) { if (NS.leech && !((Q.leT || 0) > T)) { Q.leT = T + .3; heal(NS.leech) } if (crit && NS.critBat && Math.random() * 100 < NS.critBat) bats(1, .8, f.x, f.y) } },
  kill(f) { if (NS.killBat && Math.random() * 100 < NS.killBat) bats(2, .8, f.x, f.y) },
  swing(a, heavy, mul) { p.rip = 0; if (heavy) { Q.openT = T + .28; if (NS.kTip) { const L = 380; vfxAdd({ t: .22, floor(u) { g.save(); g.translate(p.x, p.y); g.rotate(a); g.globalAlpha = (1 - u) * soft(); poly('#ffb8c4', `M20 -26 Q${L * .6} -20 ${L} 0 Q${L * .6} 20 20 26Z`); poly('#ffffff', `M20 -10 L${L * .9} 0 L20 10Z`); g.restore(); g.globalAlpha = 1 } }); for (const f of foes) { if (f.dead) continue; const dx = f.x - p.x, dy = f.y - p.y, u = clamp(dx * Math.cos(a) + dy * Math.sin(a), 0, L); if (Math.hypot(dx - Math.cos(a) * u, dy - Math.sin(a) * u) < f.r + 26) hurt(f, mul * .9, { src: 'spoon', echo: 1, sure: 1, kb: 120 }) } } } },
  slide() { if (NS.kBat && !((Q.batS || 0) > T)) { Q.batS = T + .9; bats(6, .9); heal(S.hp * .01); if (NS.slideBat) return } else if (NS.slideBat) bats(NS.slideBat, .7) },
  tick(dt) { if (p.coffin) { p.coffin = 0; cushion(S.hp * .15) } if (p.shade > 0) { p.shadeA = (p.shadeA || 0) + dt; p.shade -= dt; if (p.shade <= 0) closeShade() } },
  draw(top) { if (!top) return; if (p.shade > 0) { const k = Math.min(1, (p.shadeA || 0) * 9), R = 47 * k; g.save(); g.globalAlpha = soft() * .28; ell(p.x, p.y + 6, 58, 50, '#ff8fa8'); g.globalAlpha = 1; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.ellipse(p.x, p.y + 6, 58, 50, 0, 0, TAU * clamp(p.shade / (1.2 + nodeSum('shadeT')), 0, 1)); g.stroke(); g.translate(p.x, p.y - 28); line(INK, 5, 0, 30, 0, -20); parasolOpen(R); g.restore() } else if (Q.openT > T) { const a = p.swA; g.save(); g.translate(p.x + Math.cos(a) * 46, p.y + Math.sin(a) * 40); g.rotate(a + Math.PI / 2); g.globalAlpha = .9; parasolOpen(40); g.restore(); g.globalAlpha = 1 } },
  chip: () => p.shade > 0 ? `Blocked ${p.shadeN || 0}` : (Q.shadeRest || 0) > T ? `Parasol ready in ${Math.ceil(Q.shadeRest - T)}s` : ''
};
SPECIAL.vamp = (free, scale) => { if (free) { bats(3, scale); return } if ((Q.shadeRest || 0) > T || p.shade > 0) { bats(batCount() + 2, scale); return } p.shade = 1.2 + nodeSum('shadeT'); p.shadeA = 0; p.shadeN = 0; p.shadeK = scale; as('whirl').snd(520, .2, 'triangle', .09, 760); ring(p.x, p.y, 60, '#ffd0da') };

/* ---------- perks and duets ---------- */
PERKS.push(
  { id: 'roar', w: 'b', hero: 'dino', n: 'Loud roar', d: 'The stomp at the start of a Rampage stuns foes for half a second.', max: 2 },
  { id: 'feast', w: 'b', hero: 'dino', n: 'All you can eat', d: 'Every foe you beat during a Rampage makes it last 0.35 seconds longer.', max: 3 },
  { id: 'stompy', w: 'b', hero: 'dino', n: 'Heavy feet', d: 'Your footsteps shake the ground during a Rampage, which hurts everyone near you.', max: 3 },
  { id: 'patch', w: 'b', hero: 'witch', n: 'Bigger patch', d: 'Pumpkin Patch plants one more pumpkin.', max: 3 },
  { id: 'seedy', w: 'b', hero: 'witch', n: 'Pumpkin seeds', d: 'The pumpkins you plant send 2 seeds flying when they explode.', max: 3 },
  { id: 'candle', w: 'b', hero: 'witch', n: 'Candle inside', d: 'The pumpkins you plant slowly burn foes who get close to them.', max: 2 },
  { id: 'deepc', w: 'b', hero: 'nurse', n: 'Deeper cuts', d: 'Foes can bleed up to 3 more times at once.', max: 3 },
  { id: 'spreads', w: 'b', hero: 'nurse', n: 'It’s contagious', d: 'When you beat a bleeding foe, 35% of its bleeding spreads to everyone nearby.', max: 2 },
  { id: 'gauze', w: 'b', hero: 'nurse', n: 'Extra bandages', d: 'If Operation heals more than you need, half of what’s left over becomes a barrier.', max: 2 },
  { id: 'volt', w: 'b', hero: 'mad', n: 'Longer chain', d: 'Your lightning jumps to one more foe.', max: 3 },
  { id: 'catal', w: 'b', hero: 'mad', n: 'Stronger mixture', d: 'Reactions deal 30% more damage.', max: 3 },
  { id: 'spill', w: 'b', hero: 'mad', n: 'Messy lab', d: 'Your flasks leave a puddle behind that slows foes and hurts them.', max: 2 },
  { id: 'colony', w: 'b', hero: 'vamp', n: 'Bat colony', d: 'One more bat comes out of your parasol.', max: 3 },
  { id: 'thirst', w: 'b', hero: 'vamp', n: 'Thirsty bats', d: 'You heal 0.4% of your max health each time one of your bats hits a foe.', max: 2 },
  { id: 'riposte', w: 'b', hero: 'vamp', n: 'Riposte', d: 'After you block something with your parasol, your next swing hits 30% harder.', max: 3 }
);
BLENDS.push(
  { id: 'extinct', hero: 'dino', need: ['stompy', 'hot'], n: 'Extinction Event', d: 'Your footsteps hit harder during a Rampage, and small meteors fall on nearby foes.', h: 'It got very hot at the end of the age of dinosaurs.' },
  { id: 'buffet', hero: 'dino', need: ['feast', 'simmer'], n: 'Open Buffet', d: 'You get 8 energy for every foe you beat during a Rampage.', h: 'A big appetite takes a lot of energy.' },
  { id: 'jack', hero: 'witch', need: ['candle', 'hot'], n: 'Jack-o’-Lanterns', d: 'The pumpkins you plant also burn everyone they hit when they explode.', h: 'A small candle can start a big fire.' },
  { id: 'harvest', hero: 'witch', need: ['seedy', 'cleave'], n: 'Harvest Season', d: 'The pumpkins you plant send out 2 more seeds when they explode.', h: 'Seeds are good against a crowd.' },
  { id: 'artery', hero: 'nurse', need: ['deepc', 'crit'], n: 'Steady Hand', d: 'Your critical hits make foes bleed twice as much.', h: 'It helps to know exactly where to cut.' },
  { id: 'donor', hero: 'nurse', need: ['gauze', 'mend'], n: 'Blood Drive', d: 'Operation makes every foe it hits bleed 3 more times afterwards.', h: 'Look after yourself, and you can do more for your patients.' },
  { id: 'super', hero: 'mad', need: ['volt', 'frost'], n: 'Superconductor', d: 'Your lightning jumps one more time for every chilled or frozen foe it hits.', h: 'Electricity moves more easily when it’s cold.' },
  { id: 'fusion', hero: 'mad', need: ['catal', 'surge'], n: 'Cold Fusion', d: 'Every reaction also sends out lightning that jumps to 3 more foes.', h: 'You’ll need as much energy as you can get.' },
  { id: 'nightf', hero: 'vamp', need: ['colony', 'spd'], n: 'Night Flight', d: 'Your bats slow foes down, and each one can hit 2 different foes.', h: 'Bats are faster than they look.' },
  { id: 'waltz', hero: 'vamp', need: ['riposte', 'critd'], n: 'Midnight Waltz', d: 'After you block something with your parasol, your next 3 swings always land critical hits.', h: 'Wait for the right moment to strike back.' }
);
for (const [k, v] of Object.entries({ roar: 'q_peekb', feast: 'burger', stompy: 'q_weight', patch: 'q_seedl', seedy: 'q_popper', candle: 'g_candle', deepc: 'g_carve', spreads: 'q_imp', gauze: 'q_plaster', volt: 'q_battery', catal: 'g_corkc', spill: 'q_soap', colony: 'q_hum', thirst: 'q_juice', riposte: 'q_umbrella' })) if (PICS[v]) PERK_PICS[k] = v;
Object.assign(HELLO, {
  dino: ['Rawr! Did I scare you?', 'I can’t reach very far with these arms, but it’s fine.'], witch: ['Do you want to see what this pumpkin does?', 'I parked my broom somewhere around here.'], nurse: ['The doctor isn’t here today, so I’ll be doing it myself.', 'You look a bit pale. Would you like to lie down?'],
  mad: ['It’s supposed to make that noise, probably.', 'I need someone to test this. Are you busy later?'], vamp: ['I only drink tomato juice, so you can relax.', 'It’s much too sunny out here without my parasol.']
});
Object.assign(HERO_COLOR, { dino: '#5a9a78', witch: '#f08a2c', nurse: '#f2a0b8', mad: '#6a5aa0', vamp: '#c9304a' });
/* the training yard has room for everybody. While there are ten characters or fewer, they stand in two rows of five */
{ const l = SQUADS.flatMap(q => q[1]).filter(id => TOOLS.some(t => t.id === id)), n = l.length > 10 ? 7 : 5; l.forEach((id, i) => { HERO_AT[id] = [1450 + (i % n) * 448 / (n - 1), n === 5 ? 1005 + (i / n | 0) * 112 : 985 + (i / n | 0) * 82] }) }
