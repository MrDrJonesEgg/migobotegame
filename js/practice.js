/* Penlight Knights: boss practice. Pick any boss you've beaten, at any show you've beaten it at, and fight it with a ready-made build.
   Everything that happens in here is thrown away afterwards: your progress is put aside first and handed back at the end. */
/* fights that can only be practiced, and that are always open: id → what the button says */
const EXTRA_FIGHTS = {}, /* the ones that the list only shows once you've beaten them */ HIDDEN_FIGHTS = new Set(), extraFights = () => Object.keys(EXTRA_FIGHTS).filter(k => !HIDDEN_FIGHTS.has(k) || META.foes[k]);
const PRACTICE_SKIP = ['seedl', 'stampc', 'coupon', 'receipt'], bossSlot = k => { const b = baseKind(k); if (EXTRA_FIGHTS[b]) return 8; if (SIDE[b]) return { mirror: 1, vesper: 4, first: 8 }[b]; const l = LEVELS.findIndex(q => q.boss === b); return l === 0 ? 0 : l === 8 || l === ARK ? 8 : l === 7 || l === HEAVEN ? 7 : WAYS.findIndex(w => w?.includes(l)) + 1 };
/* the highest show each boss has been beaten at, plus one, so that nothing means never */
const beatenAt = k => EXTRA_FIGHTS[k] ? SHOWS.length - 1 : k === 'migo2' ? (META.flags.elite ? ELITE_SHOW : -1) : Math.max(META.beat?.[k] || 0, META.foes[k] ? 1 : 0) - 1;
const practiceBosses = () => [['Bosses', TOUR], ['Nightmare bosses', TOUR.filter(k => FOES['x' + k]).map(k => 'x' + k).concat('xvesper')], ['Secret bosses', ['mirror', 'vesper', 'bell', 'migo', ...(META.flags.elite ? ['migo2'] : []), 'first', ...extraFights()]]];
let putAway = null, trial = null;
const inPractice = () => !!p?.prac;

/* ---------- choosing a fight ---------- */
function practice() {
  mode = 'menu'; const all = practiceBosses(), on = { out: shut }, have = all.flatMap(q => q[1]).filter(k => beatenAt(k) >= 0), n = all.flatMap(q => q[1]).length; for (const k of have) on['pr-' + k] = () => practiceSet(k, beatenAt(k));
  dialog(plain('Practice stage', 'You can fight any boss that you’ve already beaten. Nothing that you do in here counts, so you won’t lose anything either.') + (have.length ? all.map(([t, l]) => { const q = l.filter(k => beatenAt(k) >= 0); return q.length ? `<h3>${t}</h3><div class="cards tight">${q.map(k => `<button class="card" id="pr-${k}"><canvas data-lit="1" data-h="100" data-draw="foe:${k}"></canvas><b>${FOES[k].n.split(',')[0]}</b><small>${EXTRA_FIGHTS[k] ? EXTRA_FIGHTS[k] : k === 'migo2' && !META.foes.migo2 ? 'You haven’t beaten her yet' : `Beaten at ${show(beatenAt(k))}`}</small></button>`).join('')}</div>` : '' }).join('') : '<p style="margin-top:14px">You haven’t beaten any bosses yet. Come back once you have!</p>') + `<p style="margin-top:14px">You’ve beaten ${have.filter(k => !EXTRA_FIGHTS[k] && (k !== 'migo2' || META.foes.migo2)).length} of the ${n - extraFights().length} bosses.</p>`, on, true);
}
function practiceSet(k, s) {
  mode = 'menu'; const top = beatenAt(k), two = k === 'scald' && s >= ENCORE_STEEP || k === 'migo' && s >= ELITE_SHOW, only = k === 'migo2' || !!EXTRA_FIGHTS[k];
  dialog(`<h2>${FOES[k].n}</h2><canvas data-lit="1" data-w="140" data-h="124" data-draw="foe:${k}" style="display:block;position:static;width:168px;height:149px;margin:10px auto 0;cursor:default"></canvas><div class="steep" style="margin:12px 0 0"><button id="less" class="quiet" aria-label="Choose a smaller show" ${s && !only ? '' : 'disabled'}>−</button><b>Show ${s}: ${show(s)}</b><button id="more" class="quiet" aria-label="Choose a bigger show" ${s < top ? '' : 'disabled'}>+</button><span>${only ? 'She only does this at the biggest show.' : top < SHOWS.length - 1 ? `To practice at a bigger show than ${show(top)}, you need to beat this boss there first.` : 'You’ve beaten this boss at every show.'}</span></div><p style="margin-top:12px">You’ll play as ${hero(META.tool).who}, with the level, perks, curios and gear that you’d usually have by this point in a run.${two ? ' Her second form is part of this fight.' : ''}</p><div class="row"><button id="go">Start the fight</button><button id="bk" class="quiet">Back</button></div>`, { go: () => startPractice(k, s), bk: practice, less: () => { practiceSet(k, Math.max(0, s - 1)); $(s > 1 ? 'less' : 'more')?.focus() }, more: () => { practiceSet(k, Math.min(top, s + 1)); $(s + 1 < top ? 'more' : 'less')?.focus() } });
}

