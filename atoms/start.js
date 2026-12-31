const WAYS = {
  account: { go:'Request an account', ask:[['Business name','business','text','organization'],['Type of business','type',['Clinic','Spa','Pharmacy','Store','Other']],['Your name','name','text','name'],['Email','email','email','email']] },
  contact: { go:'Send', ask:[['Your name','name','text','name'],['Email','email','email','email'],['Your question','question','area']] },
};
const MAIL = { url:'https://api.web3forms.com/submit', key:'6312ea85-2d7e-44d6-9ff4-0b16c2de55ae' };
const start = () => `<div class="start"><span class="crest"><span class="own"></span></span><h2>${FIRST.h}</h2><p role="status">${FIRST.p}</p>
  <div class="ways">${pill('Set up an account','data-way="account" aria-expanded="false" aria-controls="sheet"')}${pill('Contact','data-way="contact" aria-expanded="false" aria-controls="sheet"','quiet')}</div>
  <div class="sheet" id="sheet"><form></form></div></div>
  <p class="rights">© ${new Date().getFullYear()} Teva K Cosmetics. All rights reserved.</p>`;
function arrive(el, kind, after = []) {
  let at = null; const away = e => e.getAnimations({ subtree:true }).forEach(a => a.constructor === Animation && a.cancel()), clear = () => { away(el); el.style.color = 'transparent'; };
  const rest = new Map(after.map(([e, wait, play]) => [e, { wait, play, here:false }]));
  const below = e => e.getBoundingClientRect().top >= innerHeight - 1;
  clear(); rest.forEach((_, e) => e.style.opacity = 0);
  const see = new IntersectionObserver(es => {
    const last = new Map(es.map(e => [e.target, e])), h = last.get(el);
    if (at !== null && below(el)) { at = null; clear(); } else if (h && at === null && h.intersectionRatio > .55) { at = performance.now(); el.style.color = ''; appear(el, kind); }
    rest.forEach((r, e) => { if (!r.here && last.get(e)?.isIntersecting) { r.here = true; r.play(e, at === null ? 0 : Math.max(0, at + r.wait - performance.now())); e.style.opacity = ''; } else if (r.here && below(e)) { r.here = false; away(e); e.style.opacity = 0; } });
  }, { threshold:[0, .6] });
  [el, ...rest.keys(), el.closest('section')].forEach(e => see.observe(e));
}
const focus = (p, wait) => p.animate([{ opacity:0, filter:HAZE }, { opacity:1, filter:'blur(0)' }], { duration:1300, delay:wait, easing:OUT, fill:'backwards' });
const AFTER = () => [
  [$('.start>p'), 1150, focus], [$('.rights'), 2300, focus],
  [$('.ways'), 1450, (w, wait) => $$('.pill', w).forEach((b, i) => pillIn(b, i === 0, wait + i * BEAT).catch(() => {}))]];
const made = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
const question = ([label, name, kind, auto]) => Array.isArray(kind) ? picker(label, name, kind) : made(`<label class="q" data-k="${name}"><span>${label}</span>${
  kind === 'area' ? `<textarea name="${name}" rows="2" required></textarea>` : `<input name="${name}" type="${kind}" ${auto ? `autocomplete="${auto}"` : ''} required>`}</label>`);
