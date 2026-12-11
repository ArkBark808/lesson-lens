// Guard: steps still showing the generic fallback symptom; gateway advice on early Install steps; Install/Model hard rules.
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));const P='file://'+process.argv[2];
const gen=[],bad=[],nobadge=[];
const openStage=async s=>{await p.goto(P);await p.waitForTimeout(150);await p.locator('button').filter({hasText:new RegExp('^\\W*'+s+'$')}).first().click();await p.waitForTimeout(150);};
for(const s of ['Install','Model','Chat apps','Memory','Tools','Squads','Guardrails','Sell it']){
 await openStage(s);const n=await p.locator('button:visible,[role=button]:visible').filter({hasText:'Open this step'}).count();
 for(let i=0;i<n;i++){await openStage(s);
  const c=p.locator('button:visible,[role=button]:visible').filter({hasText:'Open this step'}).nth(i);const t=(await c.innerText()).replace('Open this step','').replace(/\s+/g,' ').trim();await c.click();await p.waitForTimeout(300);
  if(['Install','Model'].includes(s)){const ok=await p.evaluate(()=>[...document.querySelectorAll('.where-badge')].some(e=>e.offsetParent)&&/You.ll know it worked/.test(document.body.innerText));if(!ok)nobadge.push(`${s} › ${t}`);}
  await p.locator('button:visible').filter({hasText:/Something went wrong/i}).first().click();await p.waitForTimeout(250);
  const panel=p.locator('.step-trouble:visible').first();const chips=await panel.locator('.symptom-chip').allInnerTexts();if(chips.includes('This step did not work'))gen.push(`${s} › ${t}`);
  if(chips.length){await panel.locator('.symptom-chip').first().click();await p.waitForTimeout(200);const txt=await panel.innerText();if(s==='Install'&&i<3&&/gateway/i.test(txt))bad.push(`${s} › ${t}: gateway advice before install`);}}}
console.log(`generic ${gen.length}: ${gen.join(' | ')}`);console.log(`bad advice ${bad.length}: ${bad.join(' | ')}`);console.log(`install/model missing badge or worked ${nobadge.length}: ${nobadge.join(' | ')}`);console.log('errs',errs.length);await b.close()})();
