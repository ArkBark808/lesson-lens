// Item 2: "Something went wrong?" must open THIS step's fixes in place, not the Library; no timestamps; Telegram shows no Discord.
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
const P='file://'+process.argv[2]; const out=[];
for(const s of ['Install','Model','Chat apps','Memory','Tools','Guardrails']){
 await p.goto(P);await p.waitForTimeout(300);
 await p.locator('button').filter({hasText:new RegExp('^\\W*'+s+'$')}).first().click();await p.waitForTimeout(300);
 const cards=p.locator('button:visible,[role=button]:visible').filter({hasText:'Open this step'});
 const n=Math.min(await cards.count(),2);
 for(let i=0;i<n;i++){
  await p.goto(P);await p.waitForTimeout(300);
  await p.locator('button').filter({hasText:new RegExp('^\\W*'+s+'$')}).first().click();await p.waitForTimeout(300);
  const c=p.locator('button:visible,[role=button]:visible').filter({hasText:'Open this step'}).nth(i);
  const step=(await c.innerText()).replace(/\s+/g,' ').replace('Open this step','').trim();
  await c.click();await p.waitForTimeout(400);
  const w=p.locator('button:visible,a:visible').filter({hasText:/Something went wrong/i}).first();
  if(!await w.count()){out.push(`${s} › ${step}: NO "Something went wrong?" button`);continue;}
  const before=await p.evaluate(()=>document.body.innerText);
  await w.click();await p.waitForTimeout(500);
  const r=await p.evaluate(()=>{const lib=[...document.querySelectorAll('details')].filter(d=>d.open&&/Library/i.test(d.querySelector('summary')?.innerText||'')).length;
   const vis=document.body.innerText;const ts=(vis.match(/\b\d{2}:\d{2}:\d{2}\b/g)||[]).length;
   const panel=[...document.querySelectorAll('.trouble-inline,.step-trouble,[data-trouble-panel],.uhoh')].find(e=>e.offsetParent);
   const sym=panel?[...panel.querySelectorAll('button,li,summary,h4')].map(e=>e.innerText.trim()).filter(Boolean):[];
   const inView=panel?(()=>{const r=panel.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0})():false;
   return {lib,ts,panel:!!panel,inView,sym:sym.slice(0,8),discord:/discord/i.test(panel?panel.innerText:'')}});
  const after=await p.evaluate(()=>document.body.innerText);
  out.push(`${s} › ${step}: changed=${before!==after} libraryOpen=${r.lib} timestamps=${r.ts} panel=${r.panel} inView=${r.inView} discordInPanel=${r.discord} symptoms=${JSON.stringify(r.sym)}`);
 }}
console.log(out.join('\n'));console.log('errs',errs);await b.close()})();
