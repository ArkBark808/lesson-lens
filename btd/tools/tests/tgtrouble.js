const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));const P='file://'+process.argv[2];
for(let i=0;i<10;i++){await p.goto(P);await p.waitForTimeout(250);await p.locator('button').filter({hasText:/^\W*Chat apps$/}).first().click();await p.waitForTimeout(250);
 const c=p.locator('button:visible,[role=button]:visible').filter({hasText:'Open this step'}).nth(i);const t=(await c.innerText()).replace('Open this step','').replace(/\s+/g,' ').trim();await c.click();await p.waitForTimeout(400);
 await p.locator('button:visible').filter({hasText:/Something went wrong/i}).first().click();await p.waitForTimeout(400);
 const panel=p.locator('.step-trouble:visible').first();const chips=await panel.locator('button').allInnerTexts();
 let fix='';if(chips.length){await panel.locator('button').first().click();await p.waitForTimeout(300);fix=(await panel.innerText()).replace(/\s+/g,' ').slice(-160);}
 console.log(`${i+1}. ${t}: chips=${JSON.stringify(chips.slice(0,2))} ${chips.length?'ok':'EMPTY'} | ${fix}`);}
console.log('errs',errs);await b.close()})();
