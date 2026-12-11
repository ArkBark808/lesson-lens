// Round 10: compare visible text (term icons stripped) of shipped vs item8 on every view; SVG labels; badges; options; selection copy of command lines.
const { chromium } = require('playwright');
const [,,SHIP,ITEM,W,H]=process.argv;const OUT='/private/tmp/claude-501/s/SESSION/scratchpad/review/r10/';
const grab=()=>{const c=document.body.cloneNode(true);c.querySelectorAll('.term-icon-inline,.term-popover,.glossary-terms,script,style').forEach(x=>x.remove());document.body.appendChild(c);c.style.cssText='position:absolute;left:-99999px;top:0;width:'+innerWidth+'px';const t=c.innerText;c.remove();
 const svg=[...document.querySelectorAll('svg text')].filter(t=>t.getBoundingClientRect().width>0).map(t=>t.textContent+'|'+Math.round(t.getBBox().width));
 const badges=[...document.querySelectorAll('.where-badge')].filter(b=>b.offsetParent).map(b=>b.innerText);
 const opts=[...document.querySelectorAll('option')].map(o=>o.value+'|'+o.text);
 return {t:t.replace(/[ \t]+/g,' ').replace(/ *\n */g,'\n'),svg,badges,opts,links:document.querySelectorAll('.term-link').length,badLinks:document.querySelectorAll('svg .term-link,label .term-link,summary .term-link,option .term-link,select .term-link,.where-badge .term-link').length};};
(async()=>{const b=await chromium.launch();const pages={};
for(const [tag,PG] of [['ship',SHIP],['item8',ITEM]]){const p=await b.newPage({viewport:{width:+W,height:+H}});pages[tag]={p,P:require('url').pathToFileURL(PG).href};}
const views=[];const S=['Install','Model','Chat apps','Memory','Tools','Squads','Guardrails','Sell it'];
const run=async(tag,fn)=>{const {p,P}=pages[tag];return fn(p,P)};
const open=async(p,P,s,i,mode)=>{await p.goto(P);await p.waitForTimeout(250);if(s===null)return;await p.locator('button').filter({hasText:new RegExp('^\\W*'+s+'$')}).first().click();await p.waitForTimeout(200);if(i===null)return;await p.locator('button:visible').filter({hasText:'Open this step'}).nth(i).click();await p.waitForTimeout(250);if(!mode)return;await p.locator('#stageScreen button:visible').filter({hasText:/Something went wrong/i}).first().click();await p.waitForTimeout(150);const ch=p.locator('.step-trouble .symptom-chip').first();if(await ch.count()){await ch.click();await p.waitForTimeout(120);if(mode==='still'){const sb=p.locator('.still-broken');if(await sb.count()){await sb.click();await p.waitForTimeout(120);}}}};
views.push([null,null,null]);
const cnt={};{const {p,P}=pages.ship;for(const s of S){await open(p,P,s,null);cnt[s]=await p.locator('button:visible').filter({hasText:'Open this step'}).count();}}
for(const s of S){views.push([s,null,null]);for(let i=0;i<cnt[s];i++){views.push([s,i,null]);views.push([s,i,'fix']);views.push([s,i,'still']);}}
let diffs=0,svgDiff=0,bad=0,links=0;const report=[];const allBadges=new Set(),allOpts=new Set();
for(const v of views){const r={};for(const tag of ['ship','item8']){const {p,P}=pages[tag];await open(p,P,...v);r[tag]=await p.evaluate(grab);}
 const name=v.filter(x=>x!==null).join(' › ')||'home';links+=r.item8.links;bad+=r.item8.badLinks;r.item8.badges.forEach(x=>allBadges.add(x));
 if(r.ship.t!==r.item8.t){diffs++;const a=r.ship.t.split('\n'),c=r.item8.t.split('\n');const d=[];for(let k=0;k<Math.max(a.length,c.length);k++)if(a[k]!==c[k]){d.push(`  ship : ${JSON.stringify(a[k])}\n  item8: ${JSON.stringify(c[k])}`);if(d.length>=3)break;}report.push(`TEXT DIFF ${name}\n${d.join('\n')}`);}
 if(JSON.stringify(r.ship.svg)!==JSON.stringify(r.item8.svg)){svgDiff++;report.push(`SVG DIFF ${name}: ${JSON.stringify(r.ship.svg.filter(x=>!r.item8.svg.includes(x)).slice(0,3))} -> ${JSON.stringify(r.item8.svg.filter(x=>!r.ship.svg.includes(x)).slice(0,3))}`);}
 if(name==='home'){r.item8.opts.forEach(x=>allOpts.add(x));if(JSON.stringify(r.ship.opts)!==JSON.stringify(r.item8.opts))report.push('OPTION DIFF '+JSON.stringify(r.item8.opts.filter(x=>!r.ship.opts.includes(x))));}}
console.log(`views ${views.length}; text diffs ${diffs}; svg diffs ${svgDiff}; links seen ${links}; links in svg/label/summary/option/select/badge ${bad}`);
report.forEach(x=>console.log(x));
console.log('BADGES',JSON.stringify([...allBadges]));
console.log('OPTIONS with emoji',JSON.stringify([...allOpts].filter(o=>/\p{Extended_Pictographic}/u.test(o))));
// selection copy of command lines in Chat apps fixes (item8)
const {p,P}=pages.item8;const out=[];
for(let i=0;i<cnt['Chat apps'];i++){await open(p,P,'Chat apps',i,null);await p.locator('#stageScreen button:visible').filter({hasText:/Something went wrong/i}).first().click();await p.waitForTimeout(120);const chips=p.locator('.step-trouble .symptom-chip');
 for(let c=0;c<await chips.count();c++){await chips.nth(c).click();await p.waitForTimeout(100);
  const s=await p.evaluate(()=>[...document.querySelectorAll('#stageScreen li,#stageScreen p')].filter(e=>/hermes\s+gateway\s+(status|restart|setup)/i.test(e.textContent)).map(el=>{const r=document.createRange();r.selectNodeContents(el);const g=getSelection();g.removeAllRanges();g.addRange(r);return g.toString();}));
  s.forEach(x=>out.push(`Chat apps ${i+1} chip ${c+1}: ${JSON.stringify(x)}`));}}
[...new Set(out)].forEach(x=>console.log('COPY',x));
// one screenshot of model diagram and memory 1
await open(p,P,'Model',null,null);const svgEl=await p.evaluateHandle(()=>{const t=[...document.querySelectorAll('svg text')].find(t=>/Backup provider/.test(t.textContent)&&t.getBoundingClientRect().width>0);return t?t.closest('svg'):null});if(svgEl.asElement())await svgEl.asElement().screenshot({path:OUT+`svg-model-${W}.png`});
await open(p,P,'Memory',0,null);await p.screenshot({path:OUT+`memory1-${W}.png`});
await open(p,P,'Chat apps',7,'fix');await p.screenshot({path:OUT+`chat8-fix-${W}.png`,fullPage:false});
await b.close();})();
