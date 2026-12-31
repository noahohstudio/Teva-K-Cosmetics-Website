const STATEMENT = "Korean skincare for Canadian counters.";
const BRANDS = {"dermacentric":{"name":"DermaCentric","ar":1,"tone":"#01a394"}};
const PRODUCTS = [
  {"id":"spicule","by":"dermacentric","name":"Ultimate Rejuvenation Spicule Ampoule","cap":"Polish, every third day.","h":94,"ar":0.2318,"base":[0.02,0.97],"tone":"#dfdedb","loop":"loop/spicule.mp4","fig":"24%","what":"less measured pore area after one use","src":"24 people, Korea, 2024. Recalculated from the supplier’s readings."},
  {"id":"tengf","by":"dermacentric","name":"10 GF Volumizing Ampoule","cap":"Ten growth factors.","h":74,"ar":0.376,"base":[0.06,0.95],"tone":"#c3b9e2","loop":"loop/tengf.mp4","fig":"75%","what":"more measured moisture after two weeks","src":"30 people, Korea. Supplier’s test."},
  {"id":"longevity","by":"dermacentric","name":"Longevity Volume Revitalizing Cream","cap":"The look of fullness.","h":94,"ar":0.3278,"base":[0.29,0.735],"tone":"#d3dae1","loop":"loop/longevity.mp4","src":""},
  {"id":"tox","by":"dermacentric","name":"Derma Tox Skin Booster Ampoule","cap":"Ten single vials.","h":70,"ar":0.4688,"base":[0.03,0.97],"tone":"#e8bfc3","loop":"loop/tox.mp4","src":""},
  {"id":"tranex","by":"dermacentric","name":"Tranex Mela Zero Cream","cap":"Melts like sorbet.","h":70,"ar":0.4829,"base":[0.05,0.95],"tone":"#dcdc6a","loop":"loop/tranex.mp4","src":""},
  {"id":"foam","by":"dermacentric","name":"Trouble Shooter Cleansing Foam","cap":"A cream that turns to foam.","h":94,"ar":0.3427,"base":[0.2,0.8],"tone":"#a5cfc4","loop":"loop/foam.mp4","src":""},
  {"id":"gel","by":"dermacentric","name":"Trouble Shooter Gel Cream","cap":"Cool, clear and light.","h":70,"ar":0.4987,"base":[0.06,0.94],"tone":"#9cc3d0","loop":"loop/gel.mp4","src":""},
  {"id":"eye","by":"dermacentric","name":"Derma Luminous Lifting Eye Cream","cap":"Where it shows first.","h":94,"ar":0.2361,"base":[0.245,0.755],"tone":"#cfab9b","loop":"loop/eye.mp4","src":""},
  {"id":"peptide","by":"dermacentric","name":"Derma Peptide Anti-Wrinkle Cream","cap":"Hydrates and conditions.","h":46.5,"ar":1.0311,"base":[0.25,0.75],"tone":"#c9bfd4","floor":[0.02167,0.01441,0.5927,0.91572],"loop":"loop/peptide.mp4","src":""},
  {"id":"vita","by":"dermacentric","name":"14 Day Vita Brightening Ampoule","cap":"For skin that looks dull.","h":86,"ar":0.3011,"base":[0.06,0.93],"tone":"#dfdedb","loop":"loop/vita.mp4","src":""}
];
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
const clamp = (v,a=0,b=1) => Math.min(b,Math.max(a,v));
const ease = t => t<.5 ? 8*t*t*t*t : 1-Math.pow(-2*t+2,4)/2;
const mark = `<a class="mark" href="./"><img src="brand/logo.svg" alt="Teva K Cosmetics"></a>`;
function glide(y, ms=1500){ if(calm) return scrollTo(0,y); const a=scrollY,t0=performance.now(); let stop=false;
  const halt=()=>stop=true; addEventListener('wheel',halt,{once:true,passive:true}); addEventListener('touchstart',halt,{once:true,passive:true});
  (function f(t){ if(stop) return; const k=clamp((t-t0)/ms); scrollTo(0,a+(y-a)*ease(k)); if(k<1) requestAnimationFrame(f); })(t0); }
