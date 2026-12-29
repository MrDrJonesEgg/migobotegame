/* Penlight Knights: every drawing, made from canvas shapes. `g` is the canvas being drawn on. */
let g, SNAIL = ['#f5b773', '#d98a4c'], patchArt;
const ell=(x,y,a,b,c,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const line=(c,w,...q)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=2)g.lineTo(q[i],q[i+1]);g.stroke()};
const poly=(c,d)=>{g.fillStyle=c;g.fill(new Path2D(d))},stroke=(c,w,d)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke(new Path2D(d))};
function spoon(c){line('#8a5a3c',5,0,0,14,0);line(c,4,14,0,38,0);ell(47,0,11,7.5,c);ell(48,-1,7,4.2,'#ffffff88')}
function cube(f){const w=f.st==='wind'?1.18:1,h=f.st==='wind'?.75:1+Math.sin(f.ph*7)*.05;g.scale(w,h);poly('#c9b8a6','M-17 -8 L0 -1 L0 19 L-17 11Z');poly('#fff6e4','M0 -1 L18 -8 L18 11 L0 19Z');poly('#fffdf6','M-17 -8 L1 -16 L18 -8 L0 -1Z');
 line('#40281f',2.4,3,1,8,3);line('#40281f',2.4,16,-3,12,1.5);ell(6,6,2,2.6,'#40281f');ell(13,4,2,2.6,'#40281f');stroke('#40281f',2,'M7 12 q2 -4 5 -2')}
function lemon(f){const o=f.st==='wind';g.translate(0,Math.sin(f.ph*6)*2);poly('#d99b24','M-17 4 Q-17 -14 2 -14 Q12 -14 16 -5 L21 0 L16 7 Q10 18 -2 18 Q-17 18 -17 4Z');poly('#ffe066','M-17 2 Q-17 -15 1 -15 Q11 -15 15 -6 L20 -1 L15 5 Q9 15 -2 15 Q-17 15 -17 2Z');poly('#7fb95e','M-4 -14 Q-14 -25 -20 -16 Q-13 -10 -4 -14Z');line('#5b3a16',2.4,0,-7,6,-4);line('#5b3a16',2.4,14,-7,10,-4);ell(4,0,2.2,2.8,'#40281f');ell(11,0,2.2,2.8,'#40281f');ell(8,7,o?4:2,o?4.5:1.6,'#7a3a1c')}
function teabag(f){g.translate(0,Math.sin(f.ph*4)*4-6);if(f.st==='wind')g.rotate(Math.sin(f.ph*50)*.1);stroke('#fff6e4',2,'M0 -20 Q14 -36 -8 -36');poly('#ff8263','M-20 -42 L-7 -42 L-7 -29 L-20 -29Z');poly('#e8c79b','M-9 -20 L9 -20 L18 -8 L17 15 L11 11 L5 17 L0 11 L-6 17 L-11 11 L-17 15 L-18 -8Z');poly('#9b6238','M-12 0 L13 0 L12 9 L5 12 L0 8 L-6 12 L-12 9Z');ell(1,-7,3,4,'#40281f');ell(11,-7,3,4,'#40281f');line('#40281f',2,-3,-14,4,-12);line('#40281f',2,15,-14,9,-12)}
function kettle(f){const m=f.mad,c=m?'#f0674c':'#7d88b8',dk=m?'#b83f35':'#59628f';const w=f.st==='charge'?Math.sin(f.ph*60)*3:0;g.translate(w,Math.sin(f.ph*3)*2);
 stroke('#3a2a35',11,'M-42 -40 Q0 -104 42 -40');stroke('#e5a95d',6,'M-22 -70 Q0 -82 22 -70');poly(dk,'M46 8 Q66 0 72 -34 L90 -40 L88 -28 Q84 26 48 34Z');
 ell(-34,50,11,7,'#3a2a35');ell(34,50,11,7,'#3a2a35');poly(c,'M-60 12 Q-60 -44 0 -44 Q60 -44 60 12 Q58 50 0 50 Q-58 50 -60 12Z');poly(dk,'M-60 14 Q-58 50 0 50 Q58 50 60 14 Q40 36 0 36 Q-40 36 -60 14Z');g.globalAlpha=.35;ell(-34,-16,9,15,'#fff',.5);g.globalAlpha=1;
 ell(0,-43,32,8,dk);ell(0,-47,29,7,c);ell(0,-57,8,7,'#ffdc7e');line('#2c1c2a',6,-4,-22,14,-13);line('#2c1c2a',6,46,-22,31,-13);ell(8,-3,7,9,'#fff6e4');ell(37,-3,7,9,'#fff6e4');ell(10,-1,3.6,5,'#2c1c2a');ell(35,-1,3.6,5,'#2c1c2a');stroke('#2c1c2a',5,'M8 22 q7 -9 14 -2 q8 7 15 -2');
 for(let i=0;i<3;i++){const u=(f.ph*.9+i/3)%1;g.globalAlpha=(1-u)*.7;ell(88+u*24,-44-u*44,6+u*14,5+u*12,'#fff')}g.globalAlpha=1}
