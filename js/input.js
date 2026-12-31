/* Penlight Knights: settings, what every key and button does, controllers, moving around menus, and the list of past runs. */

/* ---------- settings: kept in this browser, apart from the save ---------- */
const ACTS = [
  { id: 'up', n: 'Move up', keys: ['KeyW', 'ArrowUp'] }, { id: 'left', n: 'Move left', keys: ['KeyA', 'ArrowLeft'] }, { id: 'down', n: 'Move down', keys: ['KeyS', 'ArrowDown'] }, { id: 'right', n: 'Move right', keys: ['KeyD', 'ArrowRight'] },
  { id: 'attack', n: 'Attack', keys: ['Mouse0', 'KeyJ'], pad: [7, 2] }, { id: 'slide', n: 'Slide', keys: ['Space', 'ShiftLeft'], pad: [0, 6] }, { id: 'special', n: 'Special attack', keys: ['KeyQ', 'Mouse2'], pad: [5, null] }, { id: 'tea', n: 'Drink boba', keys: ['KeyE', null], pad: [4, null] },
  { id: 'use', n: 'Interact', keys: ['KeyF', 'Enter'], pad: [3, null] }, { id: 'swap', n: 'Swap items', keys: ['KeyR', null], pad: [1, null] }, { id: 'sell', n: 'Sell gear', keys: ['KeyG', null], pad: [11, null] }, { id: 'build', n: 'See your build', keys: ['KeyB', 'KeyI'], pad: [8, null] }, { id: 'pause', n: 'Pause', keys: ['KeyP', null], pad: [9, null] }
];
const freshBinds = dev => Object.fromEntries(ACTS.filter(a => a[dev]).map(a => [a.id, [...a[dev]]]));
const SET = (() => {
  const o = { sfx: store.get('mute') ? 0 : 1, music: store.get('quiet') || store.get('mute') ? 0 : 1, shake: calm ? 0 : 1, nums: 'all', own: .5, count: true, rumble: true, chat: true, posts: false, wear: true, aim: true, dot: false }, s = store.get('settings') || {};
  for (const k of ['sfx', 'music', 'shake', 'own']) if (typeof s[k] === 'number') o[k] = clamp(s[k], 0, 1); if (['all', 'crit', 'off'].includes(s.nums)) o.nums = s.nums; for (const k of ['count', 'rumble', 'chat', 'posts', 'wear', 'aim', 'dot']) if (typeof s[k] === 'boolean') o[k] = s[k];
  for (const dev of ['keys', 'pad']) { o[dev] = freshBinds(dev); for (const id in o[dev]) if (Array.isArray(s[dev]?.[id])) { const v = s[dev][id].slice(0, 2).map(c => typeof c === (dev === 'keys' ? 'string' : 'number') ? c : null); if (v.some(c => c !== null)) o[dev][id] = [v[0] ?? null, v[1] ?? null] } }
  return o;
})();
const keepSet = () => store.set('settings', SET);

/* ---------- names for keys and buttons ---------- */
let via = 'key', layout = null, padId = ''; try { navigator.keyboard?.getLayoutMap?.().then(m => { layout = m }, () => { }) } catch { }
const KEY_NAME = { Space: 'Space', ShiftLeft: 'Left Shift', ShiftRight: 'Right Shift', ArrowUp: 'Up arrow', ArrowDown: 'Down arrow', ArrowLeft: 'Left arrow', ArrowRight: 'Right arrow', Mouse0: 'Left click', Mouse1: 'Middle click', Mouse2: 'Right click', Mouse3: 'Mouse 4', Mouse4: 'Mouse 5', Escape: 'Esc', NumpadEnter: 'Numpad Enter' };
const keyName = c => c === null || c === undefined ? 'None' : KEY_NAME[c] || (layout?.get(c) || c.replace(/^Key|^Digit/, '').replace(/^Numpad/, 'Numpad ')).replace(/^./, x => x.toUpperCase());
const PADS = {
  xbox: ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View', 'Menu', 'Left stick', 'Right stick'],
  sony: ['Cross', 'Circle', 'Square', 'Triangle', 'L1', 'R1', 'L2', 'R2', 'Create', 'Options', 'L3', 'R3'],
  nintendo: ['B', 'A', 'Y', 'X', 'L', 'R', 'ZL', 'ZR', 'Minus', 'Plus', 'Left stick', 'Right stick']
};
const padKind = () => /054c|dualsense|dualshock|playstation/i.test(padId) ? 'sony' : /057e|nintendo|joy-con|switch/i.test(padId) ? 'nintendo' : 'xbox';
const padName = b => b === null || b === undefined ? 'None' : PADS[padKind()][b] || 'Button ' + (b + 1);
const isTouch = () => document.body.classList.contains('touch') && via !== 'pad';
const tip = id => via === 'pad' ? padName(SET.pad[id].find(b => b !== null)) : keyName(SET.keys[id].find(c => c !== null));
const tipFor = id => isTouch() ? '' : ` (${tip(id)})`;
function useVia(v) { if (via === v) return; via = v; document.body.classList.toggle('pad', v === 'pad'); if (!$('modal').hidden) redraw?.() }

