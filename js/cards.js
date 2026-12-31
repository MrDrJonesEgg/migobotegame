/* Penlight Knights: trading cards. Every level has two sets of three cards, and every nightmare has two sets of its own.
   Cards are saved by number. The first 57 are the older ones (three for each level, from items.js), and CARD_MORE carries on from there, so only ever add new sets to the end. */
/* what a finished set of each kind gives you for good: [how much, words] */
const CARD_GIVES = [[5, n => `${n} more max health`], [1, n => `${n}% more damage`], [2, n => `${n}% more coins`], [1, n => `a ${n}% higher critical chance`]];
const FIRST_SETS = ['Haachama’s Friends', 'Kaela at Home', 'Lucky Bae', 'Guests at the Inn', 'The Comet’s Fans', 'Pond Visitors', 'Friendly Devil', 'The Front Row', 'Ina’s Takos', 'Forest Animals', 'Smug and Punctual', 'Captain Marine', 'Rain or Shine', 'The Most Elite', 'Sorry, Peko', 'After the Show', 'Lioness at Rest', 'Archive Staff', 'Summer Evening'];
const CARD_SETS = FIRST_SETS.map((n, l) => ({ l, k: 0, n, ids: [0, 1, 2].map(i => l * 3 + i) }));
for (const [l, k, n, c] of CARD_MORE) { const at = CARDS.length; c.forEach(q => CARDS.push(q)); CARD_SETS.push({ l, k, n, ids: [at, at + 1, at + 2] }) }
const isNightSet = s => s.k > 1, setGot = s => s.ids.filter(i => META.cards[i]).length, setDone = s => setGot(s) === 3, setsAt = (l, night) => CARD_SETS.filter(s => s.l === l && isNightSet(s) === !!night), setOfCard = i => CARD_SETS.find(s => s.ids.includes(i));
/* everything that finished sets of one kind add up to */
const cardGive = k => CARD_SETS.filter(s => s.k === k && setDone(s)).length * CARD_GIVES[k][0];

/* ---------- finding them ---------- */
const CARD_RATE = .416; /* the chance that a room with eggs in it hides a card */
/* picks one of the sets that you haven't finished here, and gives you the next card from it */
function nextCard(l, night) { const open = setsAt(l, night && setsAt(l, 1).length).filter(s => !setDone(s)); return open.length ? pick(open).ids.find(i => !META.cards[i]) : undefined }
function foundCard(i) {
  META.cards[i] = 1; deed('card'); const c = CARDS[i], s = setOfCard(i), [v, words] = CARD_GIVES[s.k]; say(`You found a trading card: ${c[0]}. ${c[1]}`, 4.6); as('card').tune(784, 988, 1175);
  if (setDone(s)) say(`You finished the set “${s.n}”! You have ${words(v)} from now on.`, 3.8); recalc(); checkCups(); save()
}

/* ---------- how they look ---------- */
{ const im = new Image(); picsLeft++; im.onload = () => { CARD_SHEET.at.forEach((_, i) => { PICS['card' + (57 + i)].im = im }); picReady() }; im.onerror = picReady; CARD_SHEET.at.forEach(([w, h, x, y], i) => { PICS['card' + (57 + i)] = { w, h, n: 1, s: .1, im: null, hot: null, ox: x, oy: y } }); im.src = CARD_SHEET.src }
const CARD_EDGE = ['#ffd257', '#a9d8f5', '#d8344e', '#8a4fd0'];
for (const s of CARD_SETS) if (s.k || s.ids[0] >= 57) for (const i of s.ids) CARD_ART[i] = () => {
  const l = levelAt(s.l, isNightSet(s)), night = isNightSet(s), full = CARD_SHEET.at[i - 57][4]; g.save(); g.scale(1.25, 1.25); box(CARD_EDGE[s.k], -17, -23, 34, 46, 4); box(night ? '#1a0a16' : l.bush, -15, -21, 30, 42, 3); box(night ? '#4a1530' : l.top, -13, -19, 26, 29, 2);
  g.save(); g.beginPath(); g.rect(-13, -19, 26, 29); g.clip(); pic('card' + i, full ? 29.6 : 27, 10); g.restore();
  for (let k = 0; k < 3; k++) if (night) { g.save(); g.translate(-8 + k * 8, 15); g.rotate(Math.PI / 4); box(CARD_EDGE[s.k], -2.3, -2.3, 4.6, 4.6, .6); g.restore() } else pic('p_star', 7, 18, { x: -8 + k * 8 }); g.restore()
};