const SOFT = 'cubic-bezier(.62,.02,.12,1)';
function asks(q, wait) {
  if (calm) return;
  $('span', q).animate([{ opacity:0, filter:'blur(2px)' }, { opacity:1, filter:'blur(0)' }], { duration:900, delay:wait + 120, easing:OUT, fill:'backwards' });
  $('input:not([type=hidden]),textarea,.box-in', q).animate([{ '--d':'0%', color:'transparent', opacity:0 }, { opacity:1, offset:.4 }, { '--d':'100%', color:'transparent', offset:.75 }, { '--d':'100%', opacity:1 }], { duration:1300, delay:wait, easing:SOFT, fill:'backwards' });
}
function cross(t, text) {
  if (t.textContent === text) return; const was = t.cloneNode(true), left = t.offsetLeft, top = t.offsetTop; t.textContent = text; if (calm) return;
  was.ariaHidden = 'true'; was.removeAttribute('id'); was.style.cssText = `position:absolute;left:${left}px;top:${top}px`; t.parentElement.append(was);
  was.animate([{ opacity:1 }, { opacity:0 }], { duration:460, easing:'ease-in-out', fill:'forwards' }).finished.then(() => was.remove());
  t.animate([{ opacity:0 }, { opacity:1 }], { duration:520, delay:200, easing:'ease-in-out', fill:'backwards' });
}
const room = (q, on) => { if (calm) return on || q.remove(); const s = getComputedStyle(q), full = { height:q.offsetHeight + 'px', marginTop:s.marginTop, opacity:1 }, none = { height:0, marginTop:0, opacity:on ? 1 : 0 }; if (!on) q.inert = true; q.style.overflow = 'clip';
  q.animate(on ? [none, full] : [full, none], { duration:750, easing:SOFT, fill:on ? 'none' : 'forwards' }).finished.then(() => on ? q.style.overflow = '' : q.remove(), () => {}); };