/* ---------- actions ---------- */
let ready = 0, readyMax = 1;
const holding = id => SET.keys[id].some(c => c && keys[c]);
const actOf = c => ACTS.find(a => SET.keys[a.id].includes(c))?.id;
function press(id) {
  if (mode === 'hub') { ({ use: interact, slide: dash, special: () => burst(), pause })[id]?.(); return true }
  if (mode !== 'play') return false; if (ready > 0 && !['pause', 'build'].includes(id)) return true;
  ({ slide: dash, special: () => burst(), tea: sip, use: useThing, swap: reroll, sell: sellGear, build: bag, pause })[id]?.(); return true;
}
/* back in a fight after a menu: a moment to get your bearings first */
function getReady(from) { ready = 0; if (!SET.count || mode !== 'play' || stage.done || !(foes.some(f => !f.dead) || shots.some(s => !s.mine))) return; ready = readyMax = from === 'level' ? .6 : 1.2 }
function drawReady() {
  if (!(ready > 0) || mode !== 'play') return; const u = ready / readyMax; g.save(); g.lineCap = 'round'; g.strokeStyle = '#0b222acc'; g.lineWidth = 11; g.beginPath(); g.arc(p.x, p.y - 4, 50, 0, TAU); g.stroke(); g.strokeStyle = '#ffdc7e'; g.lineWidth = 6; g.beginPath(); g.arc(p.x, p.y - 4, 50, -Math.PI / 2, -Math.PI / 2 + TAU * u); g.stroke();
  g.font = '900 24px Grandstander,sans-serif'; g.textAlign = 'center'; g.lineWidth = 6; g.lineJoin = 'round'; g.strokeStyle = '#12303a'; g.strokeText('Get ready!', p.x, p.y - 72); g.fillStyle = '#fff6e4'; g.fillText('Get ready!', p.x, p.y - 72); g.restore();
}

/* ---------- controllers ---------- */
const pad = { x: 0, y: 0, rx: 0, ry: 0, atk: false, was: [], dir: '', dirT: 0, seen: false, blocked: false };
try { if (document.permissionsPolicy?.allowsFeature?.('gamepad') === false || document.featurePolicy?.allowsFeature?.('gamepad') === false) pad.blocked = true } catch { }
function readPad() { if (!navigator.getGamepads) return null; try { const l = [...navigator.getGamepads()].filter(q => q && q.connected); return l.find(q => q.mapping === 'standard') || l[0] || null } catch { pad.blocked = true; return null } }
const menuOpen = () => !$('modal').hidden || mode === 'title';
function pollPad(dt) {
  const q = readPad(); if (!q) { if (pad.seen) { Object.assign(pad, { seen: false, x: 0, y: 0, rx: 0, ry: 0, atk: false, was: [] }); if (via === 'pad') { useVia('key'); if (mode === 'play') pause() } } return }
  pad.seen = true; padId = q.id; const dead = (x, y, d) => { const l = Math.hypot(x, y); if (l < d) return [0, 0]; const k = Math.min(1, (l - d) / (.92 - d)) / l; return [x * k, y * k] }, down = q.buttons.map(b => b.pressed || b.value > .5), hit = i => down[i] && !pad.was[i];
  [pad.x, pad.y] = dead(q.axes[0] || 0, q.axes[1] || 0, .22);[pad.rx, pad.ry] = dead(q.axes[2] || 0, q.axes[3] || 0, .3); if (down[14]) pad.x = -1; if (down[15]) pad.x = 1; if (down[12]) pad.y = -1; if (down[13]) pad.y = 1;
  if (down.some((d, i) => d && !pad.was[i]) || Math.hypot(pad.x, pad.y) > .5 || Math.hypot(pad.rx, pad.ry) > .5) { useVia('pad'); aimMouse = false }
  if (via !== 'pad') { pad.was = down; pad.atk = false; return }
  if (grab) { if (grab.dev === 'pad') for (let i = 0; i < 12; i++) if (hit(i)) { took(i); break } pad.was = down; pad.atk = false; return }
  if (menuOpen()) {
    pad.atk = false; const d = Math.abs(pad.x) > .5 || Math.abs(pad.y) > .5 ? Math.abs(pad.x) > Math.abs(pad.y) ? pad.x > 0 ? 'right' : 'left' : pad.y > 0 ? 'down' : 'up' : '';
    if (pad.dir === 'x') { if (!d) pad.dir = '' } /* a stick that was already held when the menu opened doesn’t count */ else if (d !== pad.dir) { pad.dir = d; pad.dirT = .38; if (d) step(d) } else if (d && (pad.dirT -= dt) <= 0) { pad.dirT = .13; step(d) }
    if (!$('modal').hidden) { const b = $('board2'); if (b) { b.scrollLeft += pad.rx * 1100 * dt; b.scrollTop += pad.ry * 900 * dt } else if (pad.ry) ($('log') || $('box')).scrollTop += pad.ry * 900 * dt }
    if (hit(0)) { const el = document.activeElement; if (el && el.tagName === 'BUTTON' && !waiting()) { wakeAudio(); el.click() } else if (mode !== 'level') step('') } else if (hit(1)) goBack(); else if (hit(3)) { if (!waiting()) quick()?.f() } else if (hit(4) || hit(5)) { if (!waiting()) sideways()?.f(hit(5) ? 1 : -1) } else if (hit(9) && mode === 'pause') shut(); else if (hit(8) && mode === 'bag') shut();
  } else { pad.dir = 'x'; pad.atk = SET.pad.attack.some(b => b !== null && down[b]) && !(ready > 0); for (let i = 0; i < down.length; i++) if (hit(i)) { const a = ACTS.find(o => o.pad && SET.pad[o.id].includes(i)); if (a && a.id !== 'attack') { press(a.id); if (!live()) break } } }
  pad.was = down;
}
function rumble(k) { if (via !== 'pad' || !SET.rumble) return; try { readPad()?.vibrationActuator?.playEffect?.('dual-rumble', { duration: 90 + 90 * k, strongMagnitude: .5 * k, weakMagnitude: .7 * k })?.catch?.(() => { }) } catch { } }

