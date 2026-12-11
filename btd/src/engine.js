/* Lesson engine: draws a clickable visual lesson from a lesson plan (JSON).
   Used by the Lesson Lens page and copied into every downloaded lesson. */
window.LessonEngine = (() => {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ts = s => { s = Math.max(0, Math.round(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* ---------- finding the ideas that connect things ---------- */
const STOP = new Set(('the this that these those a an and or but if for use using uses offer provide ensure configure recommend recommended recommendation advice advise suggested suggestion practical steps step process key caution concern goal emphasis emphasize next after install supported demonstrated clarified discussed introduced reiteration operational business sellers seller clients client participants users user agents agent it its in on at to of with from by via as is are was were be when where while what who how why then also each every all any some most more less new not no yes example examples level summary action items meeting reinforce define create connect store save hire implement charge require reflect structure split avoid prefer run ask set build make post reach orgo-like there here they we you i our your their he she his her one two three four five first second last only just very so such may might can could should would will must do does did done has have had get got go goes went include includes including both either neither other another same different many much few several large small big high low fast slow good bad best better worst worse true false free paid always never often sometimes usually maybe perhaps still yet even though although because since until unless whether ok okay').split(' '));

function findConcepts(L) {
  const found = new Map();
  const add = (name, topic) => {
    name = name.replace(/['’]s$/, '').replace(/[.,:;]+$/, '').trim();
    const words = name.split(/\s+/);
    while (words.length && STOP.has(words[0].toLowerCase())) words.shift();
    while (words.length && STOP.has(words[words.length - 1].toLowerCase())) words.pop();
    name = words.join(' ');
    if (name.length < 2 || /^\d/.test(name) || STOP.has(name.toLowerCase())) return;
    const k = name.toLowerCase();
    if (!found.has(k)) found.set(k, { name, topics: new Set(), n: 0 });
    const f = found.get(k); f.topics.add(topic); f.n++;
  };
  forEachText(L, (text, topic, isTitle) => {
    if (isTitle) return; // headings are often lower case or title case, so they don't decide what an idea is
    for (const sentence of text.split(/(?<=[.!?;:])\s+|\n+/)) {
      const re = /\b[A-Z][\w.'’]*(?:\s+(?:[A-Z][\w.'’]*|\d[\w.]*))*/g;
      let m;
      while ((m = re.exec(sentence))) {
        const atStart = sentence.slice(0, m.index).trim() === '';
        const one = !/\s/.test(m[0]);
        if (atStart && one && !/[A-Z].*[A-Z]/.test(m[0]) && !(L._known || new Set()).has(m[0].toLowerCase())) {
          // a capitalised first word only counts if it is capitalised elsewhere too
          const k = m[0].replace(/['’]s$/, '').toLowerCase();
          if (!(found.has(k))) { (L._pending ||= []).push([m[0], topic]); continue; }
        }
        add(m[0], topic);
      }
    }
  });
  for (const [w, topic] of L._pending || []) { const k = w.replace(/['’]s$/, '').toLowerCase(); if (found.has(k)) add(w, topic); }
  delete L._pending;
  // count real use across all text (case-insensitive unless it is an acronym)
  const all = [];
  forEachText(L, (text, topic, isTitle) => all.push([text, topic, isTitle]));
  const out = [];
  for (const f of found.values()) {
    const re = conceptRe(f.name), reT = conceptRe(f.name, true);
    const topics = new Set(); let n = 0;
    for (const [text, topic, isTitle] of all) { const c = (text.match(isTitle ? reT : re) || []).length; if (c) { topics.add(topic); n += c; } }
    if (topics.size >= 2 || n >= 3) out.push({ name: f.name, n, topics: topics.size });
  }
  // drop long names whose first word is already an idea and that barely appear
  const keys = new Set(out.map(o => o.name.toLowerCase()));
  return out.filter(o => !(/\s/.test(o.name) && keys.has(o.name.split(/\s+/)[0].toLowerCase()) && o.topics < 2))
            .sort((a, b) => b.topics - a.topics || b.n - a.n).slice(0, 40);
}
function conceptRe(name, anyCase) {
  // match the idea as written (so "Teams" the app is not confused with "teams"); headings may be lower case
  return new RegExp('(?<![\\w])' + reEsc(name) + '(?![\\w])', anyCase && name !== name.toUpperCase() ? 'gi' : 'g');
}
function forEachText(L, fn) {
  L.chapters.forEach((ch, ci) => ch.topics.forEach((tp, ti) => {
    const key = ci + '.' + ti;
    fn(tp.title, key, true);
    tp.items.forEach(it => { fn(it.text || '', key); (it.steps || []).forEach(s => fn((s.label || '') + ' ' + (s.text || ''), key)); });
  }));
}

/* ---------- drawing ---------- */
function render(L, root) {
  L.concepts = (L.concepts && L.concepts.length ? L.concepts : findConcepts(L));
  const concepts = L.concepts.map(c => ({ ...c, key: c.name.toLowerCase(), re: conceptRe(c.name) }))
    .sort((a, b) => b.name.length - a.name.length);
  const REG = {}; let seq = 0;
  const loomAt = t => (L.loom && t != null) ? `${L.loom}${L.loom.includes('?') ? '&' : '?'}t=${Math.round(t)}` : null;
  const ideasIn = text => concepts.filter(c => { c.re.lastIndex = 0; return c.re.test(text); }).map(c => c.key);
  const mark = text => {
    // wrap each idea in a clickable span, longest names first, never inside another span
    let html = esc(text);
    const taken = [];
    const hits = [];
    for (const c of concepts) {
      const re = new RegExp(c.re.source, c.re.flags);
      let m;
      while ((m = re.exec(html))) {
        const a = m.index, b = a + m[0].length;
        if (taken.some(([x, y]) => a < y && b > x)) continue;
        if (/&[a-z#0-9]*$/i.test(html.slice(Math.max(0, a - 8), a))) continue;
        taken.push([a, b]); hits.push([a, b, c.key]);
      }
    }
    hits.sort((p, q) => q[0] - p[0]);
    for (const [a, b, k] of hits) html = html.slice(0, a) + `<span class="cx" data-c="${esc(k)}">` + html.slice(a, b) + '</span>' + html.slice(b);
    return html;
  };
  const reg = (o) => { const id = 'x' + (++seq); REG[id] = o; o.id = id; o.ideas = ideasIn((o.title || '') + ' ' + (o.text || '')); return id; };

  // chapter durations for the time chart
  const topicsFlat = [];
  L.chapters.forEach((ch, ci) => { ch.id = ch.id || 'part' + (ci + 1); ch.topics.forEach(tp => topicsFlat.push({ tp, ci })); });
  const timed = topicsFlat.filter(x => x.tp.t != null).sort((a, b) => a.tp.t - b.tp.t);
  const endT = Math.max(...(L.actions || []).map(a => a.t || 0), ...(timed.length ? [timed[timed.length - 1].tp.t + 120] : [0]));
  timed.forEach((x, i) => { x.tp._dur = Math.max(30, (i + 1 < timed.length ? timed[i + 1].tp.t : endT) - x.tp.t); });
  L.chapters.forEach(ch => { ch._dur = ch.topics.reduce((s, tp) => s + (tp._dur || 0), 0); ch._t = Math.min(...ch.topics.map(tp => tp.t ?? 1e9)); });

  // which chapter each commitment belongs to
  (L.actions || []).forEach(a => {
    let best = null;
    for (const x of timed) if (a.t != null && x.tp.t <= a.t) best = x;
    a._ci = best ? best.ci : null;
  });

  const P = [];
  const watch = t => { const u = loomAt(t); return u ? `<a href="${esc(u)}" target="_blank" rel="noopener">Watch ${ts(t)}</a>` : ''; };
  const pillFor = { do: ['good', 'Do this'], avoid: ['bad', 'Watch out'], fact: ['', 'Key point'], number: ['watch', 'Number'], steps: ['', 'Steps'] };

  P.push(`<div class="wrap"><div class="meta">${esc(L.kicker || 'Visual lesson')}${L.loom ? ` · <a href="${esc(L.loom)}" target="_blank" rel="noopener">Open the recording</a>` : ''}${endT ? ` · about ${Math.round(endT / 60)} minutes` : ''}</div><h1>${esc(L.title)}</h1></div>`);
  P.push(`<nav><a href="#map">The big picture</a>${L.chapters.map((ch, i) => `<a href="#${ch.id}">${i + 1}. ${esc(ch.title)}</a>`).join('')}<a href="#path">Your next steps</a></nav><div class="wrap">`);

  /* big picture */
  P.push(`<section id="map" style="border-top:0;margin-top:0;padding-top:28px"><div class="sh"><h2>The big picture: how it all connects</h2></div>`);
  P.push(`<p class="hint"><b>Everything is clickable.</b> Click any box, part, bar or <span class="cx demo">highlighted idea</span> to open an explanation, jump to that moment in the recording, and light up what it connects to.</p>`);
  if (L.summary) P.push(`<p class="lead">${mark(L.summary)}</p>`);
  P.push(`<div class="stack">`);
  [...L.chapters].reverse().forEach((ch, ri) => {
    const i = L.chapters.length - 1 - ri;
    const id = reg({ kind: 'chapter', title: ch.title, text: ch.lead || '', t: ch._t, ci: i, section: 'The big picture' });
    P.push(`<div class="floor ex" data-id="${id}" style="margin-inline:${ri * 2}%"><span class="v">Part ${i + 1}</span><b>${esc(ch.title)}</b><span>${esc(trim(ch.lead || '', 110))}</span></div>`);
  });
  P.push(`</div><p class="base">Each part builds on the one below it. Click a part for its story, or use the menu above to jump.</p>`);
  if (L.thread) P.push(`<div class="thread"><b>The thread that ties it together:</b> ${mark(L.thread)}</div>`);

  // ideas chart + web + time donut
  const topIdeas = [...L.concepts].sort((a, b) => b.topics - a.topics || b.n - a.n).slice(0, 10);
  const maxT = Math.max(1, ...topIdeas.map(c => c.topics));
  P.push(`<div class="split" style="margin-top:22px"><div class="card"><h3 style="margin-top:0">The ideas that tie the most topics together</h3><div class="bars">`);
  topIdeas.forEach(c => {
    P.push(`<div class="brow ex" data-idea="${esc(c.name.toLowerCase())}"><span class="bl">${esc(c.name)}</span><span class="bt"><span class="bf" style="width:${(c.topics / maxT * 100).toFixed(1)}%"></span></span><span class="bn">${c.topics}</span></div>`);
  });
  P.push(`</div><p class="small">Bar length is how many topics mention the idea. Click one to see every place it shows up.</p></div>`);
  P.push(`<div class="card"><h3 style="margin-top:0">How the parts connect</h3>${web(L, concepts)}<p class="small">A line means two parts share ideas. Thicker means more shared. Click a dot to jump there.</p></div></div>`);
  if (endT > 0 && timed.length) P.push(`<div class="card" style="margin-top:16px"><h3 style="margin-top:0">Where the time went</h3>${donut(L)}</div>`);
  P.push(`</section>`);

  /* chapters */
  L.chapters.forEach((ch, ci) => {
    P.push(`<section id="${ch.id}"><div class="sh"><h2>Part ${ci + 1}: ${esc(ch.title)}</h2><span class="w">${ch.topics.filter(t => t.t != null).map(t => watch(t.t)).join(' · ')}</span></div>`);
    if (ch.lead) P.push(`<p class="lead">${mark(ch.lead)}</p>`);
    ch.topics.forEach(tp => {
      const sec = `Part ${ci + 1}`;
      P.push(`<h3>${esc(tp.title)}${tp.t != null ? ` <small class="tt">${watch(tp.t)}</small>` : ''}</h3>`);
      const by = k => tp.items.filter(i => i.kind === k);
      for (const it of by('steps')) {
        if (it.text) P.push(`<p class="small">${mark(it.text)}</p>`);
        P.push(`<div class="flow">`);
        it.steps.forEach((s, si) => {
          const id = reg({ kind: 'step', title: s.label, text: s.text || s.label, t: tp.t, ci, section: sec, topic: tp.title });
          if (si) P.push(`<span class="ar"></span>`);
          P.push(`<div class="n ex${si === it.steps.length - 1 ? ' ok' : si === 0 ? ' hot' : ''}" data-id="${id}"><small class="sn">Step ${si + 1}</small><b>${mark(s.label)}</b>${s.text && s.text !== s.label ? `<span>${mark(trim(s.text, 120))}</span>` : ''}</div>`);
        });
        P.push(`</div>`);
      }
      const nums = by('number');
      if (nums.length) {
        P.push(`<div class="tri">`);
        nums.forEach(it => { const id = reg({ kind: 'number', title: it.num, text: it.text, t: tp.t, ci, section: sec, topic: tp.title }); P.push(`<div class="n hot ex" data-id="${id}"><span class="big">${esc(it.num)}</span>${mark(it.label || trim(it.text, 110))}</div>`); });
        P.push(`</div>`);
      }
      const dos = by('do'), avoids = by('avoid');
      if (dos.length || avoids.length) {
        P.push(`<div class="${dos.length && avoids.length ? 'split' : ''}">`);
        if (dos.length) { P.push(`<div class="org goodc"><span class="pill good">Do this</span><ul class="rules">`); dos.forEach(it => { const id = reg({ kind: 'do', title: it.label, text: it.text, t: tp.t, ci, section: sec, topic: tp.title }); P.push(`<li class="ex" data-id="${id}"><span>${it.label ? `<b>${esc(it.label)}</b> ` : ''}${mark(it.text)}</span></li>`); }); P.push(`</ul></div>`); }
        if (avoids.length) { P.push(`<div class="org badc"><span class="pill bad">Watch out</span><ul class="rules x">`); avoids.forEach(it => { const id = reg({ kind: 'avoid', title: it.label, text: it.text, t: tp.t, ci, section: sec, topic: tp.title }); P.push(`<li class="ex" data-id="${id}"><span>${it.label ? `<b>${esc(it.label)}</b> ` : ''}${mark(it.text)}</span></li>`); }); P.push(`</ul></div>`); }
        P.push(`</div>`);
      }
      const facts = by('fact');
      if (facts.length) {
        P.push(`<div class="tri" style="margin-top:12px">`);
        facts.forEach(it => { const id = reg({ kind: 'fact', title: it.label, text: it.text, t: tp.t, ci, section: sec, topic: tp.title }); P.push(`<div class="n ex" data-id="${id}">${it.label ? `<b>${esc(it.label)}</b>` : ''}${mark(it.text)}</div>`); });
        P.push(`</div>`);
      }
    });
    const acts = (L.actions || []).filter(a => a._ci === ci);
    if (acts.length) {
      P.push(`<h3>Who committed to something here</h3><div class="chips">`);
      acts.forEach(a => { const id = reg({ kind: 'action', title: a.who, text: a.what, t: a.t, ci, section: `Part ${ci + 1}` }); P.push(`<span class="chip hot ex" data-id="${id}"><b>${esc(a.who)}</b>: ${esc(trim(a.what, 70))}</span>`); });
      P.push(`</div>`);
    }
    const todo = ch.todo && ch.todo.length ? ch.todo : [];
    if (todo.length) P.push(`<div class="do"><b>What to do</b><span>${todo.map(mark).join(' ')}</span></div>`);
    P.push(`</section>`);
  });

  /* next steps */
  P.push(`<section id="path"><div class="sh"><h2>Your next steps</h2></div>`);
  if (L.next && L.next.length) {
    P.push(`<div class="flow">`);
    L.next.forEach((s, i) => { const id = reg({ kind: 'next', title: 'Step ' + (i + 1), text: s, section: 'Your next steps' }); if (i) P.push(`<span class="ar"></span>`); P.push(`<div class="n ex${i === 0 ? ' hot' : ''}" data-id="${id}"><small class="sn">Step ${i + 1}</small>${mark(s)}</div>`); });
    P.push(`</div>`);
  }
  if (L.actions && L.actions.length) {
    const who = {};
    L.actions.forEach(a => (who[a.who] ||= []).push(a));
    P.push(`<h3>Who is doing what</h3><div class="who">`);
    for (const [w, list] of Object.entries(who)) {
      P.push(`<div class="card"><b>${esc(w)}</b><ul>`);
      list.forEach(a => { const id = reg({ kind: 'action', title: w, text: a.what, t: a.t, ci: a._ci, section: 'Your next steps' }); P.push(`<li class="ex" data-id="${id}">${esc(a.what)}${a.t != null ? ` <span class="small">(${ts(a.t)})</span>` : ''}</li>`); });
      P.push(`</ul></div>`);
    }
    P.push(`</div>`);
  }
  P.push(`</section><footer>${esc(L.footer || 'Made with Lesson Lens from the transcript you pasted.')}${L.loom ? ' Every "Watch" link jumps to that moment in the recording.' : ''}</footer></div>`);
  P.push(`<aside id="dr" aria-hidden="true" role="dialog" aria-label="Explanation"><button id="dx" aria-label="Close">×</button><div class="dk" id="dsec"></div><h3 id="dt"></h3><p id="dp"></p><a id="dw" target="_blank" rel="noopener"></a><div id="drw"><div class="dk">Connected to</div><div id="drl"></div></div></aside>`);
  root.innerHTML = P.join('');

  /* ---------- clicking ---------- */
  const $ = s => root.querySelector(s);
  const dr = $('#dr');
  root.querySelectorAll('.ex').forEach(e => { e.tabIndex = 0; e.setAttribute('role', 'button'); });
  const clear = () => root.querySelectorAll('.sel,.rel').forEach(e => e.classList.remove('sel', 'rel'));
  const elOf = id => root.querySelector(`[data-id="${id}"]`);
  const go = el => { el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); };
  const related = o => {
    const score = [];
    for (const r of Object.values(REG)) {
      if (r === o || r.kind === 'chapter') continue;
      const shared = r.ideas.filter(k => o.ideas.includes(k));
      if (shared.length) score.push([shared.length + (r.ci !== o.ci ? 0.5 : 0), r, shared]);
    }
    return score.sort((a, b) => b[0] - a[0]).slice(0, 6);
  };
  const openDrawer = (sec, title, text, t, links) => {
    $('#dsec').textContent = sec || '';
    $('#dt').textContent = title || '';
    $('#dp').innerHTML = text;
    const w = $('#dw'), u = loomAt(t);
    if (u) { w.href = u; w.textContent = `Watch this in the recording at ${ts(t)}`; w.style.display = ''; } else w.style.display = 'none';
    const box = $('#drl'); box.innerHTML = '';
    $('#drw').style.display = links.length ? '' : 'none';
    for (const [label, el, onOpen] of links) {
      if (el) el.classList.add('rel');
      const b = document.createElement('button'); b.textContent = label;
      b.onclick = () => { if (el) go(el); onOpen && onOpen(); };
      box.appendChild(b);
    }
    dr.classList.add('on'); dr.setAttribute('aria-hidden', 'false');
  };
  const openItem = id => {
    const o = REG[id]; if (!o) return;
    clear(); const me = elOf(id); if (me) me.classList.add('sel');
    if (o.kind === 'chapter') {
      const ch = L.chapters[o.ci];
      const shared = sharedIdeas(L, concepts);
      const links = [[`Go to Part ${o.ci + 1}`, root.querySelector('#' + ch.id), null]];
      shared.filter(s => s.a === o.ci || s.b === o.ci).sort((x, y) => y.ideas.length - x.ideas.length).slice(0, 4).forEach(s => {
        const other = s.a === o.ci ? s.b : s.a;
        links.push([`Part ${other + 1} shares ${s.ideas.slice(0, 3).join(', ')}`, root.querySelector('#' + L.chapters[other].id), null]);
      });
      openDrawer('The big picture', `Part ${o.ci + 1}: ${ch.title}`, mark(ch.lead || '') + `<br><br><span class="small">${ch.topics.length} topic${ch.topics.length > 1 ? 's' : ''}: ${ch.topics.map(t => esc(t.title)).join('; ')}</span>`, ch._t, links);
      return;
    }
    const rel = related(o).map(([, r, shared]) => [`${trim(r.title || r.text, 48)} · ${r.section}`, elOf(r.id), () => openItem(r.id)]);
    const label = o.title || ({ do: 'Do this', avoid: 'Watch out', fact: 'Key point', step: 'Step', number: 'Number', action: 'Commitment', next: 'Next step' })[o.kind];
    const body = mark(o.text) + (o.topic ? `<br><br><span class="small">From the topic "${esc(o.topic)}".</span>` : '') + (o.ideas.length ? `<br><span class="small">Ideas in this: ${o.ideas.map(k => `<span class="cx" data-c="${esc(k)}">${esc(conceptName(concepts, k))}</span>`).join(', ')}</span>` : '');
    openDrawer(o.section, label, body, o.t, rel);
  };
  const openIdea = k => {
    clear();
    const hits = Object.values(REG).filter(r => r.kind !== 'chapter' && r.ideas.includes(k));
    root.querySelectorAll(`.cx[data-c="${CSS.escape(k)}"]`).forEach(e => e.classList.add('rel'));
    const parts = [...new Set(hits.map(h => h.ci).filter(x => x != null))].sort((a, b) => a - b);
    const name = conceptName(concepts, k);
    openDrawer('An idea that connects', name, `<b>${esc(name)}</b> comes up in ${hits.length} place${hits.length === 1 ? '' : 's'}${parts.length ? `, across ${parts.length} part${parts.length > 1 ? 's' : ''} of this lesson (${parts.map(p => 'Part ' + (p + 1)).join(', ')})` : ''}. Every mention is now outlined on the page. Pick one below to jump to it.`, hits[0] && hits[0].t, hits.slice(0, 12).map(h => [`${trim(h.title || h.text, 48)} · ${h.section}`, elOf(h.id), () => openItem(h.id)]));
  };
  const closeDrawer = () => { dr.classList.remove('on'); dr.setAttribute('aria-hidden', 'true'); clear(); };
  root.addEventListener('click', ev => {
    const a = ev.target.closest('a'); if (a && !a.closest('nav') && a.getAttribute('href')?.startsWith('http')) return;
    const cx = ev.target.closest('.cx:not(.demo)'); if (cx) { ev.preventDefault(); openIdea(cx.dataset.c); return; }
    const idea = ev.target.closest('[data-idea]'); if (idea) { openIdea(idea.dataset.idea); return; }
    const node = ev.target.closest('[data-goto]'); if (node) { const s = root.querySelector('#' + node.dataset.goto); if (s) s.scrollIntoView({ behavior: 'smooth' }); return; }
    const e = ev.target.closest('.ex'); if (e && e.dataset.id) { openItem(e.dataset.id); return; }
    if (ev.target.closest('#dx') || !ev.target.closest('#dr')) closeDrawer();
  });
  root.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') closeDrawer();
    const e = ev.target.closest && ev.target.closest('.ex,[data-goto]');
    if (e && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); e.click(); }
  });
}

function conceptName(concepts, k) { const c = concepts.find(c => c.key === k); return c ? c.name : k; }
function trim(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, s.lastIndexOf(' ', n - 1) > n * 0.6 ? s.lastIndexOf(' ', n - 1) : n - 1) + '…' : s; }

function chapterIdeas(L, concepts) {
  return L.chapters.map(ch => {
    const text = ch.topics.map(tp => tp.title + ' ' + tp.items.map(i => (i.text || '') + ' ' + (i.steps || []).map(s => s.label + ' ' + (s.text || '')).join(' ')).join(' ')).join(' ');
    return new Set(concepts.filter(c => { const r = new RegExp(c.re.source, c.re.flags); return r.test(text); }).map(c => c.name));
  });
}
function sharedIdeas(L, concepts) {
  const sets = chapterIdeas(L, concepts), out = [];
  for (let a = 0; a < sets.length; a++) for (let b = a + 1; b < sets.length; b++) {
    const ideas = [...sets[a]].filter(x => sets[b].has(x));
    if (ideas.length) out.push({ a, b, ideas });
  }
  return out;
}
function web(L, concepts) {
  const n = L.chapters.length, W = 560, H = 320, cx = W / 2, cy = H / 2, RX = W / 2 - 170, RY = H / 2 - 48;
  const pos = L.chapters.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + RX * Math.cos(a), cy + RY * Math.sin(a)]; });
  const links = sharedIdeas(L, concepts);
  const maxL = Math.max(1, ...links.map(l => l.ideas.length));
  let s = `<svg viewBox="0 0 ${W} ${H}" class="web" role="img" aria-label="How the parts connect">`;
  for (const l of links) {
    const [x1, y1] = pos[l.a], [x2, y2] = pos[l.b];
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${(1 + 5 * l.ideas.length / maxL).toFixed(1)}"><title>Parts ${l.a + 1} and ${l.b + 1} share: ${esc(l.ideas.join(', '))}</title></line>`;
  }
  L.chapters.forEach((ch, i) => {
    const [x, y] = pos[i];
    const anchor = x < cx - 10 ? 'end' : x > cx + 10 ? 'start' : 'middle';
    const dx = anchor === 'end' ? -18 : anchor === 'start' ? 18 : 0, dy = anchor === 'middle' ? (y < cy ? -20 : 28) : 5;
    s += `<g class="nd" data-goto="${ch.id}" tabindex="0" role="button"><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="num">${i + 1}</text><text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}" class="lbl">${esc(trim(ch.title, 24))}</text></g>`;
  });
  return s + `</svg>`;
}
function donut(L) {
  const total = L.chapters.reduce((s, c) => s + (c._dur || 0), 0) || 1;
  const cols = ['#d97757', '#c6613f', '#e8a589', '#8f6f5f', '#b8b0a6', '#6b9080', '#a3b8c2', '#d4b483'];
  let a0 = -Math.PI / 2, s = `<div class="dn"><svg viewBox="0 0 200 200" role="img" aria-label="Minutes per part">`;
  const legend = [];
  L.chapters.forEach((ch, i) => {
    const frac = (ch._dur || 0) / total; if (!frac) return;
    const a1 = a0 + frac * 2 * Math.PI, big = frac > .5 ? 1 : 0;
    const p = (a, r) => [100 + r * Math.cos(a), 100 + r * Math.sin(a)];
    const [x0, y0] = p(a0, 90), [x1, y1] = p(a1, 90), [x2, y2] = p(a1, 55), [x3, y3] = p(a0, 55);
    s += `<path data-goto="${ch.id}" fill="${cols[i % cols.length]}" d="M${x0} ${y0}A90 90 0 ${big} 1 ${x1} ${y1}L${x2} ${y2}A55 55 0 ${big} 0 ${x3} ${y3}Z"><title>Part ${i + 1}: ${Math.round(ch._dur / 60)} min</title></path>`;
    legend.push(`<div class="lg" data-goto="${ch.id}" tabindex="0" role="button"><i style="background:${cols[i % cols.length]}"></i><span>Part ${i + 1}: ${esc(ch.title)}</span><b>${Math.max(1, Math.round(ch._dur / 60))} min</b></div>`);
    a0 = a1;
  });
  return s + `<text x="100" y="98" text-anchor="middle" class="dt1">${Math.round(total / 60)}</text><text x="100" y="118" text-anchor="middle" class="dt2">minutes</text></svg><div class="lgs">${legend.join('')}<p class="small">Click a slice or a row to jump to that part.</p></div></div>`;
}

return { render, findConcepts, esc, ts };
})();