let picks = 0;
function picker(label, name, all) {
  const id = 'pick' + ++picks, q = made(`<div class="q" data-k="${name}"><span id="${id}l">${label}</span><div class="box-in">
    <button type="button" class="pick" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}" aria-labelledby="${id}l"><span class="v">${all[0]}</span><svg class="chev" width="12" height="7" viewBox="0 0 12 7" aria-hidden="true"><path d="m1 1 5 5 5-5"/></svg></button>
    <div class="fold"><ul role="listbox" id="${id}" aria-labelledby="${id}l"></ul></div><input type="hidden" name="${name}" value="${all[0]}"></div></div>`);
  const box = $('.box-in', q), b = $('.pick', q), list = $('ul', q), value = $('input', q), items = () => [...list.children]; let on = -1, open = false;
  const light = i => { on = i; items().forEach((o, k) => o.classList.toggle('on', k === i)); i < 0 ? b.removeAttribute('aria-activedescendant') : b.setAttribute('aria-activedescendant', items()[i].id); };
  const toggle = to => { if (to === open) return; open = to; box.classList.toggle('unfolded', to); b.setAttribute('aria-expanded', to);
    if (to) {
      list.innerHTML = all.filter(t => t !== value.value).map((t, i) => `<li role="option" id="${id}-${i}" aria-selected="false"><span>${t}</span></li>`).join(''); light(-1);
      if (!calm) items().forEach((o, i) => o.firstChild.animate([{ opacity:0, filter:HAZE, transform:'translateY(-4px)' }, { opacity:1, filter:'blur(0)', transform:'none' }], { duration:620, delay:170 + i * 60, easing:OUT, fill:'backwards' }));
      const under = box.getBoundingClientRect().top + b.offsetHeight + list.offsetHeight + 28 - innerHeight; if (under > 0) glide(scrollY + under, 800);
    } else { light(-1); if (!calm) items().reverse().forEach((o, i) => o.firstChild.animate([{ opacity:1 }, { opacity:0 }], { duration:240, delay:i * 25, easing:'ease-out', fill:'forwards' })); } };
  const pick = i => { const t = items()[i].textContent; value.value = t; cross($('.v:not([aria-hidden])', b), t); toggle(false); q.onpick?.(t); };
  q.close = () => toggle(false);
  b.onclick = () => toggle(!open); b.onblur = () => toggle(false);
  list.onpointerdown = e => e.preventDefault();
  list.onpointermove = e => { const o = e.target.closest('li'); if (o && open && !o.classList.contains('on')) light(items().indexOf(o)); };
  list.onpointerleave = () => open && light(-1);
  list.onclick = e => { const o = e.target.closest('li'); if (o && open) pick(items().indexOf(o)); };
  b.onkeyup = e => e.key === ' ' && e.preventDefault();
  b.onkeydown = e => { const n = all.length - 1, go = i => { toggle(true); light(i); }, k = e.key;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (k === 'ArrowDown') go(open ? (on + 1) % n : 0); else if (k === 'ArrowUp') go(open && on > 0 ? on - 1 : n - 1);
    else if (k === 'Home') go(0); else if (k === 'End') go(n - 1);
    else if (k === 'Enter' || k === ' ') open && on >= 0 ? pick(on) : toggle(!open);
    else if (k === 'Escape' && open) toggle(false);
    else if (k.length === 1) { toggle(true); const c = items().map(o => o.textContent[0].toLowerCase() === k.toLowerCase()), i = c.findIndex((y, x) => y && x > on); if (c.includes(true)) light(i < 0 ? c.indexOf(true) : i); }
    else return;
    e.preventDefault(); };
  return q;
}
addEventListener('pointerdown', e => $$('.box-in.unfolded').forEach(x => x.contains(e.target) || x.closest('.q').close()));
let way = null, sending = false;
const seat = () => scrollY + $('.start h2').getBoundingClientRect().top - Math.max(80, innerHeight * .14);
function shutWay() {
  const sheet = $('.sheet'), form = $('form', sheet);
  if (way === null || sending) return;
  way = null; sheet.style.transition = 'none'; sheet.classList.remove('shown'); form.replaceChildren(); sheet.offsetHeight; sheet.style.transition = '';
  $$('[data-way]').forEach((b, i) => { b.classList.toggle('quiet', i > 0); b.setAttribute('aria-expanded', false); });
}
const OLD = 'glide', glideTo = (e, frames, duration = 1100) => { const a = e.animate(frames, { duration, easing:SOFT }); a.id = OLD; };
function reword(b, text, from) {
  const t = $('.t:not([aria-hidden])', b); if (t.textContent === text) return; cross(t, text); if (calm) return; b.style.overflow = 'clip';
  glideTo(b, [{ width:from + 'px' }, { width:b.getBoundingClientRect().width + 'px' }]);
}
const say = (form, text) => { const s = $('.said:not([inert])', form) || form.appendChild(made('<p class="said" role="status"></p>')); s.textContent = ''; setTimeout(() => s.textContent = text, 30); };
async function send(form, k) {
  if (sending) return; const go = $('.pill', form), from = () => go.getBoundingClientRect().width;
  if (!MAIL.key) return say(form, 'This isn’t connected yet, so nothing was sent.');
  const asked = $$('.q:not([inert])', form).map(q => [q.dataset.k, $('span', q).textContent, $('input,textarea', q).value.trim()]), its = Object.fromEntries(asked.map(([n, , v]) => [n, v]));
  const letter = { access_key:MAIL.key, from_name:'Teva K Cosmetics website', subject:k === 'account' ? `New account request from ${its.business}` : `Question from ${its.name}`, name:its.name, email:its.email };
  asked.forEach(([n, label, v]) => n in letter || (letter[label] = v));
  sending = true; go.setAttribute('aria-disabled', true); $('.said:not([inert])', form)?.remove(); reword(go, 'Sending', from());
  const gone = await fetch(MAIL.url, { method:'POST', headers:{ 'content-type':'application/json', accept:'application/json' }, body:JSON.stringify(letter), signal:AbortSignal.timeout(20000) }).then(async r => r.ok && (await r.json()).success === true).catch(() => false);
  sending = false; go.removeAttribute('aria-disabled');
  if (gone) thank(form, k); else { reword(go, WAYS[way].go, from()); say(form, 'That didn’t send. Nothing you typed is lost, so please try again.'); }
}
const FIRST = { h:'Share beauty with us.', p:'For pharmacies, clinics and stores in Canada.' }, THANKS = { h:'Thank you.', p:'We’ll be in touch soon.' };
const TICK = '<svg class="tick" viewBox="0 0 15 12" width="15" height="12" aria-hidden="true"><path pathLength="1" d="M1.2 6.4 5.3 10.5 13.8 1.4"/></svg>';
let told = null, folding = false;
function retell({ h, p }, wait = 0) {
  const head = $('.start h2'), line = $('.start>p');
  if (calm || !wait) { head.getAnimations({ subtree:true }).forEach(a => a.constructor === Animation && a.cancel()); head.dataset.text = head.textContent = h; line.textContent = p; return; }
  const low = head.offsetHeight; head.style.minHeight = low + 'px';
  const off = head.animate([{ opacity:1, filter:'blur(0)' }, { opacity:0, filter:HAZE }], { duration:520, delay:wait, easing:'ease-in-out', fill:'forwards' });
  line.animate([{ opacity:1, filter:'blur(0)' }, { opacity:0, filter:HAZE }], { duration:520, delay:wait, easing:'ease-in-out', fill:'forwards' }).finished.then(x => { line.textContent = p; focus(line, 750); x.cancel(); }, () => {});
  off.finished.then(() => { head.dataset.text = head.textContent = h; appear(head, 'settle'); off.cancel(); }, () => {});
}
function merge(one, two) {
  const A = one.getBoundingClientRect(), B = two.getBoundingClientRect(); one.classList.remove('quiet'); one.classList.add('sent'); one.setAttribute('aria-disabled', true); $('.tick', two)?.remove();
  const box = $('.ways').getBoundingClientRect(); $('.ways').style.minHeight = box.height + 'px'; two.inert = true; two.style.cssText = `position:absolute;left:${B.left - box.left}px;top:${B.top - box.top}px;z-index:0`; one.style.zIndex = 1;
  if (calm) { $('.t', one).textContent = 'Submitted'; two.style.visibility = 'hidden'; return; }
  reword(one, 'Submitted', A.width); const C = one.getBoundingClientRect(), mid = r => r.left + r.width / 2, x = mid({ left:box.left, width:box.width });
  glideTo(one, [{ transform:`translate(${mid(A) - x}px,${A.top - C.top}px)` }, { transform:'none' }]);
  $('.t', two).animate([{ opacity:1 }, { opacity:0 }], { duration:420, easing:'ease-out', fill:'forwards' });
  two.animate([{ transform:'none' }, { transform:`translate(${x - mid(B)}px,${C.top - B.top}px)` }], { duration:1100, easing:SOFT, fill:'forwards' }).finished.then(() => { two.style.visibility = 'hidden'; }, () => {});
}
function ticked(b) {
  b.classList.add('quiet', 'done'); b.setAttribute('aria-disabled', true); b.insertAdjacentHTML('beforeend', TICK);
  if (!calm) $('.tick path', b).animate([{ strokeDashoffset:1 }, { strokeDashoffset:0 }], { duration:620, delay:900, easing:SOFT, fill:'backwards' });
}
async function thank(form, k) {
  const sheet = $('.sheet'), end = $('.end'), r = end.getBoundingClientRect(), [one, two] = $$('[data-way]'), here = !calm && r.top < innerHeight && r.bottom > 0, close = () => { sheet.classList.remove('shown'); $$('[data-way]').forEach(b => b.setAttribute('aria-expanded', false)); };
  told = k; way = null; const after = () => { one.classList.remove('quiet'); two.classList.add('quiet'); k === 'account' ? merge(one, two) : ticked(two); };
  if (!here) { close(); form.replaceChildren(); retell(THANKS); after(); return; }
  folding = true; const old = [...form.children].filter(e => !e.inert).reverse(); form.inert = true;
  old.forEach((e, i) => { const wait = i * 70, line = $('input:not([type=hidden]),textarea,.box-in', e);
    if (e.matches('.pill')) return pillOut(e, false).catch(() => {});
    if (line) line.animate([{ '--d':'100%' }, { '--d':'0%' }], { duration:560, delay:wait, easing:SOFT, fill:'forwards' });
    e.animate([{ opacity:1, filter:'blur(0)' }, { opacity:0, filter:HAZE }], { duration:480, delay:wait, easing:'ease-in-out', fill:'forwards' }); });
  setTimeout(() => { close(); glide(scrollY + end.getBoundingClientRect().top, 1100); }, 260 + old.length * 40);
  retell(THANKS, 420); setTimeout(after, 560);
  setTimeout(() => { form.replaceChildren(); form.inert = false; folding = false; const h = $('.start h2'); h.tabIndex = -1; h.focus({ preventScroll:true }); }, 1700);
}
function untell(now = true) {
  if (told === null) return; const [one, two] = $$('[data-way]'), was = told; told = null; retell(FIRST, now ? 0 : 1); $('.start h2').style.minHeight = '';
  if (was === 'account' || now) [one, two].forEach((b, i) => { b.getAnimations({ subtree:true }).forEach(a => a.constructor === Animation && a.cancel()); b.classList.remove('sent', 'done'); b.classList.toggle('quiet', i > 0); b.removeAttribute('aria-disabled'); b.inert = false; b.style.cssText = ''; $('.tick', b)?.remove(); });
  if (was === 'account') { $('.t', one).textContent = 'Set up an account'; $('.ways').style.minHeight = ''; }
}
function openWay(k) {
  const sheet = $('.sheet'), form = $('form', sheet), w = WAYS[k], first = () => $('.q:not([inert]) :is(input,textarea,.pick)', form).focus({ preventScroll:true });
  if (sending || folding || $(`[data-way=${k}]`).matches('.sent,.done')) return; if (way === k) return first(); untell(false);
  const opening = way === null, top = form.getBoundingClientRect().top, h0 = form.offsetHeight, old = [...form.children].filter(e => !e.inert), was = new Map(old.map(e => [e, e.getBoundingClientRect()]));
  way = k; $$('[data-way]').forEach(b => { const on = b.dataset.way === k; b.classList.toggle('quiet', !on); b.setAttribute('aria-expanded', on); });
  old.forEach(e => e.getAnimations().forEach(a => a.id === OLD && a.cancel()));
  const next = w.ask.map(a => old.find(e => e.dataset.k === a[1]) || question(a)), go = old.find(e => e.matches('.pill')) || form.appendChild(made(pill(w.go, 'type="submit"')));
  const gone = old.filter(e => e !== go && !next.includes(e)); gone.forEach(e => { const r = was.get(e); e.inert = true; e.style.cssText = `position:absolute;left:0;top:${r.top - top}px;width:${r.width}px;margin:0`; });
  next.reduceRight((after, e) => { if (!e.isConnected) form.insertBefore(e, after); return e; }, go); next.forEach((e, i) => e.classList.toggle('top', i === 0));
  if (was.has(go)) reword(go, w.go, was.get(go).width);
  const type = next.find(e => e.dataset.k === 'type'); if (type) type.onpick = v => {
    const there = $('[data-k=other]:not([inert])', form);
    if (v !== 'Other') return there && room(there, false);
    if (!there) { const q = question(['What kind of business?', 'other', 'text']); type.after(q); room(q, true); asks(q, 200); $('input', q).focus({ preventScroll:true }); } };
  form.onsubmit = e => { e.preventDefault(); send(form, k); };
  sheet.classList.add('shown');
  if (calm) gone.forEach(e => e.remove());
  else {
    const h1 = form.offsetHeight, base = opening ? 350 : 380; let n = 0;
    if (!opening) glideTo(form, [{ height:h0 + 'px' }, { height:h1 + 'px' }]);
    [...next, go].forEach(e => { const r = was.get(e); if (!r) return e !== go && asks(e, base + n++ * 130); const y = r.top - top - (e.getBoundingClientRect().top - form.getBoundingClientRect().top); if (y) glideTo(e, [{ transform:`translateY(${y}px)` }, { transform:'none' }]); });
    if (!was.has(go)) pillIn(go, false, base + 250 + n * 130).catch(() => {});
    gone.forEach((e, i) => e.animate([{ opacity:1, filter:'blur(0)' }, { opacity:0, filter:'blur(2px)' }], { duration:420, delay:i * 50, easing:'ease-out', fill:'forwards' }).finished.then(() => e.remove(), () => e.remove()));
  }
  glide(seat(), 1100);
  if (matchMedia('(hover:hover)').matches) first();
}
