/* Penlight Knights: what makes a crowned foe different. Their health and damage are in foe(), and the extra hurry and moves are in scaling.js.
   Each kind of crown also has an attack of its own, which always shows where it's going to land first:
     brisk (fast)       charges along a line, two or three times in a row
     crusty (tough)     slams the ground, and a line of cracks runs towards you
     fizzy (explosive)  sends out two rings of shots, with the gaps in different places */
const crownPause = f => Math.max(2.2, 4 - hardness() * .15) * (f.camp === 'trio' ? 1.7 : f.camp === 'king' ? 1.3 : f.star ? f.hp < f.max / 2 ? .6 : .8 : 1);
const crownStop = f => { f.cw = f.cg = 0; f.line = f.tell = null; f.cr = crownPause(f) };
function crownAim(f, t) { f.cw = f.cm = t; f.a = Math.atan2(p.y - f.y, p.x - f.x); f.face = p.x < f.x ? -1 : 1; if (f.mod === 'brisk') f.line = { L: 350 }; else f.tell = { x: f.x, y: f.y, r: f.mod === 'crusty' ? 118 : f.r + 26, self: 1 } }
function crownHit(f) {
  f.line = f.tell = null;
  if (f.mod === 'brisk') { f.cg = .4; as('edash').snd(300, .2, 'sawtooth', .06, 700); return }
  if (f.mod === 'crusty') { bump(6); ring(f.x, f.y, 118, '#d9b08a'); puff(f.x, f.y + 12, '#d9b08a', 14, 240); as('eslam').snd(90, .3, 'sawtooth', .1, 40); if (dist(f, p) < 118 + p.r * .5) bonk(f, f.a); for (const s of f.star ? [-.55, 0, .55] : [0]) for (let i = 1; i < 6; i++) { const x = f.x + Math.cos(f.a + s) * (105 + i * 78), y = f.y + Math.sin(f.a + s) * (105 + i * 78); if (x < 20 || x > mapW - 20 || y < 40 || y > mapH - 20) break; zone(x, y, 46, .3 + i * .15, f.dmg * .8, { hold: .2 }) } }
  else { const n = 11 + Math.min(5, hardness() / 2 | 0); for (let i = 0; i < n; i++) shoot(f, f.a + (i + (f.cn % 2 ? .5 : 0)) / n * TAU, 178, 9, f.dmg * .65); as('eshot').snd(330, .15, 'square', .05) }
  if (--f.cn > 0) crownAim(f, .5); else crownStop(f)
}
const thinkCrown = think; think = function (f, dt) {
  if (!f.elite || f.run || f.flee || isBoss(f)) return thinkCrown(f, dt);
  if (f.cw > 0 || f.cg > 0) {
    if (!plainTurn(f, dt)) { if (!f.dead) { crownStop(f); f.z = 0; settle(f, f.r) } return } dt *= (f.slow > 0 ? .55 : 1) * (p.slowmo > 0 ? .45 : 1);
    if (f.cg > 0) { f.cg -= dt; f.x += Math.cos(f.a) * 875 * dt; f.y += Math.sin(f.a) * 875 * dt; if (dist(f, p) < f.r + p.r) bonk(f, f.a); settle(f, f.r); if (f.cg <= 0) { if (--f.cn > 0) crownAim(f, .48); else crownStop(f) } return }
    if (f.tell) { f.tell.x = f.x; f.tell.y = f.y } settle(f, f.r); if ((f.cw -= dt) <= 0) crownHit(f); return
  }
  thinkCrown(f, dt); if (f.dead || f.st !== 'chase' || f.stun > 0 || f.ice > 0) return;
  if ((f.cr = (f.cr ?? rnd(1.4, 2.6)) - dt) <= 0 && dist(f, p) < 480) { f.cn = (f.mod === 'crusty' ? 1 : 2) + (f.star ? 1 : 0); f.z = 0; crownAim(f, .7) }
};