/* ---------- moving around menus with arrows or a stick ---------- */
let lastAt = null;
const FIRST = ['keepRun', 'cont', 'titleCont', 'go', 'toHub', 'got'], LAST = ['out', 'shutBag', 'back', 'bye'];
/* after a screen is drawn: stay on the same button, or the closest one if it’s used up, or start somewhere useful */
function settle2() {
  if (mode === 'level') { document.activeElement?.blur?.(); return } const all = stops(), el = lastAt && $(lastAt.id); if (!all.length) return;
  if (el && all.includes(el)) return focusOn(el); if (el && $('box').contains(el)) { const d = e => { const q = e.getBoundingClientRect(); return Math.hypot(q.x + q.width / 2 - lastAt.x, q.y + q.height / 2 - lastAt.y) + (LAST.includes(e.id) ? 400 : 0) }; armed = Math.max(armed, performance.now() + 320); /* so a double tap can’t buy the next thing along */ return focusOn(all.sort((a, b) => d(a) - d(b))[0]) }
  const lead = $('board2') ? $('up-' + picked) : $('skills') ? $('n-' + pickN[shown.slice(5)]) : null; if (lead && !$('modal').hidden) return focusOn(lead);
  focusOn(FIRST.map(id => all.find(e => e.id === id)).find(Boolean) || all.find(e => !LAST.includes(e.id) && e.getAttribute('role') !== 'tab') || all.find(e => e.getAttribute('aria-selected') === 'true') || all[0]);
}
const menuRoot = () => $('modal').hidden ? $('title') : $('box');
const stops = () => [...menuRoot().querySelectorAll(via === 'pad' ? 'button:not(:disabled),input,a[href]' : 'button:not(:disabled),input,textarea,a[href]')].filter(e => e.offsetParent !== null && e.id !== 'buyUp');
function focusOn(el) { if (!el) return; el.focus({ preventScroll: true }); (el.closest('.card') || el).scrollIntoView({ block: 'nearest', inline: 'nearest' }); if (el.classList.contains('leaf')) showLeaf(el.id.slice(3)); if (el.classList.contains('skill')) showSkill(el.id.slice(2)); const r = el.getBoundingClientRect(); lastAt = { x: r.x + r.width / 2, y: r.y + r.height / 2, id: el.id } }
function step(dir) {
  const all = stops(); if (!all.length) { if (dir === 'up' || dir === 'down') menuRoot().scrollTop += dir === 'up' ? -90 : 90; return } const now = document.activeElement;
  if (!all.includes(now) && mode === 'level') { /* tilt towards the one you want: left, middle or right */ const c = all.filter(e => e.id.startsWith('pk')); if (dir && c.length) focusOn(dir === 'left' ? c[0] : dir === 'right' ? c[c.length - 1] : c[(c.length - 1) >> 1]); return }
  if (!all.includes(now)) { const same = lastAt && all.find(e => e.id && e.id === lastAt.id); if (same) focusOn(same); else if (mode === 'title' && $('modal').hidden) focusOn($('play')); else settle2(); return } if (!dir) return;
  if (now.type === 'range' && (dir === 'left' || dir === 'right')) { now.value = +now.value + (dir === 'left' ? -10 : 10); now.dispatchEvent(new Event('input', { bubbles: true })); return }
  const a = now.getBoundingClientRect(), flat = dir === 'left' || dir === 'right', sign = dir === 'right' || dir === 'down' ? 1 : -1; let best = null, score = 1e9;
  for (const e of all) { if (e === now) continue; const b = e.getBoundingClientRect(), gap = flat ? (sign > 0 ? b.left - a.right : a.left - b.right) : (sign > 0 ? b.top - a.bottom : a.top - b.bottom); if (gap < -6) continue; const off = flat ? Math.max(0, b.top - a.bottom, a.top - b.bottom) : Math.max(0, b.left - a.right, a.left - b.right), mid = flat ? Math.abs(b.top + b.height / 2 - a.top - a.height / 2) : Math.abs(b.left + b.width / 2 - a.left - a.width / 2); if (flat && off > 0) continue; const v = Math.max(0, gap) + off * 3 + mid * .35; if (v < score) { score = v; best = e } }
  if (best) focusOn(best); else if (!flat) ($('log') || menuRoot()).scrollTop += sign * 90;
}
const turnTab = d => { const t = [...$('box').querySelectorAll('[role=tab]')], i = t.findIndex(e => e.getAttribute('aria-selected') === 'true'); t[(i + d + t.length) % t.length].click() };
/* what the shoulder buttons do on this screen */
function sideways() {
  if ($('modal').hidden) return null;
  if ($('board2')) return { n: 'Next shelf', f: d => { const s = PANTRY.find(o => o.id === picked).s, l = PANTRY.filter(o => o.s === (s + d + SHELVES.length) % SHELVES.length); focusOn($('up-' + (l.find(o => pan(o.id) < o.cost.length && canBuy(o)) || l[0]).id)) } };
  if ($('box').querySelector('[role=tab]')) return { n: 'Change tab', f: turnTab };
  if ($('less')) return { n: 'Show size', f: d => $(d > 0 ? 'more' : 'less').click() };
  if (shown.startsWith('hero-') && $('all')) { const l = rosterIds(), i = l.indexOf(shown.slice(5)); return l.length > 1 ? { n: 'Next character', f: d => { lastAt = null; heroPanel(l[(i + d + l.length) % l.length]) } } : null }
  return null;
}
/* what the top button does: the one thing on this screen you’d otherwise have to go looking for */
function quick() {
  if ($('modal').hidden) return null; const go = (id, n) => $(id) && !$(id).disabled ? { n, f: () => $(id).click() } : null;
  if (mode === 'level') return go('reroll', `Reroll (${p.rerolls})`); if ($('toHub')) return go('again', 'Go again'); if (shown.startsWith('hero-') && $('all')) return go('be', `Play as ${hero(shown.slice(5)).who}`);
  const at = document.activeElement?.id || ''; if (at.startsWith('see-') && at.slice(4) !== META.tool && META.tools[at.slice(4)]) return { n: `Play as ${hero(at.slice(4)).who}`, f: () => { playAs(at.slice(4)); panel('heroes') } }; return null;
}
/* the line of button hints under a menu */
let hintsNow = '';
function padHints() {
  const el = $('hints'), on = via === 'pad' && menuOpen() && !grab; let h = ''; if (on) {
    const add = (b, n) => { h += `<span><kbd>${b}</kbd>${n}</span>` }, now = document.activeElement, box = $('box'), side = sideways(), q = quick(), leaf = now?.classList?.contains('leaf') && PANTRY.find(o => o.id === now.id.slice(3));
    if (now?.classList?.contains('skill')) { if (canTake(shown.slice(5), now.id.slice(2))) add(padName(0), 'Add a point') } else if (leaf) { const c = leaf.cost[pan(leaf.id)]; if (c && canBuy(leaf) && META.pearls >= c) add(padName(0), 'Buy') } else if (now?.type === 'range') add('Left / Right', 'Change'); else if (mode === 'level' && !now?.id?.startsWith('pk')) add('Left stick', 'Pick a perk'); else if (now?.tagName === 'BUTTON') add(padName(0), 'Choose');
    if (q) add(padName(3), q.n); if (side) add(`${padName(4)} / ${padName(5)}`, side.n); if ($('board2')) add('Right stick', 'Look around'); else if (!$('modal').hidden && (box.scrollHeight > box.clientHeight + 8 || $('log')?.scrollHeight > $('log')?.clientHeight + 8)) add('Right stick', 'Scroll'); if (LAST.concat('got', 'go').some(id => $(id)?.offsetParent) && !$('modal').hidden) add(padName(1), 'Back') }
  if (h !== hintsNow) { hintsNow = h; el.innerHTML = h; el.hidden = !h }
}
function goBack() { if (waiting()) return; for (const id of ['keepRun', 'back', 'out', 'shutBag', 'bye', 'got', 'go', 'toHub']) if ($(id) && !$('modal').hidden && $(id).offsetParent) { if (id === 'go' && mode !== 'pause' && !$('ctl')) continue; $(id).click(); return } }

