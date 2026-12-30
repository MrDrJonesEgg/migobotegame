/* Penlight Knights: capsule toys, which are something to spend coins on late in the game. Aqua's shop is next to Cecilia's.
   META.toys remembers how many of each toy you have, by number. TOYS and TOY_SETS are in capsules-text.js.
   Every roll is separate: the odds never change, and nothing is guaranteed. That's on purpose, so please don't add a pity timer. */
const TOY_TIERS = [null, { n: 'Common', c: '#c9d6dc', sell: 10, p: .56 }, { n: 'Uncommon', c: '#8fe0a0', sell: 20, p: .26 }, { n: 'Rare', c: '#7cc4ff', sell: 40, p: .13 }, { n: 'Super Rare', c: '#d79bff', sell: 75, p: .045 }, { n: 'SSR', c: '#ffd257', sell: 250, p: .005 }];
const TOY_COST = 50, TOY_TEN = 450, toysOf = TOY_TIERS.map((_, r) => TOYS.map((t, i) => t[2] === r ? i : -1).filter(i => i >= 0));
/* what a finished set gives you, by the rarest toy in it. The totals are close to what all of the trading cards give */
const TOY_BUFFS = {
  h: [[0, 2, 3, 5, 6, 8], n => `${n} more max health`], d: [[0, .3, .4, .7, 1.2, 2], n => `${n}% more damage`], c: [[0, .5, .8, 1, 1.5, 2.5], n => `${n}% more coins`],
  k: [[0, .2, .3, .5, .8, 1.5], n => `a ${n}% higher critical chance`], s: [[0, .2, .3, .5, .8, 1.5], n => `${n}% faster swings`], m: [[0, .2, .3, .4, .6, 1], n => `${n}% faster movement`], p: [[1, 1, 1, 1, 1, 1], () => 'one more free item at every one of Cecilia’s stalls']
};
const toyN = i => META.toys?.[i] || 0, setHas = s => s[2].filter(toyN).length, setFull = s => s[2].every(toyN), setBuff = s => TOY_BUFFS[s[1]][0][Math.max(...s[2].map(i => TOYS[i][2]))], buffText = s => TOY_BUFFS[s[1]][1](setBuff(s)), toySet = i => TOY_SETS.find(s => s[2].includes(i));
const toyGive = k => +TOY_SETS.reduce((a, s) => a + (s[1] === k && setFull(s) ? setBuff(s) : 0), 0).toFixed(1), padoruPrize = () => toyGive('p') > 0;
const toyText = i => TOYS[i][1] || `This is number ${toySet(i)[2].indexOf(i) + 1} of the ${toySet(i)[2].length} Padorus.`;

/* ---------- rolling and selling ---------- */
function rollToy() { let x = Math.random(); for (let r = 5; r > 1; r--) { if (x < TOY_TIERS[r].p) return pick(toysOf[r]); x -= TOY_TIERS[r].p } return pick(toysOf[1]) }
let lastToys = null, toyAt = null, toyTab = 'roll', toyShow = 1, toySure = '', sureAt = 0;
/* 'Press again' buttons ignore the first half second, so that clicking quickly can't go straight through the warning */
const askSure = k => { toySure = k; sureAt = performance.now() }, isSure = k => toySure === k && performance.now() - sureAt > 500;
function buyToys(n) {
  const cost = n === 10 ? TOY_TEN : TOY_COST * n; if (META.pearls < cost || runFirst(() => panel('toys'))) return false; META.pearls -= cost; META.toys ??= {}; const full = new Set(TOY_SETS.filter(setFull)), got = [];
  for (let i = 0; i < n; i++) { const t = rollToy(), fresh = !toyN(t); META.toys[t] = toyN(t) + 1; got.push([t, fresh]) }
  countUp('toys', n); lastToys = { got, done: TOY_SETS.filter(s => setFull(s) && !full.has(s)) }; const best = Math.max(...got.map(q => TOYS[q[0]][2])); recalcHub(); save(); refreshHub();
  if (best === 5) as('mad').tune(523, 659, 784, 1047, 1319, 1568); else if (best === 4) as('chest').tune(587, 740, 880, 1175); else as('gear').tune(440, 554, 659)
}
/* buffs count right away, even while you're still in the plaza */
const recalcHub = () => { if (p && stage.type === 'hub') { recalc(); p.hp = S.hp } };
function sellToy(i, n, more) { n = Math.min(n, toyN(i)); if (n <= 0) return 0; const v = n * TOY_TIERS[TOYS[i][2]].sell; META.toys[i] -= n; if (!META.toys[i]) delete META.toys[i]; META.pearls += v; if (more) return v; recalcHub(); save(); refreshHub(); as('coin').snd(1100, .08, 'sine', .06, 1600); return v }
const extraToys = () => TOYS.reduce((a, t, i) => a + Math.max(0, toyN(i) - 1) * TOY_TIERS[t[2]].sell, 0);

