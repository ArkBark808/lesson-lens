const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1400,height:900},permissions:['clipboard-read','clipboard-write']});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const P='file://'+process.argv[2];
// a) copy feedback + distinct prompts
await p.goto(P);await p.waitForTimeout(300);await p.locator('button').filter({hasText:/^\W*Guardrails$/}).first().click();await p.waitForTimeout(300);
const res=[];for(let i=0;i<2;i++){await p.goto(P);await p.waitForTimeout(300);await p.locator('button').filter({hasText:/^\W*Guardrails$/}).first().click();await p.waitForTimeout(300);
 await p.locator('button:visible,[role=button]:visible').filter({hasText:'Open this step'}).nth(i).click();await p.waitForTimeout(400);
 const cpl=p.locator("button:visible").filter({hasText:/Copy/i}).first(); if(!await cpl.count()){res.push('no copy btn');continue;}
 const cp=await cpl.elementHandle();const t0=await cp.innerText();await cp.click();await p.waitForTimeout(300);const t1=await cp.innerText();let clip='';try{clip=await p.evaluate(()=>navigator.clipboard.readText())}catch(e){clip='ERR'}
 await p.waitForTimeout(2300);const t2=await cp.innerText();res.push(`${t0} -> ${t1} -> ${t2} | clip:${clip.slice(0,50).replace(/\s+/g,' ')}`);}
console.log('a)',res);
// b) current crumb
await p.goto(P);await p.waitForTimeout(300);await p.locator('button').filter({hasText:/^\W*Memory$/}).first().click();await p.waitForTimeout(300);
console.log('b)',await p.evaluate(()=>[...document.querySelectorAll('.breadcrumbs')].filter(e=>e.offsetParent).map(c=>{const l=c.lastElementChild||c;return l.tagName+' cursor='+getComputedStyle(l).cursor+' text='+l.innerText})));
// c) Start here
await p.goto(P);await p.waitForTimeout(300);const sh=p.locator('button:visible,a:visible').filter({hasText:/Start here/i}).first();
if(await sh.count()){const [np]=await Promise.all([ctx.waitForEvent('page',{timeout:2000}).catch(()=>null),sh.click()]);await p.waitForTimeout(800);const pg=np||p;console.log('c)',pg.url().split('/').pop(),'|',(await pg.evaluate(()=>{const t=document.querySelector(':target')||document.querySelector('.current,.active');return t?t.innerText.slice(0,80).replace(/\s+/g,' '):document.title})));}else console.log('c) no Start here');
// d) pointer items that do nothing in Library
await p.goto(P);await p.waitForTimeout(300);
console.log('d)',await p.evaluate(()=>{const d=[...document.querySelectorAll('details')].find(x=>/Library/i.test(x.querySelector('summary')?.innerText||''));if(!d)return 'no library';d.open=true;const ptr=[...d.querySelectorAll('*')].filter(e=>e.offsetParent&&getComputedStyle(e).cursor==='pointer'&&!e.closest('button,a,summary,[onclick],[role=button]'));return ptr.length+' pointer non-interactive: '+ptr.slice(0,5).map(e=>e.tagName+'.'+e.className).join(', ')}));
console.log('errs',errs);await b.close()})();
