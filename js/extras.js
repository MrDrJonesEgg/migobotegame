/* Penlight Knights: small conveniences. Hints about combos, the hitbox dot, fullscreen, where your damage came from, and a summary of a run that you can share. */

/* ---------- hints: what an item would complete ----------
   Only things that you've discovered before are ever mentioned. */
const HINT_KEY = { cur: id => id, gear: id => 'g:' + id, perk: id => 'p:' + id };
const holdsPart = q => q[1] !== ':' ? !!C[q] : q[0] === 'g' ? !!uniq(q.slice(2)) : q[0] === 'p' ? !!pk(q.slice(2)) : p.tool === q.slice(2);
function comboHints(kind, id) {
  if (!p || kind === 'cur' && C[id] || kind === 'gear' && uniq(id)) return []; const key = HINT_KEY[kind](id), out = [];
  for (const c of COMBOS) if (META.combos[c.id] && !X[c.id] && c.need.includes(key) && c.need.every(q => q === key || holdsPart(q))) out.push({ full: 1, t: `Completes a combo, ${c.n}: ${tx(c.d)}` });
  if (kind === 'perk' && !pk(id)) for (const b of BLENDS) if (META.blends[b.id] && !S.b[b.id] && (!b.hero || b.hero === p.tool) && b.need.includes(id) && b.need.every(n => n === id || pk(n) || n === 'bee' && S.bees || n === 'leaf' && S.leaves || n === 'trail' && S.trail || n === 'frost' && uniq('salt'))) out.push({ full: 1, t: `Completes a duet, ${b.n}: ${tx(b.d)}` });
  if (kind === 'cur') { const k = CUR_BY[id]?.t, n = curTags()[k] || 0; if (FAMILY[k] && META.combos[k] && !X[k]) { if (n === 3) out.push({ full: 1, t: `Completes a transformation, ${FAMILY[k].n}: ${FAMILY[k].d}` }); else if (n === 2) out.push({ t: `This would be your third of the four curios that you need for ${FAMILY[k].n}.` }) } }
  if (kind === 'gear') { const old = p.gear[GEAR_BY[id].slot]; if (old) for (const c of COMBOS) if (X[c.id] && c.need.includes('g:' + old)) out.push({ bad: 1, t: `You would lose a combo, ${c.n}.` }) }
  return out
}
function hintTag(kind, id) { return comboHints(kind, id).map(h => `<small class="hint${h.bad ? ' bad' : h.full ? '' : ' part'}">${h.t}</small>`).join('') }
/* a small label over items that would complete something, so that you notice it from across the room */
const drawDropPlain = drawDrop; drawDrop = function (d) {
  drawDropPlain(d); if (!d.cur && !d.item || mode !== 'play' && mode !== 'level') return; if (!(d.hintT > T)) { d.hintT = T + .5; d.hint = comboHints(d.cur ? 'cur' : 'gear', d.cur || d.item).some(h => h.full) } if (!d.hint) return;
  const y = d.y - (d.cur ? 70 : 58) + Math.sin(T * 5) * 2; g.save(); g.font = '800 13px Grandstander,sans-serif'; g.textAlign = 'center'; box('#12182f', d.x - 31, y - 14, 62, 20, 10); box('#ffdc7e', d.x - 29, y - 12, 58, 16, 8); g.fillStyle = '#3a2115'; g.fillText('Combo', d.x, y + 1); g.restore()
};

/* ---------- the hitbox dot ---------- */
const dangerNoDot = drawDanger; drawDanger = function (vis) { dangerNoDot(vis); if (!SET.dot || p.hp <= 0 || mode === 'hub' || mode === 'title') return; const x = p.x + p.hx, y = p.y + p.hy - (p.z || 0); ell(x, y, FACE_R + 1, FACE_R + 1, '#12182f'); ell(x, y, FACE_R - .4, FACE_R - .4, '#ffffff'); ell(x, y, FACE_R - 2.6, FACE_R - 2.6, '#1fb8a6') };