/* ---------- pictures ---------- */
PICS.aqua = { w: TOY_SHEET.folk[0], h: TOY_SHEET.folk[1], n: 1, s: .1, im: null, hot: null, ox: TOY_SHEET.folk[2], oy: TOY_SHEET.folk[3] };
{ const im = new Image(); picsLeft++; im.onload = () => { PICS.aqua.im = im; picReady() }; im.onerror = picReady; im.src = TOY_SHEET.src;
  /* the menu shows hundreds at once, so it uses the sheet as a background picture instead of drawing each one */
  const b = atob(TOY_SHEET.src.split(',')[1]), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); const use = u => document.documentElement.style.setProperty('--toys', `url(${u})`), url = URL.createObjectURL(new Blob([a], { type: 'image/webp' })), test = new Image(); use(url); test.onerror = () => use(TOY_SHEET.src); /* some sites don't allow blob pictures */ test.src = url }
const toyPic = (i, z = 1) => { const [w, h, x, y] = TOY_SHEET.at[i]; return `<i class="toy" style="width:${w * z}px;height:${h * z}px;background-size:${TOY_SHEET.w * z}px ${TOY_SHEET.h * z}px;background-position:${-x * z}px ${-y * z}px"></i>` };
const toyStars = r => `<em style="color:${TOY_TIERS[r].c}" aria-label="${TOY_TIERS[r].n}">${'★'.repeat(r)}</em>`;
FOLK.aqua = { n: 'Aqua', role: 'the capsule machine', lines: [[() => padoruPrize(), 'You got all of the Padorus? I’ve been trying to do that for three years!'], [m => Object.keys(m.toys || {}).length >= 300, 'Your shelf must be huge by now. Can I come over and look at it?'], [m => Object.keys(m.toys || {}).some(i => TOYS[i][2] === 5), 'You got an SSR! I’m really happy for you, and I’m only a little bit jealous.'], [m => (m.n?.toys || 0) >= 100, 'I always say that I’ll stop after one more. I’ve said it eleven times today.'], [m => (m.n?.toys || 0) > 0, 'Did you come back for another turn? The next one could be the good one!'], [() => 1, 'Hi there! You put coins in, you turn the handle, and a toy comes out. I love this machine.']] };
FOLK_ART.aqua = t => { const b = Math.sin(t * 2.4) * .02; g.save(); squash(1 - b, 1 + b, 27); pic('aqua', 60, 27); g.restore() };

/* ---------- the shop in the plaza ---------- */
PLACE.toys = shopArt('#d8589a', '#f29ac4', 'Capsules', () => { ell(0, 0, 13, 13, INK); g.fillStyle = '#ff6b9d'; g.beginPath(); g.arc(0, 0, 10.5, Math.PI, 0); g.fill(); g.fillStyle = '#fff6e4'; g.beginPath(); g.arc(0, 0, 10.5, 0, Math.PI); g.fill(); line(INK, 2.4, -11, 0, 11, 0) }, t => {
  box('#e2483f', -26, -14, 52, 16, 3); box('#fff6e4', -9, -11, 18, 10, 2); ell(0, -6, 3.4, 3.4, '#5a6375'); ell(0, -32, 25, 22, '#dff2ff'); for (let i = 0; i < 11; i++) { const x = (hash(i, 3) - .5) * 38, y = -22 - hash(i, 9) * 20 * (1 - Math.abs(x) / 26); ell(x, y, 5, 5, HUES[i % HUES.length]); ell(x, y + 2, 4.4, 2.6, '#ffffffaa') } g.globalAlpha = .35 + Math.sin(t * 2) * .1; ell(-9, -41, 7, 5, '#fff'); g.globalAlpha = 1 });
HUB_THINGS.push({ r: 74, ty: 50, build: 1, id: 'toys', place: 'toys', folk: 'aqua', x: 1790, y: 292, fx: 66, act: () => { toyTab = 'roll'; lastToys = null; panel('toys') } });