function shadow(x,y,r){g.globalAlpha=.28;ell(x,y,r,r*.4,'#06141c');g.globalAlpha=1}

/* ---- cup patterns, drawn on the shell between y -18 and 8 ---- */
const PATTERN = {
  mint: () => stroke('#fff3d6', 2.6, 'M-9 -5 q3 -3 4 0 q0 5 -6 4 q-5 -3 -2 -8 q5 -5 11 0'),
  brush: () => { stroke('#4f7fc4', 2.2, 'M-22 -10 Q-8 -16 8 -11 M-20 -5 q6 -5 12 0 q6 5 13 0'); stroke('#4f7fc4', 2, 'M-12 4 q2 -8 7 -9 M-9 0 l-5 -1 M-7 -2 l5 1'); ell(2, 2, 2.4, 2.4, '#4f7fc4') },
  berry: () => { for (const [x, y] of [[-18, -10], [-8, -12], [3, -10], [-13, -3], [-2, -3], [-8, 4]]) ell(x, y, 1.5, 2.3, '#ffe9a8') },
  night: () => { for (const [x, y, r] of [[-19, -11, 1.3], [-9, -13, 1], [-14, -2, 1], [4, -12, 1.4], [5, -3, 1], [-7, 5, 1.2]]) ell(x, y, r, r, '#fff6e4'); ell(-4, -5, 5, 5, '#ffdc7e'); ell(-1.6, -6.4, 4.3, 4.3, '#34437f') },
  copper: () => { stroke('#8f4a28', 1.8, 'M-24 -10 Q-7 -6 11 -10'); for (let i = 0; i < 5; i++) ell(-19 + i * 6, -13 + (i === 0 || i === 4 ? 0 : .8), 1.4, 1.4, '#ffd0a3'); g.globalAlpha *= .5; ell(-16, -1, 3, 6, '#ffd0a3', .3); g.globalAlpha *= 2 },
  comb: () => { for (const [x, y] of [[-16, -9], [-6, -9], [4, -9], [-11, -1], [-1, -1], [-6, 6]]) stroke('#b87a1c', 1.6, `M${x - 4} ${y - 2} l4 -2.4 l4 2.4 v4 l-4 2.4 l-4 -2.4 Z`) },
  seam: () => stroke('#e3ac3a', 2, 'M-24 -9 L-15 -11 L-9 -4 L-13 6 M-9 -4 L1 -7 L4 -16 M1 -7 L6 -1'),
  damask: () => { for (const [x, y] of [[-16, -8], [-6, -11], [4, -8], [-11, 0], [-1, 0]]) { ell(x, y, 1.6, 3.2, '#ffdc7e'); ell(x - 2.6, y + 1, 1.2, 2, '#ffdc7e', -.6); ell(x + 2.6, y + 1, 1.2, 2, '#ffdc7e', .6) } },
  glass: () => { poly('#a65a34cc', 'M-23 -10 Q-20 8 -7 8 Q6 8 9 -10 Q-7 -6 -23 -10Z'); stroke('#ffffffcc', 2.4, 'M-20 -14 Q-19 -4 -15 1') }
};
function penlightPic(t, c, still, down) {
  const cup = CUPS.find(x => x.id === c) || CUPS[0];
  stroke(cup.b, 4.5, 'M-23 -14 Q-36 -13 -31 -3 Q-28 3 -19 1');
  if (down) { g.fillStyle = cup.rim; g.beginPath(); g.roundRect(-16, 7, 18, 6, 2.5); g.fill() } else ell(-7, 10, 20, 4, cup.rim); poly(cup.a, 'M-26 -21 Q-25 9 -7 10 Q11 9 12 -21 Z'); poly(cup.b, 'M2 -21 L12 -21 Q11 9 -7 10 Q4 4 2 -21Z');
  PATTERN[cup.id]();
  ell(-7, -21, 19, 5.5, cup.rim); if (down === 'open') { ell(-7, -21, 15.5, 3.8, '#3a2a33') } else if (down) { ell(-7, -20, 19, 4.4, cup.rim); ell(-7, -18.4, 18.6, 3.2, cup.b) } else ell(-7, -21, 15.5, 3.6, '#a65a34');
  if (!still) { const a = g.globalAlpha; for (let i = 0; i < 2; i++) { const u = (t * .6 + i * .5) % 1; g.globalAlpha = a * (1 - u) * .6; stroke('#fff', 2.5, `M${-12 + i * 9} ${-26 - u * 14} q4 -4 0 -8 q-4 -4 0 -8`) } g.globalAlpha = a }
}
function snail(t, walk, blink, cup) {
  const s = walk ? Math.sin(t * 11) * 1.6 : Math.sin(t * 2.5) * .6;
  poly(SNAIL[1], 'M-25 14 Q-30 19 -20 19 L20 19 Q28 19 27 12 L24 2 L4 6 Z');
  poly(SNAIL[0], `M-27 15 Q-14 ${10 - s} 0 ${11 + s} Q8 8 12 -4 Q14 -13 22 -12 Q31 -10 29 2 Q27 17 16 17 L-20 17 Z`);
  penlightPic(t, cup);
  line(SNAIL[0], 4, 17, -9, 15 + s, -23); line(SNAIL[0], 4, 24, -9, 27 + s, -22);
  if (blink) { line('#40281f', 2.2, 12 + s, -25, 18 + s, -25); line('#40281f', 2.2, 24 + s, -24, 30 + s, -24) }
  else { ell(15 + s, -25, 4.6, 5.2, '#40281f'); ell(27 + s, -24, 4.6, 5.2, '#40281f'); ell(16.6 + s, -27, 1.6, 1.8, '#fff'); ell(28.6 + s, -26, 1.6, 1.8, '#fff') }
  ell(16, 1, 3.2, 2.2, '#ff8263'); ell(28, 1, 2.2, 2, '#ff8263'); stroke('#40281f', 1.8, 'M20 0 q2.5 3.5 5 0');
}