/* ---------- fullscreen ---------- */
const fullOn = () => document.fullscreenElement || document.webkitFullscreenElement, canFull = () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
function flipFull() { const e = document.documentElement; try { const r = fullOn() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : (e.requestFullscreen || e.webkitRequestFullscreen).call(e); r?.catch?.(() => { }) } catch { } }
const fullWord = () => fullOn() ? 'Leave fullscreen' : 'Fullscreen';
if (canFull()) { const b = document.createElement('button'); b.id = 'titleFull'; b.className = 'quiet'; b.textContent = 'Fullscreen'; b.onclick = flipFull; $('titleSet').after(b) }
/* leaving with the Escape key doesn't reach the game as a key press, so it pauses here */
for (const n of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(n, () => { for (const id of ['titleFull', 'setFull']) if ($(id)) $(id).textContent = fullWord(); if (!fullOn() && mode === 'play') pause() });
const settingsNoFull = settings; settings = function (back) { settingsNoFull(back); if (!canFull()) return; const s = $('box').querySelectorAll('.sets')[1]; s?.insertAdjacentHTML('afterbegin', `<span>Fullscreen</span><button id="setFull" class="quiet">${fullWord()}</button><i></i>`); if ($('setFull')) $('setFull').onclick = flipFull };

/* ---------- where your damage came from ---------- */
const DEALT = { bleed: () => 'Bleeding', tick: () => 'Echoes', bloom: () => 'Flowers', planet: () => 'Planets', venom: () => 'Venom', spoon: t => t.swingN || (t.shot ? 'Shots' : 'Swings'), steam: t => t.special, knife: () => 'Thrown knives', friend: () => 'Followers', toss: () => 'Extra shots', pop: () => 'Explosions and beams', zap: () => 'Lightning', scald: () => 'Burns', slide: () => 'Slides', cold: () => 'Ice', sting: () => 'Stingers', tea: () => 'Hot boba', thorn: () => 'Hitting back' };
const hurtNoCount = hurt; hurt = function (f, m, o = {}) { const was = f.hp, d = hurtNoCount(f, m, o); if (d > 0 && p && mode !== 'hub' && f.kind !== 'dummy') { const k = o.knife ? 'knife' : o.src || 'spoon'; if (DEALT[k]) { const q = p.dealt ??= {}; q[k] = (q[k] || 0) + Math.min(d, Math.max(0, was)) } } return d };
const dealtList = (l, id = p.tool) => { const all = Object.entries(l || {}).filter(q => q[1] > 0), sum = all.reduce((a, q) => a + q[1], 0); return { sum, list: all.sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ n: DEALT[k]?.(hero(id)) || 'Other', v: n, u: n / sum })).filter((q, i) => i < 7 && q.u >= .005) } };
const bigNum = n => n >= 1e15 ? n.toExponential(1).replace('e+', ' × 10^') : n >= 1e12 ? (n / 1e12).toFixed(1) + ' trillion' : n >= 1e9 ? (n / 1e9).toFixed(1) + ' billion' : n >= 1e6 ? (n / 1e6).toFixed(1) + ' million' : Math.round(n).toLocaleString('en-US'), pct = u => u >= .1 ? Math.round(u * 100) + '%' : (u * 100).toFixed(1) + '%';
function dealtView(l, id) { const { sum, list } = dealtList(l, id); return list.length ? `<h3>Where your damage came from</h3><div class="dealt">${list.map(q => `<span>${q.n}</span><i><b style="width:${Math.max(1, q.u * 100).toFixed(1)}%"></b></i><span>${pct(q.u)}</span>`).join('')}</div><p class="dealtsum">${bigNum(sum)} damage in total</p>` : '' }