/* ---------- the fight ---------- */
const PR_LV = [4, 7, 9, 12, 15, 17, 20, 22, 24], PR_RANKS = [6, 12, 18, 25, 32, 38, 44, 48, 52], PR_CUR = [1, 3, 5, 8, 10, 12, 14, 16, 17];
function startPractice(k, s, same) {
  if (!putAway) { putAway = { meta: META, cp }; META = structuredClone(META) } wakeAudio(); ready = 0; toasts = []; newCups = []; newUnl = []; sprouts = []; stage = { type: '' };
  p = newPlayer(); const slot = bossSlot(k), side = SIDE[baseKind(k)] ? baseKind(k) : null, lv = side ? SIDE[side].lv : LEVELS.findIndex(q => q.boss === baseKind(k)); Object.assign(p, { prac: { k, s }, picks: 0, steep: s, side, route: Array(slot + 1).fill(lv), nite: Array(slot + 1).fill(FOES[k].night ? 1 : 0), reward: 'gear' }); p.idx = slot * STG + STG - 1;
  if (same) Object.assign(p, structuredClone(same)); else {
    p.lv = PR_LV[slot]; recalc(); for (let i = 0; i < PR_RANKS[slot]; i++) { rollOffer(); if (offer === ENDLESS) break; const o = pick(offer); p.perks[o.id] = pk(o.id) + 1 }
    for (const q in p.gear) if (slot || q === 'spoon') { const min = slot > 4 ? 1 : 0; let id, n = 0; do id = rollGear(min); while (GEAR_BY[id].slot !== q && n++ < 90); if (GEAR_BY[id].slot === q) p.gear[q] = id } recalc(); for (let i = 0, n = 0; i < PR_CUR[slot] && n < 90; n++) { const id = rollCurio(0); if (id && !PRACTICE_SKIP.includes(id) && !p.cur.includes(id)) { p.cur.push(id); i++ } } if (C.jaw) p.jaw = 6;
  }
  trial = { k, s, build: structuredClone({ lv: p.lv, perks: p.perks, gear: p.gear, cur: p.cur, jaw: p.jaw }) }; recalc(); p.hp = S.hp; beginUi(); loadStage(p.idx); p.time = 0; stage.t0 = 0; p.hp = S.hp; p.tea = S.tea; p.steam = 60; toasts = toasts.filter(t => !/ombo|lend|transformed|curio/.test(t[0]))
}
/* hands your real progress back */
function endPractice() { if (putAway) { META = putAway.meta; cp = putAway.cp; putAway = null } }
function practiceOver(won) {
  if (!inPractice()) return; mode = 'menu'; ready = 0; $('bossBar').hidden = true; const { k, s, build } = trial, name = FOES[k].n.split(',')[0], left = boss && !boss.dead ? Math.max(1, Math.ceil(boss.hp / boss.max * 100)) : 0, view = buildView(buildOf()), dealt = { ...p.dealt }, fell = !won && p.fell?.final ? ` ${p.fell.t}` : ''; endPractice();
  const home = f => () => { p.prac = null; f() };
  dialog(`<h2>${won ? `You beat ${name}!` : won === null ? 'Practice stopped' : `${name} won this time`}</h2><p style="margin-top:10px">${won ? `It took you ${clock(p.time)} at ${show(s)}.` : won === null ? `You were fighting ${name} at ${show(s)}.` : `${left ? `You had ${left}% of ${['scald2', 'migo2'].includes(boss?.kind) && k !== 'migo2' ? 'her second form’s' : 'the boss’s'} health left to go.` : ''}${fell}`}</p><div class="row"><button id="again">Fight again</button><button id="fresh" class="quiet">Try a new build</button></div><div class="row"><button id="other" class="quiet">Choose another boss</button><button id="toHub" class="quiet">Back to the plaza</button></div>${dealtView(dealt)}<div class="yours">${view}</div>`, { again: () => startPractice(k, s, build), fresh: () => startPractice(k, s), other: home(() => { enterHub('practice'); practice() }), toHub: home(() => enterHub('practice')) }, true); $('box').scrollTop = 0; sudden()
}

/* ---------- what doesn't happen in practice ---------- */
const finish5 = finishStage; finishStage = function () {
  if (!inPractice()) return finish5(); if (stage.done) return; stage.done = true; shots = shots.filter(q => q.mine); zones = []; beams = []; wind = null; flood = null; stage.lime = null; stage.black = 0; for (const f of foes) if (!f.dead) { f.dead = true; puff(f.x, f.y, '#fff6e4', 8) } drops = []; cheerFor(1); as('clear').tune(523, 659, 784, 1047); after(1.7, () => practiceOver(true))
};
const end5 = endRun; endRun = function (won) { if (inPractice()) return practiceOver(p.hp <= 0 ? false : null); end5(won) };
const save5 = save; save = function () { if (!putAway) save5() };
const gain5 = gain; gain = function (n) { if (!inPractice()) gain5(n) };
const deed5 = deed; deed = function (k, n) { if (!inPractice()) deed5(k, n) };
const bond5 = bond; bond = function (n) { if (!inPractice()) bond5(n) };
const cups5 = checkCups; checkCups = function () { if (!inPractice()) cups5() };
const unl5 = checkUnlocks; checkUnlocks = function (q) { return inPractice() ? [] : unl5(q) };
/* and what every real win remembers */
const kill5 = kill; kill = function (f, src) { const was = f.dead; kill5(f, src); if (!was && f.dead && isBoss(f) && !inPractice()) { const k = f.kind === 'scald2' ? 'scald' : f.kind; (META.beat ??= {})[k] = Math.max(META.beat[k] || 0, (p.mode === 'main' ? p.steep : 0) + 1) } };
