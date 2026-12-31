/* Penlight Knights: what bigger shows do to foes, on top of the health and damage in scaleHp and scaleDmg. At the normal difficulty all of this does nothing.
   Every loop counts as one show bigger. The knobs are all here, and the moves themselves are in the AI of each foe.
     heat()     the size of the show, plus up to 3 more as you get further into a run. Moves are unlocked by it, so they turn up earlier in a run at bigger shows
     knows(n)   this foe has the move that needs n heat
     extraFire(n) the same, but for moves that only add extra shots. It says no while the room is already full of shots
     hurry(f)   how much faster a foe’s waiting time runs. The last .3 seconds of every warning always run at normal speed, so that people can still react
     walkFor()  walking speed. It can never push a foe past what you can outrun, and lunges and jumps keep their speed
     shotV()    shot speed. Very fast shots are left alone */
/* one number for each difficulty, from 0 to 5. Everything about how hard a difficulty is comes from these lists.
   SHOW_N is the size of the show for everything in this file. SHOW_HP and SHOW_BOSS multiply health, and SHOW_DMG multiplies damage.
   SHOW_MANY is how many foes stand in a room, SHOW_COME how fast new ones arrive, and SHOW_ROOM how many of those can be there at once */
const SHOW_N = [0, 2, 4, 6, 8, 10], SHOW_HP = [1, 1.36, 1.72, 2.45, 3.4, 4.8], SHOW_BOSS = [1, 1.44, 1.88, 2.7, 3.8, 5.25], SHOW_DMG = [1, 1.24, 1.48, 1.65, 1.82, 2],
  SHOW_MANY = [1, 1.25, 1.5, 1.9, 2.4, 3], SHOW_COME = [1, 1.16, 1.32, 1.7, 2.2, 2.8], SHOW_ROOM = [1, 1.08, 1.16, 1.4, 1.7, 2.1];
/* Miko is only there at the biggest shows, and her fight is long already */
const SHOW_MIKO = [1, 1.3, 1.6, 2, 2.4, 3.1], OWN_MIKO = new Set(['migo', 'migo2']), ofShow = l => l[clamp(p?.steep || 0, 0, 5)];
const showN = () => p ? Math.min(10, ofShow(SHOW_N) + loopN()) : 0;
/* every level has 20% more foes than the one before it, and a loop carries on from there */
const stageK = () => p?.mode === 'main' && !p.side && stage ? 1.2 ** Math.min(10, (stage.lv || 0) + loopN() * 3) : 1;
/* how many foes there are compared with the first level at the normal difficulty */
const crowdK = () => stageK() * ofShow(SHOW_MANY);
const heat = () => { const n = showN(); return n && stage ? n + Math.min(3, (stage.lv || 0) / 2) + (stage.nite ? .5 : 0) : 0 };
/* a crowned foe has moves from three shows up, and a guest star has moves from five shows up */
const knows = n => heat() + (acting?.elite && !acting.dead ? acting.star ? 5 : 3 : 0) >= n;
let busyAt = -1, busyN = 0; const extraFire = n => { if (!knows(n)) return false; if (busyAt !== T) { busyAt = T; busyN = 0; for (const s of shots) if (!s.mine) busyN++ } return busyN < 240 };
/* these ones are already made for a certain show, so nothing here changes them */
const OWN_PACE = new Set(['migo', 'migo2', 'scald2']), NO_HURRY = new Set(['puff', 'cog', 'plane', 'thief']);
const hurryShow = f => { const n = showN(); if (!n || NO_HURRY.has(f.kind) || OWN_PACE.has(f.kind)) return 0; if (isBoss(f)) return f.st === 'rest' ? .05 * n : 0; if (f.st === 'chase' || f.st === 'rest') return Math.min(.6, .07 * n + .03 * Math.min(4, (stage.lv || 0) / 2)); return (f.st === 'wind' || f.st === 'aim') && f.t > .3 ? Math.min(.35, .06 * n) : 0 };
/* crowned foes wait much less between attacks, and guest stars even less */
const hurry = f => { const v = hurryShow(f); if (!f.elite || isBoss(f) || NO_HURRY.has(f.kind)) return v; const k = f.star ? 1.6 : 1; return f.st === 'chase' || f.st === 'rest' ? v + .6 * k : (f.st === 'wind' || f.st === 'aim') && f.t > .3 ? Math.min(.6, v + .2 * k) : v };
const STRIDE = { berry: 1.1, bubble: 1.5, shade: 1.2 }, lateK = () => 1 + [0, .04, .16, .26][Math.min(3, LATE())] + Math.min(.3, loopN() * .05);
const walkFor = (kind, v) => { const n = showN(); if (!n || !v || FOES[kind].boss) return v; const top = 205 * Math.min(1, 1 + (S.spd || 0) / 100) * .92 / lateK() / (STRIDE[kind] || 1); return Math.max(v, Math.min(v * (1 + .03 * n), top)) };
const shotV = (f, v) => { const n = showN(); if (!n || OWN_PACE.has(f.kind)) return v; return FOES[f.kind]?.boss ? v < 300 ? v * (1 + .015 * n) : v : v < 400 ? Math.min(400, v * (1 + .035 * n)) : v };
/* how much faster new foes arrive, and how many more of them can be there at once */
const comeK = () => ofShow(SHOW_COME) * (1 + .08 * loopN()), roomK = () => ofShow(SHOW_ROOM) * (1 + .04 * loopN());
/* where number j of n stands in a group: small groups make a ring, and big ones fill it in */
const inGroup = (j, n) => { if (n < 10) { const a = j / n * TAU; return [Math.cos(a) * 72, Math.sin(a) * 56] } const a = j * 2.4, d = 30 * Math.sqrt(j + .5); return [Math.cos(a) * d, Math.sin(a) * d * .8] };

