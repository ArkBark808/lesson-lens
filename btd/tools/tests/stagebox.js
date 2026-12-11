const { chromium } = require('playwright');
const P = 'file://' + process.argv[2];
(async()=>{
 const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1400,height:900}});
 const T=()=>p.evaluate(()=>document.body.innerText);
 for (const s of ['Install','Model','Chat apps','Memory','Tools','Squads','Guardrails','Sell it']) {
  await p.goto(P); await p.waitForTimeout(300); await p.locator('button').filter({hasText:new RegExp('^\\W*'+s+'$')}).first().click(); await p.waitForTimeout(300);
  const names = await p.evaluate(()=>{ const bc=[...document.querySelectorAll('[class*=crumb]')].find(e=>e.offsetParent); const y=bc?bc.getBoundingClientRect().top:0; return [...document.querySelectorAll('svg g.svgNode, svg [role=button]')].filter(g=>{const r=g.getBoundingClientRect(); return r.width>20 && r.top>y}).map(g=>g.textContent.trim()).slice(0,6)});
  const res=[]; const texts=[];
  for (const n of names) {
   await p.goto(P); await p.waitForTimeout(300); await p.locator('button').filter({hasText:new RegExp('^\\W*'+s+'$')}).first().click(); await p.waitForTimeout(300);
   const r = await p.evaluate(n=>{ const bc=[...document.querySelectorAll('[class*=crumb]')].find(e=>e.offsetParent); const y=bc.getBoundingClientRect().top; const g=[...document.querySelectorAll('svg g.svgNode, svg [role=button]')].filter(g=>{const r=g.getBoundingClientRect(); return r.width>20 && r.top>y && g.textContent.trim()===n})[0]; g.scrollIntoView({block:'center'}); const b=g.getBoundingClientRect(); return {x:b.x+b.width/2,y:b.y+b.height/2}; }, n);
   const t0=await T(); await p.mouse.click(r.x,r.y); await p.waitForTimeout(500); const t1=await T();
   const cr = await p.evaluate(()=>[...document.querySelectorAll('[class*=crumb]')].filter(e=>e.offsetParent).map(e=>e.innerText.replace(/\s+/g,' ')).join('|'));
   texts.push(t1); res.push(`${n} -> ${t0===t1?'DEAD':'ok'} crumb:${cr}`);
  }
  const uniq=new Set(texts).size;
  console.log(`== ${s}: ${names.length} nodes, ${uniq} distinct results`); res.forEach(x=>console.log('   '+x));
 }
 await b.close();
})();