/* ---- new foes. All face right; the caller flips them. ---- */
const K = '#40281f';
const frown = (x, y, w = 6) => { line(K, 2.2, x - w, y - 6, x - 1, y - 3); line(K, 2.2, x + w + 3, y - 6, x + 4, y - 3); ell(x - 3, y, 2, 2.6, K); ell(x + 6, y, 2, 2.6, K) };
function ant(f) { const s = Math.sin(f.ph * 18) * 3; for (const i of [-1, 0, 1]) { line('#4a2430', 2, i * 6, 4, i * 8 + s * (i || 1), 13); line('#6b3444', 2, i * 6, 4, i * 8 - s * (i || 1), 12) } ell(-10, 1, 9, 7, '#8a4356'); ell(0, 2, 5, 5, '#6b3444'); ell(9, -1, 7, 6.5, '#8a4356'); stroke('#6b3444', 1.8, 'M11 -6 q2 -8 7 -8 M7 -7 q0 -7 3 -9'); ell(11, -2, 1.8, 2.2, '#fff6e4'); line(K, 1.6, 8, -5, 13, -4) }
function pepper(f) { const w = f.st === 'wind' ? Math.sin(f.ph * 45) * 2 : 0; g.translate(w, 0); poly('#7a4a2e', 'M-14 18 Q-17 4 -9 -4 L9 -4 Q17 4 14 18Z'); poly('#96613d', 'M-14 18 Q-17 4 -9 -4 L2 -4 Q4 8 0 18Z'); ell(0, -5, 12, 4, '#d9b36a'); ell(0, -13, 12, 9, '#8a5433'); ell(0, -23, 4, 4, '#d9b36a'); frown(3, 5, 5); stroke(K, 2, 'M2 13 q3 -3 7 0') }
function berry(f) { const hot = f.st === 'wind', k = hot ? 1 + (.7 - Math.max(0, f.t)) * .6 : 1; g.scale(k, k); const c = hot && Math.sin(f.ph * 40) > 0 ? '#ffd0c4' : '#c43d6d'; for (const [x, y] of [[-8, 4], [0, 8], [8, 4], [-9, -4], [9, -4], [0, -7], [0, 1]]) { ell(x, y, 7.5, 7.5, c); ell(x - 2, y - 2, 2.4, 2.4, '#ffffff55') } stroke('#6fa35a', 3, 'M0 -13 q2 -8 8 -9'); ell(9, -23, 3, 3, hot ? '#ffdc7e' : '#ff8263'); frown(2, 2, 5) }
function puff(f) { g.translate(0, Math.sin(f.ph * 5) * 2); ell(0, 9, 19, 9, '#d9a15e'); ell(0, 2, 17, 6, '#fff6e4'); for (const x of [-11, -4, 4, 11]) ell(x, 1, 6, 5, '#fff6e4'); ell(0, -7, 17, 11, '#e8b876'); ell(-5, -11, 7, 3.5, '#f7d6a2'); ell(1, -5, 2, 2.6, K); ell(10, -5, 2, 2.6, K); ell(-3, -1, 2.6, 1.6, '#ff9d84'); ell(6, 0, 2, 1.8, K) }
function tin(f) { const o = f.st === 'rest' || f.stun > 0; g.fillStyle = '#3f6fa3'; g.beginPath(); g.roundRect(-19, -15, 38, 34, 7); g.fill(); g.fillStyle = '#ffdc7e'; g.fillRect(-19, 6, 38, 4); ell(-19 + 8, -4, 3, 3, '#ffdc7e'); frown(5, -3, 5); if (o) { g.save(); g.translate(-8, -20); g.rotate(-.5); g.fillStyle = '#6f9fce'; g.beginPath(); g.roundRect(-20, -5, 40, 9, 4); g.fill(); g.restore() } }
function tinLid(f) { g.save(); g.translate(f.x, f.y - f.z); g.rotate(f.look); g.fillStyle = '#6f9fce'; g.beginPath(); g.roundRect(f.r - 1, -21, 10, 42, 5); g.fill(); g.fillStyle = '#cfe3f5'; g.fillRect(f.r + 5, -12, 2.5, 24); g.restore() }
function whisk(f) { if (f.st === 'go') g.scale(Math.cos(f.ph * 26), 1); if (f.st === 'rest') g.rotate(Math.sin(f.ph * 6) * .25); line('#8a5a3c', 7, 0, -28, 0, -12); for (const w of [18, 10, 2]) stroke('#dfe9ee', 2.6, `M0 -12 C${-w - 6} 0 ${-w} 20 0 20 C${w} 20 ${w + 6} 0 0 -12`); ell(0, 3, 10, 9, '#fff6e4'); if (f.st === 'rest') { stroke(K, 1.8, 'M-4 0 l4 4 m0 -4 l-4 4 M4 0 l4 4 m0 -4 l-4 4') } else frown(1, 3, 4) }
function tap(f) { g.fillStyle = '#59628f'; g.beginPath(); g.roundRect(-9, -8, 18, 34, 5); g.fill(); ell(0, 26, 18, 6, '#414a72'); stroke('#7d88b8', 12, 'M0 -10 Q4 -26 22 -22 L24 -10'); line('#c94f4f', 6, -12, -30, 12, -30); line('#7d88b8', 5, 0, -30, 0, -18); const u = f.ph % 1; ell(24, -4 + u * 26, 4, 5, '#c5e36b'); ell(24, 26, 12, 4, '#c5e36b99') }
function duke(f) { const s = f.st === 'wind' ? .85 : 1; g.scale(2 - s, s); if (f.st === 'roll') g.rotate(f.ph * 9); poly('#b9793f', 'M-54 10 Q-58 48 0 50 Q58 48 54 10Z'); poly('#e0aa66', 'M-55 14 Q-62 -42 0 -46 Q62 -42 55 14 Q34 26 20 14 Q4 26 -12 15 Q-30 27 -55 14Z'); ell(-22, -28, 18, 7, '#f3cd93', -.3); for (const [x, y] of [[-34, -8], [-8, -32], [30, -28], [42, 0], [-20, 34], [24, 36]]) ell(x, y, 5, 4, '#5c2b3c'); if (f.st !== 'roll') { poly('#ffdc7e', 'M-24 -44 L-30 -70 L-12 -56 L0 -76 L12 -56 L30 -70 L24 -44 Q0 -38 -24 -44Z'); ell(0, -58, 4, 5, '#ff8263') } line(K, 5, 0, -18, 16, -11); line(K, 5, 46, -18, 33, -11); ell(11, -2, 6, 8, '#fff6e4'); ell(37, -2, 6, 8, '#fff6e4'); ell(13, 0, 3, 4.5, K); ell(36, 0, 3, 4.5, K); stroke(K, 4, f.mad ? 'M12 22 q12 -14 24 0' : 'M14 20 q10 -6 20 0') }
function jar(f) { g.translate(0, Math.sin(f.ph * 3) * 2); ell(-24, 50, 11, 6, '#3a1c3c'); ell(24, 50, 11, 6, '#3a1c3c'); g.fillStyle = '#ffdbe655'; g.beginPath(); g.roundRect(-46, -36, 92, 88, 22); g.fill(); g.fillStyle = f.mad ? '#e0354f' : '#b32a5a'; g.beginPath(); g.roundRect(-40, -18, 80, 64, 16); g.fill(); for (const [x, y] of [[-26, -6], [-20, 26], [22, 34], [-6, 10]]) ell(x, y, 6, 6, '#7c163c'); g.fillStyle = '#ffffff66'; g.beginPath(); g.roundRect(-38, -26, 8, 56, 4); g.fill(); poly('#fff6e4', 'M-54 -34 L-46 -58 Q0 -70 46 -58 L54 -34 Q40 -42 27 -33 Q14 -42 0 -33 Q-14 -42 -27 -33 Q-40 -42 -54 -34Z'); for (const x of [-34, -12, 12, 34]) ell(x, -48, 5, 5, '#ff8263'); line('#e3ac3a', 5, -45, -36, 45, -36); line(K, 5, 0, -10, 14, -4); line(K, 5, 42, -10, 30, -4); ell(9, 4, 6, 8, '#fff6e4'); ell(33, 4, 6, 8, '#fff6e4'); ell(11, 6, 3, 4.5, K); ell(32, 6, 3, 4.5, K); ell(21, 24, f.st === 'spiral' ? 8 : 5, f.st === 'spiral' ? 9 : 3, K) }
const SPRITE = { cube, lemon, bag: teabag, ant, pepper, berry, puff, tin, whisk, tap, duke, jar, scald: kettle };

