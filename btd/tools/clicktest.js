// Click-test a page, 3 levels deep: every visible clickable must change something
// (DOM, hash, scroll, open state, or open a new page). Usage: node tools/clicktest.js page.html
// Exit 1 if anything is dead or the page throws script errors.
const { chromium } = require('playwright');
const path = require('path');
const DEPTH = +(process.env.CT_DEPTH || 2);
const DEADLINE = Date.now() + 1000 * +(process.env.CT_SECONDS || 240);
const MARK = (prefix) => {
  const out = [];
  for (const e of document.querySelectorAll('body *')) {
    const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue;
    const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none' || cs.pointerEvents === 'none') continue;
    const tag = e.tagName.toLowerCase();
    const clicky = ['button', 'a', 'summary'].includes(tag) || e.getAttribute('role') === 'button' || e.hasAttribute('onclick') || cs.cursor === 'pointer';
    if (!clicky) continue;
    { let hidden = false; for (let d = e.parentElement && e.parentElement.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) { const own = e.tagName.toLowerCase() === 'summary' && e.parentElement === d; if (!d.open && !own) { hidden = true; break; } } if (hidden) continue; }
    if (e.parentElement && e.parentElement.closest('button,a,summary,[role=button],[onclick]')) continue;
    if (e.parentElement && getComputedStyle(e.parentElement).cursor === 'pointer' && !['button', 'a', 'summary', 'g'].includes(tag) && !(e.classList && /node/i.test(e.getAttribute('class') || ''))) continue;
    out.push(e);
  }
  return out.map(e => {
    const label = (e.innerText || e.textContent || e.getAttribute('aria-label') || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 50);
    const sig = e.tagName + '|' + label;
    return { sig, label };
  });
};
const added = () => document.body.innerText + '|' + [...document.images].filter(i => i.getBoundingClientRect().width > 40).map(i => i.currentSrc.slice(-80)).join(',') + '|' + (document.activeElement && document.activeElement.dataset ? (document.activeElement.dataset.copied || '') : '') + '|' + [...document.querySelectorAll('textarea,input,select')].map(f => f.value).join('\u0001');
const state = () => document.body.innerHTML.length + '|' + location.hash + '|' + Math.round(scrollY) + '|' + document.querySelectorAll('[open],.open,.active,.is-open,.selected,[aria-expanded=true],[aria-selected=true]').length + '|' + [...document.querySelectorAll('textarea,input,select')].map(f => f.value).join('\u0001');
(async () => {
  const file = require('url').pathToFileURL(path.resolve(process.argv[2])).href; // encodes spaces
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1400, height: 900 } });
  await ctx.route(u => !u.href.startsWith('file:') && !u.href.startsWith('data:'), r => r.abort());
  ctx.setDefaultTimeout(3000); ctx.setDefaultNavigationTimeout(5000);
  const p = await ctx.newPage();
  const errs = new Set(); let clickErrs = [];
  p.on('pageerror', e => { errs.add(e.message); clickErrs.push(e.message); });
  p.on('console', m => { if (m.type() === 'error') { errs.add(m.text()); clickErrs.push(m.text()); } });
  let timedOut = false; const tested = new Set(); const dead = []; const same = []; let total = 0; const results = new Map();
  async function clickBySig(sig) {
    const idx = await p.evaluate(([sig, MARKs]) => { const f = eval('(' + MARKs + ')'); return f().findIndex(x => x.sig === sig); }, [sig, MARK.toString()]);
    if (idx < 0) return false;
    await p.evaluate(([idx, MARKs]) => {
      const all = []; for (const e of document.querySelectorAll('body *')) all.push(e);
    }, [idx, MARK.toString()]);
    // re-find element handle by walking the same filter
    const handle = await p.evaluateHandle(([sig]) => {
      for (const e of document.querySelectorAll('body *')) {
        const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue;
        const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none' || cs.pointerEvents === 'none') continue;
        const label = (e.innerText || e.textContent || e.getAttribute('aria-label') || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 50);
        if (e.tagName + '|' + label === sig) {
          const tag = e.tagName.toLowerCase();
          const clicky = ['button', 'a', 'summary'].includes(tag) || e.getAttribute('role') === 'button' || e.hasAttribute('onclick') || cs.cursor === 'pointer';
          if (clicky) return e;
        }
      }
      return null;
    }, [sig]);
    const el = handle.asElement(); if (!el) return false;
    await el.click({ timeout: 1500 }); await p.waitForTimeout(150); await settle(); return true;
  }
  // Smooth scrolling (scrollIntoView behavior:'smooth') keeps elements moving after a click; wait until the page stops scrolling.
  async function settle() { let last = -1; for (let i = 0; i < 20; i++) { const y = await p.evaluate(() => scrollY + ',' + scrollX); if (y === last) return; last = y; await p.waitForTimeout(100); } }
  async function replay(trail) { await p.goto(file); await p.waitForTimeout(200); for (const s of trail) { if (!(await clickBySig(s).catch(() => false))) return false; } return true; }
  async function explore(trail, depth, parentSigs = new Set()) {
    if (!(await replay(trail))) return;
    const items = await p.evaluate(MARK);
    const mine = new Set(items.map(x => x.sig));
    for (const it of items) {
      // test things that appeared at this level (new after the last click); same label in a new place counts as new
      if (parentSigs.has(it.sig)) continue;
      if (Date.now() > DEADLINE) { timedOut = true; return; }
      const key = trail.join('>') + '::' + it.sig; if (tested.has(key)) continue; tested.add(key); total++;
      if (!(await replay(trail))) return;
      clickErrs = [];
      // Clicking the tab that is already open is expected to change nothing.
      const wasOpenTab = await p.evaluate(sig => [...document.querySelectorAll('[role=tab][aria-selected=true]')].some(e => e.tagName + '|' + (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 50) === sig), it.sig);
      const before = await p.evaluate(state); const txt0 = await p.evaluate(added); const n = ctx.pages().length;
      let ok;
      try { ok = await clickBySig(it.sig); } catch (e) { dead.push([...trail.map(s => s.split('|')[1]), it.label].join(' › ') + '  (can\'t be clicked)'); continue; }
      if (!ok) continue;
      if (ctx.pages().length > n || !p.url().startsWith(file)) { for (const x of ctx.pages()) if (x !== p) await x.close().catch(() => {}); continue; }
      const after = await p.evaluate(state);
      if (clickErrs.length) { dead.push([...trail.map(s => s.split('|')[1]), it.label].join(' › ') + '  (throws: ' + clickErrs[0].slice(0, 60) + ')'); continue; }
      const where = [...trail.map(s => s.split('|')[1]), it.label].join(' › ');
      if (before === after && !wasOpenTab) { dead.push(where); continue; }
      const txt1 = await p.evaluate(added);
      // An opened panel with almost nothing in it (e.g. "Something went wrong?" with no symptoms) counts as empty.
      const w0 = txt0.split(/\s+/).length, w1 = txt1.split(/\s+/).length;
      if (w1 - w0 > 0 && w1 - w0 < 4 && txt1.split('|')[1] === txt0.split('|')[1]) { const nNew = (await p.evaluate(MARK)).filter(x => !mine.has(x.sig)).length; if (!nNew) { dead.push(where + '  (opens something empty)'); continue; } }
      // Compare visible text only: a highlight or class change alone doesn't count as showing something new.
      const k = trail.join('>') + '::' + txt1;
      if (txt1 === txt0 && !p.url().includes('#') && !wasOpenTab) { dead.push(where + '  (only changes styling, shows nothing new)'); continue; }
      if (results.has(k)) same.push(`${where}  (shows the same thing as ${results.get(k)})`); else results.set(k, it.label);
      if (depth > 1) await explore([...trail, it.sig], depth - 1, mine);
    }
  }
  await explore([], DEPTH);
  console.log(JSON.stringify({ tested: total, timedOut, dead: dead.length, deadList: dead, sameResult: same, scriptErrors: [...errs] }, null, 1));
  await b.close(); // sameResult is a warning: two routes to the same step (e.g. a diagram part and its card) can be fine.
  process.exit(dead.length || errs.size ? 1 : 0);
})();
