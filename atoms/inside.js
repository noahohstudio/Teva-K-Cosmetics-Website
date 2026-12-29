const HAZE = 'blur(.8px)';
const said = n => n == null ? '' : Math.round(n * 1e4).toLocaleString('en-CA') + ' ppm';
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const lum = c => c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const tone = ([a, b], k) => { const x = rgb(a), y = rgb(b); let c = x.map((v, i) => v + (y[i] - v) * k); while (lum(c) > .5) c = c.map(v => v * .97); return `rgb(${c.map(Math.round)})`; };
const parts = f => f.rows.flatMap((r, y) => r.map(([name, what, n], x) => ({ name, what, n, c:tone(f.tones[y], r.length > 1 ? x / (r.length - 1) : .5) })));
function inside(p, f) {
  const bs = parts(f), half = Math.ceil(bs.length / 2);
  const side = (l, k, o) => `<div class="side ${k}">${l.map((b, i) => `<button type="button" class="it" style="--i:${i * 2 + o}"><span class="nm">${b.name}${b.n == null ? '' : `<small>${said(b.n)}</small>`}</span></button>`).join('')}</div>`;
  return `<section class="inside cols" aria-label="Main ingredients"><div class="head mid8"><h3>What’s inside</h3><div class="tell" aria-live="polite"></div></div>
    <div class="around mid8" style="--ar:${p.ar}"><svg aria-hidden="true">${bs.map((b, i) => `<path pathLength="1" stroke="${b.c}" style="--i:${i < half ? i * 2 : (i - half) * 2 + 1}"/>`).join('')}</svg>
    ${side(bs.slice(0, half), 'l', 0)}<div class="mid"><img src="img/still/${p.id}.webp" alt=""></div>${side(bs.slice(half), 'r', 1)}</div></section>`;
}
function wake(el, p, f) {
  const bs = parts(f), its = $$('.it', el), paths = $$('path', el), tell = $('.tell', el), around = $('.around', el), mid = $('.mid', el);
  let now = null;
  const show = b => { if (b === now) return; now = b; its.forEach((x, i) => { const on = x === b; x.classList.toggle('on', on); paths[i].classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    const d = bs[its.indexOf(b)]; tell.innerHTML = `<p class="big">${d.name}</p><p>${d.n == null ? '' : said(d.n) + '. '}${d.what}</p>`;
    if (!calm) [...tell.children].forEach((c, i) => c.animate([{ opacity:0, filter:HAZE }, { opacity:1, filter:'blur(0)' }], { duration:620, delay:i * 70, easing:'ease-out', fill:'backwards' })); };
  const ink = n => { const g = document.createRange(); g.selectNodeContents(n); const l = [...g.getClientRects()], a = f => l.map(f), left = Math.min(...a(r => r.left)), right = Math.max(...a(r => r.right)), top = Math.min(...a(r => r.top)), bottom = Math.max(...a(r => r.bottom)); return { left, right, top, height:bottom - top }; };
  function draw() {
    if (!around.offsetWidth) return;
    const o = around.getBoundingClientRect(), m = mid.getBoundingClientRect(), top = m.top - o.top + m.height * .07, end = m.bottom - o.top - m.height * .07;
    its.forEach((b, i) => { const left = b.parentElement.classList.contains('l'), r = ink($('.nm', b)), gap = innerWidth > 800 ? 14 : 8, y = Math.round(r.top + r.height / 2 - o.top) + .5, to = clamp(y, top, end);
      if (!isFinite(r.top)) return;
      const d = left ? 1 : -1, x0 = left ? r.right - o.left + gap : r.left - o.left - gap, edge = (left ? m.left : m.right) - o.left, x1 = edge + d * m.width * .27, x2 = edge + d * m.width * .46, half = (x0 + x1) / 2;
      paths[i].setAttribute('d', `M${x0} ${y}` + (to === y ? '' : `C${half} ${y} ${half} ${to} ${x1} ${to}`) + `L${x2} ${to}`); });
  }
  its.forEach(b => { b.addEventListener('pointerenter', e => e.pointerType === 'mouse' && show(b)); b.addEventListener('focus', () => b.matches(':focus-visible') && show(b)); b.onclick = () => { show(b);
    if (tell.getBoundingClientRect().top < 0) el.closest('dialog')?.scrollBy({ top:$('.head', el).getBoundingClientRect().top - 24, behavior:calm ? 'auto' : 'smooth' }); }; });
  show(its[0]); draw(); const ro = new ResizeObserver(draw); ro.observe(around); ro.observe(mid); document.fonts.ready.then(draw);
  if (calm) return el.classList.add('in');
  new IntersectionObserver((es, o) => { if (es.at(-1).isIntersecting) { el.classList.add('in'); o.disconnect(); } }, { rootMargin:'0px 0px -22% 0px' }).observe(around);
}
