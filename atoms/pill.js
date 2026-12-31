const STAGE = 1200, OPEN = 1450, BEAT = 90, WORD = 900, HAND = 300, OUT = 'cubic-bezier(.215,.61,.355,1)', TRAVEL = 'cubic-bezier(.77,0,.175,1)';
const pill = (label, attrs = '', cls = '') => `<button ${attrs.includes('type=') ? '' : 'type="button" '}class="pill ${cls}" ${attrs}><span class="t">${label}</span></button>`;
const pillChip = (b, right) => { const h = b.offsetHeight, rest = `calc(100% - ${h}px)`; return `inset(0px ${right ? '0px' : rest} 0px ${right ? rest : '0px'} round ${h / 2}px)`; };
const pillWhole = b => `inset(0px 0px 0px 0px round ${b.offsetHeight / 2}px)`;
const pillDot = (b, right) => { const h = b.offsetHeight / 2, rest = `calc(100% - ${h}px)`; return `inset(${h}px ${right ? h + 'px' : rest} ${h}px ${right ? rest : h + 'px'} round ${h}px)`; };
function pillIn(b, right, wait = 0) {
  if (calm) return b.animate([{ opacity:0 }, { opacity:1 }], { duration:200, delay:wait, fill:'backwards' }).finished;
  return Promise.all([...[...b.querySelectorAll('.t')].map(t => t.animate([{ opacity:0, transform:'translateY(-.08em)' }, { opacity:1, transform:'none' }], { duration:WORD * .9, delay:wait + OPEN * .78, easing:OUT, fill:'backwards' }).finished),
    b.animate([{ clipPath:pillDot(b, right), easing:OUT }, { clipPath:pillChip(b, right), offset:.3, easing:TRAVEL }, { clipPath:pillWhole(b) }], { duration:OPEN, delay:wait, fill:'backwards' }).finished]);
}
async function pillOut(b, right) {
  if (calm) { await b.animate([{ opacity:1 }, { opacity:0 }], { duration:150 }).finished; b.style.visibility = 'hidden'; return; }
  const ts = [...b.querySelectorAll('.t')].map(t => t.animate([{ opacity:1, transform:'none' }, { opacity:0, transform:'translateY(.05em)' }], { duration:HAND, easing:OUT, fill:'forwards' }));
  const a = b.animate([{ clipPath:pillWhole(b), easing:TRAVEL }, { clipPath:pillChip(b, right), offset:.7, easing:OUT }, { clipPath:pillDot(b, right) }], { duration:STAGE * .6, delay:HAND * .75, fill:'forwards' });
  await a.finished; b.style.visibility = 'hidden'; a.cancel(); ts.forEach(t => t.cancel());
}
async function pillEase(b, right) {
  if (calm) return pillOut(b, right);
  const soft = 'cubic-bezier(.45,0,.25,1)', w = b.offsetWidth - b.offsetHeight, part = `inset(0px 0px 0px ${w * .55}px round ${b.offsetHeight / 2}px)`;
  const as = [...[...b.querySelectorAll('.t')].map(t => t.animate([{ opacity:1 }, { opacity:0 }], { duration:620, easing:'ease-in-out', fill:'forwards' })),
    b.animate([{ clipPath:pillWhole(b) }, { clipPath:part }], { duration:1300, delay:120, easing:soft, fill:'forwards' }),
    b.animate(mouse ? [{ opacity:1, filter:'blur(0)' }, { opacity:0, filter:'blur(2px)' }] : [{ opacity:1 }, { opacity:0 }], { duration:1000, delay:320, easing:'ease-in-out', fill:'forwards' })];
  await Promise.all(as.map(a => a.finished)); b.style.visibility = 'hidden'; as.forEach(a => a.cancel());
}
function presence(b, right, moves = { in:pillIn, out:pillOut }, here = false) {
  let ask = here, turn = Promise.resolve(); if (!here) b.style.visibility = 'hidden';
  return (on, wait = 0) => { ask = on; turn = turn.then(() => { if (ask === here) return; here = ask; if (!here) return moves.out(b, right); b.style.visibility = 'visible'; return moves.in(b, right, wait); }).catch(() => {}); };
}
const lightly = (...es) => { let soon = 0, want = false; const be = on => es.forEach(e => e.classList.toggle('on', on)); return on => { if (on === want) return; want = on; clearTimeout(soon); on ? soon = setTimeout(be, 120, true) : be(false); }; };
const once = go => { let done = false; return (on, wait) => { if (on && !done) { done = true; go(true, wait); } }; };
const still = b => !!b && getComputedStyle(b).visibility === 'visible' && getComputedStyle(b).opacity === '1' && !b.getAnimations().some(a => a.constructor === Animation);
const looks = b => ({ text:$('.t', b).textContent, quiet:b.classList.contains('quiet'), wide:b.getBoundingClientRect().width, lit:getComputedStyle(b).getPropertyValue('--g') });
function become(b, was) {
  const own = looks(b); b.style.transition = 'none'; b.classList.toggle('quiet', was.quiet); $('.t', b).textContent = was.text; b.style.width = was.wide + 'px'; b.style.setProperty('--g', was.lit);
  return () => { b.offsetWidth; b.style.transition = b.style.width = ''; b.style.removeProperty('--g'); b.classList.toggle('quiet', own.quiet); reword(b, own.text, was.wide); };
}
