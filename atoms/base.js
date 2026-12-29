const STATEMENT = "Korean skincare for Canadian counters.";
const BRANDS = {"dermacentric":{"name":"DermaCentric","ar":1,"tone":"#01a394"}};
const PRODUCTS = [
  {"id":"tengf","by":"dermacentric","name":"10 GF Volumizing Ampoule","cap":"Ten growth factors.","h":74,"ar":0.376,"base":[0.06,0.95],"tone":"#c3b9e2","fig":"75%","what":"more measured moisture after two weeks","src":"30 people, Korea. Supplier’s test."},
  {"id":"longevity","by":"dermacentric","name":"Longevity Volume Revitalizing Cream","cap":"The look of fullness.","h":94,"ar":0.3278,"base":[0.29,0.735],"tone":"#d3dae1","src":""},
  {"id":"tox","by":"dermacentric","name":"Derma Tox Skin Booster Ampoule","cap":"Ten single vials.","h":70,"ar":0.4688,"base":[0.03,0.97],"tone":"#e8bfc3","src":""},
  {"id":"tranex","by":"dermacentric","name":"Tranex Mela Zero Cream","cap":"Melts like sorbet.","h":70,"ar":0.4829,"base":[0.05,0.95],"tone":"#dcdc6a","src":""},
  {"id":"foam","by":"dermacentric","name":"Trouble Shooter Cleansing Foam","cap":"A cream that turns to foam.","h":94,"ar":0.3427,"base":[0.2,0.8],"tone":"#a5cfc4","src":""},
  {"id":"gel","by":"dermacentric","name":"Trouble Shooter Gel Cream","cap":"Cool, clear and light.","h":70,"ar":0.4987,"base":[0.06,0.94],"tone":"#9cc3d0","src":""}
];
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v,a=0,b=1) => Math.min(b,Math.max(a,v));
const ease = t => t<.5 ? 8*t*t*t*t : 1-Math.pow(-2*t+2,4)/2;
const mark = `<a class="mark" href="./"><img src="brand/logo.svg" alt="Teva K Cosmetics"></a>`;
function glide(y, ms=1500){ if(calm) return scrollTo(0,y); const a=scrollY,t0=performance.now(); let stop=false;
  const halt=()=>stop=true; addEventListener('wheel',halt,{once:true,passive:true}); addEventListener('touchstart',halt,{once:true,passive:true});
  (function f(t){ if(stop) return; const k=clamp((t-t0)/ms); scrollTo(0,a+(y-a)*ease(k)); if(k<1) requestAnimationFrame(f); })(t0); }
