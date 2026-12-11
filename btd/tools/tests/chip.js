const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
const P='file://'+process.argv[2];
for(const [s,c] of [['Model','Sign in with ChatGPT'],['Chat apps','Store the bot token']]){
await p.goto(P);await p.waitForTimeout(300);await p.locator('button').filter({hasText:new RegExp('^\\W*'+s+'$')}).first().click();await p.waitForTimeout(300);
await p.locator('button:visible,[role=button]:visible').filter({hasText:c}).filter({hasText:'Open this step'}).first().click();await p.waitForTimeout(400);
await p.locator('button:visible,a:visible').filter({hasText:/Something went wrong/i}).first().click();await p.waitForTimeout(400);
const panel=p.locator('.trouble-inline:visible,.step-trouble:visible,[data-trouble-panel]:visible,.uhoh:visible').first();
const before=(await panel.innerText()).replace(/\s+/g,' ');
await panel.locator('button').first().click();await p.waitForTimeout(400);
const after=(await panel.innerText()).replace(/\s+/g,' ');
console.log(`${s} › ${c}\n BEFORE: ${before.slice(0,200)}\n AFTER: ${after.slice(0,500)}`);
const back=panel.locator('button,a').filter({hasText:/Back to/i}).first();
if(await back.count()){const t=await back.innerText();await back.click();await p.waitForTimeout(500);const hl=await p.evaluate(c=>[...document.querySelectorAll('h2,h3,h4,strong,.step-title,.card')].filter(x=>x.offsetParent&&x.innerText.includes(c)&&x.innerText.length<200).map(x=>x.tagName+'.'+x.className+':'+Math.round(x.getBoundingClientRect().top)).join(', ')||'none',c);console.log(' BACK:',t,'->',hl);} else console.log(' BACK: none');
await p.screenshot({path:`${process.argv[3]}-${s.replace(' ','')}.png`});}
console.log('errs',errs);await b.close()})();
