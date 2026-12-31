const CHAMPION = 'longevity';
const shade = (p, at = 'img/still/') => p.floor ? `<img class="floor" src="${at}${p.id}-floor.webp" alt="" style="left:${-p.floor[0] / p.floor[2] * 100}%;top:${-p.floor[1] / p.floor[3] * 100}%;width:${100 / p.floor[2]}%;height:${100 / p.floor[3]}%">` : `<span class="cast"><i style="-webkit-mask-image:url(${at}${p.id}.webp),linear-gradient(#0000 22%,#0006 62%,#000);mask-image:url(${at}${p.id}.webp),linear-gradient(#0000 22%,#0006 62%,#000)"></i></span><span class="touch" style="left:${p.base[0] * 100}%;right:${(1 - p.base[1]) * 100}%"></span>`;
const bare = (p, at = 'img/still/') => `<span class="stand" style="--h:${p.h};--ar:${p.ar}">${shade(p, at)}<img src="${at}${p.id}.webp" alt=""></span>`;
const whole = s => s.replace(/-/g, '\u2011');
const under = (title, cap) => `<span class="ti">${whole(title)}</span><span class="cap">${cap}</span>`;
function rows(list) { const out = []; let a = [...list]; while (a.length) out.push(a.splice(0, a.length === 4 || a.length === 2 ? 2 : 3)); return out; }
function bento(el, first = CHAMPION) {
  const champ = PRODUCTS.find(p => p.id === first) || PRODUCTS[0];
  const tile = (p, cls) => `<button class="tile ${cls}" data-i="${PRODUCTS.indexOf(p)}" aria-label="${p.name}. ${p.cap}">${p.wordsOnly ? '' : `<span class="box">${bare(p)}</span>`}${under(p.name, p.cap)}</button>`;
  const some = f => rows(PRODUCTS.filter(p => p !== champ && !!p.wordsOnly === f));
  el.innerHTML = tile(champ, 'champ') + [...some(false), ...some(true)].map(r => { const low = r[0].wordsOnly ? ' named' : r.every(p => p.h < 80) ? ' low' : ''; return r.map((p, i) => tile(p, (r.length === 2 ? ['left', 'right'][i] : r.length === 1 ? 'mid1' : '') + low)).join(''); }).join('');
  const small = $$('.tile:not(.champ,.named)', el); if (small.length % 2) small.at(-1).classList.add('solo');
  $$('.tile[data-i]', el).forEach(t => loops(t, PRODUCTS[t.dataset.i]));
}
function loops(t, p) {
  if (!p.loop || calm || !matchMedia('(hover:hover) and (pointer:fine)').matches) return; let v = null, back;
  const go = on => { clearTimeout(back);
    if (on && !v) { v = document.createElement('video'); Object.assign(v, { src:p.loop, muted:true, loop:true, playsInline:true }); $('.box', t).append(v); }
    if (on) v.play().then(() => v.classList.add('on')).catch(() => {}); else if (v) { v.classList.remove('on'); back = setTimeout(() => { v.pause(); v.currentTime = 0; }, 520); } };
  t.addEventListener('pointerenter', e => e.pointerType === 'mouse' && go(true)); t.addEventListener('pointerleave', () => go(false));
  t.addEventListener('click', () => setTimeout(go, 600, false));
  t.addEventListener('focus', () => t.matches(':focus-visible') && go(true)); t.addEventListener('blur', () => go(false));
}
