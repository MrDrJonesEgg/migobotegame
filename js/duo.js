/* Penlight Knights: FUWAMOCO, two bosses in one fight.
   `boss` is one of the sisters, and its health is what both of them have left together, so everything that looks at the boss keeps working.
   The other one is `boss.duo`, a foe of her own with her own health. When one of them runs out, she sits down, and the one who is left becomes `boss` and learns her sister's moves. */
const DUO = { fuwamoco: 'mococo', xfuwamoco: 'xmococo' }, SOLO_PACE = .55, sisterOf = f => f?.duo && !f.duo.dead ? f.duo : null, sisterName = w => w === 'mococo' ? 'Mococo' : 'Fuwawa';
/* the nightmare version of the second sister, like the ones in nightmares.js */
FOES.xmococo = { ...FOES.mococo, n: 'Nightmare Mococo', of: 'fuwamoco', secret: 1, night: 1, hard: FOES.xfuwamoco.hard, bite: FOES.xfuwamoco.bite }; SPRITE.xmococo = SPRITE.xfuwamoco; FOES.mococo.of = 'fuwamoco';

/* what Fuwawa has left is everything minus what Mococo has left */
const ownHp = f => { const e = sisterOf(f); return e ? f.hp - e.hp : f.hp };
function duoStart(f) {
  f.who = 'fuwawa'; const e = f.duo = foe(DUO[f.kind], clamp(f.x - 60, 90, mapW - 90), clamp(f.y + (f.y > mapH / 2 ? -190 : 190), 120, mapH - 90), f.camp); e.who = 'mococo'; e.lead = f; e.hp = e.max = Math.round(f.max / 2); f.seen = e.hp; e.st = 'rest'; e.t = 1.9; foes.push(e); puff(e.x, e.y, '#ff9cc4', 24, 240)
}
/* takes what one of them lost off the shared health, and sits her down when she has nothing left */
function duoSync(f) {
  const e = sisterOf(f); if (!e) return; if (e.hp < f.seen) f.hp -= f.seen - e.hp; if (f.floor && f.hp <= f.floor) { const back = f.floor - f.hp; f.hp = f.floor; e.hp += back; f.safe = 1 } f.seen = e.hp;
  if (e.hp <= 0) sitDown(f, e, false); else if (f.hp - e.hp <= 0) sitDown(f, e, true)
}
function sitDown(f, e, lead) {
  const who = lead ? f.who : e.who, x = lead ? f.x : e.x, y = lead ? f.y : e.y; if (lead) { f.hp = e.hp; f.x = e.x; f.y = e.y; f.who = e.who; f.kx = e.kx; f.ky = e.ky } else { f.hp = Math.max(1, f.hp) }
  f.down = { who, x: clamp(x, 80, mapW - 80), y: clamp(y, 110, mapH - 70), t: 0 }; e.dead = true; f.duo = null; f.solo = 1; f.ghost = 0; dropSign(); f.sigT = Math.max(f.sigT || 0, 4); shots = shots.filter(s => s.mine); beams = []; f.st = 'rest'; f.t = 1.6; f.dashT = f.hopT = 0; f.z = 0; f.tell = f.line = null; f.mad = true; f.move = null;
  ring(x, y, 130, '#ffdc7e'); puff(x, y, who === 'mococo' ? '#ff9cc4' : '#8fc8ff', 34, 300); bump(14); cheerFor(1.2); as('bossdown').tune(523, 440, 349); say(`${sisterName(who)} has to sit down! ${sisterName(f.who)} is going to fight for both of them now.`, 3.2)
}
const duoTurn = function (f, d, a, go, dt, to) {
  if (f.lead) { /* the second sister follows the shared health, so both of them get angrier together */ const L = f.lead; if (L.dead) { f.dead = true; return } f.phase = L.phase || 0; f.mad = L.mad; f.safe = L.safe; if (L.guard > 0 && f.st === 'act') { /* the haze protects both */ } const h = f.hp, m = f.max; f.hp = Math.max(1, L.hp); f.max = L.max; perform(f, d, a, go, dt, to); f.max = m; f.hp = h; return }
  if (!f.duo && !f.solo) duoStart(f); duoSync(f); if (f.solo && f.st === 'rest' && !(f.lull > 0)) f.t -= dt * SOLO_PACE; perform(f, d, a, go, dt, to)
};
for (const k of ['fuwamoco', 'mococo', 'xfuwamoco', 'xmococo']) BOSS[k] = duoTurn;
/* the one who is left knows her sister's attacks as well */
const movesDuo = movesOf; movesOf = (f, i, l) => { const L = movesDuo(f, i, l); if (!f.solo) return L; const o = SCORES[DUO[f.kind]].phases, more = o[Math.min(i, o.length - 1)][1]; return f.who === 'mococo' ? [...more, ...L.filter(q => !more.some(m => m[0] === q[0]))] : [...L, ...more.filter(q => !L.some(m => m[0] === q[0]))] };
const hurtDuo = hurt; hurt = function (f, m, o) { if (f.lead && f.lead.safe) f.safe = 1; const d = hurtDuo(f, m, o); const L = f.lead || (f.duo ? f : null); if (d > 0 && L && !L.dead && !f.dead) duoSync(L); return d };
/* neither of them is beaten for real until both of them are */
const killDuo = kill; kill = function (f, src) { if (f.lead) { if (!f.dead && !f.lead.dead) { f.hp = 0; duoSync(f.lead) } return } const e = f.who && !f.dead && sisterOf(f); if (e) { f.hp = Math.min(f.hp, 0) + e.hp; if (e.hp > 0) { f.hp = e.hp; sitDown(f, e, true); return } } return killDuo(f, src) };
/* staggering one of them only counts for her, but she can't be hit through her sister's haze */

/* ---------- how it looks ---------- */
const miniBar = (f, u, who) => { const y = f.y - f.r - 88 - (f.z || 0), c = who === 'mococo' ? '#ff7fb0' : '#6fb4ff'; box('#12182f', f.x - 43, y, 86, 13, 6); if (u > 0) box(c, f.x - 40, y + 3, 80 * clamp(u, 0, 1), 7, 3); label(sisterName(who), f.x, y - 5, '#fff6e4') };
const roomFloorDuo = roomFloor; roomFloor = function () {
  roomFloorDuo(); const q = boss?.down; if (!q || boss.dead) return; q.t += 1 / 60; const m = q.who === 'mococo'; shadow(q.x, q.y + 30, 40); pic(m ? 'mocodown' : 'fuwadown', 84, q.y + 36 + Math.abs(Math.sin(T * 3)) * -4, { x: q.x }); for (let i = 0; i < 3; i++) { const a = T * 3 + i * 2.1; g.fillStyle = '#ffdc7e'; star5(g, q.x + Math.cos(a) * 34, q.y - 52 + Math.sin(a) * 9, 8) }
};
const drawBeamsDuo = drawBeams; drawBeams = function () { drawBeamsDuo(); const f = boss; if (!f || f.dead || !f.who) return; const e = sisterOf(f); if (e) { const half = f.max / 2; miniBar(f, ownHp(f) / half, f.who); miniBar(e, e.hp / half, e.who); if (f.guard > 0) protectArt(e, f.guard / GUARD, 'Protected too') } };
