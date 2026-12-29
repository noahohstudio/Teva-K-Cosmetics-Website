const WEIGHT = { pull:16 };
if (!calm && matchMedia('(hover:hover) and (pointer:fine)').matches) {
  let el = null, y = 0, to = 0, v = 0, last = 0, then = 0, run = 0;
  const most = () => el.scrollHeight - el.clientHeight, rest = () => { cancelAnimationFrame(run); run = 0; v = 0; };
  const own = (n, dy) => { for (; n && n !== el; n = n.parentElement) if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY) && (dy > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 0)) return true; return false; };
  const step = t => {
    const dt = Math.min(.05, Math.max(0, t - then) / 1000), w = WEIGHT.pull, moved = el.scrollTop - last; then = t;
    if (Math.abs(moved) > 1) { y += moved; to += moved; }
    to = Math.min(most(), Math.max(0, to));
    const x = y - to, k = (v + w * x) * dt, e = Math.exp(-w * dt); y = to + (x + k) * e; v = (v - w * k) * e;
    if (Math.abs(y - to) < .3 && Math.abs(v) < 6) { el.scrollTop = to; return rest(); }
    el.scrollTop = y; last = el.scrollTop; run = requestAnimationFrame(step);
  };
  addEventListener('wheel', e => {
    if (!WEIGHT.pull || e.defaultPrevented || !e.cancelable || e.ctrlKey || e.metaKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const on = $('dialog[open]') || document.scrollingElement, dy = e.deltaY * [1, 100 / 6, innerHeight][e.deltaMode]; if (on !== el) { rest(); el = on; }
    if (own(e.target, dy)) return rest();
    if (!run) { y = to = last = el.scrollTop; then = performance.now(); }
    const next = Math.min(most(), Math.max(0, to + dy)); if (next === to && !run) return; e.preventDefault(); to = next; if (!run) run = requestAnimationFrame(step);
  }, { passive:false });
  ['pointerdown', 'keydown'].forEach(k => addEventListener(k, rest, true));
}
