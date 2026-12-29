const TRIO = ['#c3b9e2', '#e8bfc3', '#cfab9b'];
const ARRIVALS = {
  settle(el, text, ink) {
    return split(el, text.split(' '), ' ').map((s, i) => s.animate(
      [{ color:'transparent' }, { color:TRIO[i % 3], offset:.32 }, { color:TRIO[i % 3], offset:.48 }, { color:ink }],
      { duration:1900, delay:80 + i * 170, fill:'backwards' }));
  },
  pass(el, text, ink) {
    const s = split(el, [...text], ''), n = s.length - 1;
    return s.map((l, i) => l.animate(
      [{ color:'transparent' }, { color:TRIO[0], offset:.24 }, { color:TRIO[1], offset:.44 }, { color:TRIO[2], offset:.64 }, { color:ink }],
      { duration:1250, delay:80 + 1250 * (1 - Math.cos(Math.PI * i / n)) / 2, fill:'backwards' }));
  },
  gather(el, text, ink) {
    el.style.display = 'grid';
    const from = [[.03, -.035], [-.055, .015], [.035, .05]], ease = 'cubic-bezier(.62,.02,.12,1)';
    const s = split(el, [text, text, text, text], ''); s.forEach(x => x.style.gridArea = '1/1');
    return s.flatMap((x, i) => {
      if (i === 3) return x.animate([{ opacity:0 }, { opacity:0, offset:.42 }, { opacity:1 }], { duration:2300, fill:'backwards' });
      x.style.cssText += `;color:${TRIO[i]};mix-blend-mode:multiply`;
      return [x.animate([{ transform:`translate(${from[i][0]}em,${from[i][1]}em)` }, { transform:'none', offset:.8 }, { transform:'none' }], { duration:2300, easing:ease, fill:'backwards' }),
              x.animate([{ opacity:0 }, { opacity:1, offset:.3 }, { opacity:1, offset:.75 }, { opacity:0 }], { duration:2300, fill:'both' })];
    });
  },
};
function split(el, parts, gap) {
  el.textContent = '';
  return parts.map((t, i) => { const s = document.createElement('span'); s.textContent = t; s.ariaHidden = 'true'; if (i && gap) el.append(gap); el.append(s); return s; });
}
function appear(el, kind = 'settle', rate = 1) {
  const text = el.dataset.text ??= el.textContent;
  el.getAnimations({ subtree:true }).forEach(a => { if (!a.animationName) a.cancel(); });
  const rest = () => { el.textContent = text; el.style.display = el.style.color = ''; el.removeAttribute('aria-label'); };
  rest();
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !ARRIVALS[kind]) return Promise.resolve();
  el.setAttribute('aria-label', text);
  const all = ARRIVALS[kind](el, text, getComputedStyle(el).color);
  all.forEach(a => a.playbackRate = rate);
  return Promise.all(all.map(a => a.finished)).then(rest, () => {});
}
