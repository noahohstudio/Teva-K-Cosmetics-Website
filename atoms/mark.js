const MARK = { kind:'drift', ms:1800, wobble:1 };
const MARK_HEART = [484, 524], MARK_LAG = .07, MARK_ROOM = .12, MARK_LEAST = .5, MARK_BLUR = .03;
async function markInto(holder, label) {
  const svg = document.importNode(new DOMParser().parseFromString(await (await fetch('brand/logo.svg')).text(), 'image/svg+xml').documentElement, true);
  svg.removeAttribute('width'); svg.removeAttribute('height'); svg.style.overflow = 'visible';
  if (label) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', label); } else svg.setAttribute('aria-hidden', 'true');
  holder.replaceChildren(svg);
  const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), n = 240;
  svg.pebbles = [...svg.querySelectorAll('path')].map(el => {
    const len = el.getTotalLength(), pts = Array.from({ length:n }, (_, i) => { const p = el.getPointAtLength(len * i / n); return [p.x, p.y]; });
    const mid = [0, 1].map(k => pts.reduce((a, p) => a + p[k], 0) / n);
    const near = pts.reduce((a, p) => far(p, MARK_HEART) < far(a, MARK_HEART) ? p : a), tip = [0, 1].map(k => near[k] + (mid[k] - near[k]) * .42);
    const from = c => { const o = pts.map(p => [Math.atan2(p[1] - c[1], p[0] - c[0]), far(p, c)]), r = o.map(x => x[1]); return { c, o, min:Math.min(...r), max:Math.max(...r) }; };
    return { el, d:el.getAttribute('d'), pts, mid:from(mid), tip:from(tip) };
  });
  svg.pebbles.forEach(b => { const rest = svg.pebbles.filter(x => x !== b).flatMap(x => x.pts); b.room = b.pts.map(p => MARK_ROOM * Math.min(...rest.map(q => far(p, q)))); });
  return svg;
}
const soft = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
function markDraw(b, j, kind, p, tide, w, turn) {
  const v = kind === 'pour' ? b.tip : b.mid, [hx, hy] = MARK_HEART; p = Math.max(.0001, p);
  const spread = kind === 'drift' ? 1 + (1 - tide) * .75 : 1, a = kind === 'drift' ? (1 - tide) * -.7 : 0, c = Math.cos(a), s = Math.sin(a);
  const cx = (v.c[0] - hx) * spread, cy = (v.c[1] - hy) * spread, form = soft((p - .1) / .8), run = 2.1 * v.max * p ** 1.7;
  const at = v.o.map(([th, r], i) => {
    let q = kind === 'pour' ? r * (1 - Math.exp(-((run / r) ** 4))) ** .25
                            : p * (v.min * 1.15 + (r - v.min * 1.15) * form);
    q *= 1 + w * (Math.cos(2 * th - turn + j * 2) + .5 * Math.cos(3 * th + turn * 1.2 + j));
    if (q > r) q = r + b.room[i] * (1 - Math.exp((r - q) / b.room[i]));
    const x = cx + q * Math.cos(th), y = cy + q * Math.sin(th); return [hx + x * c - y * s, hy + x * s + y * c];
  });
  const m = (p, q) => ((p[0] + q[0]) / 2).toFixed(1) + ' ' + ((p[1] + q[1]) / 2).toFixed(1), n = at.length;
  b.el.setAttribute('d', 'M' + m(at[n - 1], at[0]) + at.map((p, i) => 'Q' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ' ' + m(p, at[(i + 1) % n])).join('') + 'Z');
}
const markAt = {
  in(svg, u, { kind, wobble } = MARK) { const tide = 1 - (1 - Math.min(1, u / .92)) ** 3.4;
    svg.pebbles.forEach((b, j) => { const t = Math.min(1, Math.max(0, (u - j * MARK_LAG) / (1 - MARK_LAG * 2)));
      const p = kind === 'pour' ? 1 - (1 - t) ** 2.1 : 1 - Math.exp(-6.2 * t) * (Math.cos(4.6 * t) + 6.2 / 4.6 * Math.sin(4.6 * t));
      markDraw(b, j, kind, p, tide, wobble * .13 * Math.exp(-3.6 * t) * (1 - t) * soft(t / .08), 11 * t); }); },
  out(svg, u, { kind, wobble } = MARK) { const e = x => x < .5 ? 2 * x * x : 1 - 2 * (1 - x) ** 2;
    if (mouse) svg.style.filter = `blur(${(svg.clientHeight * MARK_BLUR * soft((u - .15) / .8)).toFixed(2)}px)`;
    svg.pebbles.forEach((b, j) => { const t = Math.min(1, Math.max(0, (u - (2 - j) * .05) / .9)); b.el.setAttribute('fill-opacity', 1 - soft((t - .1) / .85));
      markDraw(b, j, kind, 1 - e(t) * (1 - MARK_LEAST), 1 - e(u) * .45, wobble * .06 * Math.sin(Math.PI * t), 4 * t); }); },
};
function markLayers(holder) {
  const svg = holder.querySelector('svg'), { x, y, width, height } = svg.viewBox.baseVal;
  holder.replaceChildren(...svg.pebbles.map((b, j) => { const one = svg.cloneNode(false), p = b.el.cloneNode(false); one.append(p); if (j) { one.removeAttribute('role'); one.removeAttribute('aria-label'); one.setAttribute('aria-hidden', 'true'); }
    one.style.setProperty('--x', ((b.mid.c[0] - MARK_HEART[0]) / width * 100).toFixed(2) + '%'); one.style.setProperty('--y', ((b.mid.c[1] - MARK_HEART[1]) / height * 100).toFixed(2) + '%');
    one.style.transformOrigin = `${((MARK_HEART[0] - x) / width * 100).toFixed(2)}% ${((MARK_HEART[1] - y) / height * 100).toFixed(2)}%`; return one; }));
}
const markRest = svg => { svg.style.filter = ''; svg.pebbles.forEach(b => { b.el.setAttribute('d', b.d); b.el.removeAttribute('fill-opacity'); }); };
const markPlay = (ms, draw) => new Promise(done => { let t0; requestAnimationFrame(function f(t) { t0 ??= t; const u = (t - t0) / ms; if (u >= 1) return done(); draw(u); requestAnimationFrame(f); }); });
const markMoves = {
  async in(holder, _right, _wait, rate = 1) { const svg = holder.querySelector('svg');
    if (calm) return holder.animate([{ opacity:0 }, { opacity:1 }], { duration:200 }).finished;
    markAt.in(svg, 0); await markPlay(MARK.ms / rate, u => markAt.in(svg, u)); markRest(svg); },
  async out(holder, _, rate = 1) { const svg = holder.querySelector('svg');
    if (calm) await holder.animate([{ opacity:1 }, { opacity:0 }], { duration:150 }).finished; else await markPlay((STAGE * .6 + HAND * .75) / rate, u => markAt.out(svg, u));
    holder.style.visibility = 'hidden'; markRest(svg); },
};