/* ---- garden things ---- */
function crown(x, y, c) { g.save(); g.translate(x, y - 6); poly(c, 'M-12 5 L-14 -8 L-6 -2 L0 -11 L6 -2 L14 -8 L12 5Z'); g.restore() }
function crock(o) { shadow(o.x, o.y + 13, 17); g.save(); g.translate(o.x, o.y); poly('#b0654a', 'M-13 -8 Q-19 6 -10 15 L10 15 Q19 6 13 -8Z'); poly('#cf8462', 'M-13 -8 Q-19 6 -10 15 L-2 15 Q-7 4 -4 -8Z'); ell(0, -9, 14, 4.5, '#e8a37c'); ell(0, -9, 10, 2.6, '#4a2430'); stroke('#fff3d6', 2, 'M-14 2 q4 -4 7 0 t7 0 t7 0 t6 0'); if (o.card) { g.globalAlpha = .5 + Math.sin(T * 5) * .5; ell(9, -17, 2.6, 2.6, '#fff'); ell(-7, -22, 1.8, 1.8, '#ffdc7e'); g.globalAlpha = 1 } g.restore() }
function moth(t) { const w = Math.sin(t * 5) * .25; for (const s of [-1, 1]) { g.save(); g.scale(s, 1); g.rotate(-w); ell(17, -12, 17, 13, '#e9d3a8', -.4); ell(15, 6, 11, 10, '#cfae7a', .5); ell(19, -13, 5, 5, '#8a5a3c'); ell(19, -13, 2, 2, '#ffdc7e'); g.restore() } ell(0, 0, 8, 17, '#fff1d0'); ell(0, -16, 9, 8, '#fff1d0'); stroke('#8a5a3c', 2, 'M-3 -22 q-6 -9 -12 -8 M3 -22 q6 -9 12 -8'); ell(-3.5, -16, 2.2, 2.8, K); ell(3.5, -16, 2.2, 2.8, K); stroke(K, 1.5, 'M-2 -11 q2 2 4 0') }
function stall() { g.fillStyle = '#8a4b3a'; g.fillRect(-46, 8, 92, 24); g.fillStyle = '#c9724f'; g.fillRect(-50, 2, 100, 9); ell(-28, -2, 8, 6, '#8fd6ee'); ell(26, -3, 6, 7, '#ffdc7e'); ell(36, -1, 5, 5, '#ffa2c0') }
function fountain(t) { ell(0, 14, 44, 18, '#8c97a8'); ell(0, 10, 38, 14, '#5fb4cf'); g.fillStyle = '#a9b4c4'; g.fillRect(-6, -18, 12, 28); ell(0, -18, 18, 7, '#8c97a8'); ell(0, -20, 14, 4.5, '#8fd6ee'); for (let i = 0; i < 5; i++) { const u = (t * .8 + i / 5) % 1, x = (i - 2) * 9 * u; ell(x, -26 - Math.sin(u * 3.1) * 14 + u * 34, 2.4, 3.2, '#dff6fb') } }
function statue() { ell(0, 22, 34, 11, '#5c6674'); g.fillStyle = '#7c8796'; g.fillRect(-26, 6, 52, 16); g.save(); g.translate(0, -8); g.scale(.9, .9); poly('#98a3b1', 'M-27 15 Q-14 10 0 11 Q8 8 12 -4 Q14 -13 22 -12 Q31 -10 29 2 Q27 17 16 17 L-20 17 Z'); ell(-7, -6, 18, 17, '#98a3b1'); stroke('#6c7786', 3, 'M-7 -5 q5 -5 7 1 q-1 9 -11 6 q-8 -7 0 -15 q12 -5 18 6'); line('#98a3b1', 4, 17, -9, 15, -23); line('#98a3b1', 4, 24, -9, 27, -22); ell(15, -25, 4, 4, '#98a3b1'); ell(27, -24, 4, 4, '#98a3b1'); g.restore(); ell(-16, 4, 9, 4, '#5f9a62'); ell(-4, -24, 8, 4, '#5f9a62') }
function bush(o) {
  shadow(o.x, o.y + o.r * .45, o.r * 1.15); g.save(); g.translate(o.x, o.y);
  if (o.k === 'lamp') { line('#2b1c26', 7, 0, 14, 0, -54); ell(0, 14, 12, 5, '#2b1c26'); const q = g.createRadialGradient(0, -66, 4, 0, -66, 85); q.addColorStop(0, '#ffe9a8aa'); q.addColorStop(1, '#ffe9a800'); g.fillStyle = q; g.fillRect(-85, -151, 170, 170); poly('#ffdc7e', 'M-13 -80 L13 -80 L10 -54 L-10 -54Z'); poly('#2b1c26', 'M-17 -80 Q0 -98 17 -80Z') }
  else { const r = o.r; ell(0, 2, r * 1.05, r * .75, A.bush); ell(-r * .45, -r * .3, r * .62, r * .58, A.bush); ell(r * .4, -r * .35, r * .66, r * .6, A.bush); ell(-r * .4, -r * .45, r * .46, r * .38, A.top); ell(r * .35, -r * .5, r * .5, r * .4, A.top); ell(0, -r * .75, r * .45, r * .36, A.top); for (let i = 0; i < 4; i++) ell(Math.sin(o.s + i * 2) * r * .6, -r * .35 + Math.cos(o.s + i * 3) * r * .35, 4, 4, A.bloom[i % 3]) }
  g.restore();
}
patchArt = function (o) {
  const { x, y, r } = o;
  if (o.k === 'honey' || o.k === 'jam') { const c = o.k === 'honey' ? ['#e39f2c', '#ffc94d'] : ['#8e1f48', '#c43d6d']; g.globalAlpha = .85; ell(x, y, r, r * .72, c[0]); ell(x + r * .5, y + r * .4, r * .5, r * .34, c[0]); ell(x - 3, y - 4, r * .84, r * .56, c[1]); g.globalAlpha = .6; ell(x - r * .3, y - r * .25, r * .24, r * .1, '#fff', -.3); g.globalAlpha = 1 }
  else if (o.k === 'ice') { g.globalAlpha = .6; ell(x, y, r * 1.2, r * .85, '#c9eef8'); g.globalAlpha = .9; stroke('#fff', 3, `M${x - r * .6} ${y - 6} l${r * .4} -14 M${x - r * .1} ${y + 12} l${r * .5} -18`); g.globalAlpha = 1 }
  else if (o.k === 'vent') { ell(x, y, r * .62, r * .42, '#1b1633'); ell(x, y, r * .5, r * .32, o.hot ? '#fff' : o.warn ? '#ff8263' : '#342b5c'); if (o.warn) { g.globalAlpha = .4; ell(x, y, r, r * .85, '#ff8263'); g.globalAlpha = 1 } if (o.hot) { g.globalAlpha = .8; ell(x, y - 14, r, r * .9, '#eaf8ff'); g.globalAlpha = 1 } }
}
function toadstool(o) { shadow(o.x, o.y + 12, 26); g.save(); g.translate(o.x, o.y); const s = 1 + (o.b || 0) * .8; g.scale(s, 2 - s); g.fillStyle = '#fff1d8'; g.beginPath(); g.roundRect(-9, -4, 18, 20, 7); g.fill(); poly('#f0566a', 'M-29 0 Q-26 -28 0 -28 Q26 -28 29 0 Q0 9 -29 0Z'); ell(-12, -12, 5, 4, '#fff6e4'); ell(7, -18, 5.5, 4, '#fff6e4'); ell(17, -6, 4, 3, '#fff6e4'); g.restore() }
function pearl(x, y, big) { const r = big ? 7 : 5; ell(x, y, r, r, '#ffc4d6'); ell(x, y, r - 1.4, r - 1.4, '#fff1f5'); ell(x - r * .3, y - r * .3, r * .3, r * .3, '#fff') }
function bee(x, y, t, f) { g.save(); g.translate(x, y + Math.sin(t * 9) * 2); g.scale(f, 1); ell(-3, -7, 5, 7 + Math.sin(t * 60) * 2, '#ffffffbb', -.5); ell(0, 0, 9, 7, '#ffc94d'); line('#40281f', 3, -3, -5, -3, 5); line('#40281f', 3, 2, -5, 2, 5); ell(6, -1, 1.5, 1.8, K); g.restore() }
function leaf(x, y, a) { g.save(); g.translate(x, y); g.rotate(a); poly('#b9e6a9', 'M-12 0 Q0 -10 13 0 Q0 10 -12 0Z'); line('#5f9a62', 1.8, -10, 0, 10, 0); g.restore() }