/* ---------- the menu ---------- */
function toysView(on) {
  const have = TOYS.filter((_, i) => toyN(i)).length, go = (id, f) => { on[id] = () => { toySure = ''; if (f() === false) return; panel('toys'); /* a button that has just turned off can't keep the focus */ [id, 'toy1', 'out'].map($).find(b => b && !b.disabled)?.focus({ preventScroll: true }) } }, all = TOYS.reduce((a, _, i) => a + toyN(i), 0);
  for (const [k] of [['roll'], ['list'], ['sets']]) go('tt-' + k, () => { toyTab = k; $('box').scrollTop = 0 });
  const top = greet('aqua') + `<div class="tabs" role="tablist">${[['roll', 'Capsule machine'], ['list', 'My toys'], ['sets', 'Sets']].map(([k, n]) => `<button id="tt-${k}" role="tab" aria-selected="${toyTab === k}">${n}</button>`).join('')}</div>`;
  if (toyTab === 'list') return top + toyList(on, go, have, all); if (toyTab === 'sets') return top + toySetsView();
  go('toy1', () => buyToys(1)); go('toy10', () => buyToys(10)); const L = lastToys;
  return top + `<p class="toynote"><b>This is meant for late in the game.</b> The toys only give very small bonuses, so early on it’s a waste of coins. Buy everything that you want from Korone first.</p>
  <div class="row"><button id="toy1" ${META.pearls < TOY_COST ? 'disabled' : ''}>1 capsule for ${TOY_COST} coins</button><button id="toy10" ${META.pearls < TOY_TEN ? 'disabled' : ''}>10 capsules for ${TOY_TEN} coins</button></div>
  <div class="toygot${L?.got.length === 1 ? ' one' : ''}" aria-live="polite">${L ? L.got.map(([i, fresh], k) => { const [n, , r] = TOYS[i]; return `<div class="toycard t${r}" style="--c:${TOY_TIERS[r].c};animation-delay:${k * 70}ms">${fresh ? '<u>New</u>' : ''}<span>${toyPic(i, L.got.length === 1 ? 1.5 : 1)}</span><b>${n}</b>${toyStars(r)}<small>${fresh ? (L.got.length === 1 ? toyText(i) : TOY_TIERS[r].n) : `You have ${toyN(i)}`}</small></div>` }).join('') : ''}</div>
  ${L ? L.done.map(s => `<p class="toydone">You finished the set “${s[0]}”! You have ${buffText(s)} while you own all of it.</p>`).join('') : ''}
  <h3>What’s in the machine</h3><div class="toyodds">${TOY_TIERS.map((t, r) => r ? `<div style="--c:${t.c}">${toyStars(r)}<b>${t.n}</b><small>${+(t.p * 100).toFixed(1)}% chance</small><small>${toysOf[r].filter(toyN).length} of ${toysOf[r].length} found</small><small>Sells for ${t.sell}</small></div>` : '').join('')}</div>
  <p class="cardmore">Every capsule has the same odds, and you can get the same toy more than once. You’ve opened ${META.n.toys || 0} so far.</p>`
}
function toyList(on, go, have, all) {
  for (let r = 0; r < 7; r++) go('tr-' + r, () => { toyShow = r; toyAt = null }); const ids = TOYS.map((_, i) => i).filter(i => toyShow === 6 ? toyN(i) > 1 : toyShow ? TOYS[i][2] === toyShow : toyN(i)), extra = extraToys(), i = toyAt !== null && toyN(toyAt) ? toyAt : null;
  for (const k of ids) if (toyN(k)) on['toy-' + k] = () => { if (toyAt === k && $('toysell')) return $('toysell').focus({ preventScroll: true }); /* pressing the same toy again goes to its sell button, which saves a lot of steps on a controller */ toyAt = k; toySure = ''; if ($('toyall')) $('toyall').textContent = 'Sell every duplicate'; showToy(1) };
  on.toyall = () => { if (runFirst(() => panel('toys'))) return; if (toySure !== 'all') { askSure('all'); panel('toys'); return $('toyall')?.focus({ preventScroll: true }) } if (!isSure('all')) return; toySure = ''; for (let k = 0; k < TOYS.length; k++) if (toyN(k) > 1) sellToy(k, toyN(k) - 1, 1); save(); refreshHub(); as('coin').snd(1100, .08, 'sine', .06, 1600); panel('toys') };
  after0(() => showToy());
  return `<p style="margin-top:14px">You’ve found ${have} of the ${TOYS.length} toys, and you own ${all} in total.${extra ? ` Your duplicates are worth ${extra} coins.` : ''}</p>${extra ? `<div class="row" style="margin-top:8px"><button id="toyall" class="quiet">${toySure === 'all' ? `Press again to sell them all for ${extra} coins` : 'Sell every duplicate'}</button></div>` : ''}
  <div class="toypick">${[[1], [2], [3], [4], [5]].map(([r]) => `<button id="tr-${r}" aria-pressed="${toyShow === r}">${TOY_TIERS[r].n}<small>${toysOf[r].filter(toyN).length} of ${toysOf[r].length}</small></button>`).join('')}<button id="tr-0" aria-pressed="${toyShow === 0}">All that I own<small>${have}</small></button><button id="tr-6" aria-pressed="${toyShow === 6}">Duplicates<small>${TOYS.filter((_, k) => toyN(k) > 1).length}</small></button></div>
  <div class="toyshelf"><div class="toygrid" id="toygrid">${ids.length ? ids.map(k => { const n = toyN(k), r = TOYS[k][2]; return n ? `<button class="toytile" id="toy-${k}" style="--c:${TOY_TIERS[r].c}" aria-label="${TOYS[k][0]}, you have ${n}"><span>${toyPic(k, .8)}</span>${n > 1 ? `<u>×${n}</u>` : ''}</button>` : `<div class="toytile none" style="--c:${TOY_TIERS[r].c}">???</div>` }).join('') : `<p>${toyShow === 6 ? 'You don’t have any duplicates.' : 'You don’t have any toys yet.'}</p>`}</div><aside class="rinfo" id="toyinfo" aria-live="polite"><p>${have ? 'Choose a toy to see what it is.' : 'The toys that you find will be on this shelf.'}</p></aside></div>`
}
/* the panel next to the shelf. Only this part changes when you pick a toy, so the shelf keeps its place */
function showToy(tap) {
  const el = $('toyinfo'), i = toyAt; if (!el || i === null || !toyN(i)) return; const [n, , r] = TOYS[i], t = TOY_TIERS[r], c = toyN(i), s = toySet(i); for (const e of $('toygrid').children) e.classList.toggle('sel', e.id === 'toy-' + i);
  el.innerHTML = `<div class="toybig" style="--c:${t.c}">${toyPic(i, 1.7)}</div><h2>${n}</h2><p>${toyStars(r)} ${t.n}</p><p>${toyText(i)}</p><p class="rstat">You have ${c}.</p><div class="row"><button id="toysell">${c === 1 && toySure === 'one' ? 'Press again to sell your last one' : `Sell 1 for ${t.sell} coins`}</button>${c > 1 ? `<button id="toybut" class="quiet">Sell all but 1 for ${(c - 1) * t.sell} coins</button>` : ''}</div>${c === 1 && toySure === 'one' && setFull(s) ? `<p style="color:#ffb09c">You’ll lose the bonus from “${s[0]}” until you find another one.</p>` : ''}<h3>${s[0]}</h3><p>${setHas(s)} of ${s[2].length} toys. ${setFull(s) ? 'You have' : 'Finishing this set gives you'} ${buffText(s)}.</p>`;
  const done = id => { toySure = ''; panel('toys'); ($(id) || $('toy-' + i) || $('tt-list')).focus({ preventScroll: true }) }; $('toysell').onclick = () => { if (runFirst(() => panel('toys'))) return; if (toyN(i) === 1 && toySure !== 'one') { askSure('one'); if ($('toyall')) $('toyall').textContent = 'Sell every duplicate'; showToy(); $('toysell').focus({ preventScroll: true }); return } if (toyN(i) === 1 && !isSure('one')) return; sellToy(i, 1); done('toysell') }; if ($('toybut')) $('toybut').onclick = () => { if (runFirst(() => panel('toys'))) return; sellToy(i, toyN(i) - 1); done('toysell') };
  if (tap && innerWidth < 860) el.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' })
}
function toySetsView() {
  const l = TOY_SETS.map((s, i) => [s, i, setHas(s)]), rank = ([s, , n]) => s[1] === 'p' ? 0 : setFull(s) ? 2 : n ? 1 : 3; l.sort((a, b) => rank(a) - rank(b) || (rank(a) === 1 ? b[2] / b[0][2].length - a[2] / a[0][2].length : 0) || a[1] - b[1]);
  const gives = 'hdckms'.split('').map(k => [toyGive(k), TOY_BUFFS[k][1]]).filter(q => q[0]).map(q => q[1](q[0])), full = l.filter(q => setFull(q[0])).length;
  return `<p style="margin-top:14px">You’ve finished ${full} of the ${TOY_SETS.length} sets. A set’s bonus lasts for as long as you own at least one of everything in it, and it only counts once.${gives.length ? ` Right now, your sets give you ${gives.length > 1 ? gives.slice(0, -1).join(', ') + (gives.length > 2 ? ',' : '') + ' and ' + gives[gives.length - 1] : gives[0]}.` : ''}${padoruPrize() ? ' You also get one more free item at every stall.' : ''}</p>
  <div class="toysets">${l.map(([s, , n]) => `<div class="card${setFull(s) ? ' on' : ''}${s[1] === 'p' ? ' parade' : ''}"><b>${n ? s[0] : '???'}</b><small>${n} of ${s[2].length} · ${buffText(s)[0].toUpperCase() + buffText(s).slice(1)}</small><div class="toyrow">${s[2].map(i => toyN(i) ? `<span title="${TOYS[i][0]}" style="--c:${TOY_TIERS[TOYS[i][2]].c}">${toyPic(i, .55)}</span>` : `<span class="none" style="--c:${TOY_TIERS[TOYS[i][2]].c}">?</span>`).join('')}</div></div>`).join('')}</div>`
}
