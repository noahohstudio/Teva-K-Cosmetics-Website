const NAT = { longevity:1800, tengf:1800, tox:1800, spicule:1800, tranex:1800, foam:1800, gel:1800 };
const dlg = $('dialog'), vt = fn => document.startViewTransition && !calm ? document.startViewTransition(fn) : (fn(), { ready:Promise.resolve(), finished:Promise.resolve() });
const name = (e, n) => { if (e) e.style.viewTransitionName = n; }, contactUp = () => $('.nav .pill');
let from = null;
const chunks = (t, n) => { const a = t.split(', '), k = Math.ceil(a.length / n); return Array.from({ length:n }, (_, i) => a.slice(i * k, i * k + k).join(', ')).filter(Boolean).map((s, i, l) => `<span data-c="${i + 1}">${s}${i < l.length - 1 ? ', ' : ''}</span>`).join(''); };
const byline = (b, key) => `<div class="by" style="--tone:${b.tone};--ar:${b.ar.toFixed(3)};--logo:url(../brand/${key}.svg)"><i></i>${b.name}</div>`;
const wordsHTML = (p, f) => `${pill('Close', 'data-shut', 'quiet shut')}
  <div class="first cols alone"><div class="words"><h2>${whole(p.name)}</h2>${byline(BRANDS[p.by], p.by)}<p>${f.does} ${f.more} ${f.size}.</p><p>${f.use.join(' ')} ${f.care}</p>${pill('Contact', 'data-ask')}</div></div>`;
const filmed = p => p.loop && !calm && matchMedia('(max-width:800px) and (orientation:portrait)').matches;
function film(p) {
  const b = $('.film'), w = $('.words'); if (!b) return false; const v = document.createElement('video'); v.setAttribute('muted', ''); Object.assign(v, { src:b.clientWidth / b.clientHeight > .66 ? p.loop : p.loop.replace(/\.mp4$/, '-tall.mp4'), muted:true, loop:true, playsInline:true }); b.append(v);
  new IntersectionObserver(es => { if (es.at(-1).isIntersecting) v.play().then(() => v.classList.add('on')).catch(() => {}); else v.pause(); }, { root:dlg }).observe(b);
  new IntersectionObserver((es, o) => { if (es.at(-1).isIntersecting) { o.disconnect(); w.classList.add('come'); appear($('h2', w), how); } }, { root:dlg, rootMargin:'0px 0px -14% 0px' }).observe($('h2', w));
  return true;
}
const caseHTML = (p, f) => p.wordsOnly ? wordsHTML(p, f) : `${pill('Close', 'data-shut', 'quiet shut')}
  <div class="first cols">${filmed(p) ? `<div class="box film" role="img" aria-label="${p.name}">${bare(p)}</div>` : `<div class="hero" style="--h:${p.h};--ar:${p.ar};--n:${Math.round(NAT[p.id] * 1.05)}px">${shade(p)}<img src="img/still/${p.id}.webp" alt="${p.name}"></div>`}
    <div class="words"><h2>${whole(p.name)}</h2>${byline(BRANDS[p.by], p.by)}<p>${f.does} ${f.more} ${f.size}.</p><p>${f.use.join(' ')} ${f.care}</p>${pill('Contact', 'data-ask')}</div></div>
  ${inside(p, f)}
  <button type="button" class="all" aria-expanded="false" aria-controls="list">Read more</button>
  <section class="list" id="list" aria-label="Ingredients in words"><div><div class="in cols"><div class="half"><h3 data-c="0">The main ones</h3><dl>${f.rows.map((r, k) => r.map(([n, w, a]) => `<dt data-c="${k + 1}">${n}</dt><dd data-c="${k + 1}">${a == null ? '' : said(a) + '. '}${w}</dd>`).join('')).join('')}</dl></div>
    <div class="half"><h3 data-c="0">Everything in it</h3><p>${chunks(LISTS[p.id] + '.', f.rows.length + 1)}</p></div></div></div></section>
  <section class="ideas cols">${f.ideas.map(([t, d, v]) => `<div class="mid8">${v ? `<div class="vials" aria-hidden="true">${v.map(x => `<img src="img/still/${p.id}.webp" alt="" class="${x ? '' : 'off'}">`).join('')}</div>` : ''}<h3>${t}</h3><p>${d}</p></div>`).join('')}
    ${/Recalc|test\./.test(p.src) ? `<div class="mid8"><h3>${p.fig} ${p.what}.</h3><p>${p.src}</p></div>` : ''}</section>
  <section class="last"><p>Want it on your shelf?</p>${pill('Contact', 'data-ask')}</section>`;