/* reward icons for gates, about 30px across */
const ICON = {
  perk: () => { ell(0, 0, 13, 13, '#ffdc7e'); poly('#c08a35', 'M0 -9 L3 -3 L9 -2 L4 3 L5 9 L0 6 L-5 9 L-4 3 L-9 -2 L-3 -3Z') },
  curio: () => { ell(0, 14, 17, 5.5, '#6b4fa3'); ell(0, 12, 17, 5.5, '#cdbcf5'); g.save(); g.translate(0, 1); g.scale(.55, .55); duckArt(); g.restore(); g.beginPath(); g.moveTo(-14, 12); g.lineTo(-14, -3); g.bezierCurveTo(-14, -22, 14, -22, 14, -3); g.lineTo(14, 12); g.fillStyle = '#e4d8ff30'; g.fill(); g.strokeStyle = '#efe6ff'; g.lineWidth = 2; g.stroke(); ell(0, -18.5, 2.6, 2.6, '#ffdc7e') },
  gear: () => { g.fillStyle = '#a3683f'; g.beginPath(); g.roundRect(-16, 5, 32, 12, 2); g.fill(); g.fillStyle = '#c98a56'; g.fillRect(-16, 5, 4, 12); g.fillRect(12, 5, 4, 12); g.fillStyle = '#8fd6ee'; g.beginPath(); g.roundRect(-18, 1, 36, 6, 2); g.fill(); g.save(); g.translate(0, -7); g.scale(.45, .45); g.rotate(-.35); g.translate(-26, 0); spoon('#dfeef5'); g.restore() },
  pearls: () => { pearl(-6, 3, 1); pearl(6, 3, 1); pearl(0, -6, 1) },
  tea: () => { g.save(); g.scale(.55, .55); g.translate(8, 6); penlightPic(0, 'mint', 1); g.restore() },
  boss: () => { ell(0, 0, 13, 13, '#ff8263'); line('#3a1c20', 3, -8, -5, -2, -1); line('#3a1c20', 3, 8, -5, 2, -1); ell(-4, 3, 2, 2.6, '#3a1c20'); ell(4, 3, 2, 2.6, '#3a1c20') }
};