/* ---------- settings screen ---------- */
let redraw = null;
const slider = (id, n, v, lo) => `<label for="${id}">${n}</label><input type="range" id="${id}" min="0" max="100" step="5" value="${Math.round(v * 100)}"><output id="${id}V">${sayPct(id, v)}</output>`;
const sayPct = (id, v) => v <= 0 && id !== 'setOwn' ? 'Off' : Math.round(v * 100) + '%';
function settings(back) {
  const was = mode; redraw = null; const on = { back: () => { mode = was; back() }, binds: () => controls(() => { mode = was; settings(back) }) };
  const flip = (id, k, n, d) => { on[id] = () => { SET[k] = !SET[k]; keepSet(); $(id).textContent = SET[k] ? 'On' : 'Off'; $(id).setAttribute('aria-pressed', SET[k]) }; return `<span>${n}<small>${d}</small></span><button id="${id}" class="quiet" aria-pressed="${SET[k]}">${SET[k] ? 'On' : 'Off'}</button><i></i>` };
  const NUMS = [['all', 'All of them'], ['crit', 'Critical hits only'], ['off', 'None']]; for (const [k] of NUMS) on['num-' + k] = () => { SET.nums = k; keepSet(); for (const [q] of NUMS) $('num-' + q).setAttribute('aria-pressed', q === k) };
  dialog(`<div class="head"><h2>Settings</h2><button id="back">Done</button></div><h3>Sound</h3><div class="sets">${slider('setSfx', 'Sound effects', SET.sfx)}${slider('setMusic', 'Music', SET.music)}<span>Use soundposts<small>This replaces the sound effects with clips from the chat.</small></span><div class="pickone"><button id="postsOn" class="quiet" aria-pressed="${SET.posts}">On</button><button id="postsOff" class="quiet" aria-pressed="${!SET.posts}">Off</button></div></div>
  <h3>Picture</h3><div class="sets">${slider('setShake', 'Screen shake', SET.shake)}${slider('setOwn', '<span>Player effect visibility<small>Lower this if your shots and abilities make it hard to see.</small></span>', SET.own)}<span>Damage numbers</span><div class="pickone">${NUMS.map(([k, n]) => `<button id="num-${k}" class="quiet" aria-pressed="${SET.nums === k}">${n}</button>`).join('')}</div><span>Live chat</span><div class="pickone"><button id="chatOn" class="quiet" aria-pressed="${SET.chat}">On</button><button id="chatOff" class="quiet" aria-pressed="${!SET.chat}">Off</button></div>${flip('setAim', 'aim', 'Show where you’ll attack', 'An outline shows the area your next attack will hit.')}${flip('setWear', 'wear', 'Show items on your character', 'Some gear and curios change how you look.')}${flip('setDot', 'dot', 'Show your hitbox', 'A dot on your face shows the exact spot where shots can hit you.')}</div>
  <h3>Playing</h3><div class="sets">${flip('setCount', 'count', 'Countdown after menus', 'Gives you a moment before a fight starts moving again.')}${flip('setRumble', 'rumble', 'Controller vibration', 'Your controller shakes when you get hurt.')}</div><div class="row"><button id="binds" class="quiet">Controls</button></div>`, on);
  $('box').scrollTop = 0; const link = (id, k, f) => { $(id).oninput = () => { SET[k] = $(id).value / 100; $(id + 'V').textContent = sayPct(id, SET[k]); keepSet(); f?.() } }; link('setSfx', 'sfx', () => as('hit').snd(660, .1)); link('setMusic', 'music'); link('setShake', 'shake', () => bump(7)); link('setOwn', 'own'); for (const v of [true, false]) $(v ? 'postsOn' : 'postsOff').onclick = () => { SET.posts = v; keepSet(); wakeAudio(); $('postsOn').setAttribute('aria-pressed', v); $('postsOff').setAttribute('aria-pressed', !v); if (v) setTimeout(() => as('tako').snd(660, .1), 250); else as('tako').snd(660, .1) }; for (const v of [true, false]) $(v ? 'chatOn' : 'chatOff').onclick = () => { SET.chat = v; keepSet(); $('chatOn').setAttribute('aria-pressed', v); $('chatOff').setAttribute('aria-pressed', !v) };
}

