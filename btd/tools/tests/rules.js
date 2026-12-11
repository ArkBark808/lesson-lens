// Guard: every step in every stage has a where-badge + "You'll know it worked"; no bare "terminal"; "Still broken" never says "gateway logs".
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));const P='file://'+process.argv[2];
const miss=[],bare=[],logs=[];let total=0;
const openStage=async s=>{await p.goto(P);await p.waitForTimeout(150);await p.locator('button').filter({hasText:new RegExp('^\\W*'+s+'$')}).first().click();await p.waitForTimeout(150);};
for(const s of ['Install','Model','Chat apps','Memory','Tools','Squads','Guardrails','Sell it']){
 await openStage(s);const n=await p.locator('button:visible,[role=button]:visible').filter({hasText:'Open this step'}).count();
 for(let i=0;i<n;i++){total++;await openStage(s);
  const c=p.locator('button:visible,[role=button]:visible').filter({hasText:'Open this step'}).nth(i);const t=(await c.innerText()).replace('Open this step','').replace(/\s+/g,' ').trim();await c.click();await p.waitForTimeout(300);
  const r=await p.evaluate(()=>{const scr=document.querySelector('#screen')||document.body;const cl=scr.cloneNode(true);cl.querySelectorAll('.term-card,.term-icon-inline').forEach(x=>x.remove());cl.style.cssText='position:absolute;left:-9999px';document.body.appendChild(cl);const txt=cl.innerText;cl.remove();return {badge:[...document.querySelectorAll('.where-badge')].some(e=>e.offsetParent),worked:/You.ll know it worked/.test(txt),bare:/\bterminal\b/i.test(txt.replace(/(Mac|Orgo box|Hostinger) terminal/gi,'').replace(/terminal you picked/gi,'').replace(/new terminal/gi,''))}});
  if(!r.badge||!r.worked)miss.push(`${s} › ${t}${r.badge?'':' [no badge]'}${r.worked?'':' [no worked]'}`);if(r.bare)bare.push(`${s} › ${t}`);
  await p.locator('button:visible').filter({hasText:/Something went wrong/i}).first().click();await p.waitForTimeout(250);
  const panel=p.locator('.step-trouble:visible').first();if(await panel.locator('.symptom-chip').count()){await panel.locator('.symptom-chip').first().click();await p.waitForTimeout(200);
   const sb=panel.locator('button').filter({hasText:/Still broken/i});if(await sb.count()){await sb.first().click();await p.waitForTimeout(200);if(/gateway logs/i.test(await panel.innerText()))logs.push(`${s} › ${t}`);}}}}
console.log(`steps ${total}`);console.log(`missing badge/worked ${miss.length}: ${miss.join(' | ')}`);console.log(`bare terminal ${bare.length}: ${bare.join(' | ')}`);console.log(`still-broken gateway logs ${logs.length}: ${logs.join(' | ')}`);console.log('errs',errs.length,errs.slice(0,2));await b.close()})();