/* ---------- the page in the library ---------- */
let cardAt = null; /* [level, nightmare] */
function cardsView(on) {
  const known = l => l < 5 || setsAt(l).some(setGot) || META.foes[LEVELS[l].boss] || !isSky(l) && (![7, 8].includes(l) || META.flags.cellar), dark = l => setsAt(l, 1).length && (setsAt(l, 1).some(setGot) || META.foes['x' + LEVELS[l].boss]);
  const count = (l, n) => { const q = setsAt(l, n); return [q.reduce((a, s) => a + setGot(s), 0), q.length * 3] }, days = LEVELS.map((_, l) => l).filter(l => setsAt(l).length && known(l)), nights = LEVELS.map((_, l) => l).filter(dark), more = LEVELS.filter((_, l) => setsAt(l).length).length - days.length, moreN = LEVELS.filter((_, l) => setsAt(l, 1).length).length - nights.length;
  if (!cardAt || !(cardAt[1] ? nights : days).includes(cardAt[0])) cardAt = [days[0], 0]; const [L, N] = cardAt, have = CARD_SETS.reduce((a, s) => a + setGot(s), 0), gives = CARD_GIVES.map((q, k) => [cardGive(k), q[1]]).filter(q => q[0]).map(q => q[1](q[0]));
  const button = (l, n) => { const [a, b] = count(l, n), id = `cs-${l}-${n}`; on[id] = () => { cardAt = [l, n]; panel('cards'); $(id)?.focus({ preventScroll: true }); const b = $('box'), q = b.querySelector('.cardhead'); if (q && q.getBoundingClientRect().top > b.getBoundingClientRect().top + b.clientHeight * .5) q.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }) }; return `<button id="${id}" aria-pressed="${l === L && n === N}" class="${a === b ? 'all' : ''}">${n ? levelAt(l, true).name.replace('Nightmare ', '') : LEVELS[l].name}<small>${a} of ${b}</small></button>` };
  const list = l => l.length > 1 ? l.slice(0, -1).join(', ') + (l.length > 2 ? ',' : '') + ' and ' + l[l.length - 1] : l[0];
  return `<p style="margin-top:14px">You’ve found ${have} of the ${CARDS.length} trading cards. They’re hidden inside sparkling eggs, and each level and each nightmare has its own. Finishing a set gives you a bonus for good.${gives.length ? ` Right now, your sets give you ${list(gives)}.` : ''}</p>
  <div class="cardpick">${days.map(l => button(l, 0)).join('')}</div>${more ? `<p class="cardmore">There ${more === 1 ? 'is 1 more level' : `are ${more} more levels`} that you haven’t found yet.</p>` : ''}
  <h3>Nightmares</h3>${nights.length ? `<div class="cardpick night">${nights.map(l => button(l, 1)).join('')}</div>` : ''}${moreN ? `<p class="cardmore">${nights.length ? `There ${moreN === 1 ? 'is 1 more nightmare' : `are ${moreN} more nightmares`} with cards in ${moreN === 1 ? 'it' : 'them'}.` : 'Nightmares have their own cards. Each one shows up here after you find a card in it or beat its boss.'}</p>` : ''}
  <h2 class="cardhead">${levelAt(L, !!N).name}</h2>${setsAt(L, N).map(s => `<h3>${s.n}</h3><p class="cardmore">${setDone(s) ? 'You finished this set, so you have' : `${setGot(s)} of 3. Finishing this set gives you`} ${CARD_GIVES[s.k][1](CARD_GIVES[s.k][0])}.</p><div class="cards tight">${s.ids.map(i => META.cards[i] ? `<div class="card"><canvas class="cardbig" data-draw="cardbig:${i}" data-w="116" data-h="142"></canvas><b>${CARDS[i][0]}</b><small>${CARDS[i][1]}</small></div>` : '<div class="card shut"><b>Not found yet</b></div>').join('')}</div>`).join('')}`
}
