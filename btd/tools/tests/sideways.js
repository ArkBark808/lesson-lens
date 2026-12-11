// Item 3: runbook must not scroll sideways; no element wider than the viewport.
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h] of [[390,844],[1400,900]]){const p=await b.newPage({viewport:{width:w,height:h}});
for(const hash of ['#orgo','#hostinger','#macmini']){await p.goto('file://'+process.argv[2]+hash);await p.waitForTimeout(500);
 // open every step card so hidden content is measured too
 await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));await p.waitForTimeout(200);
 const r=await p.evaluate(()=>{const W=document.documentElement.clientWidth;const sw=document.documentElement.scrollWidth;
  const wide=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return e.offsetParent&&r.right>W+1&&r.width>0}).filter(e=>!e.parentElement.closest('pre,code')).slice(0,6).map(e=>e.tagName+'.'+(e.className||'')+' w='+Math.round(e.getBoundingClientRect().width)+' right='+Math.round(e.getBoundingClientRect().right));
  return {W,sw,wide}});
 console.log(`${w}px ${hash}: page=${r.W} scroll=${r.sw} ${r.sw>r.W+1?'SIDEWAYS':'ok'} ${r.wide.join(' | ')}`);}
await p.screenshot({path:process.argv[3]+'-'+w+'.png'});await p.close();}
await b.close()})();