/* two more attacks for every boss. The first one starts at show 2, from their second phase on. The second one starts at show 4, and they can use it right away */
const MORE_MOVES = {
  hajime: [['waves', { n: 5, k: 11 }], ['juggle', { n: 4, k: 3 }]], fuwamoco: [['stars', { n: 10, k: 2 }], ['flower', { n: 12, k: 4 }]],
  juicer: [['stars', { n: 8, k: 2 }], ['juggle', { n: 3, k: 3 }]], peko: [['lob', { n: 3, k: 2 }], ['flower', { n: 12, k: 4 }]], swan: [['wings', { k: 20 }], ['stars', { n: 10, k: 2 }]], jar: [['twin', { m: 3, k: 28 }], ['orbit', { n: 12, hold: 2.2, aim: 1 }]],
  polka: [['stars', { n: 10, k: 2 }], ['snake', { n: 2, k: 14 }]], icebox: [['waves', { n: 5, k: 11 }], ['homing', { n: 5, k: 2 }]], botan: [['curtain', { k: 3, v: 235 }], ['homing', { n: 5, k: 2 }]], brew: [['stars', { n: 11, k: 2 }], ['waves', { n: 5, k: 12 }]],
  can: [['snake', { n: 2, k: 16 }], ['twin', { m: 3, k: 32 }]], shiori: [['waves', { n: 5, k: 12 }], ['vortex', { n: 14, k: 5 }]], clock: [['sweep', { k: 3, v: 260 }], ['waves', { n: 5, k: 12 }]], vane: [['comet', { n: 3, k: 2 }], ['juggle', { n: 4, k: 3 }]],
  ayame: [['waves', { n: 5, k: 12 }], ['stars', { n: 12, k: 2 }]], scald: [['comet', { n: 3, k: 2 }], ['twin', { m: 3, k: 34 }]], tallow: [['stars', { n: 11, k: 2 }], ['toll', { k: 3 }]], dregs: [['stars', { n: 11, k: 2 }], ['vortex', { n: 14, k: 5 }]],
  bell: [['homing', { n: 6, k: 2 }], ['flower', { n: 14, k: 5 }]], mirror: [['waves', { n: 3, k: 8 }], ['stars', { n: 9, k: 2 }]], vesper: [['snake', { n: 2, k: 16 }], ['stars', { n: 12, k: 2 }]], first: [['twin', { m: 3, k: 34 }], ['stars', { n: 12, k: 2 }]], duke: [['stars', { n: 8, k: 2 }], ['flower', { n: 12, k: 4 }]]
};
/* if a boss already uses that attack in this phase, they get one of the spare ones, and nobody gets the same attack twice */
const SPARE_MOVES = [['stars', { n: 10, k: 2 }], ['waves', { n: 5, k: 11 }], ['flower', { n: 12, k: 4 }], ['homing', { n: 5, k: 2 }]];
let movesOf = (f, i, l) => { const n = showN(), M = !OWN_PACE.has(f.kind) && MORE_MOVES[baseKind(f.kind)]; if (n < 2 || !M) return l; const out = l.slice(), add = m => { const q = [m, ...SPARE_MOVES].find(q => !out.some(o => o[0] === q[0])); if (q) out.push(q) }; if (i > 0) add(M[0]); if (n >= 4) add(M[1]); return out };
const SHOW_TEXT = ['This is the normal difficulty.', 'There are more foes here, and they’re tougher and attack more often. Bosses have a new attack, and nightmare stages can show up.', 'There are a lot more foes here, and most of them have new moves. Every boss has two new attacks, and there are some hidden places to find.', 'There are almost twice as many foes here, and they have more than twice as much health.', 'There are more than twice as many foes here, and they have more than three times as much health. They almost never stop attacking.', 'There are three times as many foes here, and they have almost five times as much health. This one is meant for the strongest builds that you can put together.'];