/* ---------- a summary to share ---------- */
let lastRun = null; const HOME_PAGE = 'https://mrdrjonesegg.github.io/migobotegame/';
const whereOf = r => r.m === 'endless' ? `Lasted ${r.where}` : r.m === 'rush' ? `Beat ${r.where}` : `Last room: ${r.where}`, perkRow = b => PERKS.filter(k => b.perks[k.id]).map(k => k.n + (b.perks[k.id] > 1 ? ' ×' + b.perks[k.id] : ''));
const comboRow = b => [...b.x.map(k => (FAMILY[k] || COMBOS.find(c => c.id === k))?.n), ...b.b.map(k => BLENDS.find(q => q.id === k)?.n)].filter(Boolean);
function sumText(r) {
  const b = r.b, G = Object.values(b.gear).map(id => GEAR_BY[id]?.n).filter(Boolean), cur = b.cur.map(id => CUR_BY[id]?.n).filter(Boolean), D = dealtList(r.dl, b.tool).list;
  return ['Penlight Knights: Full House', `${resultOf(r)} as ${hero(b.tool).who}, level ${r.lv}${r.m === 'main' ? ` in ${show(r.steep)}` : ''}`, `${whereOf(r)}. ${r.kills} foes beaten in ${clock(r.time)}.`, G.length && `Gear: ${G.join(', ')}`, cur.length && `Curios (${cur.length}): ${cur.join(', ')}`, perkRow(b).length && `Perks: ${perkRow(b).join(', ')}`, comboRow(b).length && `Combos and duets: ${comboRow(b).join(', ')}`, D.length && `Damage: ${D.map(q => `${q.n} ${pct(q.u)}`).join(', ')}`, HOME_PAGE].filter(Boolean).join('\n')
}
function sumPicture(r) {
  const b = r.b, wd = 1000, pad = 36, F = (s, w = 700) => `${w} ${s}px Grandstander,sans-serif`, e = document.createElement('canvas'), x = e.getContext('2d'), cur = b.cur.filter(id => CUR_BY[id]), D = dealtList(r.dl, b.tool).list, G = Object.values(b.gear).filter(id => GEAR_BY[id]), per = 10, cell = (wd - pad * 2) / per;
  const wrap = (t, w) => { const out = []; let l = ''; for (const q of t.split(' ')) { if (l && x.measureText(l + ' ' + q).width > w) { out.push(l); l = q } else l = l ? l + ' ' + q : q } if (l) out.push(l); return out }; x.font = F(17); const pr = wrap(perkRow(b).join(', '), wd - pad * 2), cr = wrap(comboRow(b).join(', '), wd - pad * 2);
  const h1 = 268, hG = Math.max(G.length ? 92 : 0, D.length ? 30 + D.length * 25 : 0) + 40, hC = cur.length ? 40 + Math.ceil(cur.length / per) * 92 : 0, hP = pr.length ? 42 + pr.length * 24 : 0, hB = cr.length ? 42 + cr.length * 24 : 0, ht = h1 + hG + hC + hP + hB + 52; e.width = wd * 2; e.height = ht * 2; x.scale(2, 2);
  const put = (t, X, Y, s = 17, c = '#fff', w = 700, al = 'left') => { x.font = F(s, w); x.fillStyle = c; x.textAlign = al; x.fillText(t, X, Y) }, art = (X, Y, k, f) => into(x, () => { g.translate(X, Y); g.scale(k, k); f() });
  const L = x.createLinearGradient(0, 0, 0, ht); L.addColorStop(0, '#2a1d4d'); L.addColorStop(1, '#12182f'); x.fillStyle = L; x.fillRect(0, 0, wd, ht); x.fillStyle = '#ffffff0d'; for (let i = -2; i < 9; i++) { x.beginPath(); x.moveTo(i * 150, 0); x.lineTo(i * 150 + 60, 0); x.lineTo(i * 150 + 260, h1); x.lineTo(i * 150 + 130, h1); x.fill() }
  const real = p; try { p = { ...(p || {}), tool: b.tool, cup: b.cup, gear: b.gear, cur: b.cur, hp: 1e9, weep: 0, face: 1 }; art(150, 176, 1.6, () => { g.translate(-4, 14); dressed(1.2, false, false, b.cup, '#e4eef2') }) } finally { p = real; look = { key: null } }
  put('Penlight Knights: Full House', 290, 56, 20, '#ffc4d6'); put(resultOf(r), 290, 106, 42, '#ffdc7e', 900); put(`${hero(b.tool).who}, level ${r.lv}${r.m === 'main' ? ` · ${show(r.steep)}` : ''}`, 290, 142, 21); put(whereOf(r), 290, 172, 18, '#dfe8f2');
  [[clock(r.time), 'time'], [r.kills, 'foes beaten'], ['+' + r.bank, 'coins']].forEach(([a, t], i) => { const X = 290 + i * 190; x.fillStyle = '#ffffff14'; x.beginPath(); x.roundRect(X, 192, 176, 58, 12); x.fill(); put(String(a), X + 14, 220, 24, '#ffdc7e', 900); put(t, X + 14, 240, 14, '#dfe8f2') });
  let y = h1 + 22; if (G.length) { put('Gear', pad, y, 20, '#ffdc7e', 900); G.forEach((id, i) => { const X = pad + 26, Y = y + 34 + i * 30; art(X, Y, .7, () => gearArt(id)); put(GEAR_BY[id].n, X + 34, Y + 6, 17) }) } if (D.length) { put('Damage', 500, y, 20, '#ffdc7e', 900); D.forEach((q, i) => { const Y = y + 26 + i * 25; put(q.n, 500, Y, 16); x.fillStyle = '#ffffff1c'; x.beginPath(); x.roundRect(695, Y - 12, 200, 13, 6); x.fill(); x.fillStyle = '#ff8fb8'; x.beginPath(); x.roundRect(695, Y - 12, Math.max(6, 200 * q.u), 13, 6); x.fill(); put(pct(q.u), wd - pad, Y, 16, '#fff', 700, 'right') }) }
  y += hG; if (cur.length) { put(`Curios (${cur.length})`, pad, y, 20, '#ffdc7e', 900); cur.forEach((id, i) => { const X = pad + cell * (i % per + .5), Y = y + 42 + (i / per | 0) * 92; art(X, Y, 1.05, () => curioArt(id)); x.font = F(11.5); wrap(CUR_BY[id].n, cell - 6).slice(0, 2).forEach((t, n) => put(t, X, Y + 36 + n * 13, 11.5, '#dfe8f2', 700, 'center')) }) }
  y += hC; for (const [t, l, h] of [['Perks', pr, hP], ['Combos and duets', cr, hB]]) if (l.length) { put(t, pad, y, 20, '#ffdc7e', 900); l.forEach((s, i) => put(s, pad, y + 27 + i * 24, 17)); y += h } put(HOME_PAGE.replace('https://', ''), wd - pad, ht - 20, 15, '#cdbcf5', 700, 'right'); return e
}
const shareRow = () => '<div class="row"><button id="sumCopy" class="quiet">Copy a summary</button><button id="sumPic" class="quiet">Copy as a picture</button></div><p id="sumMsg" role="status" class="summsg" hidden></p><div id="sumOut"></div>';
const shareOn = get => {
  const tell = t => { if ($('sumMsg')) { $('sumMsg').hidden = false; $('sumMsg').textContent = t } }, out = q => { const e = $('sumOut'); if (e) { e.replaceChildren(q); q.scrollIntoView({ block: 'nearest' }) } };
  return {
    sumCopy: async () => { const r = get(); if (!r) return; const t = sumText(r); try { await navigator.clipboard.writeText(t); tell('The summary has been copied, so you can paste it anywhere.') } catch { const a = document.createElement('textarea'); a.readOnly = true; a.value = t; a.rows = 8; a.style.width = '100%'; out(a); a.focus(); a.select(); tell('Your browser didn’t let the game copy this, but you can copy it from the box below.') } },
    sumPic: async () => { const r = get(); if (!r) return; let blob, url; try { url = sumPicture(r).toDataURL('image/png'); blob = new Blob([Uint8Array.from(atob(url.split(',')[1]), c => c.charCodeAt(0))], { type: 'image/png' }) } catch (x) { console.error('summary', x); return tell('Something went wrong while making the picture.') }
      /* asking for the clipboard has to happen straight away, but some browsers never answer, so the picture doesn't wait for it */
      let ask; try { ask = navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).then(() => true, () => false) } catch { ask = Promise.resolve(false) } const im = new Image(); im.src = url; im.alt = 'A summary of this run'; im.className = 'sumpic'; out(im);
      const copied = await Promise.race([ask, new Promise(k => setTimeout(k, 1500, false))]); tell(copied ? 'The picture has been copied, so you can paste it into a chat.' : 'Your browser didn’t let the game copy the picture. You can right-click it, or hold your finger on it, to save or copy it.') }
  }
};