/* ---------- controls: shown once at the very start, and from any pause menu ---------- */
function controls(back) {
  if (mode !== 'title') mode = mode === 'play' || mode === 'pause' ? 'pause' : 'menu'; back = back || shut; redraw = () => controls(back); const t = isTouch(), H = tool(), pd = via === 'pad', nm = id => (pd ? SET.pad[id].map(b => b === null ? 0 : padName(b)) : SET.keys[id].map(c => c === null ? 0 : keyName(c))).filter(Boolean).join(' or ');
  const move = ['up', 'left', 'down', 'right'].map(id => keyName(SET.keys[id][0])).join(' '), sp = `Every character has a special attack of their own, and yours is ${H.special}. It costs energy, and you gain energy by hitting foes.`, atk = 'Every third swing is a stronger one.', slide = 'Slide out of the way of an attack. Nothing can hurt you while you’re sliding.', tea = 'Drink some boba to heal yourself. You can only carry a few at a time.', act = 'Use this to talk to people, pick things up and walk through gates.';
  const rows = t ? [['Drag', 'Move', 'Put your thumb anywhere on the left side of the screen and drag it to walk around.'], ['Swing', 'Attack', `Hold this down to attack the closest foe. ${atk}`], ['Slide', 'Slide', slide], [H.short, 'Special attack', sp], ['Boba', 'Drink boba', tea], ['Yellow button', 'Interact', act], ['Tap a curio', 'Check a curio', 'Tap any of the curios in the corner to see what it does.']]
    : [[pd ? 'Left stick' : move, 'Move', pd ? 'You can use the directional buttons if you prefer.' : 'You can also use the arrow keys, unless you’ve changed them.'], [nm('attack'), 'Attack', pd ? `Hold it down to keep attacking. You’ll aim at the closest foe, or wherever you push the right stick. If there’s something next to you that you can knock around, it goes the way you push either stick. ${atk}` : `Hold it down to keep attacking. A mouse button attacks wherever you point, and a key aims for you. If there’s something next to you that you can knock around, an arrow shows which way it will go. ${atk}`], [nm('slide'), 'Slide', slide], [nm('special'), 'Special attack', sp], [nm('tea'), 'Drink boba', tea], [nm('use'), 'Interact', act], [nm('build'), 'See your build', pd ? 'This shows you everything you’ve picked up on this run.' : 'This shows you everything you’ve picked up on this run. You can also point at a curio in the corner to see what it does.'], [pd ? nm('pause') : nm('pause') + ' or Esc', 'Pause', 'You can come back to this list from the pause menu.']];
  dialog(`<h2>Controls</h2><p class="danger"><i></i>Anything red with a white edge will hurt you.</p><p style="margin:8px 0 4px">Your character’s face is their hitbox. Enemy shots and beams only hurt you if they hit your face, and they pass through the rest of your body. You can still get hurt when a foe runs into you, or when you stand on a red part of the floor.</p><div class="ctl">${rows.map(r => `<kbd>${esc(r[0])}</kbd><div><b>${r[1]}</b><small>${r[2]}</small></div>`).join('')}</div><div class="row"><button id="got">Got it</button><button id="change" class="quiet">Change the controls</button></div>`, { got: () => { redraw = null; back() }, change: () => binds(via === 'pad' ? 'pad' : 'keys', () => controls(back)) });
}