function openCase(i, el) {
  const p = PRODUCTS[i], f = FACTS[p.id];
  const top = contactUp(), was = !calm && still(top) && looks(top); let turn, rolling = false; if (was) name(top, 'corner');
  from = el;
  const t = vt(() => { dlg.innerHTML = caseHTML(p, f); dlg.className = calm ? '' : 'fresh'; dlg.showModal(); dlg.scrollTop = 0; dlg.focus();
    if (was) { const x = $('.shut'); x.classList.add('turns'); name(top, ''); name(x, 'corner'); turn = become(x, was); }
    if (!p.wordsOnly) { wake($('.inside'), p, f); more(); } rolling = film(p);
    $('[data-shut]').onclick = () => shut(); $$('[data-ask]').forEach(b => b.onclick = contact); });
  t.ready.catch(() => {}).then(() => turn?.());
  t.finished.then(() => name($('.shut'), ''));
  if (!calm) setTimeout(() => { if (rolling) return; const h = $('.words h2'); if (h) appear(h, how); }, 450);
}
function shut() {
  const x = $('.shut'), top = contactUp(), was = !calm && still(x) && still(top) && looks(x); let turn; if (was) name(x, 'corner');
  const t = vt(() => { dlg.close(); dlg.innerHTML = ''; if (was) { name(top, 'corner'); turn = become(top, was); } });
  t.ready.catch(() => {}).then(() => turn?.());
  return t.finished.then(() => { name(top, ''); from.focus({ preventScroll:true, focusVisible:false }); });
}
dlg.tabIndex = -1; dlg.style.outline = 'none';
dlg.addEventListener('cancel', e => { e.preventDefault(); if (!dlg.inert) shut(); });
const CHUNK = 260;
function more() {
  const all = $('.all'), list = $('.list'), bits = $$('[data-c]', list), last = Math.max(...bits.map(b => +b.dataset.c)), own = new Map(bits.map(b => [b, getComputedStyle(b).color])); let turn = 0, moving = [];
  const roll = (y, ms = 1800) => { if (calm) return dlg.scrollTop = y; const a = dlg.scrollTop, t0 = performance.now(); let stop = false; ['wheel', 'touchstart'].forEach(k => dlg.addEventListener(k, () => stop = true, { once:true, passive:true }));
    (function g(t) { if (stop || !dlg.open) return; const k = clamp((t - t0) / ms); dlg.scrollTop = a + (y - a) * ease(k); if (k < 1) requestAnimationFrame(g); })(t0); };
  const label = on => { all.setAttribute('aria-expanded', on); all.textContent = on ? 'Read less' : 'Read more'; if (!calm) all.animate([{ color:'transparent' }, { color:TRIO[on ? 0 : 1], offset:.35 }, { color:TRIO[on ? 0 : 1], offset:.5 }, {}], { duration:1500, easing:'ease-out' }); };
  const stir = (frames, opts) => { const old = moving, at = bits.map(b => { const c = getComputedStyle(b); return { opacity:+c.opacity, color:c.color }; });
    moving = bits.map((b, i) => { const k = +b.dataset.c; return b.animate(frames(TRIO[k % 3], own.get(b), at[i]), opts(k)); }); old.forEach(a => a.cancel()); return Promise.all(moving.map(a => a.finished)).catch(() => {}); };
  all.onclick = async () => {
    const on = all.getAttribute('aria-expanded') !== 'true', mine = ++turn, fresh = !list.classList.contains('shown'); label(on);
    if (on) {
      list.classList.add('shown'); roll(list.getBoundingClientRect().top + dlg.scrollTop - dlg.clientHeight * .36);
      if (!calm) stir((tone, own, now) => [fresh ? { opacity:0, color:tone, filter:HAZE } : { ...now, filter:'blur(0)' }, { opacity:1, color:tone, filter:'blur(0)', offset:.42 }, { opacity:1, color:tone, filter:'blur(0)', offset:.52 }, { opacity:1, color:own, filter:'blur(0)' }], k => ({ duration:1900, delay:420 + k * CHUNK, easing:'ease-out', fill:'backwards' }));
    } else {
      if (!calm) { const gone = stir((tone, own, now) => [{ ...now, filter:'blur(0)' }, { opacity:now.opacity * .9, color:tone, filter:'blur(0)', offset:.45 }, { opacity:0, color:tone, filter:HAZE }], k => ({ duration:800, delay:(last - k) * 110, easing:'ease-in-out', fill:'both' })); await Promise.race([gone, new Promise(r => setTimeout(r, 420 + last * 110))]); }
      if (mine === turn) list.classList.remove('shown');
    } };
}
