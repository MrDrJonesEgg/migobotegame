/* Penlight Knights: collab partners. You pick somebody at level 5 or higher in the character menu, and once your attacks have charged her up she runs in, says something and does her own big, silly move.
   This file has the timing, the talking and the menus. The moves are in collab-moves.js, and what everybody says is in collab-lines.js. Loaded after extras.js. */
const COLLAB_LV = 5, COLLAB = {}, canCollab = id => !!META.tools[id] && bondOfSafe(id) >= COLLAB_LV && TOOLS.some(t => t.id === id);
const partnerOf = me => META.collab && META.collab !== me && canCollab(META.collab) ? META.collab : null;
const partnerList = () => rosterIds().filter(id => id !== META.tool && canCollab(id));
let collab = null, plan = null, lastTold = '';

/* ---------- when she turns up ----------
   Your own attacks charge her up, a bit like energy, and she comes once she's charged and there's something worth hitting. The charge carries over from room to room (p.duo).
   It goes by time as much as by hits: the first hit in every .3 seconds is worth 1 (more with a slow weapon), and all of the others in that time add up to .5 at the very most, so builds that hit very often don't get much more out of it.
   Followers, burns, thorns, curios and her own move don't count. */
const COLLAB_FULL = 110; let fedT = 0, fedN = 0;
const collabChip = () => plan && partnerOf(p.tool) ? collab ? null : (p.duo || 0) >= COLLAB_FULL ? 'Collab ready' : `Collab ${Math.floor((p.duo || 0) / COLLAB_FULL * 100)}%` : null;
function planCollab() { collab = null; plan = partnerOf(p.tool) && /* Mio can't be hurt, and the visits cover up what you have to dodge */ p.side !== 'mio' && stage.type !== 'hub' && !ROOM[stage.type]?.calm ? {} : null }
function feedCollab() { if (T > fedT + .3 || T < fedT) { fedT = T; fedN = 0; p.duo = (p.duo || 0) + Math.max(1, tool().cd || 1) } else if (fedN < 5) { fedN++; p.duo = (p.duo || 0) + .1 } }
const hurtCollab = hurt; hurt = function (f, m, o) { const d = hurtCollab(f, m, o), s = o?.src || 'spoon'; if (d > 0 && plan && !collab && (s === 'spoon' || s === 'steam') && !o?.echo && !o?.sewn && f.kind !== 'dummy') feedCollab(); return d };
const readyFoes = () => foes.filter(f => !f.dead && f.st !== 'idle' && f.kind !== 'dummy' && dist(f, p) < 640).length;
const bossOpen = f => f && !f.dead && !f.safe && !(f.voy > 0) && !(f.shield > 0) && !(f.ghost > 0);
function watchCollab() {
  if (!plan || collab || stage.done || (p.duo || 0) < COLLAB_FULL) return;
  if (boss) { if (intro || !bossOpen(boss)) return } else { const n = readyFoes(); if (!n || n < 2 && stage.type !== 'duel' && !foes.some(f => !f.dead && f.elite)) return }
  p.duo = 0; startCollab(partnerOf(p.tool))
}
function startCollab(id) {
  const M = COLLAB[id]; if (!M) return; collab = { id, M, a: 0, done: {}, hit: {}, side: Math.random() < .5 ? -1 : 1, k: 1 + Math.min(10, bondOfSafe(id) - COLLAB_LV) * .04, line: collabLine(id, p.tool), v: collabView() }; M.start?.(collab, collab.v);
  /* the words go above you if you're near the bottom of the screen */ collab.up = (p.y - cam.y) * Z > H * .12; duoTalk = { id, line: collab.line, up: collab.up, a: 0 }; as('special').tune(523, 659, 880, 1047); cheerFor(1); chat('collab');
}
/* the part of the stage that you can see */
/* on a tall phone the moves are fitted to a band in the middle. H and T are the real height and top of the screen */
const collabView = () => { const w = W / Z || 1000, full = H / Z || 640, h = Math.min(full, w * .85); return { H: full, T: cam.y - full / 2, w, h, l: cam.x - w / 2, r: cam.x + w / 2, t: cam.y - h / 2, b: cam.y + h / 2, x: cam.x, y: cam.y } };