/* ---------- changing a key or a button ---------- */
let grab = null, grabMsg = '';
function binds(dev, back) {
  redraw = null; if (!$('grabMsg')) $('box').scrollTop = 0; const isPad = dev === 'pad', on = { back: () => { grab = null; grabMsg = ''; back() }, 'tab-keys': () => { grab = null; grabMsg = ''; binds('keys', back) }, 'tab-pad': () => { grab = null; grabMsg = ''; binds('pad', back) }, reset: () => { grab = null; SET[dev] = freshBinds(dev); keepSet(); grabMsg = 'Everything is back to how it was at the start.'; binds(dev, back) } };
  const list = ACTS.filter(a => a[dev]), cell = (a, i) => { const id = `b-${a.id}-${i}`, wait = grab && grab.act === a.id && grab.slot === i, v = SET[dev][a.id][i]; on[id] = () => { grab = { dev, act: a.id, slot: i, back }; grabMsg = isPad ? `Press a button on your controller for “${a.n}”.` : `Press a key or a mouse button for “${a.n}”. You can press Esc to cancel.`; binds(dev, back); $(id).focus({ preventScroll: true }) }; return `<button id="${id}" class="quiet ${wait ? 'wait' : ''}" aria-label="${a.n}, ${i ? 'second' : 'first'} choice: ${esc((isPad ? padName : keyName)(v))}">${wait ? 'Press one now' : esc((isPad ? padName : keyName)(v))}</button>` };
  const y = $('box').scrollTop; dialog(`<div class="head"><h2>Change the controls</h2><button id="back">Done</button></div>${tabs(dev, [['keys', 'Keyboard and mouse'], ['pad', 'Controller']])}<p id="grabMsg" role="status" style="margin-top:14px">${esc(grabMsg) || (isPad ? pad.blocked ? 'This page isn’t allowed to use controllers, because of a rule set by the site it’s on. The downloaded copy of the game doesn’t have that problem.' : pad.seen ? 'Your controller is connected. Choose something to change, and then press the button you’d like to use for it.' : 'Connect a controller and press any button on it to get started.' : 'Choose something to change, and then press the key or mouse button you’d like to use for it.')}</p>
  <div class="binds">${list.map(a => `<b>${a.n}</b>${cell(a, 0)}${cell(a, 1)}`).join('')}</div>${isPad ? '<p style="margin-top:14px">You always move with the left stick or the directional buttons, and aim with the right stick.</p>' : '<p style="margin-top:14px">Esc always opens the pause menu, even if you change the other key for it.</p>'}<div class="row"><button id="reset" class="quiet">Put everything back</button></div>`, on); $('box').scrollTop = y;
}
/* a key can only do one thing, so if it was in use the two trade places */
function took(code) {
  const { dev, act, slot, back } = grab, mine = SET[dev][act], old = mine[slot]; grab = null; let other = null; const nm = dev === 'pad' ? padName : keyName, name = id => ACTS.find(a => a.id === id).n;
  for (const id in SET[dev]) SET[dev][id].forEach((c, i) => { if (c === code && !(id === act && i === slot)) { SET[dev][id][i] = old; other = id } }); mine[slot] = code; keepSet();
  grabMsg = other && other !== act ? `${nm(code)} is now “${name(act)}”. It used to be “${name(other)}”, which is now on ${SET[dev][other].filter(c => c !== null).map(nm).join(' and ') || 'nothing. You’ll need to choose something for it'}.` : `${nm(code)} is now “${name(act)}”.`;
  armed = performance.now() + 250; binds(dev, back); $(`b-${act}-${slot}`)?.focus({ preventScroll: true });
}
function grabKey(e) { /* the keyboard half; Esc cancels, and keys the browser needs are left alone */
  e.preventDefault(); if (e.repeat) return; if (e.code === 'Escape') { const { dev, back } = grab; grab = null; grabMsg = 'Nothing was changed.'; binds(dev, back); return }
  if (grab.dev === 'pad') return; if (!e.code || /^(Control|Alt|Meta|Tab|F\d|CapsLock|ContextMenu|OS)/.test(e.code)) { grabMsg = 'That key can’t be used in the game. Please try a different one.'; $('grabMsg').textContent = grabMsg; return } took(e.code);
}
const MOUSE = ['Mouse0', 'Mouse1', 'Mouse2', 'Mouse3', 'Mouse4'];
let hintT = 0;
addEventListener('pointerdown', e => { if (!grab || grab.dev !== 'keys' || e.pointerType === 'touch') return; e.preventDefault(); e.stopPropagation(); if (MOUSE[e.button]) took(MOUSE[e.button]) }, true);
addEventListener('contextmenu', e => { if (e.target.closest?.('#modal') && !/TEXTAREA|INPUT/.test(e.target.tagName)) e.preventDefault() });
for (const n of ['mousedown', 'mouseup', 'auxclick']) addEventListener(n, e => { if (e.button > 2) e.preventDefault() });

