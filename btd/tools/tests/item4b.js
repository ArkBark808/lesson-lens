// Item 4 gaps: Chat apps diagram chips each open their own step; host choice remembered across steps.
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));const P='file://'+process.argv[2];
const ST=process.argv[3]||'Chat apps';const stage=async()=>{await p.locator('button').filter({hasText:new RegExp('^\\W*'+ST+'$')}).first().click();await p.waitForTimeout(400);};
const crumb=()=>p.evaluate(()=>[...document.querySelectorAll('.breadcrumbs')].filter(e=>e.offsetParent).map(e=>e.innerText.replace(/\s+/g,' ')).pop()||'');
await p.goto(P);await p.waitForTimeout(300);await stage();
const n=await p.evaluate(()=>[...document.querySelectorAll('.stage-picture button,.stage-picture [role=button],.stage-picture g.svgNode')].filter(e=>e.getBoundingClientRect().width>10).length);
const crumbs=[];for(let i=0;i<n;i++){await p.goto(P);await p.waitForTimeout(300);await stage();
 const els=p.locator('.stage-picture button:visible,.stage-picture [role=button]:visible,.stage-picture g.svgNode');await els.nth(i).click({force:true});await p.waitForTimeout(500);crumbs.push(await crumb());}
console.log(`chips clickable: ${n}; distinct crumbs ${new Set(crumbs).size}:`,crumbs.map(c=>c.split('›').pop().trim()));
// host memory
const open=async i=>{await stage();await p.locator('button:visible,[role=button]:visible').filter({hasText:'Open this step'}).nth(i).click();await p.waitForTimeout(500);};
const badge=()=>p.evaluate(()=>[...document.querySelectorAll('.where-badge')].filter(e=>e.offsetParent).map(e=>e.innerText.trim()).filter(t=>!/Phone/.test(t)).join(','));
await p.goto(P);await p.evaluate(()=>localStorage.clear());await p.goto(P);await p.waitForTimeout(300);await open(5);
await p.locator('[role=tab]:visible').filter({hasText:'Hostinger terminal'}).first().click();await p.waitForTimeout(300);
await open(6);const b6=await badge();await p.goto(P);await p.waitForTimeout(300);await open(6);const b8=await badge();
console.log(`host memory: step6=${b6} step8-after-reload=${b8} ${/Hostinger/.test(b6)&&/Hostinger/.test(b8)?'ok':'FAIL'}`);
console.log(n>=3&&new Set(crumbs).size===n?'chips ok':'chips FAIL','errs',errs);await b.close()})();