/* tea card pictures, about 50px across */
const CARD_ART = [
  () => { line('#3b8570', 4, 0, 4, 4, 24); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + .8; ell(Math.cos(a) * 9, Math.sin(a) * 9 - 2, 9, 9, '#5fb381') } },
  () => { ell(0, 0, 19, 17, '#e2483f'); ell(16, 0, 7, 9, K); line(K, 2, -18, 0, 12, 0); for (const [x, y] of [[-8, -8], [3, -9], [-8, 8], [3, 9]]) ell(x, y, 3, 3, K) },
  () => { stroke('#8a5a3c', 4, 'M-16 -2 Q0 -32 16 -2'); poly('#c9945a', 'M-21 -3 L21 -3 L16 19 L-16 19Z'); poly('#ff8263', 'M-23 -6 L10 -6 L4 7 L-6 2 L-14 8Z'); for (const y of [6, 13]) line('#8a5a3c', 1.6, -17, y, 17, y) },
  () => { ell(0, 0, 21, 21, '#ffd23f'); ell(0, 0, 17, 17, '#fff6c9'); for (let i = 0; i < 8; i++) { g.save(); g.rotate(i * TAU / 8); ell(9, 0, 6, 4, '#ffe066'); g.restore() } },
  () => { g.save(); g.scale(2, 2); bee(0, 2, .2, 1); g.restore() },
  () => { ell(0, 8, 25, 9, '#e8c26e'); poly('#f3d88c', 'M-14 8 Q-13 -15 0 -15 Q13 -15 14 8 Q0 13 -14 8Z'); stroke('#ff8263', 5, 'M-14 5 Q0 10 14 5') },
  () => { g.save(); g.scale(.9, .9); poly('#fff1d8', 'M-9 0 L9 0 L10 22 L-10 22Z'); poly('#f0566a', 'M-28 2 Q-26 -25 0 -25 Q26 -25 28 2 Q0 11 -28 2Z'); ell(-11, -9, 5, 4, '#fff'); ell(8, -15, 5, 4, '#fff'); g.restore() },
  () => { g.save(); g.scale(.75, .75); g.translate(0, 6); moth(0); g.restore() },
  () => { g.fillStyle = '#c43d6d'; g.beginPath(); g.roundRect(-16, -12, 32, 34, 8); g.fill(); g.fillStyle = '#fff6e4'; g.fillRect(-12, 0, 24, 12); poly('#ffdc7e', 'M-19 -11 L-15 -22 L15 -22 L19 -11Z') },
  () => { ell(0, 0, 21, 21, '#d9a15e'); for (let i = 0; i < 6; i++) { g.save(); g.rotate(i * TAU / 6); line('#fff', 3, 0, 0, 15, 0); line('#fff', 2, 9, 0, 13, -4); line('#fff', 2, 9, 0, 13, 4); g.restore() } },
  () => { poly('#4f8fc9', 'M-12 10 L-12 -8 Q-10 -22 1 -20 Q12 -18 11 -2 Q20 -10 22 -2 Q20 8 11 11Z'); g.fillStyle = '#fff6e4'; g.fillRect(-14, 9, 27, 10) },
  () => { line('#d9b08a', 5, 0, 10, 0, 25); g.fillStyle = '#ff9db8'; g.beginPath(); g.roundRect(-11, -24, 22, 36, 11); g.fill(); g.fillStyle = '#fff6e4'; g.beginPath(); g.roundRect(-11, -24, 22, 15, 10); g.fill() },
  () => { ell(0, 20, 18, 5, '#b98a4e'); g.fillStyle = '#fff6e4'; g.fillRect(-7, -4, 14, 24); line(K, 2, 0, -4, 0, -9); poly('#ffb43f', 'M0 -26 Q9 -13 0 -8 Q-9 -13 0 -26Z') },
  () => { stroke('#e3ac3a', 5, 'M-20 0 a8 8 0 1 0 .1 -.1'); line('#e3ac3a', 5, -4, 0, 21, 0); line('#e3ac3a', 4, 14, 0, 14, 8); line('#e3ac3a', 4, 20, 0, 20, 7) },
  () => { g.save(); g.rotate(-.5); g.fillStyle = '#b9c6d3'; g.beginPath(); g.roundRect(-24, -6, 48, 12, 5); g.fill(); g.fillStyle = '#ff8263'; g.fillRect(-24, -6, 9, 12); for (let i = 0; i < 5; i++) ell(-6 + i * 6, -1, 1.8, 1.8, K); g.restore() }
];
