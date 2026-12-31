/* Penlight Knights: the character menu. Everybody is a small tile, sorted into the groups in SQUADS, and the panel next to them is about whoever you picked last.
   It's made to hold all 21 characters. A new one only has to be added to TOOLS and SQUADS. */
let rosterAt = null;
const rosterList = () => SQUADS.map(([n, ids]) => [n, ids.map(id => TOOLS.find(t => t.id === id)).filter(Boolean)]).filter(q => q[1].length);
/* in the order that the menu shows them */
const rosterIds = () => rosterList().flatMap(q => q[1]).map(t => t.id).filter(id => META.tools[id]);
function rosterInfo(id) {
  const H = hero(id); if (H.secret && !META.tools[id]) return '<div class="rtop"><div><h2>???</h2></div></div><p>Nobody in the plaza knows who this is.</p>'; const has = !!META.tools[id], me = META.tool === id, lv = bondOfSafe(id), left = has ? bondLv(id) - spent(id) : 0, b = META.hero[id], at = H.at?.(META);
  return `<div class="rtop"><canvas data-draw="hero:${id}" data-w="150" data-h="130"></canvas><div><h2>${H.who}</h2><p class="rplay">${PLAYS[id]}</p>${has ? `<small>Level ${lv} of ${TOP}${b?.wins ? ` · ${b.wins} win${b.wins === 1 ? '' : 's'}` : ''}</small>` : ''}</div></div>
  ${has ? `<div class="row">${me ? '<button id="rPlay" disabled>Playing now</button>' : `<button id="rPlay">Play as ${H.who}</button>`}<button id="rMore" class="quiet">Skills${left > 0 ? ` (${left} to spend)` : ''}</button></div>` : `<div class="rlock"><b>Locked</b><small>${H.how}</small>${at ? `<div class="meter"><i style="width:${Math.min(1, at[0] / at[1]) * 100}%"></i></div><small>${H.base ? `${hero(H.base).who} is at level ${Math.min(at[0], at[1])} of ${at[1]}.` : `${Math.min(at[0], at[1])} of ${at[1]}`}</small>` : ''}</div>`}
  <h3>${H.tool}</h3><p>${H.d}</p><h3>${H.special}</h3><p>${H.sd}</p><p>It hits much harder if you haven’t used it for ${REST} seconds.</p><h3>About her</h3><p>${H.bio}</p><p class="rstat">${H.hp} health, ${H.spd >= 0 ? '+' : '−'}${Math.abs(H.spd)}% speed${H.guard ? `, ${H.guard}% guard` : ''}</p>`
}
const bondOfSafe = id => META.hero[id] ? bondLv(id) : 0;
function rosterView(on) {
  if (!rosterAt || !TOOLS.some(t => t.id === rosterAt)) rosterAt = META.tool; const l = rosterList(), n = l.flatMap(q => q[1]).filter(t => !t.secret || META.tools[t.id]).length;
  for (const t of l.flatMap(q => q[1])) on['see-' + t.id] = () => { const same = rosterAt === t.id; rosterShow(t.id); if (via === 'pad' && same && META.tools[t.id]) return heroPanel(t.id); if (innerWidth < 860) $('rinfo').scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }) };
  after0(() => { const q = $('rgrid'); if (!q) return; rosterShow(rosterAt); q.addEventListener('focusin', e => { const b = e.target.closest('.tile'); if (b && via !== 'touch') rosterShow(b.id.slice(4)) }) });
  return greet('cinder') + `<div class="roster"><div class="rgrid" id="rgrid"><p class="rcount">${rosterIds().length} of ${n} characters have joined you.</p>${l.map(([name, ts]) => `<h3>${name}</h3><div class="rrow">${ts.map(t => { const has = !!META.tools[t.id]; if (t.secret && !has) return `<button class="tile shut" id="see-${t.id}" aria-label="Unknown character"><span class="qq">?</span><b>???</b><small>Locked</small></button>`; return `<button class="tile${has ? '' : ' shut'}${META.tool === t.id ? ' now' : ''}" id="see-${t.id}" aria-label="${t.who}${has ? '' : ', locked'}"><canvas data-draw="hero:${t.id}" data-w="86" data-h="80"></canvas><b>${t.who}</b><small>${META.tool === t.id ? 'Playing' : has ? `Level ${bondOfSafe(t.id)}` : 'Locked'}</small>${has && bondLv(t.id) > spent(t.id) ? '<i class="dot" title="Points to spend"></i>' : ''}</button>` }).join('')}</div>`).join('')}</div><aside class="rinfo" id="rinfo" aria-live="polite">${rosterInfo(rosterAt)}</aside></div>`
}
function rosterShow(id) {
  if (!$('rinfo')) return; const fresh = rosterAt !== id; rosterAt = id; for (const e of $('rgrid').querySelectorAll('.tile')) e.classList.toggle('sel', e.id === 'see-' + id); if (fresh) { $('rinfo').innerHTML = rosterInfo(id); thumbs() }
  if ($('rPlay')) $('rPlay').onclick = () => { if (waiting() || META.tool === id) return; playAs(id); panel('heroes'); $('see-' + id)?.focus({ preventScroll: true }) }; if ($('rMore')) $('rMore').onclick = () => { if (!waiting()) heroPanel(id) }
}