/* ---------- a curio’s name and effect when you point at it ---------- */
let overT = 0, overId = '', tapTip = 0;
function curioTip(dt) {
  const el = $('tip'); let id = ''; if (mode === 'play' && (tapTip > 0 || (via === 'key' && !isTouch()))) for (const c of $('curios').children) { const r = c.getBoundingClientRect(); if (mouse.x >= r.left && mouse.x <= r.right && mouse.y >= r.top && mouse.y <= r.bottom) id = c.dataset.c }
  if (tapTip > 0) tapTip -= dt; if (id !== overId) { overId = id; overT = 0 } else overT += dt; const show = id && (tapTip > 0 || overT > .12); el.hidden = !show; if (!show) return;
  if (el.dataset.k !== id) { const o = CUR_BY[id] || Object.values(STARTERS).find(s => s.id === id); el.dataset.k = id; el.innerHTML = `<b style="color:${o.r === undefined ? '#ffa2c0' : RARE[o.r][1]}">${o.n}</b><small>${id === p.loan ? 'Borrowed for this level' : o.r === undefined ? 'Starter item' : RARE[o.r][0] + ' curio'}</small><span>${tx(o.d)}</span>` }
  /* always in the same place, right above the row of curios */ el.style.bottom = innerHeight - $('curios').getBoundingClientRect().top + 10 + 'px';
}

/* ---------- what beat you ---------- */
let acting = null;
const named = (k, elite) => { const o = FOES[k]; if (!o) return 'something'; if (o.boss) return o.n.split(',')[0].replace(/^The /, 'the '); const n = o.n; return (elite ? 'a crowned ' : /^[AEIOU]/.test(n) ? 'an ' : 'a ') + n };
const cap = s => s[0].toUpperCase() + s.slice(1), own = n => n + (/s$/.test(n) ? '’' : '’s');
function blame(by, how) { /* remembers who hurt you, how, and how much in all */
  const f = by && by.kind ? by : null; if (how === 'thorn') return { k: 'thorn', t: 'You ran into some thorns.' }; if (how === 'dance') return { k: 'other', t: 'You were standing on the wrong tile.' }; if (how === 'lime') return { k: by.kind, t: 'You stepped out of the light.' }; if (how === 'vent') return { k: 'vent', t: levOf(A) === 18 ? 'A campfire flared up while you were standing on it.' : 'You were standing on one of the floor’s stars when it went off.' }; if (!f && how === 'zone') return { k: 'other', t: 'You were standing in one of the red circles.' }; if (!f) return { k: 'other', t: 'You were hit by something that was still in the air.' };
  const n = named(f.kind, f.elite), mv = f.move?.[0];
  return { k: f.kind, t: how === 'shot' ? `You were hit by a shot from ${n}.` : how === 'flood' ? 'You weren’t standing on a cloud when the flood came.' : how === 'beam' ? `${cap(own(n))} beam caught you.` : how === 'zone' ? `You were standing where ${own(n)} attack landed.` : f.kind === 'berry' ? `${cap(n)} exploded right next to you.` : f.dashT > 0 || mv === 'charge' || ['bag', 'tin', 'whisk'].includes(f.kind) ? `${cap(n)} charged into you.` : mv === 'slam' || mv === 'hop' || f.hopT > 0 || ['cube', 'ebi', 'orep', 'skip'].includes(f.kind) ? `${cap(n)} landed on you.` : `${cap(n)} hit you up close.` };
}
function noteHurt(d, by, how) { const b = blame(by, how); (p.hurts ??= {})[b.k] = (p.hurts[b.k] || 0) + d; p.fell = { ...b, d } }

