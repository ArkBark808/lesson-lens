// Guard: EVERY step in EVERY stage: Copy works (Copied ✓ + clipboard) and Something went wrong? has >=1 symptom.
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1400,height:900},permissions:['clipboard-read','clipboard-write']});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const P='file://'+process.argv[2];
let total=0,empty=[],copyBad=[];
for(const s of ['Install','Model','Chat apps','Memory','Tools','Squads','Guardrails','Sell it']){
 await p.goto(P);await p.waitForTimeout(250);await p.locator('button').filter({hasText:new RegExp('^\\W*'+s+'$')}).first().click();await p.waitForTimeout(250);
 const n=await p.locator('button:visible,[role=button]:visible').filter({hasText:'Open this step'}).count();
 for(let i=0;i<n;i++){total++;await p.goto(P);await p.waitForTimeout(200);await p.locator('button').filter({hasText:new RegExp('^\\W*'+s+'$')}).first().click();await p.waitForTimeout(200);
  const c=p.locator('button:visible,[role=button]:visible').filter({hasText:'Open this step'}).nth(i);const t=(await c.innerText()).replace('Open this step','').replace(/\s+/g,' ').trim();await c.click();await p.waitForTimeout(350);
  const cp=p.locator('button:visible').filter({hasText:/^Copy/});if(await cp.count()){const h=await cp.first().elementHandle();await p.evaluate(()=>navigator.clipboard.writeText(''));await h.click();await p.waitForTimeout(250);const lbl=await h.innerText();const clip=await p.evaluate(()=>navigator.clipboard.readText());if(!/Copied/.test(lbl)||!clip)copyBad.push(`${s} › ${t} (label=${lbl}, clip=${clip.length})`);}
  const w=p.locator('button:visible').filter({hasText:/Something went wrong/i});if(await w.count()){await w.first().click();await p.waitForTimeout(300);const k=await p.locator('.step-trouble:visible .symptom-chip').count();if(!k)empty.push(`${s} › ${t}`);}else empty.push(`${s} › ${t} (no button)`);}}
console.log(`steps ${total}; empty trouble ${empty.length}: ${empty.join(' | ')}`);console.log(`copy broken ${copyBad.length}: ${copyBad.join(' | ')}`);console.log('errs',errs.length,errs.slice(0,3));await b.close()})();
