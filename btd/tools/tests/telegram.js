// Item 4: Field Study Chat apps > Telegram steps follow PRD "Hard rules for every step".
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
const P='file://'+process.argv[2];
await p.goto(P);await p.waitForTimeout(300);await p.locator('button').filter({hasText:/^\W*Chat apps$/}).first().click();await p.waitForTimeout(400);
const tg=p.locator('button:visible,[role=tab]:visible').filter({hasText:/^\W*Telegram\W*$/}).first(); if(await tg.count()){await tg.click();await p.waitForTimeout(300);}
const cards=p.locator('button:visible,[role=button]:visible').filter({hasText:'Open this step'});const n=await cards.count();
const titles=[];for(let i=0;i<n;i++)titles.push((await cards.nth(i).innerText()).replace(/\s+/g,' ').replace('Open this step','').trim());
console.log('steps:',n,JSON.stringify(titles));
const PLACES=/Mac Terminal|Orgo box terminal|Hostinger terminal|Browser|Telegram app|Phone/;
let fails=0;
for(let i=0;i<n;i++){
 await p.goto(P);await p.waitForTimeout(300);await p.locator('button').filter({hasText:/^\W*Chat apps$/}).first().click();await p.waitForTimeout(300);
 if(await tg.count()){await tg.click();await p.waitForTimeout(300);}
 await p.locator('button:visible,[role=button]:visible').filter({hasText:'Open this step'}).nth(i).click();await p.waitForTimeout(500);
 const r=await p.evaluate((src)=>{const PL=new RegExp(src);const h=document.querySelector('.step-return-highlight')||[...document.querySelectorAll('h2')].filter(x=>x.offsetParent).pop();
  let box=h;while(box&&box.parentElement&&box.innerText.length<400)box=box.parentElement;const t=box?box.innerText:'';
  const badge=[...box.querySelectorAll('[class*=badge],[class*=where],[class*=place]')].filter(e=>e.offsetParent).map(e=>e.innerText.trim());
  const bareTerminal=/\bterminal\b/i.test(t.replace(/(Mac|Orgo box|Hostinger) terminal/gi,''));
  return {title:h?h.innerText.trim():'',badge,badgeOk:badge.some(x=>PL.test(x)),bareTerminal,worked:/you'?ll know it worked|worked:/i.test(t),uhoh:[...box.querySelectorAll('button')].some(x=>/uh-oh|something went wrong/i.test(x.innerText)),copy:box.querySelectorAll('.copy-box,[class*=copy] code,pre,button[class*=copy]').length,words:t.split(/\s+/).length,bot:/newbot/.test(t)&&/name/i.test(t)&&/username/i.test(t)&&/end[s]? (in|with) .?bot/i.test(t)&&/secrets helper/i.test(t)};},PLACES.source);
 const bad=[];if(!r.badgeOk)bad.push('no where-badge '+JSON.stringify(r.badge));if(r.bareTerminal)bad.push('bare "terminal"');if(!r.worked)bad.push('no worked line');if(!r.uhoh)bad.push('no uh-oh exit');
 if(/bot/i.test(titles[i])&&/creat/i.test(titles[i])&&!r.bot)bad.push('BotFather sequence incomplete (/newbot, name, username ending in bot, token -> secrets helper)');
 if(bad.length)fails++;
 console.log(`${i+1}. ${titles[i]} [${r.words}w, copy=${r.copy}] ${bad.length?'FAIL: '+bad.join('; '):'ok'}`);
 if(i===0)await p.screenshot({path:process.argv[3]});}
console.log(n<6?`FAIL: only ${n} Telegram steps`:'', 'fails',fails,'errs',errs);await b.close()})();