/* ---------- past runs ---------- */
const buildOf = () => ({ tool: p.tool, cup: p.cup, gear: { ...p.gear }, perks: { ...p.perks }, more: { ...p.more }, cur: [...p.cur], star: p.star ? 1 : 0, x: Object.keys(X), b: BLENDS.filter(b => S.b[b.id]).map(b => b.id) });
const rankOf = (k, n) => k.max > 1 ? `<div class="pips" aria-label="Rank ${n} of ${k.max}">${Array.from({ length: k.max }, (_, i) => `<i class="${i < n ? 'f' : ''}"></i>`).join('')}</div>` : '';
/* one way to lay out a build, for the run you’re on, the one that just ended, and old ones. Ids that no longer exist are skipped. */
function buildView(b, loan) {
  const H = hero(b.tool), cur = b.cur.filter(id => CUR_BY[id]), perks = PERKS.filter(k => b.perks[k.id]), xs = b.x.map(k => FAMILY[k] || COMBOS.find(c => c.id === k)).filter(Boolean), bl = BLENDS.filter(q => b.b.includes(q.id)), none = '<p>There’s nothing here yet.</p>'; buildShown = { ...b, loan };
  return `<canvas class="me" data-draw="me:1" data-w="150" data-h="150" role="img" aria-label="${H.n} wearing this gear"></canvas><h3>Gear</h3><div class="cards tight">${Object.keys(SLOT_NAME).map(s => GEAR_BY[b.gear[s]] ? gearCard(b.gear[s], '', 'on') : `<div class="card shut"><b>No ${SLOT_NAME[s].toLowerCase()}</b></div>`).join('')}</div>
  <h3>Curios (${cur.length})</h3><div class="cards tight">${(b.star ? curioCard(STARTERS[H.id]) : '') + (loan ? curioCard(CUR_BY[loan], '<small class="how">You’re borrowing this one until the end of the level.</small>') : '') + cur.map(id => curioCard(CUR_BY[id])).join('') || none}</div>
  ${xs.length ? `<h3>Combos</h3><div class="cards tight">${xs.map(o => `<div class="card on"><b>${o.n}</b><small>${o.d}</small></div>`).join('')}</div>` : ''}
  <h3>Perks</h3><div class="cards tight">${ENDLESS.filter(k => b.more?.[k.id]).map(k => `<div class="card on"><b>${k.n}</b><small>Taken ${b.more[k.id]} time${b.more[k.id] === 1 ? '' : 's'}</small></div>`).join('')}${perks.map(k => `<div class="card"><b>${k.n}</b>${rankOf(k, b.perks[k.id])}<small>${perkText(k, 0, b.perks[k.id], H, b.tool)}</small></div>`).join('') || none}</div>${bl.length ? `<h3>Duets</h3><div class="cards tight">${bl.map(q => `<div class="card on"><b>${q.n}</b><small>${tx(q.d, H)}</small></div>`).join('')}</div>` : ''}`;
}
const RUN_CAP = 10, pastRuns = () => { const l = store.get('runs'); return Array.isArray(l) ? l.filter(r => r && r.b && Array.isArray(r.b.cur) && Array.isArray(r.b.x) && Array.isArray(r.b.b) && r.b.gear && r.b.perks && TOOLS.some(t => t.id === r.b.tool)).slice(0, RUN_CAP) : [] };
function keepRun(won, bank) {
  const r = lastRun = { at: Date.now(), m: p.mode, won: won ? 1 : 0, where: p.mode === 'main' ? stage.side ? sideName(stage.side, stage.nite) : `${A.name}, room ${stage.st + 1}${p.loop ? ` of loop ${p.loop}` : ''}` : p.mode === 'rush' ? `${p.tour} of ${tourList().length} bosses` : clock(p.clock), lv: p.lv, time: Math.round(p.time), kills: p.kills, bank, steep: p.steep || 0, el: p.elite || 0, by: won ? '' : p.fell?.final ? p.fell.t : '', b: buildOf(), dl: { ...p.dealt } }; if (p.time < 15 && !won) return;
  store.set('runs', [r, ...pastRuns()].slice(0, RUN_CAP));
}
const resultOf = r => r.m === 'endless' ? 'The Endurance Stream' : r.m === 'rush' ? r.won ? 'Won the Rematch' : 'The Rematch' : r.el === 2 ? 'Beat Miko in Elite Mode' : r.el ? 'Beat Miko' : r.won ? 'Saved the show' : r.by ? 'Lost' : 'Ended early';
const dayOf = t => { try { return new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) } catch { return '' } };
function runsView(on) {
  const l = pastRuns(); l.forEach((r, i) => { on['run-' + i] = () => runPanel(i) }); return `<p style="margin-top:14px">${l.length ? l.length === 1 ? 'This is your most recent run.' : `These are your last ${l.length} runs, with the newest one first.` : 'Your runs will show up here once you’ve finished one.'}</p><div class="cards">${l.map((r, i) => `<div class="card ${r.won ? 'on' : ''}"><canvas data-draw="hero:${r.b.tool}" data-w="120" data-h="92"></canvas><b>${resultOf(r)}</b><small>${hero(r.b.tool).who} · ${dayOf(r.at)}</small><small>${r.m === 'endless' ? `Lasted ${esc(r.where)}` : `${esc(r.where)} · ${clock(r.time)}`}</small>${r.by ? `<small class="how">${esc(r.by)}</small>` : ''}<button id="run-${i}">See the build</button></div>`).join('')}</div>`;
}
function runPanel(i) {
  const r = pastRuns()[i]; if (!r) return panel('runs'); dialog(`<div class="head"><div class="talk"><h2>${resultOf(r)}</h2><p>${hero(r.b.tool).who} · ${dayOf(r.at)}${r.steep ? ` · ${show(r.steep)}` : ''}</p></div><button id="back">Back</button></div>${r.by ? `<p style="margin-top:12px">${esc(r.by)}</p>` : ''}<div class="sum"><div><b>${r.m === 'main' ? clock(r.time) : esc(r.where)}</b>${r.m === 'main' ? 'time' : r.m === 'rush' ? 'beaten' : 'lasted'}</div>${r.m === 'main' ? `<div><b style="font-size:19px">${esc(r.where)}</b>last room</div>` : ''}<div><b>${r.lv}</b>level</div><div><b>${r.kills}</b>foes beaten</div><div><b>+${r.bank}</b>coins</div></div>${shareRow()}${dealtView(r.dl, r.b.tool)}${buildView(r.b)}`, { back: () => panel('runs'), ...shareOn(() => r) }, true); $('box').scrollTop = 0; $('back').focus({ preventScroll: true });
}