/* ---------- the chat history: a button under the chat, and one in the pause menu (see chat-log.js) ---------- */
$('chatOld').onclick = () => chatHistory();
const pauseNoLog = pause; pause = function () {
  pauseNoLog(); if (mode !== 'pause' || !SET.chat || !chatLog.length) return; const b = document.createElement('button'); b.id = 'oldChat'; b.className = 'quiet'; b.textContent = 'Chat history'; b.onclick = () => { if (!waiting()) chatHistory(() => { mode = 'play'; pause() }) }; $('sets')?.after(b)
};

/* ---------- coins you just picked up: a count over your head that goes away five seconds after the last one ---------- */
const TALLY_T = 5; let tally = null;
const updNoTally = update; update = function (dt) {
  updNoTally(dt); if (!p || mode === 'hub' || mode === 'title') { tally = null; return } if (tally?.p !== p) tally = { p, was: p.earned || 0, n: 0, t: 0, pop: 0 };
  const got = (p.earned || 0) - tally.was; tally.was = p.earned || 0; if (got > 0) { tally.n = (tally.t > 0 ? tally.n : 0) + got; tally.t = TALLY_T; tally.pop = 1 } else if (mode === 'play') tally.t -= dt; tally.pop = Math.max(0, tally.pop - dt * 5)
};
const readyNoTally = drawReady; drawReady = function () {
  readyNoTally(); if (!tally || tally.t <= 0 || p.hp <= 0 || mode === 'hub' || mode === 'title') return; const k = (1 + Math.min(.5, tally.n / 300)) * (1 + (calm ? 0 : tally.pop * .22)); g.save(); g.globalAlpha = Math.min(1, tally.t / .8); g.translate(p.x, p.y - (p.z || 0) - 30 - 44 * bodySize()); g.scale(k, k); g.font = '900 21px Grandstander,sans-serif'; const s = `+${tally.n}`, w = g.measureText(s).width; pic('coin', 20, 6, { x: -w / 2 - 3 }); g.textAlign = 'left'; g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = '#12303a'; g.strokeText(s, -w / 2 + 10, 3); g.fillStyle = '#ffdc7e'; g.fillText(s, -w / 2 + 10, 3); g.restore()
};