/* ---------- small helpers for the moves ---------- */
const cueAt = (s, t, k = t) => s.a >= t && !s.done[k] && (s.done[k] = 1), part = (a, from, len) => clamp((a - from) / len, 0, 1);
const smooth = u => u * u * (3 - 2 * u), hopU = u => Math.sin(clamp(u, 0, 1) * Math.PI);
const onStage = v => foes.filter(f => !f.dead && f.kind !== 'dummy' && (isBoss(f) || (Math.abs(f.x - v.x) < v.w / 2 + 50 && Math.abs(f.y - v.y) < v.H / 2 + 50)));
/* Hits a foe once for each `key`, and the `m` of a whole visit adds up to about 12.
   It's based on how much health the foe has, so it's worth about the same with any build at any point in a run. Your own bonuses don't change it, apart from a floor of 12 ordinary hits. */
const collabShare = f => f.kind === 'migo2' ? .012 : isBoss(f) ? .025 : /* the guest star has a room to herself */ f.star ? .15 : f.elite || f.kind === 'tap' ? .25 : .75;
function smack(s, f, m, key, o = {}) {
  const q = s.hit[key] ??= new Set(); if (f.dead || q.has(f)) return false; q.add(f); if (f.kind === 'dummy') return true;
  const a = o.ang ?? Math.atan2(f.y - s.v.y, f.x - s.v.x), kb = (o.kb ?? 500) * (isBoss(f) || f.kind === 'tap' ? 0 : f.elite ? .5 : 1); f.kx += Math.cos(a) * kb; f.ky += Math.sin(a) * kb; if (o.slow) f.slow = Math.max(f.slow, 1.6); wake(f);
  rawHit(f, Math.max(power() * m * (isBoss(f) ? .6 : 1), f.max * collabShare(f) * m / 12) * s.k * rnd(.93, 1.07), 'collab'); return true
}
const smackAll = (s, m, key, o) => { for (const f of onStage(s.v)) smack(s, f, m, key, o) };
const freeze1 = (f, t) => { if (!f.dead && (isBoss(f) || canHold(f, 'stun', t))) stun(f, t) };
/* a character, H tall, with her feet at x, y */
const DOLL = id => MYTH[id] || 'h_' + id;
function doll(id, x, y, H, o = {}) { g.save(); g.translate(x, y); if (o.rot) spinAt(o.rot, -H * (o.mid ?? .5)); g.scale(o.face || 1, 1); pic(DOLL(id), H, H * .03, o.still ? { still: 0 } : { t: collab?.a ?? T, pace: o.pace || .04 }); g.restore() }
function shout(s, x, y, size, c = '#fff', rot = 0, edge = '#1d1733') { g.save(); g.translate(x, y); g.rotate(rot); g.font = `900 ${size}px Grandstander,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .17; g.strokeStyle = edge; g.strokeText(s, 0, 0); g.fillStyle = c; g.fillText(s, 0, 0); g.textBaseline = 'alphabetic'; g.restore() }
const thud = (n = 12) => { bump(n); as('slam').snd(110, .35, 'sawtooth', .12, 40) };

/* ---------- running it ---------- */
const updCollab = update; update = function (dt) {
  /* she leaves if you fall over, or if a boss changes into her second form */ if (collab && (mode === 'encore' || mode === 'dying')) collab = null; if (mode === 'encore' || mode === 'dying') duoTalk = null;
  if (mode === 'play' && !(ready > 0) && !(stop > 0) && p?.hp > 0) { if (p.tstop > 0 && p.tool !== 'kronii' && (p.tstop -= dt) < 0) p.tstop = 0; if (collab) { const s = collab; s.a += dt; s.v = collabView(); s.M.step?.(s, s.a, dt, s.v); if (s.a >= s.M.t && collab === s) collab = null } else watchCollab(); if (duoTalk && (duoTalk.a += dt) > talkFor(duoTalk)) duoTalk = null }
  updCollab(dt)
};
const loadCollab = loadStage; loadStage = function (i) { loadCollab(i); planCollab() };
const wipeCollab = wipe; wipe = function () { collab = duoTalk = null; wipeCollab(); if (mode === 'hub') plan = null };
const startCollabRun = startRun; startRun = function (m) { plan = collab = duoTalk = null; startCollabRun(m); if (p.mode !== 'main') planCollab() };
/* some of it is on the floor. The rest goes over everybody, but always under enemy shots, so you can still see those */
const floorCollab = vfxFloor; vfxFloor = function () { floorCollab(); if (collab?.M.floor) { g.save(); collab.M.floor(collab, collab.a, collabView()); g.restore(); g.globalAlpha = 1 } };
const topCollab = vfxTop; vfxTop = function () { topCollab(); if (collab?.M.art) { g.save(); collab.M.art(collab, collab.a, collabView()); g.restore(); g.globalAlpha = 1; if (mode === 'play') findMe() } };
/* a ring around your face, since that's the part that can get hit and her move may be covering you */
const findMe = () => { const y = p.y + (p.hy || 0); g.globalAlpha = .9; for (const [w, c] of [[6, '#1d1733'], [3, '#fff']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(p.x, y, 19, 0, TAU); g.stroke() } g.globalAlpha = 1 };
/* foes that have been turned into frogs. It wears off, and a boss can still do everything as a frog */
const drawUnfrogged = drawFoe; drawFoe = function (f) { if (!(f.frog > T)) return drawUnfrogged(f); const j = Math.abs(Math.sin(T * 7 + f.x)) * f.r * .5; shadow(f.x, f.y + f.r * .75, f.r); g.save(); g.translate(f.x, f.y - j); g.scale(f.face, 1); if (f.hit > 0) g.filter = 'brightness(1.5)'; pic('frog', f.r * 2.5, f.r); g.restore(); if (isBoss(f) || f.elite) crown(f.x, f.y - f.r * 1.6 - j, '#ffdc7e') };

/* ---------- what she says ---------- */
function collabLine(id, to) {
  const L = COLLAB_SAYS[id]; if (!L) return ''; const you = [...(L.to[to] || []), ...(hero(to).base && hero(to).base !== id ? L.to[hero(to).base] || [] : [])], from = you.length && Math.random() < .5 ? you : L.any; let s, n = 0; do s = pick(from); while (s === lastTold && ++n < 9); return lastTold = s;
}
/* her words stay up for long enough to read, even if her move is over by then */
let duoTalk = null; const talkFor = s => 3 + s.line.length * .05;
const wrapLine = (s, w) => { const out = []; let l = ''; for (const q of s.split(' ')) { const n = l ? l + ' ' + q : q; if (l && g.measureText(n).width > w) { out.push(l); l = q } else l = n } if (l) out.push(l); return out };
function collabTalk() {
  const s = duoTalk; if (!s?.line || mode !== 'play') return; const long = talkFor(s), u = Math.min(smooth(part(s.a, 0, .22)), 1 - smooth(part(s.a, long - .22, .22))); if (u <= 0) return;
  const small = W < 640, fs = small ? 15 : 18, face = small ? 84 : 118, mw = Math.min(W - face - 50, 430); g.save(); g.textBaseline = 'alphabetic'; g.font = `700 ${fs}px Grandstander,sans-serif`; const ls = wrapLine(s.line, mw - 36), bw = Math.min(mw, Math.max(...ls.map(q => g.measureText(q).width), 120) + 36), bh = ls.length * (fs + 5) + 42, tw = face * .8 + bw, x = (W - tw) / 2, y = s.up ? Math.max(86, H * .17) : H - (small ? 210 : 150) - bh / 2;
  g.globalAlpha = u; g.translate(0, (1 - u) * (s.up ? -60 : 60)); g.fillStyle = '#1d1733'; g.beginPath(); g.roundRect(x + face * .8 - 3, y - bh / 2 - 3, bw + 6, bh + 6, 19); g.fill(); g.fillStyle = '#fff6fb'; g.beginPath(); g.roundRect(x + face * .8, y - bh / 2, bw, bh, 16); g.fill(); poly('#fff6fb', `M${x + face * .8 + 2} ${y - 4} l-15 12 l15 8Z`);
  g.textAlign = 'left'; g.fillStyle = '#b8447a'; g.font = `900 ${fs - 2}px Grandstander,sans-serif`; g.fillText(hero(s.id).who, x + face * .8 + 18, y - bh / 2 + fs + 5); g.fillStyle = '#1d1733'; g.font = `700 ${fs}px Grandstander,sans-serif`; ls.forEach((q, i) => g.fillText(q, x + face * .8 + 18, y - bh / 2 + fs * 2 + 11 + i * (fs + 5)));
  doll(s.id, x + face * .36, y + face * .5 - Math.abs(Math.sin(s.a * 9)) * 6, face, { still: 1 }); g.restore(); g.globalAlpha = 1;
}
const drawnCollab = render; render = function () { drawnCollab(); if (mode === 'play') { collabTalk(); g.textBaseline = 'alphabetic' } };
more1('collab', WOW, 'COLLAB!', 'Wait, where did she come from?', 'Surprise collab!', 'Is that who I think it is?', 'What is she doing?', 'I love these two together.', 'Best duo!', 'Nobody told me there was a guest today!', 'I’m going to need a clip of that.', 'Somebody explain what I just watched.', 'That can’t be allowed.', 'She practiced that. I can tell.', 'She did not practice that.', 'Who’s going to clean this up?');
DEALT.collab = () => 'Collab partner';

/* ---------- choosing her ---------- */
function setPartner(id) { META.collab = id; save() }
const playSolo = playAs; playAs = function (id) { const was = META.tool; playSolo(id); /* if you switch to your partner, the two of you trade places */ if (META.collab === id && was !== id) setPartner(canCollab(was) ? was : null) };
const infoCollab = rosterInfo; rosterInfo = function (id) {
  const s = infoCollab(id); if (!META.tools[id]) return s; const who = hero(id).who, on = META.collab === id && META.tool !== id, lv = bondOfSafe(id);
  const b = META.tool === id ? '' : lv < COLLAB_LV ? `<p class="rstat">${who} can be your collab partner once she reaches level ${COLLAB_LV}.</p>` : `<div class="row"><button id="rPair" class="${on ? '' : 'quiet'}" aria-pressed="${on}">${on ? 'Your collab partner' : 'Choose as collab partner'}</button></div>`;
  return s.replace(`<h3>${hero(id).tool}</h3>`, b + `<h3>${hero(id).tool}</h3>`).replace('<h3>About her</h3>', `<h3>As a collab partner</h3><p>${COLLAB[id].d}</p><h3>About her</h3>`)
};
const showCollab = rosterShow; rosterShow = function (id) { showCollab(id); if ($('rPair')) $('rPair').onclick = () => { if (waiting()) return; const on = META.collab === id; setPartner(on ? null : id); if (!on) as('unlock').tune(523, 784, 1047); panel('heroes'); $('rPair')?.focus({ preventScroll: true }) } };
const viewCollab = rosterView; rosterView = function (on) { let h = viewCollab(on); const id = partnerOf(META.tool); if (id) h = h.replace(new RegExp(`(id="see-${id}".*?<small>)[^<]*`), '$1Partner'); return h.replace(/(<p class="rcount">.*?)<\/p>/, `$1 ${id ? `${hero(id).who} is your collab partner. Your attacks charge her up, and then she’ll come in to help you fight.` : `Anyone at level ${COLLAB_LV} or higher can be your collab partner. Your attacks charge her up, and then she’ll come in to help you fight.`}</p>`) };
const kitCollab = kit; const kitPair = () => { const id = partnerOf(META.tool), n = partnerList().length; return kitCollab().replace(/<\/div>$/, `<div class="card">${id ? `<canvas data-draw="hero:${id}" data-w="120" data-h="92"></canvas><b>${hero(id).who}</b><small>Collab partner</small>` : `<b>No collab partner</b><small>${n ? 'You can pick somebody to drop in and help you.' : `Once a character reaches level ${COLLAB_LV}, she can drop in and help whoever you’re playing as.`}</small>`}${n ? `<button id="pairNext" class="quiet">${id ? 'Change partner' : 'Pick a partner'}</button>` : ''}</div></div>`) };
const outCollab = setOut; setOut = function () { outCollab(); const c = $('box').querySelector('.cards.tight'); if (!c) return; c.outerHTML = kitPair(); thumbs(); if ($('pairNext')) $('pairNext').onclick = () => { if (waiting()) return; const l = [...partnerList(), null], i = l.indexOf(partnerOf(META.tool)); setPartner(l[(i + 1) % l.length]); setOut(); $('pairNext')?.focus({ preventScroll: true }) } };
const bondCollab = bond; bond = function (n) { const id = p.tool, was = bondLv(id); bondCollab(n); if (was < COLLAB_LV && bondLv(id) >= COLLAB_LV) say(`${hero(id).who} can be your collab partner now, whenever you play as somebody else.`, 4) };
